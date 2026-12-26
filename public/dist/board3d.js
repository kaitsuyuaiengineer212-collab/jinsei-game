(()=>{var au=0,Mc=1,lu=2;var Jr=1,Aa=2,ks=3,ni=0,gn=1,Ve=2,ts=0,Hs=1,Sc=2,bc=3,Ec=4,cu=5;var es=100,hu=101,uu=102,fu=103,du=104,pu=200,mu=201,gu=202,xu=203,Tc=204,wc=205,_u=206,yu=207,vu=208,Mu=209,Su=210,bu=211,Eu=212,Tu=213,wu=214,Wo=0,Xo=1,qo=2,As=3,Yo=4,Zo=5,Jo=6,$o=7,Ra=0,Au=1,Ru=2,ii=0,Ac=1,Rc=2,Cc=3,ns=4,Ic=5,Pc=6,Lc=7;var Nc=300,is=301,Gs=302,Ca=303,Ia=304,Ko=1e3,Kn=1001,jo=1002,Je=1003,Cu=1004;var $r=1005;var dn=1006,Pa=1007;var vi=1008;var Sn=1009,Dc=1010,Uc=1011,Vs=1012,La=1013,qn=1014,Bn=1015,Yn=1016,Na=1017,Da=1018,ss=1020,Fc=35902,Oc=35899,Bc=1021,zc=1022,Zn=1023,gi=1026,Mi=1027,Ua=1028,Fa=1029,zi=1030,Oa=1031;var Ba=1033,Kr=33776,jr=33777,Qr=33778,to=33779,za=35840,ka=35841,Ha=35842,Ga=35843,Va=36196,Wa=37492,Xa=37496,qa=37488,Ya=37489,eo=37490,Za=37491,Ja=37808,$a=37809,Ka=37810,ja=37811,Qa=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,rl=37818,ol=37819,al=37820,ll=37821,cl=36492,hl=36494,ul=36495,fl=36283,dl=36284,no=36285,pl=36286;var yr=2300,Qo=2301,Go=2302,hc=2303,uc=2400,fc=2401,dc=2402;var Iu=3200;var io=0,Pu=1,Si="",Ze="srgb",vr="srgb-linear",Mr="linear",we="srgb";var Vo=7680;var Lu=519,Nu=512,Du=513,Uu=514,kc=515,Fu=516,Ou=517,Hc=518,Gc=519,Bu=35044;var Vc="300 es",Dn=2e3,Rs=2001;function _d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zu(){let i=Sr("canvas");return i.style.display="block",i}var Rh={},Cs=null;function Wc(...i){let t="THREE."+i.shift();Cs?Cs("log",t,...i):console.log(t,...i)}function ku(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=ku(i);let t="THREE."+i.shift();if(Cs)Cs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=ku(i);let t="THREE."+i.shift();if(Cs)Cs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gr(...i){let t=i.join(" ");t in Rh||(Rh[t]=!0,Yt(...i))}function Hu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gu={[Wo]:Wo,[qo]:Jo,[Yo]:Yo,[As]:Zo,[Xo]:Xo,[Jo]:qo,[$o]:$o,[Zo]:As},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zl=Math.PI/180,ta=180/Math.PI;function Ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function vd(i,t){return(i%t+t)%t}function kl(i,t,e){return(1-e)*i+e*t}function Vu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Md(i,t){if(t.constructor===Float32Array)return i;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Sd(i,t){if(t.constructor===Float32Array)return i;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Kc=class Kc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kc.prototype.isVector2=!0;var wt=Kc,Un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],p=r[o+1],f=r[o+2],x=r[o+3];if(h!==x||c!==d||l!==p||u!==f){let m=c*d+l*p+u*f+h*x;m<0&&(d=-d,p=-p,f=-f,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),v=Math.sin(_);g=Math.sin(g*_)/v,a=Math.sin(a*_)/v,c=c*g+d*a,l=l*g+p*a,u=u*g+f*a,h=h*g+x*a}else{c=c*g+d*a,l=l*g+p*a,u=u*g+f*a,h=h*g+x*a;let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+u*h+c*p-l*d,t[e+1]=c*f+u*d+l*h-a*p,t[e+2]=l*f+u*p+a*d-c*h,t[e+3]=u*f-a*h-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),p=c(s/2),f=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*p*f,this._y=l*p*h-d*u*f,this._z=l*u*f+d*p*h,this._w=l*u*h-d*p*f;break;case"YXZ":this._x=d*u*h+l*p*f,this._y=l*p*h-d*u*f,this._z=l*u*f-d*p*h,this._w=l*u*h+d*p*f;break;case"ZXY":this._x=d*u*h-l*p*f,this._y=l*p*h+d*u*f,this._z=l*u*f+d*p*h,this._w=l*u*h-d*p*f;break;case"ZYX":this._x=d*u*h-l*p*f,this._y=l*p*h+d*u*f,this._z=l*u*f-d*p*h,this._w=l*u*h+d*p*f;break;case"YZX":this._x=d*u*h+l*p*f,this._y=l*p*h+d*u*f,this._z=l*u*f-d*p*h,this._w=l*u*h-d*p*f;break;case"XZY":this._x=d*u*h-l*p*f,this._y=l*p*h-d*u*f,this._z=l*u*f+d*p*h,this._w=l*u*h+d*p*f;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jc=class jc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hl.copy(this).projectOnVector(t),this.sub(Hl)}reflect(t){return this.sub(Hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jc.prototype.isVector3=!0;var z=jc,Hl=new z,Ch=new Un,Qc=class Qc{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],p=n[5],f=n[8],x=s[0],m=s[3],g=s[6],_=s[1],v=s[4],y=s[7],S=s[2],b=s[5],M=s[8];return r[0]=o*x+a*_+c*S,r[3]=o*m+a*v+c*b,r[6]=o*g+a*y+c*M,r[1]=l*x+u*_+h*S,r[4]=l*m+u*v+h*b,r[7]=l*g+u*y+h*M,r[2]=d*x+p*_+f*S,r[5]=d*m+p*v+f*b,r[8]=d*g+p*y+f*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*r,p=l*r-o*c,f=e*h+n*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(t,e)),this}rotate(t){return gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-t)),this}translate(t,e){return gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qc.prototype.isMatrix3=!0;var jt=Qc,Gl=new jt,Ih=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bd(){let i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:t,whitePoint:n,transfer:Mr,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var pe=bd();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fs,ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fs===void 0&&(fs=Sr("canvas")),fs.width=t.width,fs.height=t.height;let s=fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ed=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vl(s[o].image)):r.push(Vl(s[o]))}else r=Vl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Td=0,Wl=new z,pn=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=dn,o=vi,a=Zn,c=Sn,l=i.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ws(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ko:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ko:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Nc;pn.DEFAULT_ANISOTROPY=1;var th=class th{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],f=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(f+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(p+1)/2,S=(g+1)/2,b=(u+d)/4,M=(h+x)/4,E=(f+m)/4;return v>y&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=M/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=M/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-f)*(m-f)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};th.prototype.isVector4=!0;var De=th,na=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},br=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ia=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wa=class wa{constructor(t,e,n,s,r,o,a,c,l,u,h,d,p,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,d,p,f,x,m)}set(t,e,n,s,r,o,a,c,l,u,h,d,p,f,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=d,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),o=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,p=o*h,f=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=p+f*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=f+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,p=c*h,f=l*u,x=l*h;e[0]=d+x*a,e[4]=f*a-p,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-f,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,p=c*h,f=l*u,x=l*h;e[0]=d-x*a,e[4]=-o*h,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*u,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,p=o*h,f=a*u,x=a*h;e[0]=c*u,e[4]=f*l-p,e[8]=d*l+x,e[1]=c*h,e[5]=x*l+d,e[9]=p*l-f,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,f=a*c,x=a*l;e[0]=c*u,e[4]=x-d*h,e[8]=f*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*h+f,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*c,p=o*l,f=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+x,e[5]=o*u,e[9]=p*h-f,e[2]=f*h-p,e[6]=a*u,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wd,t,Ad)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),wi.crossVectors(n,En),wi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),wi.crossVectors(n,En)),wi.normalize(),yo.crossVectors(En,wi),s[0]=wi.x,s[4]=yo.x,s[8]=En.x,s[1]=wi.y,s[5]=yo.y,s[9]=En.y,s[2]=wi.z,s[6]=yo.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],p=n[13],f=n[2],x=n[6],m=n[10],g=n[14],_=n[3],v=n[7],y=n[11],S=n[15],b=s[0],M=s[4],E=s[8],I=s[12],T=s[1],L=s[5],O=s[9],V=s[13],N=s[2],$=s[6],nt=s[10],U=s[14],J=s[3],k=s[7],Z=s[11],K=s[15];return r[0]=o*b+a*T+c*N+l*J,r[4]=o*M+a*L+c*$+l*k,r[8]=o*E+a*O+c*nt+l*Z,r[12]=o*I+a*V+c*U+l*K,r[1]=u*b+h*T+d*N+p*J,r[5]=u*M+h*L+d*$+p*k,r[9]=u*E+h*O+d*nt+p*Z,r[13]=u*I+h*V+d*U+p*K,r[2]=f*b+x*T+m*N+g*J,r[6]=f*M+x*L+m*$+g*k,r[10]=f*E+x*O+m*nt+g*Z,r[14]=f*I+x*V+m*U+g*K,r[3]=_*b+v*T+y*N+S*J,r[7]=_*M+v*L+y*$+S*k,r[11]=_*E+v*O+y*nt+S*Z,r[15]=_*I+v*V+y*U+S*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],p=t[14],f=t[3],x=t[7],m=t[11],g=t[15],_=c*p-l*d,v=a*p-l*h,y=a*d-c*h,S=o*p-l*u,b=o*d-c*u,M=o*h-a*u;return e*(x*_-m*v+g*y)-n*(f*_-m*S+g*b)+s*(f*v-x*S+g*M)-r*(f*y-x*b+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],p=t[11],f=t[12],x=t[13],m=t[14],g=t[15],_=e*a-n*o,v=e*c-s*o,y=e*l-r*o,S=n*c-s*a,b=n*l-r*a,M=s*l-r*c,E=u*x-h*f,I=u*m-d*f,T=u*g-p*f,L=h*m-d*x,O=h*g-p*x,V=d*g-p*m,N=_*V-v*O+y*L+S*T-b*I+M*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/N;return t[0]=(a*V-c*O+l*L)*$,t[1]=(s*O-n*V-r*L)*$,t[2]=(x*M-m*b+g*S)*$,t[3]=(d*b-h*M-p*S)*$,t[4]=(c*T-o*V-l*I)*$,t[5]=(e*V-s*T+r*I)*$,t[6]=(m*y-f*M-g*v)*$,t[7]=(u*M-d*y+p*v)*$,t[8]=(o*O-a*T+l*E)*$,t[9]=(n*T-e*O-r*E)*$,t[10]=(f*b-x*y+g*_)*$,t[11]=(h*y-u*b-p*_)*$,t[12]=(a*I-o*L-c*E)*$,t[13]=(e*L-n*I+s*E)*$,t[14]=(x*v-f*S-m*_)*$,t[15]=(u*S-h*v+d*_)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,d=r*l,p=r*u,f=r*h,x=o*u,m=o*h,g=a*h,_=c*l,v=c*u,y=c*h,S=n.x,b=n.y,M=n.z;return s[0]=(1-(x+g))*S,s[1]=(p+y)*S,s[2]=(f-v)*S,s[3]=0,s[4]=(p-y)*b,s[5]=(1-(d+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(f+v)*M,s[9]=(m-_)*M,s[10]=(1-(d+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ds.set(s[0],s[1],s[2]).length(),a=ds.set(s[4],s[5],s[6]).length(),c=ds.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vn.copy(this);let l=1/o,u=1/a,h=1/c;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,e.setFromRotationMatrix(Vn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Dn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),f,x;if(c)f=r/(o-r),x=o*r/(o-r);else if(a===Dn)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Rs)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Dn,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),f,x;if(c)f=1/(o-r),x=o/(o-r);else if(a===Dn)f=-2/(o-r),x=-(o+r)/(o-r);else if(a===Rs)f=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};wa.prototype.isMatrix4=!0;var le=wa,ds=new z,Vn=new le,wd=new z(0,0,0),Ad=new z(1,1,1),wi=new z,yo=new z,En=new z,Lh=new le,Nh=new Un,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rd=0,Dh=new z,ps=new Un,hi=new le,vo=new z,cr=new z,Cd=new z,Id=new Un,Uh=new z(1,0,0),Fh=new z(0,1,0),Oh=new z(0,0,1),Bh={type:"added"},Pd={type:"removed"},ms={type:"childadded",child:null},Xl={type:"childremoved",child:null},on=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new rn,n=new Un,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new jt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(Uh,t)}rotateY(t){return this.rotateOnAxis(Fh,t)}rotateZ(t){return this.rotateOnAxis(Oh,t)}translateOnAxis(t,e){return Dh.copy(t).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uh,t)}translateY(t){return this.translateOnAxis(Fh,t)}translateZ(t){return this.translateOnAxis(Oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vo.copy(t):vo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(cr,vo,this.up):hi.lookAt(vo,cr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(hi),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),ms.child=t,this.dispatchEvent(ms),ms.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pd),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,Cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Id,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new z(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Me=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ld={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,f=.005;l.inputState.pinching&&d>p+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ld)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function ql(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=vd(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ql(o,r,t+1/3),this.g=ql(o,r,t),this.b=ql(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=Wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return pe.workingToColorSpace(sn.copy(this),t),Math.round(he(sn.r*255,0,255))*65536+Math.round(he(sn.g*255,0,255))*256+Math.round(he(sn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ze){pe.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Mo);let n=kl(Ai.h,Mo.h,e),s=kl(Ai.s,Mo.s,e),r=kl(Ai.l,Mo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Vt;Vt.NAMES=Wu;var Er=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ki=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new z,ui=new z,Yl=new z,fi=new z,gs=new z,xs=new z,zh=new z,Zl=new z,Jl=new z,$l=new z,Kl=new De,jl=new De,Ql=new De,Pi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),ui.subVectors(n,e),Yl.subVectors(t,e);let o=Wn.dot(Wn),a=Wn.dot(ui),c=Wn.dot(Yl),l=ui.dot(ui),u=ui.dot(Yl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-a*u)*d,f=(o*u-a*c)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Kl.setScalar(0),jl.setScalar(0),Ql.setScalar(0),Kl.fromBufferAttribute(t,e),jl.fromBufferAttribute(t,n),Ql.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kl,r.x),o.addScaledVector(jl,r.y),o.addScaledVector(Ql,r.z),o}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),ui.subVectors(t,e),Wn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Wn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;gs.subVectors(s,n),xs.subVectors(r,n),Zl.subVectors(t,n);let c=gs.dot(Zl),l=xs.dot(Zl);if(c<=0&&l<=0)return e.copy(n);Jl.subVectors(t,s);let u=gs.dot(Jl),h=xs.dot(Jl);if(u>=0&&h<=u)return e.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),e.copy(n).addScaledVector(gs,o);$l.subVectors(t,r);let p=gs.dot($l),f=xs.dot($l);if(f>=0&&p<=f)return e.copy(r);let x=p*l-c*f;if(x<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(xs,a);let m=u*f-p*h;if(m<=0&&h-u>=0&&p-f>=0)return zh.subVectors(r,s),a=(h-u)/(h-u+(p-f)),e.copy(s).addScaledVector(zh,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(gs,o).addScaledVector(xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),So.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(t.matrixWorld),this.union(So)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),bo.subVectors(this.max,hr),_s.subVectors(t.a,hr),ys.subVectors(t.b,hr),vs.subVectors(t.c,hr),Ri.subVectors(ys,_s),Ci.subVectors(vs,ys),qi.subVectors(_s,vs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-qi.z,qi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,qi.z,0,-qi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-qi.y,qi.x,0];return!tc(e,_s,ys,vs,bo)||(e=[1,0,0,0,1,0,0,0,1],!tc(e,_s,ys,vs,bo))?!1:(Eo.crossVectors(Ri,Ci),e=[Eo.x,Eo.y,Eo.z],tc(e,_s,ys,vs,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new z,new z,new z,new z,new z,new z,new z,new z],Xn=new z,So=new vn,_s=new z,ys=new z,vs=new z,Ri=new z,Ci=new z,qi=new z,hr=new z,bo=new z,Eo=new z,Yi=new z;function tc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=t.dot(Yi),l=e.dot(Yi),u=n.dot(Yi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var He=new z,To=new wt,Nd=0,me=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?Xc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Md(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sd(t,this.array)}};var Tr=class extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wr=class extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dd=new vn,ur=new z,ec=new z,Qn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(ec)),this.expandByPoint(ur.copy(t.center).sub(ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ud=0,Nn=new le,nc=new on,Ms=new z,Tn=new vn,fr=new vn,Ye=new z,Se=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_d(t)?wr:Tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(Tn.min,fr.min),Tn.expandByPoint(Ye),Ye.addVectors(Tn.max,fr.max),Tn.expandByPoint(Ye)):(Tn.expandByPoint(fr.min),Tn.expandByPoint(fr.max))}Tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ye.fromBufferAttribute(a,l),c&&(Ms.fromBufferAttribute(t,l),Ye.add(Ms)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new me(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new z,c[I]=new z;let u=new z,h=new z,d=new z,p=new wt,f=new wt,x=new wt,m=new z,g=new z;function _(I,T,L){l[I]=l[T]=l[L]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,L),p.fromBufferAttribute(r,I),f.fromBufferAttribute(r,T),x.fromBufferAttribute(r,L),h.sub(u),d.sub(u),f.sub(p),x.sub(p);let O=1/(f.x*x.y-x.x*f.y);isFinite(O)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(O),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(O),a[I].add(m),a[T].add(m),a[L].add(m),c[I].add(g),c[T].add(g),c[L].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,T=v.length;I<T;++I){let L=v[I],O=L.start,V=L.count;for(let N=O,$=O+V;N<$;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new z,S=new z,b=new z,M=new z;function E(I){b.fromBufferAttribute(s,I),M.copy(b);let T=a[I];y.copy(T),y.sub(b.multiplyScalar(b.dot(T))).normalize(),S.crossVectors(M,T);let O=S.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,O)}for(let I=0,T=n.count;I<T;++I)l[I]&&E(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,h=new z;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,f),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),p=0,f=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*u;for(let g=0;g<u;g++)d[f++]=l[p++]}return new me(d,u,h)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ic=new z,Fd=new z,Od=new jt,wn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ic.subVectors(n,e).cross(Fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Od.getNormalMatrix(t),s=this.coplanarPoint(ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Bd=0,xi=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=Hs,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=wc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pi=new z,sc=new z,wo=new z,Ao=new z,Ar=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sc.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),Ao.copy(this.origin).sub(sc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wo),a=Ao.dot(this.direction),c=-Ao.dot(wo),l=Ao.lengthSq(),u=Math.abs(1-o*o),h,d,p,f;if(u>0)if(h=o*c-a,d=o*a-c,f=r*u,h>=0)if(d>=-f)if(d<=f){let x=1/u;h*=x,d*=x,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-f?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=f?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sc).addScaledVector(wo,d),p}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,p=t.z-o.z,f=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,v=n.z-o.z,y=Math.abs(c),S=Math.abs(l),b=Math.abs(u),M,E,I,T,L,O,V,N,$,nt,U,J;if(y>=S&&y>=b?(I=c,O=h,$=f,J=g,c>=0?(M=l,E=u,T=d,L=p,V=x,N=m,nt=_,U=v):(M=u,E=l,T=p,L=d,V=m,N=x,nt=v,U=_)):S>=b?(I=l,O=d,$=x,J=_,l>=0?(M=u,E=c,T=p,L=h,V=m,N=f,nt=v,U=g):(M=c,E=u,T=h,L=p,V=f,N=m,nt=g,U=v)):(I=u,O=p,$=m,J=v,u>=0?(M=c,E=l,T=h,L=d,V=f,N=x,nt=g,U=_):(M=l,E=c,T=d,L=h,V=x,N=f,nt=_,U=g)),I===0)return null;let k=M/I,Z=E/I,K=1/I,ut=T-k*O,ot=L-Z*O,B=V-k*$,tt=N-Z*$,dt=nt-k*J,lt=U-Z*J,mt=dt*tt-lt*B,Ft=ut*lt-ot*dt,ee=B*ot-tt*ut;if(s){if(mt<0||Ft<0||ee<0)return null}else if((mt<0||Ft<0||ee<0)&&(mt>0||Ft>0||ee>0))return null;let Ot=mt+Ft+ee;if(Ot===0)return null;let qt=K*(mt*O+Ft*$+ee*J);return(Ot>0?qt<0:qt>0)?null:this.at(qt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kh=new le,Zi=new Ar,Ro=new Qn,Hh=new z,Co=new z,Io=new z,Po=new z,rc=new z,Lo=new z,Gh=new z,No=new z,Lt=class extends on{constructor(t=new Se,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Lo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(rc.fromBufferAttribute(h,t),o?Lo.addScaledVector(rc,u):Lo.addScaledVector(rc.sub(e),u))}e.add(Lo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(Ro.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Ro,Hh)===null||Zi.origin.distanceToSquared(Hh)>(t.far-t.near)**2))&&(kh.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(kh),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=o[m.materialIndex],_=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,S=v;y<S;y+=3){let b=a.getX(y),M=a.getX(y+1),E=a.getX(y+2);s=Do(this,g,t,n,l,u,h,b,M,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Do(this,o,t,n,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=o[m.materialIndex],_=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,S=v;y<S;y+=3){let b=y,M=y+1,E=y+2;s=Do(this,g,t,n,l,u,h,b,M,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let _=m,v=m+1,y=m+2;s=Do(this,o,t,n,l,u,h,_,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function zd(i,t,e,n,s,r,o,a){let c;if(t.side===gn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ni,a),c===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(No);return l<e.near||l>e.far?null:{distance:l,point:No.clone(),object:i}}function Do(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Co),i.getVertexPosition(c,Io),i.getVertexPosition(l,Po);let u=zd(i,t,e,n,Co,Io,Po,Gh);if(u){let h=new z;Pi.getBarycoord(Gh,Co,Io,Po,h),s&&(u.uv=Pi.getInterpolatedAttribute(s,a,c,l,h,new wt)),r&&(u.uv1=Pi.getInterpolatedAttribute(r,a,c,l,h,new wt)),o&&(u.normal=Pi.getInterpolatedAttribute(o,a,c,l,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new z,materialIndex:0};Pi.getNormal(Co,Io,Po,d.normal),u.face=d,u.barycoord=h}return u}var Rr=class extends pn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Je,u=Je,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ns=class extends me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new le,Vh=new le,Uo=[],Wh=new vn,kd=new le,dr=new Lt,pr=new Qn,Li=class extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),Wh.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Wh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),pr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),Vh.multiplyMatrices(n,Ss),dr.matrixWorld=Vh,dr.raycast(t,Uo);for(let o=0,a=Uo.length;o<a;o++){let c=Uo[o];c.instanceId=r,c.object=this,e.push(c)}Uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(s*this.count),s,this.count,Ua,Bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ji=new Qn,Hd=new wt(.5,.5),Fo=new z,Ni=class{constructor(t=new wn,e=new wn,n=new wn,s=new wn,r=new wn,o=new wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],f=r[8],x=r[9],m=r[10],g=r[11],_=r[12],v=r[13],y=r[14],S=r[15];if(s[0].setComponents(l-o,p-u,g-f,S-_).normalize(),s[1].setComponents(l+o,p+u,g+f,S+_).normalize(),s[2].setComponents(l+a,p+h,g+x,S+v).normalize(),s[3].setComponents(l-a,p-h,g-x,S-v).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,p-d,g-m,S-y).normalize();else if(s[4].setComponents(l-c,p-d,g-m,S-y).normalize(),e===Dn)s[5].setComponents(l+c,p+d,g+m,S+y).normalize();else if(e===Rs)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);let e=Hd.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fo.x=s.normal.x>0?t.max.x:t.min.x,Fo.y=s.normal.y>0?t.max.y:t.min.y,Fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new le,sa=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ni),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Cr=class extends pn{constructor(t=[],e=is,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ti=class extends pn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends pn{constructor(t,e,n=qn,s,r,o,a=Je,c=Je,l,u=gi,h=1){if(u!==gi&&u!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ir=class extends _i{constructor(t,e=qn,n=is,s,r,o=Je,a=Je,c,l=gi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ge=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2));function f(x,m,g,_,v,y,S,b,M,E,I){let T=y/M,L=S/E,O=y/2,V=S/2,N=b/2,$=M+1,nt=E+1,U=0,J=0,k=new z;for(let Z=0;Z<nt;Z++){let K=Z*L-V;for(let ut=0;ut<$;ut++){let ot=ut*T-O;k[x]=ot*_,k[m]=K*v,k[g]=N,l.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[g]=b>0?1:-1,u.push(k.x,k.y,k.z),h.push(ut/M),h.push(1-Z/E),U+=1}}for(let Z=0;Z<E;Z++)for(let K=0;K<M;K++){let ut=d+K+$*Z,ot=d+K+$*(Z+1),B=d+(K+1)+$*(Z+1),tt=d+(K+1)+$*Z;c.push(ut,ot,tt),c.push(ot,B,tt),J+=6}a.addGroup(p,J,I),p+=J,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yi=class i extends Se{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,d=e,p=2*h+d,f=n*2+r,x=s+1,m=new z,g=new z;for(let _=0;_<=f;_++){let v=0,y=0,S=0,b=0;if(_<=n){let I=_/n,T=I*Math.PI/2;y=-u-t*Math.cos(T),S=t*Math.sin(T),b=-t*Math.cos(T),v=I*h}else if(_<=n+r){let I=(_-n)/r;y=-u+I*e,S=t,b=0,v=h+I*d}else{let I=(_-n-r)/n,T=I*Math.PI/2;y=u+t*Math.sin(T),S=t*Math.cos(T),b=t*Math.sin(T),v=h+d+I*h}let M=Math.max(0,Math.min(1,v/p)),E=0;_===0?E=.5/s:_===f&&(E=-.5/s);for(let I=0;I<=s;I++){let T=I/s,L=T*Math.PI*2,O=Math.sin(L),V=Math.cos(L);g.x=-S*V,g.y=y,g.z=S*O,a.push(g.x,g.y,g.z),m.set(-S*V,b,S*O),m.normalize(),c.push(m.x,m.y,m.z),l.push(T+E,M)}if(_>0){let I=(_-1)*x;for(let T=0;T<s;T++){let L=I+T,O=I+T+1,V=_*x+T,N=_*x+T+1;o.push(L,O,V),o.push(O,N,V)}}}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ds=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new z,u=new wt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let p=n+h/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_e=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],f=0,x=[],m=n/2,g=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(p,2));function _(){let y=new z,S=new z,b=0,M=(e-t)/n;for(let E=0;E<=r;E++){let I=[],T=E/r,L=T*(e-t)+t;for(let O=0;O<=s;O++){let V=O/s,N=V*c+a,$=Math.sin(N),nt=Math.cos(N);S.x=L*$,S.y=-T*n+m,S.z=L*nt,h.push(S.x,S.y,S.z),y.set($,M,nt).normalize(),d.push(y.x,y.y,y.z),p.push(V,1-T),I.push(f++)}x.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){let T=x[I][E],L=x[I+1][E],O=x[I+1][E+1],V=x[I][E+1];(t>0||I!==0)&&(u.push(T,L,V),b+=3),(e>0||I!==r-1)&&(u.push(L,O,V),b+=3)}l.addGroup(g,b,0),g+=b}function v(y){let S=f,b=new wt,M=new z,E=0,I=y===!0?t:e,T=y===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*T,0),d.push(0,T,0),p.push(.5,.5),f++;let L=f;for(let O=0;O<=s;O++){let N=O/s*c+a,$=Math.cos(N),nt=Math.sin(N);M.x=I*nt,M.y=m*T,M.z=I*$,h.push(M.x,M.y,M.z),d.push(0,T,0),b.x=$*.5+.5,b.y=nt*.5*T+.5,p.push(b.x,b.y),f++}for(let O=0;O<s;O++){let V=S+O,N=L+O;y===!0?u.push(N,N+1,V):u.push(N+1,N,V),E+=3}l.addGroup(g,E,y===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},On=class i extends _e{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new z,y=new z,S=new z;for(let b=0;b<e.length;b+=3)p(e[b+0],v),p(e[b+1],y),p(e[b+2],S),c(v,y,S,_)}function c(_,v,y,S){let b=S+1,M=[];for(let E=0;E<=b;E++){M[E]=[];let I=_.clone().lerp(y,E/b),T=v.clone().lerp(y,E/b),L=b-E;for(let O=0;O<=L;O++)O===0&&E===b?M[E][O]=I:M[E][O]=I.clone().lerp(T,O/L)}for(let E=0;E<b;E++)for(let I=0;I<2*(b-E)-1;I++){let T=Math.floor(I/2);I%2===0?(d(M[E][T+1]),d(M[E+1][T]),d(M[E][T])):(d(M[E][T+1]),d(M[E+1][T+1]),d(M[E+1][T]))}}function l(_){let v=new z;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function u(){let _=new z;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let y=m(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;o.push(y,1-S)}f(),h()}function h(){for(let _=0;_<o.length;_+=6){let v=o[_+0],y=o[_+2],S=o[_+4],b=Math.max(v,y,S),M=Math.min(v,y,S);b>.9&&M<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,v){let y=_*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function f(){let _=new z,v=new z,y=new z,S=new z,b=new wt,M=new wt,E=new wt;for(let I=0,T=0;I<r.length;I+=9,T+=6){_.set(r[I+0],r[I+1],r[I+2]),v.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),b.set(o[T+0],o[T+1]),M.set(o[T+2],o[T+3]),E.set(o[T+4],o[T+5]),S.copy(_).add(v).add(y).divideScalar(3);let L=m(S);x(b,T+0,_,L),x(M,T+2,v,L),x(E,T+4,y,L)}}function x(_,v,y,S){S<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new wt:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,c=new le;for(let p=0;p<=t;p++){let f=p/t;s[p]=this.getTangentAt(f,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(he(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(he(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Us=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*u-p*h+this.aX,l=d*h+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oa=class extends Us{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var qh=new z,Yh=new z,oc=new qc,ac=new qc,lc=new qc,Di=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Yh.subVectors(s[0],s[1]).add(s[0]),l=Yh);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(qh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),oc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,f,x,m),ac.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,f,x,m),lc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,f,x,m)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),ac.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),lc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(oc.calc(c),ac.calc(c),lc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Gd(i,t){let e=1-i;return e*e*t}function Vd(i,t){return 2*(1-i)*i*t}function Wd(i,t){return i*i*t}function xr(i,t,e,n){return Gd(i,t)+Vd(i,e)+Wd(i,n)}function Xd(i,t){let e=1-i;return e*e*e*t}function qd(i,t){let e=1-i;return 3*e*e*i*t}function Yd(i,t){return 3*(1-i)*i*i*t}function Zd(i,t){return i*i*i*t}function _r(i,t,e,n,s){return Xd(i,t)+qd(i,e)+Yd(i,n)+Zd(i,s)}var Lr=class extends Rn{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends Rn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y),_r(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nr=class extends Rn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Rn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends Rn{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ur=class extends Rn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y),xr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Zh(a,c.x,l.x,u.x,h.x),Zh(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},ca=Object.freeze({__proto__:null,ArcCurve:oa,CatmullRomCurve3:Di,CubicBezierCurve:Lr,CubicBezierCurve3:aa,EllipseCurve:Us,LineCurve:Nr,LineCurve3:la,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:Ur,SplineCurve:Fr}),ha=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ca[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Or=class extends ha{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Nr(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Dr(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Lr(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Fr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Us(t,e,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},an=class extends Or{constructor(t){super(t),this.uuid=Ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Or().fromJSON(s))}return this}};function Jd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=tp(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let u=a,h=c;for(let d=e;d<s;d+=e){let p=i[d],f=i[d+1];p<a&&(a=p),f<c&&(c=f),p>u&&(u=p),f>h&&(h=f)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Br(r,o,e,a,c,l,0),o}function Xu(i,t,e,n,s){let r;if(s===up(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Jh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Jh(o/n|0,i[o],i[o+1],r);return r&&Fs(r,r.next)&&(kr(r),r=r.next),r}function ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fs(e,e.next)||Be(e.prev,e,e.next)===0)){if(kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Br(i,t,e,n,s,r,o){if(!i)return;!o&&r&&rp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Kd(i,n,s,r):$d(i)){t.push(c.i,i.i,l.i),kr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=jd(ji(i),t),Br(i,t,e,n,s,r,2)):o===2&&Qd(i,t,e,n,s,r):Br(ji(i),t,e,n,s,r,1);break}}}function $d(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),f=n.next;for(;f!==t;){if(f.x>=u&&f.x<=d&&f.y>=h&&f.y<=p&&mr(s,a,r,c,o,l,f.x,f.y)&&Be(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Kd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Be(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,c,l),f=Math.min(u,h,d),x=Math.max(a,c,l),m=Math.max(u,h,d),g=pc(p,f,t,e,n),_=pc(x,m,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=f&&v.y<=m&&v!==s&&v!==o&&mr(a,u,c,h,l,d,v.x,v.y)&&Be(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=x&&y.y>=f&&y.y<=m&&y!==s&&y!==o&&mr(a,u,c,h,l,d,y.x,y.y)&&Be(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=p&&v.x<=x&&v.y>=f&&v.y<=m&&v!==s&&v!==o&&mr(a,u,c,h,l,d,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=x&&y.y>=f&&y.y<=m&&y!==s&&y!==o&&mr(a,u,c,h,l,d,y.x,y.y)&&Be(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function jd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Fs(n,s)&&Yu(n,e,e.next,s)&&zr(n,s)&&zr(s,n)&&(t.push(n.i,e.i,s.i),kr(e),kr(e.next),e=i=s),e=e.next}while(e!==i);return ji(e)}function Qd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lp(o,a)){let c=Zu(o,a);o=ji(o,o.next),c=ji(c,c.next),Br(o,t,e,n,s,r,0),Br(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function tp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Xu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ap(l))}s.sort(ep);for(let r=0;r<s.length;r++)e=np(s[r],e);return e}function ep(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function np(i,t){let e=ip(i,t);if(!e)return t;let n=Zu(e,i);return ji(n,n.next),ji(e,e.next)}function ip(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Fs(i,e))return e;do{if(Fs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&qu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);zr(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&sp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function sp(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function rp(i,t,e,n){let s=i;do s.z===0&&(s.z=pc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,op(s)}function op(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function pc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ap(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function mr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&qu(i,t,e,n,s,r,o,a)}function lp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cp(i,t)&&(zr(i,t)&&zr(t,i)&&hp(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||Fs(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fs(i,t){return i.x===t.x&&i.y===t.y}function Yu(i,t,e,n){let s=Bo(Be(i,t,e)),r=Bo(Be(i,t,n)),o=Bo(Be(e,n,i)),a=Bo(Be(e,n,t));return!!(s!==r&&o!==a||s===0&&Oo(i,e,t)||r===0&&Oo(i,n,t)||o===0&&Oo(e,i,n)||a===0&&Oo(e,t,n))}function Oo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bo(i){return i>0?1:i<0?-1:0}function cp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zr(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function hp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zu(i,t){let e=mc(i.i,i.x,i.y),n=mc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jh(i,t,e,n){let s=mc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function up(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gc=class{static triangulate(t,e,n=2){return Jd(t,e,n)}},$i=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];$h(t),Kh(n,t);let o=t.length;e.forEach($h);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Kh(n,e[c]);let a=gc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function $h(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var mn=class i extends Se{constructor(t=new an([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:fp,v,y=!1,S,b,M,E;if(g){v=g.getSpacedPoints(u),y=!0,d=!1;let ft=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(u,ft),b=new z,M=new z,E=new z}d||(m=0,p=0,f=0,x=0);let I=a.extractPoints(l),T=I.shape,L=I.holes;if(!$i.isClockWise(T)){T=T.reverse();for(let ft=0,Mt=L.length;ft<Mt;ft++){let xt=L[ft];$i.isClockWise(xt)&&(L[ft]=xt.reverse())}}function V(ft){let xt=10000000000000001e-36,Pt=ft[0];for(let St=1;St<=ft.length;St++){let Qt=St%ft.length,Gt=ft[Qt],re=Gt.x-Pt.x,se=Gt.y-Pt.y,ce=re*re+se*se,Y=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Pt.x),Math.abs(Pt.y)),Ue=xt*Y*Y;if(ce<=Ue){ft.splice(Qt,1),St--;continue}Pt=Gt}}V(T),L.forEach(V);let N=L.length,$=T;for(let ft=0;ft<N;ft++){let Mt=L[ft];T=T.concat(Mt)}function nt(ft,Mt,xt){return Mt||Kt("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(Mt,xt)}let U=T.length;function J(ft,Mt,xt){let Pt,St,Qt,Gt=ft.x-Mt.x,re=ft.y-Mt.y,se=xt.x-ft.x,ce=xt.y-ft.y,Y=Gt*Gt+re*re,Ue=Gt*ce-re*se;if(Math.abs(Ue)>Number.EPSILON){let ie=Math.sqrt(Y),ue=Math.sqrt(se*se+ce*ce),Rt=Mt.x-re/ie,Te=Mt.y+Gt/ie,Xt=xt.x-ce/ue,$t=xt.y+se/ue,D=((Xt-Rt)*ce-($t-Te)*se)/(Gt*ce-re*se);Pt=Rt+Gt*D-ft.x,St=Te+re*D-ft.y;let w=Pt*Pt+St*St;if(w<=2)return new wt(Pt,St);Qt=Math.sqrt(w/2)}else{let ie=!1;Gt>Number.EPSILON?se>Number.EPSILON&&(ie=!0):Gt<-Number.EPSILON?se<-Number.EPSILON&&(ie=!0):Math.sign(re)===Math.sign(ce)&&(ie=!0),ie?(Pt=-re,St=Gt,Qt=Math.sqrt(Y)):(Pt=Gt,St=re,Qt=Math.sqrt(Y/2))}return new wt(Pt/Qt,St/Qt)}let k=[];for(let ft=0,Mt=$.length,xt=Mt-1,Pt=ft+1;ft<Mt;ft++,xt++,Pt++)xt===Mt&&(xt=0),Pt===Mt&&(Pt=0),k[ft]=J($[ft],$[xt],$[Pt]);let Z=[],K,ut=k.concat();for(let ft=0,Mt=N;ft<Mt;ft++){let xt=L[ft];K=[];for(let Pt=0,St=xt.length,Qt=St-1,Gt=Pt+1;Pt<St;Pt++,Qt++,Gt++)Qt===St&&(Qt=0),Gt===St&&(Gt=0),K[Pt]=J(xt[Pt],xt[Qt],xt[Gt]);Z.push(K),ut=ut.concat(K)}let ot;if(m===0)ot=$i.triangulateShape($,L);else{let ft=[],Mt=[];for(let xt=0;xt<m;xt++){let Pt=xt/m,St=p*Math.cos(Pt*Math.PI/2),Qt=f*Math.sin(Pt*Math.PI/2)+x;for(let Gt=0,re=$.length;Gt<re;Gt++){let se=nt($[Gt],k[Gt],Qt);Ft(se.x,se.y,-St),Pt===0&&ft.push(se)}for(let Gt=0,re=N;Gt<re;Gt++){let se=L[Gt];K=Z[Gt];let ce=[];for(let Y=0,Ue=se.length;Y<Ue;Y++){let ie=nt(se[Y],K[Y],Qt);Ft(ie.x,ie.y,-St),Pt===0&&ce.push(ie)}Pt===0&&Mt.push(ce)}}ot=$i.triangulateShape(ft,Mt)}let B=ot.length,tt=f+x;for(let ft=0;ft<U;ft++){let Mt=d?nt(T[ft],ut[ft],tt):T[ft];y?(M.copy(S.normals[0]).multiplyScalar(Mt.x),b.copy(S.binormals[0]).multiplyScalar(Mt.y),E.copy(v[0]).add(M).add(b),Ft(E.x,E.y,E.z)):Ft(Mt.x,Mt.y,0)}for(let ft=1;ft<=u;ft++)for(let Mt=0;Mt<U;Mt++){let xt=d?nt(T[Mt],ut[Mt],tt):T[Mt];y?(M.copy(S.normals[ft]).multiplyScalar(xt.x),b.copy(S.binormals[ft]).multiplyScalar(xt.y),E.copy(v[ft]).add(M).add(b),Ft(E.x,E.y,E.z)):Ft(xt.x,xt.y,h/u*ft)}for(let ft=m-1;ft>=0;ft--){let Mt=ft/m,xt=p*Math.cos(Mt*Math.PI/2),Pt=f*Math.sin(Mt*Math.PI/2)+x;for(let St=0,Qt=$.length;St<Qt;St++){let Gt=nt($[St],k[St],Pt);Ft(Gt.x,Gt.y,h+xt)}for(let St=0,Qt=L.length;St<Qt;St++){let Gt=L[St];K=Z[St];for(let re=0,se=Gt.length;re<se;re++){let ce=nt(Gt[re],K[re],Pt);y?Ft(ce.x,ce.y+v[u-1].y,v[u-1].x+xt):Ft(ce.x,ce.y,h+xt)}}}dt(),lt();function dt(){let ft=s.length/3;if(d){let Mt=0,xt=U*Mt;for(let Pt=0;Pt<B;Pt++){let St=ot[Pt];ee(St[2]+xt,St[1]+xt,St[0]+xt)}Mt=u+m*2,xt=U*Mt;for(let Pt=0;Pt<B;Pt++){let St=ot[Pt];ee(St[0]+xt,St[1]+xt,St[2]+xt)}}else{for(let Mt=0;Mt<B;Mt++){let xt=ot[Mt];ee(xt[2],xt[1],xt[0])}for(let Mt=0;Mt<B;Mt++){let xt=ot[Mt];ee(xt[0]+U*u,xt[1]+U*u,xt[2]+U*u)}}n.addGroup(ft,s.length/3-ft,0)}function lt(){let ft=s.length/3,Mt=0;mt($,Mt),Mt+=$.length;for(let xt=0,Pt=L.length;xt<Pt;xt++){let St=L[xt];mt(St,Mt),Mt+=St.length}n.addGroup(ft,s.length/3-ft,1)}function mt(ft,Mt){let xt=ft.length;for(;--xt>=0;){let Pt=xt,St=xt-1;St<0&&(St=ft.length-1);for(let Qt=0,Gt=u+m*2;Qt<Gt;Qt++){let re=U*Qt,se=U*(Qt+1),ce=Mt+Pt+re,Y=Mt+St+re,Ue=Mt+St+se,ie=Mt+Pt+se;Ot(ce,Y,Ue,ie)}}}function Ft(ft,Mt,xt){c.push(ft),c.push(Mt),c.push(xt)}function ee(ft,Mt,xt){qt(ft),qt(Mt),qt(xt);let Pt=s.length/3,St=_.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);Jt(St[0]),Jt(St[1]),Jt(St[2])}function Ot(ft,Mt,xt,Pt){qt(ft),qt(Mt),qt(Pt),qt(Mt),qt(xt),qt(Pt);let St=s.length/3,Qt=_.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);Jt(Qt[0]),Jt(Qt[1]),Jt(Qt[3]),Jt(Qt[1]),Jt(Qt[2]),Jt(Qt[3])}function qt(ft){s.push(c[ft*3+0]),s.push(c[ft*3+1]),s.push(c[ft*3+2])}function Jt(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ca[s.type]().fromJSON(s)),new i(n,t.options)}},fp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new wt(r,o),new wt(a,c),new wt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],p=t[s*3+1],f=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new wt(o,1-c),new wt(l,1-h),new wt(d,1-f),new wt(x,1-g)]:[new wt(a,1-c),new wt(u,1-h),new wt(p,1-f),new wt(m,1-g)]}};function dp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Mn=class i extends ra{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Cn=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,p=[],f=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*d-o;for(let v=0;v<l;v++){let y=v*h-r;f.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let v=_+l*g,y=_+l*(g+1),S=_+1+l*(g+1),b=_+1+l*g;p.push(v,y,b),p.push(y,S,b)}this.setIndex(p),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Os=class i extends Se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=t,d=(e-t)/s,p=new z,f=new wt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;p.x=h*Math.cos(g),p.y=h*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,u.push(f.x,f.y)}h+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,v=_,y=_+n+1,S=_+n+2,b=_+1;a.push(v,y,b),a.push(y,S,b)}}this.setIndex(a),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ze=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new z,d=new z,p=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],v=g/n,y=o+v*a,S=t*Math.cos(y),b=Math.sqrt(t*t-S*S),M=0;g===0&&o===0?M=.5/e:g===n&&c===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let I=E/e,T=s+I*r;h.x=-b*Math.cos(T),h.y=S,h.z=b*Math.sin(T),f.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(I+M,1-v),_.push(l++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let v=u[g][_+1],y=u[g][_],S=u[g+1][_],b=u[g+1][_+1];(g!==0||o>0)&&p.push(v,y,b),(g!==n-1||c<Math.PI)&&p.push(y,S,b)}this.setIndex(p),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bs=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new z,p=new z,f=new z;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(_),p.y=(t+e*Math.cos(m))*Math.sin(_),p.z=e*Math.sin(m),l.push(p.x,p.y,p.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),f.subVectors(p,d).normalize(),u.push(f.x,f.y,f.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,v=(s+1)*(x-1)+m,y=(s+1)*x+m;c.push(g,_,y),c.push(_,v,y)}this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Hr=class i extends Se{constructor(t=new Ur(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,c=new z,l=new wt,u=new z,h=[],d=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(p,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),_(),g()}function m(v){u=t.getPointAt(v/e,u);let y=o.normals[v],S=o.binormals[v];for(let b=0;b<=s;b++){let M=b/s*Math.PI*2,E=Math.sin(M),I=-Math.cos(M);c.x=I*y.x+E*S.x,c.y=I*y.y+E*S.y,c.z=I*y.z+E*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let S=(s+1)*(v-1)+(y-1),b=(s+1)*v+(y-1),M=(s+1)*v+y,E=(s+1)*(v-1)+y;f.push(S,b,E),f.push(b,M,E)}}function _(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)l.x=v/e,l.y=y/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(jh(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(jh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function jh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Ju={clone:rs,merge:ln},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ua=class extends ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ye=class extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Gr=class extends xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fa=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},da=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ui=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pa=class extends Ui{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fc:r=t,a=2*e-n;break;case dc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fc:o=t,c=2*n-e;break;case dc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),x=f*f,m=x*f,g=-d*m+2*d*x-d*f,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*f+1,v=(-1-p)*m+(1.5+p)*x+.5*f,y=p*m-p*x;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+_*o[l+S]+v*o[c+S]+y*o[h+S];return r}},ma=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},ga=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xa=class extends Ui{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let f=(n-e)/(s-e),x=1-f;for(let m=0;m!==a;++m)r[m]=o[l+m]*x+o[c+m]*f;return r}let d=a*2,p=t-1;for(let f=0;f!==a;++f){let x=o[l+f],m=o[c+f],g=p*d+f*2,_=h[g],v=h[g+1],y=t*d+f*2,S=u[y],b=u[y+1],M=_p(n,e,_,S,s);r[f]=$u(M,x,v,b,m)}return r}};function $u(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _p(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=$u(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=xp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zo(t.settings)&&(n.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case yr:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Go:e=this.InterpolantFactoryMethodSmooth;break;case hc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Go;case this.InterpolantFactoryMethodBezier:return hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zo(this.settings)&&(Qh(this.settings.inTangents,t),Qh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zo(this.settings)&&(tu(this.settings.inTangents,t),tu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Kt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Kt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&yd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Kt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Go,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,d=h-n,p=h+n;for(let f=0;f!==n;++f){let x=e[h+f];if(x!==e[d+f]||x!==e[p+f]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function tu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Qo;var Fi=class extends In{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=yr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};_a.prototype.ValueTypeName="color";var ya=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};ya.prototype.ValueTypeName="number";var va=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Un.slerpFlat(r,0,o,l-a,o,l,c);return r}},Vr=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends In{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=yr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="vector";var Sa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],f=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ku=new Sa,ba=class{constructor(t){this.manager=t!==void 0?t:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qi=class extends Wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},cc=new le,eu=new z,nu=new z,Ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(eu),nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(cc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Rs||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ko=new z,Ho=new Un,$n=new z,Xr=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ko,Ho,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,$n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ko,Ho,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,$n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ii=new z,iu=new wt,su=new wt,je=class extends Xr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,iu,su),e.subVectors(su,iu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qr=class extends Xr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xc=class extends Ea{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new xc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Es=-90,Ts=1,zs=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Es,Ts,t,e);s.layers=this.layers,this.add(s);let r=new je(Es,Ts,t,e);r.layers=this.layers,this.add(r);let o=new je(Es,Ts,t,e);o.layers=this.layers,this.add(o);let a=new je(Es,Ts,t,e);a.layers=this.layers,this.add(a);let c=new je(Es,Ts,t,e);c.layers=this.layers,this.add(c);let l=new je(Es,Ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ta=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",yp=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",vp="[^"+Zc.replace("\\.","")+"]",Mp=/((?:WC+[\/:])*)/.source.replace("WC",Jc),Sp=/(WCOD+)?/.source.replace("WCOD",vp),bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),Ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Tp=new RegExp("^"+Mp+Sp+bp+Ep+"$"),wp=["material","materials","bones","map"],_c=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yp,"")}static parseTrackName(t){let e=Tp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=_c;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dy=new Float32Array(1);var ru=new le,Yr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ar(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ru.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ru),this}intersectObject(t,e=!0,n=[]){return yc(t,this,n,e),n.sort(ou),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yc(t[s],this,n,e);return n.sort(ou),n}};function ou(i,t){return i.distance-t.distance}function yc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)yc(r[o],t,e,!0)}}var Zr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Yt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var eh=class eh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};eh.prototype.isMatrix2=!0;var vc=eh;function $c(i,t,e,n){let s=Ap(n);switch(e){case Bc:return i*t;case Ua:return i*t/s.components*s.byteLength;case Fa:return i*t/s.components*s.byteLength;case zi:return i*t*2/s.components*s.byteLength;case Oa:return i*t*2/s.components*s.byteLength;case zc:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case Ba:return i*t*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:case Ga:return Math.max(i,16)*Math.max(t,8)/4;case za:case Ha:return Math.max(i,8)*Math.max(t,8)/2;case Va:case Wa:case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:case eo:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cl:case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case no:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ap(i){switch(i){case Sn:case Dc:return{byteLength:1,components:1};case Vs:case Uc:case Yn:return{byteLength:2,components:1};case Na:case Da:return{byteLength:2,components:4};case qn:case La:case Bn:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Up(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<h.length;p++){let f=h[d],x=h[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,f=h.length;p<f;p++){let x=h[p];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r0=`#define PI 3.141592653589793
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
} // validated`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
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
#endif`,N0=`uniform sampler2D dfgLUT;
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
}`,D0=`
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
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
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vm=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform float backgroundBlurriness;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Gm=`#if DEPTH_PACKING == 3200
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
}`,Vm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,ng=`#define NORMAL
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
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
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
}`,rg=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,lg=`#define TOON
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
}`,cg=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:Bp,alphamap_pars_fragment:zp,alphatest_fragment:kp,alphatest_pars_fragment:Hp,aomap_fragment:Gp,aomap_pars_fragment:Vp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:t0,color_fragment:e0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:s0,common:r0,defaultnormal_vertex:o0,displacementmap_pars_vertex:a0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:h0,colorspace_fragment:u0,colorspace_pars_fragment:f0,envmap_fragment:d0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:A0,envmap_vertex:x0,fog_vertex:_0,fog_pars_vertex:y0,fog_fragment:v0,fog_pars_fragment:M0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:b0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:T0,lights_pars_begin:w0,lights_toon_fragment:R0,lights_toon_pars_fragment:C0,lights_phong_fragment:I0,lights_phong_pars_fragment:P0,lights_physical_fragment:L0,lights_physical_pars_fragment:N0,lights_fragment_begin:D0,lights_fragment_maps:U0,lights_fragment_end:F0,lightprobes_pars_fragment:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:H0,map_fragment:G0,map_pars_fragment:V0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:$0,morphtarget_pars_vertex:K0,morphtarget_vertex:j0,normal_fragment_begin:Q0,normal_fragment_maps:tm,normal_pars_fragment:em,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:am,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:fm,dithering_fragment:dm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:_m,shadowmap_vertex:ym,shadowmask_pars_fragment:vm,skinbase_vertex:Mm,skinning_pars_vertex:Sm,skinning_vertex:bm,skinnormal_vertex:Em,specularmap_fragment:Tm,specularmap_pars_fragment:wm,tonemapping_fragment:Am,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Im,uv_pars_fragment:Pm,uv_pars_vertex:Lm,uv_vertex:Nm,worldpos_vertex:Dm,background_vert:Um,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:km,depth_vert:Hm,depth_frag:Gm,distance_vert:Vm,distance_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:$m,meshlambert_vert:Km,meshlambert_frag:jm,meshmatcap_vert:Qm,meshmatcap_frag:tg,meshnormal_vert:eg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:rg,meshphysical_frag:og,meshtoon_vert:ag,meshtoon_frag:lg,points_vert:cg,points_frag:hg,shadow_vert:ug,shadow_frag:fg,sprite_vert:dg,sprite_frag:pg},Nt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ri={basic:{uniforms:ln([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:ln([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:ln([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:ln([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:ln([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:ln([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:ln([Nt.points,Nt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:ln([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:ln([Nt.common,Nt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:ln([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:ln([Nt.sprite,Nt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:ln([Nt.common,Nt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:ln([Nt.lights,Nt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};ri.physical={uniforms:ln([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var ml={r:0,b:0,g:0},mg=new le,Mf=new jt;Mf.set(-1,0,0,0,1,0,0,0,1);function gg(i,t,e,n,s,r){let o=new Vt(0),a=s===!0?0:1,c,l,u=null,h=0,d=null;function p(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let y=_.backgroundBlurriness>0;v=t.get(v,y)}return v}function f(_){let v=!1,y=p(_);y===null?m(o,a):y&&y.isColor&&(m(y,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let y=p(v);y&&y.isCubeTexture?(l===void 0&&(l=new Lt(new Ge(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:rs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Mf),l.material.toneMapped=pe.getTransfer(y.colorSpace)!==we,(u!==y||h!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Lt(new Cn(2,2),new ei({name:"BackgroundMaterial",uniforms:rs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=pe.getTransfer(y.colorSpace)!==we,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,v){_.getRGB(ml,Yc(i)),e.buffers.color.setClear(ml.r,ml.g,ml.b,v,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:f,addToRenderList:x,dispose:g}}function xg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,O,V,N,$){let nt=!1,U=h(L,N,V,O);r!==U&&(r=U,l(r.object)),nt=p(L,N,V,$),nt&&f(L,N,V,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,y(L,O,V,N),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,O,V,N){let $=N.wireframe===!0,nt=n[O.id];nt===void 0&&(nt={},n[O.id]=nt);let U=L.isInstancedMesh===!0?L.id:0,J=nt[U];J===void 0&&(J={},nt[U]=J);let k=J[V.id];k===void 0&&(k={},J[V.id]=k);let Z=k[$];return Z===void 0&&(Z=d(c()),k[$]=Z),Z}function d(L){let O=[],V=[],N=[];for(let $=0;$<e;$++)O[$]=0,V[$]=0,N[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:N,object:L,attributes:{},index:null}}function p(L,O,V,N){let $=r.attributes,nt=O.attributes,U=0,J=V.getAttributes();for(let k in J)if(J[k].location>=0){let K=$[k],ut=nt[k];if(ut===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(ut=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(ut=L.instanceColor)),K===void 0||K.attribute!==ut||ut&&K.data!==ut.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function f(L,O,V,N){let $={},nt=O.attributes,U=0,J=V.getAttributes();for(let k in J)if(J[k].location>=0){let K=nt[k];K===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));let ut={};ut.attribute=K,K&&K.data&&(ut.data=K.data),$[k]=ut,U++}r.attributes=$,r.attributesNum=U,r.index=N}function x(){let L=r.newAttributes;for(let O=0,V=L.length;O<V;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){let V=r.newAttributes,N=r.enabledAttributes,$=r.attributeDivisors;V[L]=1,N[L]===0&&(i.enableVertexAttribArray(L),N[L]=1),$[L]!==O&&(i.vertexAttribDivisor(L,O),$[L]=O)}function _(){let L=r.newAttributes,O=r.enabledAttributes;for(let V=0,N=O.length;V<N;V++)O[V]!==L[V]&&(i.disableVertexAttribArray(V),O[V]=0)}function v(L,O,V,N,$,nt,U){U===!0?i.vertexAttribIPointer(L,O,V,$,nt):i.vertexAttribPointer(L,O,V,N,$,nt)}function y(L,O,V,N){x();let $=N.attributes,nt=V.getAttributes(),U=O.defaultAttributeValues;for(let J in nt){let k=nt[J];if(k.location>=0){let Z=$[J];if(Z===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let K=Z.normalized,ut=Z.itemSize,ot=t.get(Z);if(ot===void 0)continue;let B=ot.buffer,tt=ot.type,dt=ot.bytesPerElement,lt=tt===i.INT||tt===i.UNSIGNED_INT||Z.gpuType===La;if(Z.isInterleavedBufferAttribute){let mt=Z.data,Ft=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ee=Z.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Ot=0;Ot<k.locationSize;Ot++)g(k.location+Ot,mt.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ot=0;Ot<k.locationSize;Ot++)m(k.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Ot=0;Ot<k.locationSize;Ot++)v(k.location+Ot,ut/k.locationSize,tt,K,Ft*dt,(ee+ut/k.locationSize*Ot)*dt,lt)}else{if(Z.isInstancedBufferAttribute){for(let mt=0;mt<k.locationSize;mt++)g(k.location+mt,Z.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let mt=0;mt<k.locationSize;mt++)m(k.location+mt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let mt=0;mt<k.locationSize;mt++)v(k.location+mt,ut/k.locationSize,tt,K,ut*dt,ut/k.locationSize*mt*dt,lt)}}else if(U!==void 0){let K=U[J];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(k.location,K);break;case 3:i.vertexAttrib3fv(k.location,K);break;case 4:i.vertexAttrib4fv(k.location,K);break;default:i.vertexAttrib1fv(k.location,K)}}}}_()}function S(){I();for(let L in n){let O=n[L];for(let V in O){let N=O[V];for(let $ in N){let nt=N[$];for(let U in nt)u(nt[U].object),delete nt[U];delete N[$]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let V in O){let N=O[V];for(let $ in N){let nt=N[$];for(let U in nt)u(nt[U].object),delete nt[U];delete N[$]}}delete n[L.id]}function M(L){for(let O in n){let V=n[O];for(let N in V){let $=V[N];if($[L.id]===void 0)continue;let nt=$[L.id];for(let U in nt)u(nt[U].object),delete nt[U];delete $[L.id]}}}function E(L){for(let O in n){let V=n[O],N=L.isInstancedMesh===!0?L.id:0,$=V[N];if($!==void 0){for(let nt in $){let U=$[nt];for(let J in U)u(U[J].object),delete U[J];delete $[nt]}delete V[N],Object.keys(V).length===0&&delete n[O]}}}function I(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function _g(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Zn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let E=M===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Sn&&M!==Bn&&!E&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(Yt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,maxSamples:S,samples:b}}function vg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wn,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let f=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||f===null||f.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,v=_*4,y=g.clippingState||null;c.value=y,y=u(f,d,v,p);for(let S=0;S!==v;++S)y[S]=e[S];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,f){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,f!==!0||m===null){let g=p+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,y=p;v!==x;++v,y+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var oo=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ge(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:ts});r.uniforms.tEquirect.value=e;let o=new Lt(s,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=dn),new zs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ju=256,Mg=3,Sg=20,Sf=256,bf=16,bg=3,Eg=new z,Tg=new Vt,xl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zs(1,10,null),this._boxMesh=new Lt(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Eg}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,f=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Tg));let m=new zs(n,s,u);return m.position.copy(a),m.update(c,t),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=f,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ju,Vu(t))}_fromTexture(t,e){t.mapping===is||t.mapping===Gs?this._setSize(t.image.length===0?ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qu(t,!1,!1),n=Math.log2(t)-Mg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===is||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wg(),this._integrationMaterial=Ag());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/bf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-bg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Sf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Qu(i,t,e){return new oo(i,{minFilter:vi,generateMipmaps:t,type:Yn,colorSpace:vr,depthBuffer:e})}function ao(i,t,e){return new ei({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:gn,blending:ts,depthTest:!1,depthWrite:!1})}function wg(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sf}u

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
	`)}function Ag(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bf}},`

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
	`)}function Rg(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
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
	`)}function tf(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ef(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ca||p===Ia)if(t.has(d)){let f=t.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new oo(f.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Ca||p===Ia,x=p===is||p===Gs;if(f||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new xl(i)),m=f?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return f&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new xl(i)),m=f?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,p){return p===Ca?d.mapping=is:p===Ia&&(d.mapping=Gs),d}function c(d){let p=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&p++;return p===f}function l(d){let p=d.target;p.removeEventListener("dispose",l);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Ig(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gr("WebGLRenderer: "+n+" extension not supported."),s}}}function Pg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){c(f.target)}function c(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(f){let x=f.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function h(f){let x=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?wr:Tr,y=new v(Math.ceil(_/3)*6,1),S=y.array;if(x!==null){let M=x.array;g=x.version;for(let E=0,I=0;E<_;E+=3){let T=M[E+0],L=M[E+1],O=M[E+2];S[I++]=T,S[I++]=L,S[I++]=L,S[I++]=O,S[I++]=O,S[I++]=T}}else{g=m.version;for(let M=0,E=0;M<_;M+=3){let I=M+0,T=M+1,L=M+2;S[E++]=I,S[E++]=T,S[E++]=T,S[E++]=L,S[E++]=L,S[E++]=I}}y.version=g;let b=r.get(f);b&&t.remove(b),r.set(f,y)}function d(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&h(f)}else h(f);return r.get(f)}function p(){for(let f in s){let x=s[f].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:d,dispose:p}}function Lg(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function l(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*o,p),e.update(d,n,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dg(i,t,e){let n=new WeakMap,s=new De;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let I=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;p===!0&&(v=1),f===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*S*4*h),M=new br(b,y,S,h);M.type=Bn,M.needsUpdate=!0;let E=v*4;for(let T=0;T<h;T++){let L=m[T],O=g[T],V=_[T],N=y*S*4*T;for(let $=0;$<L.count;$++){let nt=$*E;p===!0&&(s.fromBufferAttribute(L,$),b[N+nt+0]=s.x,b[N+nt+1]=s.y,b[N+nt+2]=s.z,b[N+nt+3]=0),f===!0&&(s.fromBufferAttribute(O,$),b[N+nt+4]=s.x,b[N+nt+5]=s.y,b[N+nt+6]=s.z,b[N+nt+7]=0),x===!0&&(s.fromBufferAttribute(V,$),b[N+nt+8]=s.x,b[N+nt+9]=s.y,b[N+nt+10]=s.z,b[N+nt+11]=V.itemSize===4?s.w:1)}}d={count:h,texture:M,size:new wt(y,S)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let f=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",f),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ug(i,t,e,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=t.get(l,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Fg={[Ac]:"LINEAR_TONE_MAPPING",[Rc]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[ns]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function Og(i,t,e,n,s,r){let o=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Se;u.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let h=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Lt(u,h),p=new qr(-1,1,1,-1,0,1),f=null,x=null,m=!1,g,_=null,v=[],y=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),c!==null&&c.setSize(S,b);for(let M=0;M<v.length;M++){let E=v[M];E.setSize&&E.setSize(S,b)}},this.setEffects=function(S){v=S,y=v.length>0&&v[0].isRenderPass===!0;let b=o.width,M=o.height;v.length>0&&a===null&&(a=new An(b,M,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),c=new An(b,M,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&v.some(I=>I.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&l===null&&(l=new _i(b,M),r===!0&&(l.format=Mi,l.type=ss)),o.dispose(),o.depthTexture=E?l:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let I=0;I<v.length;I++){let T=v[I];T.setSize&&T.setSize(b,M),E&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(S,b){if(m||S.toneMapping===ii&&v.length===0)return!1;if(_=b,b!==null){let M=b.width,E=b.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=ii,!0},this.hasRenderPass=function(){return y},this.end=function(S,b){S.toneMapping=g,m=!0;let M=o,E=a;for(let I=0;I<v.length;I++){let T=v[I];T.enabled!==!1&&(T.render(S,E,M,b),T.needsSwap!==!1&&(M=E,E=E===a?c:a))}if(f!==S.outputColorSpace||x!==S.toneMapping){f=S.outputColorSpace,x=S.toneMapping,h.defines={},pe.getTransfer(f)===we&&(h.defines.SRGB_TRANSFER="");let I=Fg[x];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(_),S.render(d,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Ef=new pn,Tf=new _i(1,1),wf=new Ir(1),Af=new br,Rf=new ia,Cf=new Cr,nf=[],sf=[],rf=new Float32Array(16),of=new Float32Array(9),af=new Float32Array(4);function Ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nf[s];if(r===void 0&&(r=new Float32Array(s),nf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _l(i,t){let e=sf[t];e===void 0&&(e=new Int32Array(t),sf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;af.set(n),i.uniformMatrix2fv(this.addr,!1,af),Xe(e,n)}}function Vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;of.set(n),i.uniformMatrix3fv(this.addr,!1,of),Xe(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;rf.set(n),i.uniformMatrix4fv(this.addr,!1,rf),Xe(e,n)}}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function yl(i){return i.version===0&&(i.compareFunction=Gc,i.needsUpdate=!0),i}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yl(Tf):r=Ef,e.setTexture2D(t||r,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rf,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yl(wf):r=Cf,e.setTextureCube(t||r,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Af,s)}function ix(i){switch(i){case 5126:return Bg;case 35664:return zg;case 35665:return kg;case 35666:return Hg;case 35674:return Gg;case 35675:return Vg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return $g;case 36295:return Kg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(i,t){i.uniform1fv(this.addr,t)}function rx(i,t){let e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function ox(i,t){let e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function ax(i,t){let e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function lx(i,t){let e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cx(i,t){let e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hx(i,t){let e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ux(i,t){i.uniform1iv(this.addr,t)}function fx(i,t){i.uniform2iv(this.addr,t)}function dx(i,t){i.uniform3iv(this.addr,t)}function px(i,t){i.uniform4iv(this.addr,t)}function mx(i,t){i.uniform1uiv(this.addr,t)}function gx(i,t){i.uniform2uiv(this.addr,t)}function xx(i,t){i.uniform3uiv(this.addr,t)}function _x(i,t){i.uniform4uiv(this.addr,t)}function yx(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yl(Tf):o=Ef;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function vx(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rf,r[o])}function Mx(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yl(wf):o=Cf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Sx(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Af,r[o])}function bx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}var sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ix(e.type)}},rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bx(e.type)}},oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function lf(i,t){i.seq.push(t),i.map[t.id]=t}function Ex(i,t,e){let n=i.name,s=n.length;for(nh.lastIndex=0;;){let r=nh.exec(n),o=nh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lf(e,l===void 0?new sh(a,i,t):new rh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new oh(a),lf(e,h)),e=h}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Ex(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tx=37297,wx=0;function Ax(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var hf=new jt;function Rx(i){pe._getMatrix(hf,pe.workingColorSpace,i);let t=`mat3( ${hf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Mr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ax(i.getShaderSource(t),a)}else return r}function Cx(i,t){let e=Rx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ix={[Ac]:"Linear",[Rc]:"Reinhard",[Cc]:"Cineon",[ns]:"ACESFilmic",[Pc]:"AgX",[Lc]:"Neutral",[Ic]:"Custom"};function Px(i,t){let e=Ix[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new z;function Lx(){pe.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Dx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ux(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ro(i){return i!==""}function ff(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(Fx,Ox)}function Ox(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ah(e)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(i){return i.replace(Bx,zx)}function zx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var kx={[Jr]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Hx(i){return kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gx={[Gs]:"ENVMAP_MODE_REFRACTION"};function Vx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wx={[Ra]:"ENVMAP_BLENDING_MULTIPLY",[Au]:"ENVMAP_BLENDING_MIX",[Ru]:"ENVMAP_BLENDING_ADD"};function Xx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wx[i.combine]||"ENVMAP_BLENDING_NONE"}function qx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Hx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Vx(e),h=Xx(e),d=Nx(e),p=Dx(r),f=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ro).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(x=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?ae.tonemapping_pars_fragment:"",e.toneMapping!==ii?Px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Cx("linearToOutputTexel",e.outputColorSpace),Lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),o=ah(o),o=ff(o,e),o=df(o,e),a=ah(a),a=ff(a,e),a=df(a,e),o=pf(o),a=pf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,v=g+m+a,y=cf(s,s.VERTEX_SHADER,_),S=cf(s,s.FRAGMENT_SHADER,v);s.attachShader(f,y),s.attachShader(f,S),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function b(T){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(f)||"",O=s.getShaderInfoLog(y)||"",V=s.getShaderInfoLog(S)||"",N=L.trim(),$=O.trim(),nt=V.trim(),U=!0,J=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,y,S);else{let k=uf(s,y,"vertex"),Z=uf(s,S,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+k+`
`+Z)}else N!==""?Yt("WebGLProgram: Program Info Log:",N):($===""||nt==="")&&(J=!1);J&&(T.diagnostics={runnable:U,programLog:N,vertexShader:{log:$,prefix:x},fragmentShader:{log:nt,prefix:m}})}s.deleteShader(y),s.deleteShader(S),M=new Xs(s,f),E=Ux(s,f)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(f,Tx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wx++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=y,this.fragmentShader=S,this}var Yx=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ch(t),e.set(t,n)),n}},ch=class{constructor(t){this.id=Yx++,this.code=t,this.usedTimes=0}};function Zx(i){return i===zi||i===eo||i===no}function Jx(i,t,e,n,s,r){let o=new Ps,a=new lh,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function f(M,E,I,T,L,O){let V=T.fog,N=L.geometry,$=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,nt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,U=t.get(M.envMap||$,nt),J=d[M.type],k=n.precision;M.precision!==null&&(k=n.getMaxPrecision(M.precision),k!==M.precision&&Yt("WebGLProgram.getParameters:",M.precision,"not supported, using",k,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,K=Z!==void 0?Z.length:0,ut=0;N.morphAttributes.position!==void 0&&(ut=1),N.morphAttributes.normal!==void 0&&(ut=2),N.morphAttributes.color!==void 0&&(ut=3);let ot,B,tt,dt;if(J){let G=ri[J];ot=G.vertexShader,B=G.fragmentShader}else{ot=M.vertexShader,B=M.fragmentShader;let G=a.getVertexShaderStage(M),it=a.getFragmentShaderStage(M);a.update(M,G,it),tt=G.id,dt=it.id}let lt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ft=L.isInstancedMesh===!0,ee=L.isBatchedMesh===!0,Ot=!!M.map,qt=!!M.matcap,Jt=!!U,ft=Jt&&U.isPMREMTexture===!0,Mt=!!M.aoMap,xt=!!M.lightMap,Pt=!!M.bumpMap&&M.wireframe===!1,St=!!M.normalMap,Qt=!!M.displacementMap,Gt=!!M.emissiveMap,re=!!M.metalnessMap,se=!!M.roughnessMap,ce=M.anisotropy>0,Y=M.clearcoat>0,Ue=M.diffuseRoughness>0,ie=M.dispersion>0,ue=M.retroreflectivity>0,Rt=M.iridescence>0,Te=M.sheen>0,Xt=M.transmission>0,$t=ce&&!!M.anisotropyMap,D=Y&&!!M.clearcoatMap,w=Y&&!!M.clearcoatNormalMap,j=Y&&!!M.clearcoatRoughnessMap,_t=Ue&&!!M.diffuseRoughnessMap,pt=Rt&&!!M.iridescenceMap,Et=Rt&&!!M.iridescenceThicknessMap,At=Te&&!!M.sheenColorMap,at=Te&&!!M.sheenRoughnessMap,ct=!!M.specularMap,Tt=!!M.specularColorMap,H=!!M.specularIntensityMap,ht=Xt&&!!M.transmissionMap,rt=Xt&&!!M.thicknessMap,bt=!!M.gradientMap,vt=!!M.alphaMap,A=M.alphaTest>0,C=!!M.alphaHash,P=!!M.extensions,F=ii;M.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(F=i.toneMapping);let W=ft?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,X={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:ot,fragmentShader:B,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:dt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:k,batching:ee,batchingColor:ee&&L._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&L.instanceColor!==null,instancingMorph:Ft&&L.morphTexture!==null,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ot,matcap:qt,envMap:Jt,envMapMode:Jt&&U.mapping,envMapPMREM:ft,envMapMaxLod:ft?W.length-1:null,envMapSize:ft?W[0].width:null,aoMap:Mt,lightMap:xt,bumpMap:Pt,normalMap:St,displacementMap:Qt,emissiveMap:Gt,normalMapObjectSpace:St&&M.normalMapType===Pu,normalMapTangentSpace:St&&M.normalMapType===io,packedNormalMap:St&&M.normalMapType===io&&Zx(M.normalMap.format),metalnessMap:re,roughnessMap:se,anisotropy:ce,anisotropyMap:$t,clearcoat:Y,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:j,diffuseRoughness:Ue,diffuseRoughnessMap:_t,dispersion:ie,retroreflection:ue,iridescence:Rt,iridescenceMap:pt,iridescenceThicknessMap:Et,sheen:Te,sheenColorMap:At,sheenRoughnessMap:at,specularMap:ct,specularColorMap:Tt,specularIntensityMap:H,transmission:Xt,transmissionMap:ht,thicknessMap:rt,gradientMap:bt,opaque:M.transparent===!1&&M.blending===Hs&&M.alphaToCoverage===!1,alphaMap:vt,alphaTest:A,alphaHash:C,combine:M.combine,mapUv:Ot&&p(M.map.channel),aoMapUv:Mt&&p(M.aoMap.channel),lightMapUv:xt&&p(M.lightMap.channel),bumpMapUv:Pt&&p(M.bumpMap.channel),normalMapUv:St&&p(M.normalMap.channel),displacementMapUv:Qt&&p(M.displacementMap.channel),emissiveMapUv:Gt&&p(M.emissiveMap.channel),metalnessMapUv:re&&p(M.metalnessMap.channel),roughnessMapUv:se&&p(M.roughnessMap.channel),anisotropyMapUv:$t&&p(M.anisotropyMap.channel),clearcoatMapUv:D&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&p(M.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:at&&p(M.sheenRoughnessMap.channel),specularMapUv:ct&&p(M.specularMap.channel),specularColorMapUv:Tt&&p(M.specularColorMap.channel),specularIntensityMapUv:H&&p(M.specularIntensityMap.channel),transmissionMapUv:ht&&p(M.transmissionMap.channel),thicknessMapUv:rt&&p(M.thicknessMap.channel),alphaMapUv:vt&&p(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(St||ce),vertexNormals:!!N.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Ot||vt),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||N.attributes.normal===void 0&&St===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:mt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ut,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(G=>G.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:F,decodeVideoTexture:Ot&&M.map.isVideoTexture===!0&&pe.getTransfer(M.map.colorSpace)===we,decodeVideoTextureEmissive:Gt&&M.emissiveMap.isVideoTexture===!0&&pe.getTransfer(M.emissiveMap.colorSpace)===we,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ve,flipSided:M.side===gn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:P&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(P&&M.extensions.multiDraw===!0||ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return X.vertexUv1s=c.has(1),X.vertexUv2s=c.has(2),X.vertexUv3s=c.has(3),c.clear(),X}function x(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)E.push(I),E.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(m(E,M),g(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function m(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function g(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function _(M){let E=d[M.type],I;if(E){let T=ri[E];I=Ju.clone(T.uniforms)}else I=M.uniforms;return I}function v(M,E){let I=u.get(E);return I!==void 0?++I.usedTimes:(I=new qx(i,E,M,s),l.push(I),u.set(E,I)),I}function y(M){if(--M.usedTimes===0){let E=l.indexOf(M);l[E]=l[l.length-1],l.pop(),u.delete(M.cacheKey),M.destroy()}}function S(M){a.remove(M)}function b(){a.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:y,releaseShaderCache:S,programs:l,dispose:b}}function $x(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function gf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,x,m,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=f,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function c(d,p,f,x,m,g,_){_.reversedDepth===!0&&(m=-m);let v=a(d,p,f,x,m,g);f.transmission>0?n.push(v):f.transparent===!0?s.push(v):e.push(v)}function l(d,p,f,x,m,g){let _=a(d,p,f,x,m,g);f.transmission>0?n.unshift(_):f.transparent===!0?s.unshift(_):e.unshift(_)}function u(d,p){e.length>1&&e.sort(d||Kx),n.length>1&&n.sort(p||gf),s.length>1&&s.sort(p||gf)}function h(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function jx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new xf,i.set(n,[o])):s>=r.length?(o=new xf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Vt};break;case"SpotLight":e={position:new z,direction:new z,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function t_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var e_=0;function n_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function i_(i){let t=new Qx,e=t_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new le,o=new le;function a(l){let u=0,h=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let p=0,f=0,x=0,m=0,g=0,_=0,v=0,y=0,S=0,b=0,M=0,E=0,I=0,T=0;l.sort(n_);for(let O=0,V=l.length;O<V;O++){let N=l[O],$=N.color,nt=N.intensity,U=N.distance,J=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===zi?J=N.shadow.map.texture:J=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=$.r*nt,h+=$.g*nt,d+=$.b*nt;else if(N.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(N.sh.coefficients[k],nt);T++}else if(N.isSunLight){let k=t.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Z=N.shadow,K=e.get(N);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[f]=K,n.sunShadowMap[f]=J;let ut=Z.getViewportCount();for(let ot=0;ot<ut;ot++)n.sunShadowMatrix[x+ot]=Z.getMatrix(ot),n.sunShadowCascade[x+ot]=Z._cascadeData[ot];x+=ut,f++}n.sun[p]=k,p++}else if(N.isDirectionalLight){let k=t.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Z=N.shadow,K=e.get(N);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=N.shadow.matrix,S++}n.directional[m]=k,m++}else if(N.isSpotLight){let k=t.get(N);k.position.setFromMatrixPosition(N.matrixWorld),k.color.copy($).multiplyScalar(nt),k.distance=U,k.coneCos=Math.cos(N.angle),k.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),k.decay=N.decay,n.spot[_]=k;let Z=N.shadow;if(N.map&&(n.spotLightMap[E]=N.map,E++,Z.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[_]=Z.matrix,N.castShadow){let K=e.get(N);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=J,M++}_++}else if(N.isRectAreaLight){let k=t.get(N);k.color.copy($).multiplyScalar(nt),k.halfWidth.set(N.width*.5,0,0),k.halfHeight.set(0,N.height*.5,0),n.rectArea[v]=k,v++}else if(N.isPointLight){let k=t.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),k.distance=N.distance,k.decay=N.decay,N.castShadow){let Z=N.shadow,K=e.get(N);K.shadowIntensity=Z.intensity,K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,K.shadowCameraNear=Z.camera.near,K.shadowCameraFar=Z.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=k,g++}else if(N.isHemisphereLight){let k=t.get(N);k.skyColor.copy(N.color).multiplyScalar(nt),k.groundColor.copy(N.groundColor).multiplyScalar(nt),n.hemi[y]=k,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.sunLength!==p||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==v||L.hemiLength!==y||L.numSunShadows!==f||L.numDirectionalShadows!==S||L.numPointShadows!==b||L.numSpotShadows!==M||L.numSpotMaps!==E||L.numLightProbes!==T)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=v,n.point.length=g,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=T,L.sunLength=p,L.directionalLength=m,L.pointLength=g,L.spotLength=_,L.rectAreaLength=v,L.hemiLength=y,L.numSunShadows=f,L.numDirectionalShadows=S,L.numPointShadows=b,L.numSpotShadows=M,L.numSpotMaps=E,L.numLightProbes=T,n.version=e_++)}function c(l,u){let h=0,d=0,p=0,f=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,v=l.length;_<v;_++){let y=l[_];if(y.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(y.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function _f(i){let t=new i_(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function c(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function s_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _f(i),t.set(s,[a])):r>=o.length?(a=new _f(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
}`,a_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],l_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],yf=new le,so=new z,ih=new z;function c_(i,t,e){let n=new Ni,s=new wt,r=new wt,o=new De,a=new fa,c=new da,l={},u=e.maxTextureSize,h={[ni]:gn,[gn]:ni,[Ve]:Ve},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:r_,fragmentShader:o_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Se;f.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let g=this.type;this.render=function(b,M,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Aa&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let I=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ts),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=g!==this.type;V&&M.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach($=>$.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,$=b.length;N<$;N++){let nt=b[N],U=nt.shadow;if(U===void 0){Yt("WebGLShadowMap:",nt,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let J=U.getFrameExtents();s.multiply(J),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,U.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=k,U.map===null||V===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ks){if(nt.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new An(s.x,s.y,{format:zi,type:Yn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),U.map.texture.name=nt.name+".shadowMap",U.map.depthTexture=new _i(s.x,s.y,Bn),U.map.depthTexture.name=nt.name+".shadowMapDepth",U.map.depthTexture.format=gi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Je,U.map.depthTexture.magFilter=Je}else nt.isPointLight?(U.map=new oo(s.x),U.map.depthTexture=new Ir(s.x,qn)):(U.map=new An(s.x,s.y),U.map.depthTexture=new _i(s.x,s.y,qn)),U.map.depthTexture.name=nt.name+".shadowMap",U.map.depthTexture.format=gi,this.type===Jr?(U.map.depthTexture.compareFunction=k?Hc:kc,U.map.depthTexture.minFilter=dn,U.map.depthTexture.magFilter=dn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Je,U.map.depthTexture.magFilter=Je);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let Z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();nt.isPointLight!==!0&&U.updateMatrices(nt,E);let K=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:E.layers;for(let ut=0;ut<Z;ut++){let ot=U.getCamera(ut);if(nt.isPointLight){let B=U.camera,tt=U.matrix,dt=nt.distance||B.far;dt!==B.far&&(B.far=dt,B.updateProjectionMatrix()),so.setFromMatrixPosition(nt.matrixWorld),B.position.copy(so),ih.copy(B.position),ih.add(a_[ut]),B.up.copy(l_[ut]),B.lookAt(ih),B.updateMatrixWorld(),tt.makeTranslation(-so.x,-so.y,-so.z),yf.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),U._frustum.setFromProjectionMatrix(yf,B.coordinateSystem,B.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(U.map),i.clear());let B=U.getViewport(ut);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),O.viewport(o)}n=U.getFrustum(ut),y(M,E,ot,nt,K,this.type)}U.isPointLightShadow!==!0&&this.type===ks&&_(U,E),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,T,L)};function _(b,M){let E=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new An(s.x,s.y,{format:zi,type:Yn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,E,d,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,E,p,x,null)}function v(b,M,E,I){let T=null,L=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)T=L;else if(T=E.isPointLight===!0?c:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let O=T.uuid,V=M.uuid,N=l[O];N===void 0&&(N={},l[O]=N);let $=N[V];$===void 0&&($=T.clone(),N[V]=$,M.addEventListener("dispose",S)),T=$}if(T.visible=M.visible,T.wireframe=M.wireframe,I===ks?T.side=M.shadowSide!==null?M.shadowSide:M.side:T.side=M.shadowSide!==null?M.shadowSide:h[M.side],T.alphaMap=M.alphaMap,T.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,T.map=M.map,T.clipShadows=M.clipShadows,T.clippingPlanes=M.clippingPlanes,T.clipIntersection=M.clipIntersection,T.displacementMap=M.displacementMap,T.displacementScale=M.displacementScale,T.displacementBias=M.displacementBias,T.wireframeLinewidth=M.wireframeLinewidth,T.linewidth=M.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=i.properties.get(T);O.light=E}return T}function y(b,M,E,I,T,L){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===ks)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let N=t.update(b),$=b.material;if(Array.isArray($)){let nt=N.groups;for(let U=0,J=nt.length;U<J;U++){let k=nt[U],Z=$[k.materialIndex];if(Z&&Z.visible){let K=v(b,Z,I,L);b.onBeforeShadow(i,b,M,E,N,K,k),i.renderBufferDirect(E,null,N,K,b,k),b.onAfterShadow(i,b,M,E,N,K,k)}}}else if($.visible){let nt=v(b,$,I,L);b.onBeforeShadow(i,b,M,E,N,nt,null),i.renderBufferDirect(E,null,N,nt,b,null),b.onAfterShadow(i,b,M,E,N,nt,null)}}let V=b.children;for(let N=0,$=V.length;N<$;N++)y(V[N],M,E,I,T,L)}function S(b){b.target.removeEventListener("dispose",S);for(let E in l){let I=l[E],T=b.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function h_(i,t){function e(){let H=!1,ht=new De,rt=null,bt=new De(0,0,0,0);return{setMask:function(vt){rt!==vt&&!H&&(i.colorMask(vt,vt,vt,vt),rt=vt)},setLocked:function(vt){H=vt},setClear:function(vt,A,C,P,F){F===!0&&(vt*=P,A*=P,C*=P),ht.set(vt,A,C,P),bt.equals(ht)===!1&&(i.clearColor(vt,A,C,P),bt.copy(ht))},reset:function(){H=!1,rt=null,bt.set(-1,0,0,0)}}}function n(){let H=!1,ht=!1,rt=null,bt=null,vt=null;return{setReversed:function(A){if(ht!==A){let C=t.get("EXT_clip_control");A?C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT):C.clipControlEXT(C.LOWER_LEFT_EXT,C.NEGATIVE_ONE_TO_ONE_EXT),ht=A;let P=vt;vt=null,this.setClear(P)}},getReversed:function(){return ht},setTest:function(A){A?mt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(A){rt!==A&&!H&&(i.depthMask(A),rt=A)},setFunc:function(A){if(ht&&(A=Gu[A]),bt!==A){switch(A){case Wo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=A}},setLocked:function(A){H=A},setClear:function(A){vt!==A&&(vt=A,ht&&(A=1-A),i.clearDepth(A))},reset:function(){H=!1,rt=null,bt=null,vt=null,ht=!1}}}function s(){let H=!1,ht=null,rt=null,bt=null,vt=null,A=null,C=null,P=null,F=null;return{setTest:function(W){H||(W?mt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(W){ht!==W&&!H&&(i.stencilMask(W),ht=W)},setFunc:function(W,X,G){(rt!==W||bt!==X||vt!==G)&&(i.stencilFunc(W,X,G),rt=W,bt=X,vt=G)},setOp:function(W,X,G){(A!==W||C!==X||P!==G)&&(i.stencilOp(W,X,G),A=W,C=X,P=G)},setLocked:function(W){H=W},setClear:function(W){F!==W&&(i.clearStencil(W),F=W)},reset:function(){H=!1,ht=null,rt=null,bt=null,vt=null,A=null,C=null,P=null,F=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,u={},h={},d={},p=new WeakMap,f=[],x=null,m=!1,g=null,_=null,v=null,y=null,S=null,b=null,M=null,E=new Vt(0,0,0),I=0,T=!1,L=null,O=null,V=null,N=null,$=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,J=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=J>=1):k.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=J>=2);let Z=null,K={},ut=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),B=new De().fromArray(ut),tt=new De().fromArray(ot);function dt(H,ht,rt,bt){let vt=new Uint8Array(4),A=i.createTexture();i.bindTexture(H,A),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let C=0;C<rt;C++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ht+C,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return A}let lt={};lt[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(i.DEPTH_TEST),o.setFunc(As),Pt(!1),St(Mc),mt(i.CULL_FACE),Mt(ts);function mt(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function Ft(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function ee(H,ht){return d[H]!==ht?(i.bindFramebuffer(H,ht),d[H]=ht,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ht),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function Ot(H,ht){let rt=f,bt=!1;if(H){rt=p.get(ht),rt===void 0&&(rt=[],p.set(ht,rt));let vt=H.textures;if(rt.length!==vt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let A=0,C=vt.length;A<C;A++)rt[A]=i.COLOR_ATTACHMENT0+A;rt.length=vt.length,bt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(rt)}function qt(H){return x!==H?(i.useProgram(H),x=H,!0):!1}let Jt={[es]:i.FUNC_ADD,[hu]:i.FUNC_SUBTRACT,[uu]:i.FUNC_REVERSE_SUBTRACT};Jt[fu]=i.MIN,Jt[du]=i.MAX;let ft={[pu]:i.ZERO,[mu]:i.ONE,[gu]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[Su]:i.SRC_ALPHA_SATURATE,[vu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[Mu]:i.ONE_MINUS_DST_COLOR,[yu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Eu]:i.ONE_MINUS_CONSTANT_COLOR,[Tu]:i.CONSTANT_ALPHA,[wu]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(H,ht,rt,bt,vt,A,C,P,F,W){if(H===ts){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(mt(i.BLEND),m=!0),H!==cu){if(H!==g||W!==T){if((_!==es||S!==es)&&(i.blendEquation(i.FUNC_ADD),_=es,S=es),W)switch(H){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFunc(i.ONE,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",H);break}else switch(H){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bc:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",H);break}v=null,y=null,b=null,M=null,E.set(0,0,0),I=0,g=H,T=W}return}vt=vt||ht,A=A||rt,C=C||bt,(ht!==_||vt!==S)&&(i.blendEquationSeparate(Jt[ht],Jt[vt]),_=ht,S=vt),(rt!==v||bt!==y||A!==b||C!==M)&&(i.blendFuncSeparate(ft[rt],ft[bt],ft[A],ft[C]),v=rt,y=bt,b=A,M=C),(P.equals(E)===!1||F!==I)&&(i.blendColor(P.r,P.g,P.b,F),E.copy(P),I=F),g=H,T=!1}function xt(H,ht){H.side===Ve?Ft(i.CULL_FACE):mt(i.CULL_FACE);let rt=H.side===gn;ht&&(rt=!rt),Pt(rt),H.blending===Hs&&H.transparent===!1?Mt(ts):Mt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let bt=H.stencilWrite;a.setTest(bt),bt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Gt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(H){L!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),L=H)}function St(H){H!==au?(mt(i.CULL_FACE),H!==O&&(H===Mc?i.cullFace(i.BACK):H===lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),O=H}function Qt(H){H!==V&&(U&&i.lineWidth(H),V=H)}function Gt(H,ht,rt){H?(mt(i.POLYGON_OFFSET_FILL),(N!==ht||$!==rt)&&(N=ht,$=rt,o.getReversed()&&(ht=-ht,rt=-rt),i.polygonOffset(ht,rt))):Ft(i.POLYGON_OFFSET_FILL)}function re(H){H?mt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function se(H){H===void 0&&(H=i.TEXTURE0+nt-1),Z!==H&&(i.activeTexture(H),Z=H)}function ce(H,ht,rt){rt===void 0&&(Z===null?rt=i.TEXTURE0+nt-1:rt=Z);let bt=K[rt];bt===void 0&&(bt={type:void 0,texture:void 0},K[rt]=bt),(bt.type!==H||bt.texture!==ht)&&(Z!==rt&&(i.activeTexture(rt),Z=rt),i.bindTexture(H,ht||lt[H]),bt.type=H,bt.texture=ht)}function Y(){let H=K[Z];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ue(){try{i.compressedTexImage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function ue(){try{i.texSubImage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function $t(){try{i.texStorage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function D(){try{i.texStorage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function w(){try{i.texImage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function j(){try{i.texImage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function _t(H){return h[H]!==void 0?h[H]:i.getParameter(H)}function pt(H,ht){h[H]!==ht&&(i.pixelStorei(H,ht),h[H]=ht)}function Et(H){B.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),B.copy(H))}function At(H){tt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),tt.copy(H))}function at(H,ht){let rt=l.get(ht);rt===void 0&&(rt=new WeakMap,l.set(ht,rt));let bt=rt.get(H);bt===void 0&&(bt=i.getUniformBlockIndex(ht,H.name),i.uniformBlockBinding(ht,bt,bt),rt.set(H,bt))}function ct(H,ht,rt){let vt=l.get(ht).get(H);c[vt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,rt),c[vt]=rt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,K={},d={},c={},p=new WeakMap,f=[],x=null,m=!1,g=null,_=null,v=null,y=null,S=null,b=null,M=null,E=new Vt(0,0,0),I=0,T=!1,L=null,O=null,V=null,N=null,$=null,B.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Ft,bindFramebuffer:ee,drawBuffers:Ot,useProgram:qt,setBlending:Mt,setMaterial:xt,setFlipSided:Pt,setCullFace:St,setLineWidth:Qt,setPolygonOffset:Gt,setScissorTest:re,activeTexture:se,bindTexture:ce,unbindTexture:Y,compressedTexImage2D:Ue,compressedTexImage3D:ie,texImage2D:w,texImage3D:j,pixelStorei:pt,getParameter:_t,updateUBOMapping:at,uniformBlockBinding:ct,texStorage2D:$t,texStorage3D:D,texSubImage2D:ue,texSubImage3D:Rt,compressedTexSubImage2D:Te,compressedTexSubImage3D:Xt,scissor:Et,viewport:At,reset:Tt}}function u_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new wt,u=new WeakMap,h=new Set,d,p=new WeakMap,f=new Set,x=new FinalizationRegistry(D=>f.delete(D)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return m?new OffscreenCanvas(D,w):Sr("canvas")}function _(D,w,j){let _t=1,pt=$t(D);if((pt.width>j||pt.height>j)&&(_t=j/Math.max(pt.width,pt.height)),_t<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){let Et=Math.floor(_t*pt.width),At=Math.floor(_t*pt.height);d===void 0&&(d=g(Et,At));let at=w?g(Et,At):d;return at.width=Et,at.height=At,at.getContext("2d").drawImage(D,0,0,Et,At),Yt("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Et+"x"+At+")."),at}else return"data"in D&&Yt("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),D;return D}function v(D){return D.generateMipmaps}function y(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,w,j,_t,pt,Et=!1){if(D!==null){if(i[D]!==void 0)return i[D];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let At;_t&&(At=t.get("EXT_texture_norm16"),At||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=w;if(w===i.RED&&(j===i.FLOAT&&(at=i.R32F),j===i.HALF_FLOAT&&(at=i.R16F),j===i.UNSIGNED_BYTE&&(at=i.R8),j===i.UNSIGNED_SHORT&&At&&(at=At.R16_EXT),j===i.SHORT&&At&&(at=At.R16_SNORM_EXT)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.R8UI),j===i.UNSIGNED_SHORT&&(at=i.R16UI),j===i.UNSIGNED_INT&&(at=i.R32UI),j===i.BYTE&&(at=i.R8I),j===i.SHORT&&(at=i.R16I),j===i.INT&&(at=i.R32I)),w===i.RG&&(j===i.FLOAT&&(at=i.RG32F),j===i.HALF_FLOAT&&(at=i.RG16F),j===i.UNSIGNED_BYTE&&(at=i.RG8),j===i.UNSIGNED_SHORT&&At&&(at=At.RG16_EXT),j===i.SHORT&&At&&(at=At.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RG8UI),j===i.UNSIGNED_SHORT&&(at=i.RG16UI),j===i.UNSIGNED_INT&&(at=i.RG32UI),j===i.BYTE&&(at=i.RG8I),j===i.SHORT&&(at=i.RG16I),j===i.INT&&(at=i.RG32I)),w===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGB8UI),j===i.UNSIGNED_SHORT&&(at=i.RGB16UI),j===i.UNSIGNED_INT&&(at=i.RGB32UI),j===i.BYTE&&(at=i.RGB8I),j===i.SHORT&&(at=i.RGB16I),j===i.INT&&(at=i.RGB32I)),w===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),j===i.UNSIGNED_INT&&(at=i.RGBA32UI),j===i.BYTE&&(at=i.RGBA8I),j===i.SHORT&&(at=i.RGBA16I),j===i.INT&&(at=i.RGBA32I)),w===i.RGB&&(j===i.UNSIGNED_SHORT&&At&&(at=At.RGB16_EXT),j===i.SHORT&&At&&(at=At.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),w===i.RGBA){let ct=Et?Mr:pe.getTransfer(pt);j===i.FLOAT&&(at=i.RGBA32F),j===i.HALF_FLOAT&&(at=i.RGBA16F),j===i.UNSIGNED_BYTE&&(at=ct===we?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&At&&(at=At.RGBA16_EXT),j===i.SHORT&&At&&(at=At.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function M(D,w){let j;return D?w===null||w===qn||w===ss?j=i.DEPTH24_STENCIL8:w===Bn?j=i.DEPTH32F_STENCIL8:w===Vs&&(j=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===qn||w===ss?j=i.DEPTH_COMPONENT24:w===Bn?j=i.DEPTH_COMPONENT32F:w===Vs&&(j=i.DEPTH_COMPONENT16),j}function E(D,w){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==Je&&D.minFilter!==dn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function I(D){let w=new WeakRef(D);n.get(D).__ref=w,f.add(w),x.register(D,w,w)}function T(D){let w=n.get(D).__ref;w!==void 0&&(f.delete(w),x.unregister(w))}function L(D){V(D.target)}function O(D){N(D.target)}function V(D){D.removeEventListener("dispose",L),T(D),nt(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function N(D){D.removeEventListener("dispose",O),T(D),J(D)}function $(){for(let D of f){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):V(w))}f.clear(),h.clear()}function nt(D){let w=n.get(D);if(w.__webglInit===void 0)return;let j=D.source,_t=p.get(j);if(_t){let pt=_t[w.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&U(D),Object.keys(_t).length===0&&p.delete(j)}n.remove(D)}function U(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let j=D.source,_t=p.get(j);delete _t[w.__cacheKey],o.memory.textures--}function J(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let j=D.depthTexture;if(j&&j.renderTarget===D&&V(j),D.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(w.__webglFramebuffer[pt]))for(let Et=0;Et<w.__webglFramebuffer[pt].length;Et++)i.deleteFramebuffer(w.__webglFramebuffer[pt][Et]);else i.deleteFramebuffer(w.__webglFramebuffer[pt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[pt])}else{if(Array.isArray(w.__webglFramebuffer))for(let pt=0;pt<w.__webglFramebuffer.length;pt++)i.deleteFramebuffer(w.__webglFramebuffer[pt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pt=0;pt<w.__webglColorRenderbuffer.length;pt++)w.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[pt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let _t=D.textures;for(let pt=0,Et=_t.length;pt<Et;pt++){let At=n.get(_t[pt]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(_t[pt])}n.remove(D)}let k=0;function Z(){k=0}function K(){return k}function ut(D){k=D}function ot(){let D=k;return D>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,D}function B(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function tt(D,w){let j=n.get(D);if(D.isVideoTexture&&Te(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&j.__version!==D.version){let _t=D.image;if(_t===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(j,D,w);return}}else D.isExternalTexture&&(j.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function dt(D,w){let j=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){xt(j,D,w);return}else D.isExternalTexture&&(j.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function lt(D,w){let j=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){xt(j,D,w);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function mt(D,w){let j=n.get(D);if(D.version>0&&j.__version!==D.version){Pt(j,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}let Ft={[Ko]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},ee={[Je]:i.NEAREST,[Cu]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},Ot={[Nu]:i.NEVER,[Gc]:i.ALWAYS,[Du]:i.LESS,[kc]:i.LEQUAL,[Uu]:i.EQUAL,[Hc]:i.GEQUAL,[Fu]:i.GREATER,[Ou]:i.NOTEQUAL};function qt(D,w){if(w.type===Bn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===dn||w.magFilter===Pa||w.magFilter===$r||w.magFilter===vi||w.minFilter===dn||w.minFilter===Pa||w.minFilter===$r||w.minFilter===vi)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Ft[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Ft[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Ft[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ee[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ee[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Ot[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Je||w.minFilter!==$r&&w.minFilter!==vi||w.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Jt(D,w){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",L),I(w));let _t=w.source,pt=p.get(_t);pt===void 0&&(pt={},p.set(_t,pt));let Et=B(w);if(Et!==D.__cacheKey){pt[Et]===void 0&&(pt[Et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),pt[Et].usedTimes++;let At=pt[D.__cacheKey];At!==void 0&&(pt[D.__cacheKey].usedTimes--,At.usedTimes===0&&U(w)),D.__cacheKey=Et,D.__webglTexture=pt[Et].texture}return j}function ft(D,w,j){return Math.floor(Math.floor(D/j)/w)}function Mt(D,w,j,_t){let Et=D.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,j,_t,w.data);else{Et.sort((H,ht)=>H.start-ht.start);let At=0;for(let H=1;H<Et.length;H++){let ht=Et[At],rt=Et[H],bt=ht.start+ht.count,vt=ft(rt.start,w.width,4),A=ft(ht.start,w.width,4);rt.start<=bt+1&&vt===A&&ft(rt.start+rt.count-1,w.width,4)===vt?ht.count=Math.max(ht.count,rt.start+rt.count-ht.start):(++At,Et[At]=rt)}Et.length=At+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let H=0,ht=Et.length;H<ht;H++){let rt=Et[H],bt=Math.floor(rt.start/4),vt=Math.ceil(rt.count/4),A=bt%w.width,C=Math.floor(bt/w.width),P=vt,F=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,A),e.pixelStorei(i.UNPACK_SKIP_ROWS,C),e.texSubImage2D(i.TEXTURE_2D,0,A,C,P,F,j,_t,w.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function xt(D,w,j){let _t=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(_t=i.TEXTURE_3D);let pt=Jt(D,w),Et=w.source;e.bindTexture(_t,D.__webglTexture,i.TEXTURE0+j);let At=n.get(Et);if(Et.version!==At.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap!="undefined"&&w.image instanceof ImageBitmap)===!1){let F=pe.getPrimaries(pe.workingColorSpace),W=w.colorSpace===Si?null:pe.getPrimaries(w.colorSpace),X=w.colorSpace===Si||F===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ct=_(w.image,!1,s.maxTextureSize);ct=Xt(w,ct);let Tt=r.convert(w.format,w.colorSpace),H=r.convert(w.type),ht=b(w.internalFormat,Tt,H,w.normalized,w.colorSpace,w.isVideoTexture);qt(_t,w);let rt,bt=w.mipmaps,vt=w.isVideoTexture!==!0,A=At.__version===void 0||pt===!0,C=Et.dataReady,P=E(w,ct);if(w.isDepthTexture)ht=M(w.format===Mi,w.type),A&&(vt?e.texStorage2D(i.TEXTURE_2D,1,ht,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,ht,ct.width,ct.height,0,Tt,H,null));else if(w.isDataTexture)if(bt.length>0){vt&&A&&e.texStorage2D(i.TEXTURE_2D,P,ht,bt[0].width,bt[0].height);for(let F=0,W=bt.length;F<W;F++)rt=bt[F],vt?C&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,rt.width,rt.height,Tt,H,rt.data):e.texImage2D(i.TEXTURE_2D,F,ht,rt.width,rt.height,0,Tt,H,rt.data);w.generateMipmaps=!1}else vt?(A&&e.texStorage2D(i.TEXTURE_2D,P,ht,ct.width,ct.height),C&&Mt(w,ct,Tt,H)):e.texImage2D(i.TEXTURE_2D,0,ht,ct.width,ct.height,0,Tt,H,ct.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){vt&&A&&e.texStorage3D(i.TEXTURE_2D_ARRAY,P,ht,bt[0].width,bt[0].height,ct.depth);for(let F=0,W=bt.length;F<W;F++)if(rt=bt[F],w.format!==Zn)if(Tt!==null)if(vt){if(C)if(w.layerUpdates.size>0){let X=$c(rt.width,rt.height,w.format,w.type);for(let G of w.layerUpdates){let it=rt.data.subarray(G*X/rt.data.BYTES_PER_ELEMENT,(G+1)*X/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,G,rt.width,rt.height,1,Tt,it)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,rt.width,rt.height,ct.depth,Tt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,F,ht,rt.width,rt.height,ct.depth,0,rt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?C&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,rt.width,rt.height,ct.depth,Tt,H,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,F,ht,rt.width,rt.height,ct.depth,0,Tt,H,rt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{vt&&A&&e.texStorage2D(i.TEXTURE_2D,P,ht,bt[0].width,bt[0].height);for(let F=0,W=bt.length;F<W;F++)rt=bt[F],w.format!==Zn?Tt!==null?vt?C&&e.compressedTexSubImage2D(i.TEXTURE_2D,F,0,0,rt.width,rt.height,Tt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,F,ht,rt.width,rt.height,0,rt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?C&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,rt.width,rt.height,Tt,H,rt.data):e.texImage2D(i.TEXTURE_2D,F,ht,rt.width,rt.height,0,Tt,H,rt.data)}else if(w.isDataArrayTexture)if(vt){if(A&&e.texStorage3D(i.TEXTURE_2D_ARRAY,P,ht,ct.width,ct.height,ct.depth),C)if(w.layerUpdates.size>0){let F=$c(ct.width,ct.height,w.format,w.type);for(let W of w.layerUpdates){let X=ct.data.subarray(W*F/ct.data.BYTES_PER_ELEMENT,(W+1)*F/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,ct.width,ct.height,1,Tt,H,X)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,H,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,ct.width,ct.height,ct.depth,0,Tt,H,ct.data);else if(w.isData3DTexture)vt?(A&&e.texStorage3D(i.TEXTURE_3D,P,ht,ct.width,ct.height,ct.depth),C&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,H,ct.data)):e.texImage3D(i.TEXTURE_3D,0,ht,ct.width,ct.height,ct.depth,0,Tt,H,ct.data);else if(w.isFramebufferTexture){if(A)if(vt)e.texStorage2D(i.TEXTURE_2D,P,ht,ct.width,ct.height);else{let F=ct.width,W=ct.height;for(let X=0;X<P;X++)e.texImage2D(i.TEXTURE_2D,X,ht,F,W,0,Tt,H,null),F>>=1,W>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let F=i.canvas;if(F.hasAttribute("layoutsubtree")||F.setAttribute("layoutsubtree","true"),ct.parentNode!==F){F.appendChild(ct),h.add(w),F.onpaint=W=>{let X=W.changedElements;for(let G of h)X.includes(G.image)&&(G.needsUpdate=!0)},F.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ct);else{let X=i.RGBA,G=i.RGBA,it=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,X,G,it,ct)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(vt&&A){let F=$t(bt[0]);e.texStorage2D(i.TEXTURE_2D,P,ht,F.width,F.height)}for(let F=0,W=bt.length;F<W;F++)rt=bt[F],vt?C&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,Tt,H,rt):e.texImage2D(i.TEXTURE_2D,F,ht,Tt,H,rt);w.generateMipmaps=!1}else if(vt){if(A){let F=$t(ct);e.texStorage2D(i.TEXTURE_2D,P,ht,F.width,F.height)}C&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,H,ct)}else e.texImage2D(i.TEXTURE_2D,0,ht,Tt,H,ct);v(w)&&w.mipmapsAutoUpdate===!0&&y(_t),At.__version=Et.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Pt(D,w,j){if(w.image.length!==6)return;let _t=Jt(D,w),pt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+j);let Et=n.get(pt);if(pt.version!==Et.__version||_t===!0){e.activeTexture(i.TEXTURE0+j);let At=pe.getPrimaries(pe.workingColorSpace),at=w.colorSpace===Si?null:pe.getPrimaries(w.colorSpace),ct=w.colorSpace===Si||At===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Tt=w.isCompressedTexture||w.image[0].isCompressedTexture,H=w.image[0]&&w.image[0].isDataTexture,ht=[];for(let G=0;G<6;G++)!Tt&&!H?ht[G]=_(w.image[G],!0,s.maxCubemapSize):ht[G]=H?w.image[G].image:w.image[G],ht[G]=Xt(w,ht[G]);let rt=ht[0],bt=r.convert(w.format,w.colorSpace),vt=r.convert(w.type),A=b(w.internalFormat,bt,vt,w.normalized,w.colorSpace),C=w.isVideoTexture!==!0,P=Et.__version===void 0||_t===!0,F=pt.dataReady,W=E(w,rt);qt(i.TEXTURE_CUBE_MAP,w);let X;if(w.isDepthTexture){if(A=M(w.format===Mi,w.type),P)if(C)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,A,rt.width,rt.height);else for(let G=0;G<6;G++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,A,rt.width,rt.height,0,bt,vt,null)}else if(Tt){C&&P&&e.texStorage2D(i.TEXTURE_CUBE_MAP,W,A,rt.width,rt.height);for(let G=0;G<6;G++){X=ht[G].mipmaps;for(let it=0;it<X.length;it++){let gt=X[it];w.format!==Zn?bt!==null?C?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,it,0,0,gt.width,gt.height,bt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,it,A,gt.width,gt.height,0,gt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,it,0,0,gt.width,gt.height,bt,vt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,it,A,gt.width,gt.height,0,bt,vt,gt.data)}}}else{if(X=w.mipmaps,C&&P){X.length>0&&W++;let G=$t(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,W,A,G.width,G.height)}for(let G=0;G<6;G++)if(H){C?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,ht[G].width,ht[G].height,bt,vt,ht[G].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,A,ht[G].width,ht[G].height,0,bt,vt,ht[G].data);for(let it=0;it<X.length;it++){let yt=X[it].image[G].image;C?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,it+1,0,0,yt.width,yt.height,bt,vt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,it+1,A,yt.width,yt.height,0,bt,vt,yt.data)}}else{C?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,bt,vt,ht[G]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,A,bt,vt,ht[G]);for(let it=0;it<X.length;it++){let gt=X[it];C?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,it+1,0,0,bt,vt,gt.image[G]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+G,it+1,A,bt,vt,gt.image[G])}}}v(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Et.__version=pt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function St(D,w,j,_t,pt,Et){let At=r.convert(j.format,j.colorSpace),at=r.convert(j.type),ct=b(j.internalFormat,At,at,j.normalized,j.colorSpace),Tt=n.get(w),H=n.get(j);if(H.__renderTarget=w,!Tt.__hasExternalTextures){let ht=Math.max(1,w.width>>Et),rt=Math.max(1,w.height>>Et);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Et,ct,ht,rt,w.depth,0,At,at,null):e.texImage2D(pt,Et,ct,ht,rt,0,At,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Rt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,pt,H.__webglTexture,0,ue(w)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,pt,H.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(D,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let _t=w.depthTexture,pt=_t&&_t.isDepthTexture?_t.type:null,Et=M(w.stencilBuffer,pt),At=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(w),Et,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(w),Et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Et,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,D)}else{let _t=w.textures;for(let pt=0;pt<_t.length;pt++){let Et=_t[pt],At=r.convert(Et.format,Et.colorSpace),at=r.convert(Et.type),ct=b(Et.internalFormat,At,at,Et.normalized,Et.colorSpace);Rt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(w),ct,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(w),ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(D,w,j){let _t=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(w.depthTexture);pt.__renderTarget=w;let Et=_t?w.depthTexture.image[0]:w.depthTexture.image;(!pt.__webglTexture||Et.width!==w.width||Et.height!==w.height)&&(Et.width=w.width,Et.height=w.height,w.depthTexture.needsUpdate=!0),_t?mt(w.depthTexture,0):tt(w.depthTexture,0);let At=pt.__webglTexture,at=ue(w),ct=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Tt=w.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===gi)Rt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ct,At,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ct,At,0);else if(w.depthTexture.format===Mi)Rt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ct,At,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ct,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(D){let w=n.get(D),j=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let _t=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),_t){let pt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,_t.removeEventListener("dispose",pt)};_t.addEventListener("dispose",pt),w.__depthDisposeCallback=pt}w.__boundDepthTexture=_t}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(j)for(let _t=0;_t<6;_t++)Gt(w.__webglFramebuffer[_t],D,_t);else D.texture.mipmaps.length>0?Gt(w.__webglFramebuffer[0],D,0):Gt(w.__webglFramebuffer,D,0);else if(j){w.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[_t]),w.__webglDepthbuffer[_t]===void 0)w.__webglDepthbuffer[_t]=i.createRenderbuffer(),Qt(w.__webglDepthbuffer[_t],D,!1);else{let pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=w.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Et)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Qt(w.__webglDepthbuffer,D,!1);else{let pt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(D,w,j){let _t=n.get(D);w!==void 0&&St(_t.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&re(D)}function ce(D){let w=D.texture,j=n.get(D),_t=n.get(w);D.addEventListener("dispose",O),I(D);let pt=D.textures,Et=D.isWebGLCubeRenderTarget===!0,At=pt.length>1;if(At||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=w.version,o.memory.textures++),Et){j.__webglFramebuffer=[];for(let at=0;at<6;at++)if(w.mipmaps.length>0){j.__webglFramebuffer[at]=[];for(let ct=0;ct<w.mipmaps.length;ct++)j.__webglFramebuffer[at][ct]=i.createFramebuffer()}else j.__webglFramebuffer[at]=i.createFramebuffer()}else{if(w.mipmaps.length>0){j.__webglFramebuffer=[];for(let at=0;at<w.mipmaps.length;at++)j.__webglFramebuffer[at]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(At)for(let at=0,ct=pt.length;at<ct;at++){let Tt=n.get(pt[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Rt(D)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let at=0;at<pt.length;at++){let ct=pt[at];j.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[at]);let Tt=r.convert(ct.format,ct.colorSpace),H=r.convert(ct.type),ht=b(ct.internalFormat,Tt,H,ct.normalized,ct.colorSpace,D.isXRRenderTarget===!0),rt=ue(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,ht,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,j.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(j.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),qt(i.TEXTURE_CUBE_MAP,w);for(let at=0;at<6;at++)if(w.mipmaps.length>0)for(let ct=0;ct<w.mipmaps.length;ct++)St(j.__webglFramebuffer[at][ct],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ct);else St(j.__webglFramebuffer[at],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);v(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(At){for(let at=0,ct=pt.length;at<ct;at++){let Tt=pt[at],H=n.get(Tt),ht=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ht=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,H.__webglTexture),qt(ht,Tt),St(j.__webglFramebuffer,D,Tt,i.COLOR_ATTACHMENT0+at,ht,0),v(Tt)&&y(ht)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(at=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,_t.__webglTexture),qt(at,w),w.mipmaps.length>0)for(let ct=0;ct<w.mipmaps.length;ct++)St(j.__webglFramebuffer[ct],D,w,i.COLOR_ATTACHMENT0,at,ct);else St(j.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,at,0);v(w)?y(at):w.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&re(D)}function Y(D){let w=D.textures;for(let j=0,_t=w.length;j<_t;j++){let pt=w[j];if(v(pt)&&pt.mipmapsAutoUpdate===!0){let Et=S(D),At=n.get(pt).__webglTexture;e.bindTexture(Et,At),y(Et),e.unbindTexture()}}}let Ue=[];function ie(D){if(D.samples>0){if(Rt(D)===!1){let w=D.textures,j=D.width,_t=D.height,pt=i.COLOR_BUFFER_BIT,Et=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(D),at=w.length>1;if(at)for(let Tt=0;Tt<w.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<w.length;Tt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let H=n.get(w[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,j,_t,0,0,j,_t,pt,i.NEAREST),c===!0&&(Ue.length=0,Ue.push(i.COLOR_ATTACHMENT0+Tt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ue.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Tt=0;Tt<w.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let H=n.get(w[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,H,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ue(D){return Math.min(s.maxSamples,D.samples)}function Rt(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Te(D){let w=o.render.frame;u.get(D)!==w&&(u.set(D,w),D.update())}function Xt(D,w){let j=D.colorSpace,_t=D.format,pt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==vr&&j!==Si&&(pe.getTransfer(j)===we?(_t!==Zn||pt!==Sn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",j)),w}function $t(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=ot,this.resetTextureUnits=Z,this.getTextureUnits=K,this.setTextureUnits=ut,this.setTexture2D=tt,this.setTexture2DArray=dt,this.setTexture3D=lt,this.setTextureCube=mt,this.rebindTextures=se,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Rt,this.dispose=$}function f_(i,t){function e(n,s=Si){let r,o=pe.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===zc)return i.RGB;if(n===Zn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===Ua)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===Ba)return i.RGBA_INTEGER;if(n===Kr||n===jr||n===Qr||n===to)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===ka||n===Ha||n===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===eo||n===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Wa)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qa)return r.COMPRESSED_R11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_R11_EAC;if(n===eo)return r.COMPRESSED_RG11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===hl||n===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===cl)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===dl||n===no||n===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ei({vertexShader:d_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,f=null,x=typeof XRWebGLBinding!="undefined",m=new hh,g={},_=e.getContextAttributes(),v=null,y=null,S=[],b=[],M=new wt,E=null,I=null,T=new je;T.viewport=new De;let L=new je;L.viewport=new De;let O=[T,L],V=new Ta,N=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let tt=S[B];return tt===void 0&&(tt=new Ls,S[B]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(B){let tt=S[B];return tt===void 0&&(tt=new Ls,S[B]=tt),tt.getGripSpace()},this.getHand=function(B){let tt=S[B];return tt===void 0&&(tt=new Ls,S[B]=tt),tt.getHandSpace()};function nt(B){let tt=b.indexOf(B.inputSource);if(tt===-1)return;let dt=S[tt];dt!==void 0&&(dt.update(B.inputSource,B.frame,l||o),dt.dispatchEvent({type:B.type,data:B.inputSource}))}function U(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",J);for(let B=0;B<S.length;B++){let tt=b[B];tt!==null&&(b[B]=null,S[B].disconnect(tt))}N=null,$=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(v),p=null,d=null,h=null,s=null,y=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),I!==null){let B=I.camera;B.fov=I.fov,B.zoom=I.zoom,B.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",U),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,lt=null,mt=null;_.depth&&(mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=_.stencil?Mi:gi,lt=_.stencil?ss:qn);let Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new An(d.textureWidth,d.textureHeight,{format:Zn,type:Sn,depthTexture:new _i(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let dt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new An(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(B){for(let tt=0;tt<B.removed.length;tt++){let dt=B.removed[tt],lt=b.indexOf(dt);lt>=0&&(b[lt]=null,S[lt].disconnect(dt))}for(let tt=0;tt<B.added.length;tt++){let dt=B.added[tt],lt=b.indexOf(dt);if(lt===-1){for(let Ft=0;Ft<S.length;Ft++)if(Ft>=b.length){b.push(dt),lt=Ft;break}else if(b[Ft]===null){b[Ft]=dt,lt=Ft;break}if(lt===-1)break}let mt=S[lt];mt&&mt.connect(dt)}}function k(B,tt){tt===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(tt.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let tt=B.near,dt=B.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),V.near=L.near=T.near=tt,V.far=L.far=T.far=dt,(N!==V.near||$!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),N=V.near,$=V.far),V.layers.mask=B.layers.mask|6,T.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;let lt=B.parent,mt=V.cameras;k(V,lt);for(let Ft=0;Ft<mt.length;Ft++)k(mt[Ft],lt);V.projectionMatrix.copy(T.projectionMatrix),V.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&B.isPerspectiveCamera&&(I={camera:B,fov:B.fov,zoom:B.zoom}),Z(B,V,lt)};function Z(B,tt,dt){dt===null?B.matrix.copy(tt.matrixWorld):(B.matrix.copy(dt.matrixWorld),B.matrix.invert(),B.matrix.multiply(tt.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(tt.projectionMatrix),B.projectionMatrixInverse.copy(tt.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ta*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(B){c=B,d!==null&&(d.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(B){return g[B]};let K=null;function ut(B,tt){if(u=tt.getViewerPose(l||o),f=tt,u!==null){let dt=u.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let lt=!1;dt.length!==V.cameras.length&&(V.cameras.length=0,lt=!0);for(let Ot=0;Ot<dt.length;Ot++){let qt=dt[Ot],Jt=null;if(p!==null)Jt=p.getViewport(qt);else{let Mt=h.getViewSubImage(d,qt);Jt=Mt.viewport,Ot===0&&(t.setRenderTargetTextures(y,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(y))}let ft=O[Ot];ft===void 0&&(ft=new je,ft.layers.enable(Ot),ft.viewport=new De,O[Ot]=ft),ft.matrix.fromArray(qt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(qt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Ot===0&&(V.matrix.copy(ft.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),lt===!0&&V.cameras.push(ft)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ot=h.getDepthInformation(dt[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Ot=0;Ot<dt.length;Ot++){let qt=dt[Ot].camera;if(qt){let Jt=g[qt];Jt||(Jt=new Pr,g[qt]=Jt);let ft=h.getCameraImage(qt);Jt.sourceTexture=ft}}}}for(let dt=0;dt<S.length;dt++){let lt=b[dt],mt=S[dt];lt!==null&&mt!==void 0&&mt.update(lt,tt,l||o)}K&&K(B,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),f=null}let ot=new vf;ot.setAnimationLoop(ut),this.setAnimationLoop=function(B){K=B},this.dispose=function(){}}},m_=new le,If=new jt;If.set(-1,0,0,0,1,0,0,0,1);function g_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Yc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,v,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,_,v):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(If),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x_(i,t,e,n){let s={},r={};function o(_,v){let y=v.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,v){let y=s[_.id];y===void 0&&(f(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",m));let S=v.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(l(_),r[_.id]=b)}function c(_){let v=i.createBuffer(),y=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(_){let v=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,M=y.length;b<M;b++){let E=y[b];if(Array.isArray(E))for(let I=0,T=E.length;I<T;I++)u(E[I],b,I,S);else u(E,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,v,y,S){if(d(_,v,y,S)===!0){let b=_.__offset,M=_.value;if(Array.isArray(M)){let E=0;for(let I=0;I<M.length;I++){let T=M[I],L=x(T,!0);h(T,_.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(M,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function h(_,v,y){typeof _=="number"||typeof _=="boolean"?v[y]=_:_.isMatrix3?(v[y]=_.elements[0],v[y+1]=_.elements[1],v[y+2]=_.elements[2],v[y+3]=0,v[y+4]=_.elements[3],v[y+5]=_.elements[4],v[y+6]=_.elements[5],v[y+7]=0,v[y+8]=_.elements[6],v[y+9]=_.elements[7],v[y+10]=_.elements[8],v[y+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-y),y):_.toArray(v,y)}function d(_,v,y,S){let b=_.value,M=v+"_"+y;if(Array.isArray(b)){S[M]===void 0&&(S[M]=[]);let E=S[M],I=!1;for(let T=0;T<b.length;T++)p(b[T],E,T)===!0&&(I=!0);return I}return p(b,S,M)}function p(_,v,y){if(v[y]===void 0)return typeof _=="number"||typeof _=="boolean"?v[y]=_:ArrayBuffer.isView(_)?v[y]=_.slice():v[y]=_.clone(),!0;{let S=v[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return v[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function f(_){let v=_.uniforms,y=0,S=16;for(let M=0,E=v.length;M<E;M++){let I=Array.isArray(v[M])?v[M]:[v[M]];for(let T=0,L=I.length;T<L;T++){let O=I[T],V=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(v[M])||Array.isArray(O.value),$=y;for(let U=0,J=V.length;U<J;U++){let k=V[U],Z=x(k,N),K=y%S,ut=K%Z.boundary,ot=K+ut;y+=ut,ot!==0&&S-ot<Z.storage&&(y+=S-ot),U===0&&($=y),y+=Z.storage}let nt=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new nt((y-$)/Float32Array.BYTES_PER_ELEMENT),O.__offset=$}}let b=y%S;return b>0&&(y+=S-b),_.__size=y,_.__cache={},this}function x(_,v){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let v=_.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var __=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function y_(){return si===null&&(si=new Rr(__,16,16,zi,Yn),si.name="DFG_LUT",si.minFilter=dn,si.magFilter=dn,si.wrapS=Kn,si.wrapT=Kn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var qs=class{constructor(t={}){let{canvas:e=zu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Sn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=p,m=new Set([Ba,Oa,Fa]),g=new Set([Sn,qn,Vs,ss,Na,Da]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,b=null,M=[],E=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,O=null,V=null,N=null,$=null;this._outputColorSpace=Ze;let nt=0,U=0,J=null,k=-1,Z=null,K=new De,ut=new De,ot=null,B=new Vt(0),tt=0,dt=e.width,lt=e.height,mt=1,Ft=null,ee=null,Ot=new De(0,0,dt,lt),qt=new De(0,0,dt,lt),Jt=!1,ft=new Ni,Mt=new sa,xt=!1,Pt=!1,St=new le,Qt=new z,Gt=new De,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function ce(){return J===null?mt:1}let Y=n;function Ue(R,q){return e.getContext(R,q)}let ie,ue,Rt,Te,Xt,$t,D,w,j,_t,pt,Et,At,at,ct,Tt,H,ht,rt,bt,vt,A,C;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",W,!1),e.addEventListener("webglcontextrestored",X,!1),e.addEventListener("webglcontextcreationerror",G,!1),Y===null){let q="webgl2";if(Y=Ue(q,R),Y===null)throw Ue(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}P()}catch(R){throw e.removeEventListener("webglcontextlost",W,!1),e.removeEventListener("webglcontextrestored",X,!1),e.removeEventListener("webglcontextcreationerror",G,!1),Kt("WebGLRenderer: "+R.message),R}function P(){ie=new Ig(Y),ie.init(),vt=new f_(Y,ie),ue=new yg(Y,ie,t,vt),Rt=new h_(Y,ie),ue.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),V=Y.createFramebuffer(),N=Y.createFramebuffer(),$=Y.createFramebuffer(),Te=new Ng(Y),Xt=new $x,$t=new u_(Y,ie,Rt,Xt,ue,vt,Te),D=new Cg(T),w=new Up(Y),A=new xg(Y,w),j=new Pg(Y,w,Te,A),_t=new Ug(Y,j,w,A,Te),ht=new Dg(Y,ue,$t),ct=new vg(Xt),pt=new Jx(T,D,ie,ue,A,ct),Et=new g_(T,Xt),At=new jx,at=new s_(ie),H=new gg(T,D,Rt,_t,f,c),Tt=new c_(T,_t,ue),C=new x_(Y,Te,ue,Rt),rt=new _g(Y,ie,Te),bt=new Lg(Y,ie,Te),Te.programs=pt.programs,T.capabilities=ue,T.extensions=ie,T.properties=Xt,T.renderLists=At,T.shadowMap=Tt,T.state=Rt,T.info=Te}x!==Sn&&(I=new Og(x,e.width,e.height,a,s,r));let F=new uh(T,Y);this.xr=F,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(R){R!==void 0&&(mt=R,this.setSize(dt,lt,!1))},this.getSize=function(R){return R.set(dt,lt)},this.setSize=function(R,q,st=!0){if(F.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=R,lt=q,e.width=Math.floor(R*mt),e.height=Math.floor(q*mt),st===!0&&(e.style.width=R+"px",e.style.height=q+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(dt*mt,lt*mt).floor()},this.setDrawingBufferSize=function(R,q,st){dt=R,lt=q,mt=st,e.width=Math.floor(R*st),e.height=Math.floor(q*st),this.setViewport(0,0,R,q)},this.setEffects=function(R){if(x===Sn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let q=0;q<R.length;q++)if(R[q].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(K)},this.getViewport=function(R){return R.copy(Ot)},this.setViewport=function(R,q,st,Q){R.isVector4?Ot.set(R.x,R.y,R.z,R.w):Ot.set(R,q,st,Q),Rt.viewport(K.copy(Ot).multiplyScalar(ce()).round())},this.getScissor=function(R){return R.copy(qt)},this.setScissor=function(R,q,st,Q){R.isVector4?qt.set(R.x,R.y,R.z,R.w):qt.set(R,q,st,Q),Rt.scissor(ut.copy(qt).multiplyScalar(ce()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(R){Rt.setScissorTest(Jt=R)},this.setOpaqueSort=function(R){Ft=R},this.setTransparentSort=function(R){ee=R},this.getClearColor=function(R){return R.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,st=!0){let Q=0;if(R){let et=!1;if(J!==null){let It=J.texture.format;et=m.has(It)}if(et){let It=J.texture.type,zt=g.has(It),Ct=H.getClearColor(),Dt=H.getClearAlpha(),Wt=Ct.r,ne=Ct.g,fe=Ct.b;zt?(_[0]=Wt,_[1]=ne,_[2]=fe,_[3]=Dt,Y.clearBufferuiv(Y.COLOR,0,_)):(v[0]=Wt,v[1]=ne,v[2]=fe,v[3]=Dt,Y.clearBufferiv(Y.COLOR,0,v))}else Q|=Y.COLOR_BUFFER_BIT}q&&(Q|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(Q|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Y.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){e.removeEventListener("webglcontextlost",W,!1),e.removeEventListener("webglcontextrestored",X,!1),e.removeEventListener("webglcontextcreationerror",G,!1),H.dispose(),At.dispose(),at.dispose(),$t.dispose(),Xt.dispose(),D.dispose(),_t.dispose(),j.dispose(),A.dispose(),C.dispose(),pt.dispose(),F.dispose(),F.removeEventListener("sessionstart",oe),F.removeEventListener("sessionend",Pe),Le.stop()};function W(R){R.preventDefault(),Wc("WebGLRenderer: Context Lost."),L=!0}function X(){Wc("WebGLRenderer: Context Restored."),L=!1;let R=Te.autoReset,q=Tt.enabled,st=Tt.autoUpdate,Q=Tt.needsUpdate,et=Tt.type;P(),Te.autoReset=R,Tt.enabled=q,Tt.autoUpdate=st,Tt.needsUpdate=Q,Tt.type=et}function G(R){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function it(R){let q=R.target;q.removeEventListener("dispose",it),gt(q)}function gt(R){yt(R),Xt.remove(R)}function yt(R){let q=Xt.get(R).programs;q!==void 0&&(q.forEach(function(st){pt.releaseProgram(st)}),R.isShaderMaterial&&pt.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,st,Q,et,It){q===null&&(q=re);let zt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Ct=or(R,q,st,Q,et);Rt.setMaterial(Q,zt);let Dt=st.index,Wt=1;if(Q.wireframe===!0){if(Dt=j.getWireframeAttribute(st),Dt===void 0)return;Wt=2}let ne=st.drawRange,fe=st.attributes.position,kt=ne.start*Wt,de=(ne.start+ne.count)*Wt;It!==null&&(kt=Math.max(kt,It.start*Wt),de=Math.min(de,(It.start+It.count)*Wt)),Dt!==null?(kt=Math.max(kt,0),de=Math.min(de,Dt.count)):fe!=null&&(kt=Math.max(kt,0),de=Math.min(de,fe.count));let ke=de-kt;if(ke<0||ke===1/0)return;A.setup(et,Q,Ct,st,Dt);let Ie,Ce=rt;if(Dt!==null&&(Ie=w.get(Dt),Ce=bt,Ce.setIndex(Ie)),et.isMesh)Q.wireframe===!0?(Rt.setLineWidth(Q.wireframeLinewidth*ce()),Ce.setMode(Y.LINES)):Ce.setMode(Y.TRIANGLES);else if(et.isLine){let tn=Q.linewidth;tn===void 0&&(tn=1),Rt.setLineWidth(tn*ce()),et.isLineSegments?Ce.setMode(Y.LINES):et.isLineLoop?Ce.setMode(Y.LINE_LOOP):Ce.setMode(Y.LINE_STRIP)}else et.isPoints?Ce.setMode(Y.POINTS):et.isSprite&&Ce.setMode(Y.TRIANGLES);if(et.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Ce.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let tn=et._multiDrawStarts,Ht=et._multiDrawCounts,fn=et._multiDrawCount,be=Dt?w.get(Dt).bytesPerElement:1,Wi=Xt.get(Q).currentProgram.getUniforms();for(let en=0;en<fn;en++)Wi.setValue(Y,"_gl_DrawID",en),Ce.render(tn[en]/be,Ht[en])}else if(et.isInstancedMesh)Ce.renderInstances(kt,ke,et.count);else if(st.isInstancedBufferGeometry){let tn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Ht=Math.min(st.instanceCount,tn);Ce.renderInstances(kt,ke,Ht)}else Ce.render(kt,ke)};function Ut(R,q,st,Q){O!==null&&R.isNodeMaterial&&O.setObject(Q,R),xt===!0&&ct.setState(R,st,!1),R.transparent===!0&&R.side===Ve&&R.forceSinglePass===!1?(R.side=gn,R.needsUpdate=!0,Ln(R,q,Q),R.side=ni,R.needsUpdate=!0,Ln(R,q,Q),R.side=Ve):Ln(R,q,Q)}this.compile=function(R,q,st=null){st===null&&(st=R),O!==null&&O.renderStart(R,q,st),b=at.get(st),b.init(q),E.push(b),st.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),R!==st&&R.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Pt=this.localClippingEnabled,xt=ct.init(this.clippingPlanes,Pt),xt===!0&&ct.setGlobalState(this.clippingPlanes,q),O!==null&&Tt.render(b.state.shadowsArray,st,q);let Q=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let It=et.material;if(It)if(Array.isArray(It))for(let zt=0;zt<It.length;zt++){let Ct=It[zt];Ut(Ct,st,q,et),Q.add(Ct)}else Ut(It,st,q,et),Q.add(It)}),b=E.pop(),O!==null&&O.renderEnd(),Q},this.compileAsync=function(R,q,st=null){let Q=this.compile(R,q,st);return new Promise(et=>{function It(){if(Q.forEach(function(zt){let Dt=Xt.get(zt).currentProgram;(Dt===void 0||Dt.isReady())&&Q.delete(zt)}),Q.size===0){et(R);return}setTimeout(It,10)}ie.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let te=null;function xe(R){te&&te(R)}function oe(){Le.stop()}function Pe(){Le.start()}let Le=new vf;Le.setAnimationLoop(xe),typeof self!="undefined"&&Le.setContext(self),this.setAnimationLoop=function(R){te=R,F.setAnimationLoop(R),R===null?Le.stop():Le.start()},F.addEventListener("sessionstart",oe),F.addEventListener("sessionend",Pe),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(R,q);let st=F.enabled===!0&&F.isPresenting===!0,Q=I!==null&&(J===null||st)&&I.begin(T,J);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(F.cameraAutoUpdate===!0&&F.updateCamera(q),q=F.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,q,J),b=at.get(R,E.length),b.init(q),b.state.textureUnits=$t.getTextureUnits(),E.push(b),St.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Mt.setFromArrayCamera(q):ft.setFromProjectionMatrix(St,Dn,q.reversedDepth),Pt=this.localClippingEnabled,xt=ct.init(this.clippingPlanes,Pt),S=At.get(R,M.length),S.init(),M.push(S),this.info.render.frame++,F.enabled===!0&&F.isPresenting===!0){let zt=T.xr.getDepthSensingMesh();zt!==null&&hn(zt,q,-1/0,T.sortObjects)}hn(R,q,0,T.sortObjects),S.finish(),O!==null&&O.updateLights(b.state.lightsArray),T.sortObjects===!0&&S.sort(Ft,ee),se=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,se&&H.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),xt===!0&&ct.beginShadows();let et=b.state.shadowsArray;if(Tt.render(et,R,q),xt===!0&&ct.endShadows(),(Q&&I.hasRenderPass())===!1){let zt=S.opaque,Ct=S.transmissive;if(b.setupLights(),q.isArrayCamera){let Dt=q.cameras;if(Ct.length>0)for(let Wt=0,ne=Dt.length;Wt<ne;Wt++){let fe=Dt[Wt];Re(zt,Ct,R,fe)}se&&H.render(R);for(let Wt=0,ne=Dt.length;Wt<ne;Wt++){let fe=Dt[Wt];Vi(S,R,fe,fe.viewport)}}else Ct.length>0&&Re(zt,Ct,R,q),se&&H.render(R),Vi(S,R,q)}J!==null&&U===0&&($t.updateMultisampleRenderTarget(J),$t.updateRenderTargetMipmap(J)),Q&&I.end(T),R.isScene===!0&&R.onAfterRender(T,R,q),A.resetDefaultState(),k=-1,Z=null,E.pop(),E.length>0?(b=E[E.length-1],$t.setTextureUnits(b.state.textureUnits),xt===!0&&ct.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,O!==null&&O.renderEnd()};function hn(R,q,st,Q){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let zt=q.isArrayCamera?Mt:ft;if(!R.frustumCulled||R.intersectsFrustum(zt)){Q&&Gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(St);let Ct=_t.update(R),Dt=R.material;Dt.visible&&S.push(R,Ct,Dt,st,Gt.z,null,q)}}else if(R.isMesh||R.isLine||R.isPoints){let zt=q.isArrayCamera?Mt:ft;if(!R.frustumCulled||R.intersectsFrustum(zt)){let Ct=_t.update(R),Dt=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Gt.copy(R.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Gt.copy(Ct.boundingSphere.center)),Gt.applyMatrix4(R.matrixWorld).applyMatrix4(St)),Array.isArray(Dt)){let Wt=Ct.groups;for(let ne=0,fe=Wt.length;ne<fe;ne++){let kt=Wt[ne],de=Dt[kt.materialIndex];de&&de.visible&&S.push(R,Ct,de,st,Gt.z,kt,q)}}else Dt.visible&&S.push(R,Ct,Dt,st,Gt.z,null,q)}}}let It=R.children;for(let zt=0,Ct=It.length;zt<Ct;zt++)hn(It[zt],q,st,Q)}function Vi(R,q,st,Q){let{opaque:et,transmissive:It,transparent:zt}=R;b.setupLightsView(st),xt===!0&&ct.setGlobalState(T.clippingPlanes,st),Q&&Rt.viewport(K.copy(Q)),et.length>0&&Fe(et,q,st),It.length>0&&Fe(It,q,st),zt.length>0&&Fe(zt,q,st),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Re(R,q,st,Q){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let kt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new An(1,1,{generateMipmaps:!0,type:kt?Yn:Sn,minFilter:vi,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let It=b.state.transmissionRenderTarget[Q.id],zt=Q.viewport||K;It.setSize(zt.z*T.transmissionResolutionScale,zt.w*T.transmissionResolutionScale);let Ct=T.getRenderTarget(),Dt=T.getActiveCubeFace(),Wt=T.getActiveMipmapLevel();T.setRenderTarget(It),T.getClearColor(B),tt=T.getClearAlpha(),tt<1&&T.setClearColor(16777215,.5),T.clear(),se&&H.render(st);let ne=T.toneMapping;T.toneMapping=ii;let fe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),xt===!0&&ct.setGlobalState(T.clippingPlanes,Q),Fe(R,st,Q),$t.updateMultisampleRenderTarget(It),$t.updateRenderTargetMipmap(It),ie.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let de=0,ke=q.length;de<ke;de++){let Ie=q[de],{object:Ce,geometry:tn,material:Ht,group:fn}=Ie;if(Ht.side===Ve&&Ce.layers.test(Q.layers)){let be=Ht.side;Ht.side=gn,Ht.needsUpdate=!0,un(Ce,st,Q,tn,Ht,fn),Ht.side=be,Ht.needsUpdate=!0,kt=!0}}kt===!0&&($t.updateMultisampleRenderTarget(It),$t.updateRenderTargetMipmap(It))}T.setRenderTarget(Ct,Dt,Wt),T.setClearColor(B,tt),fe!==void 0&&(Q.viewport=fe),T.toneMapping=ne}function Fe(R,q,st){let Q=q.isScene===!0?q.overrideMaterial:null;for(let et=0,It=R.length;et<It;et++){let zt=R[et],{object:Ct,geometry:Dt,group:Wt}=zt,ne=zt.material;ne.allowOverride===!0&&Q!==null&&(ne=Q),Ct.layers.test(st.layers)&&un(Ct,q,st,Dt,ne,Wt)}}function un(R,q,st,Q,et,It){O!==null&&et.isNodeMaterial&&O.setObject(R,et),R.onBeforeRender(T,q,st,Q,et,It),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(T,q,st,Q,R,It),et.transparent===!0&&et.side===Ve&&et.forceSinglePass===!1?(et.side=gn,et.needsUpdate=!0,T.renderBufferDirect(st,q,Q,et,R,It),et.side=ni,et.needsUpdate=!0,T.renderBufferDirect(st,q,Q,et,R,It),et.side=Ve):T.renderBufferDirect(st,q,Q,et,R,It),R.onAfterRender(T,q,st,Q,et,It)}function bn(R){let q=0;for(let st of R)st.texture!==null&&q++;return q}function Ln(R,q,st){q.isScene!==!0&&(q=re);let Q=Xt.get(R),et=b.state.lights,It=b.state.shadowsArray,zt=et.state.version,Ct=pt.getParameters(R,et.state,It,q,st,b.state.lightProbeGridArray),Dt=pt.getProgramCacheKey(Ct),Wt=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?q.environment:null,Q.fog=q.fog;let ne=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=D.get(R.envMap||Q.environment,ne),Q.envMapRotation=Q.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",it),Wt=new Map,Q.programs=Wt,Q.programVariants=new Map);let fe=Wt.get(Dt);if(fe!==void 0){if(Q.currentProgram===fe&&Q.lightsStateVersion===zt)return us(R,Ct),fe}else Ct.uniforms=pt.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,st,Ct),R.onBeforeCompile(Ct,T),fe=pt.acquireProgram(Ct,Dt),Wt.set(Dt,fe),Q.uniforms=Ct.uniforms;let kt=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=ct.uniform),us(R,Ct),Q.needsLights=lr(R),Q.lightsStateVersion=zt,Q.needsLights&&(kt.ambientLightColor.value=et.state.ambient,kt.lightProbe.value=et.state.probe,kt.sunLights.value=et.state.sun,kt.sunLightShadows.value=et.state.sunShadow,kt.directionalLights.value=et.state.directional,kt.directionalLightShadows.value=et.state.directionalShadow,kt.spotLights.value=et.state.spot,kt.spotLightShadows.value=et.state.spotShadow,kt.rectAreaLights.value=et.state.rectArea,kt.ltc_1.value=et.state.rectAreaLTC1,kt.ltc_2.value=et.state.rectAreaLTC2,kt.pointLights.value=et.state.point,kt.pointLightShadows.value=et.state.pointShadow,kt.hemisphereLights.value=et.state.hemi,kt.sunShadowMatrix.value=et.state.sunShadowMatrix,kt.sunShadowCascade.value=et.state.sunShadowCascade,kt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,kt.spotLightMatrix.value=et.state.spotLightMatrix,kt.spotLightMap.value=et.state.spotLightMap,kt.pointShadowMatrix.value=et.state.pointShadowMatrix),Q.numLightProbeGrids=bn(b.state.lightProbeGridArray),Q.currentProgram=fe,Q.uniformsList=null,fe}function sr(R,q,st,Q,et){let It=Xt.get(R),zt=It.currentProgram.id+","+Q+","+et,Ct=It.programVariants.get(zt);return Ct===void 0?(Ct=Ln(R,q,st),It.programVariants.set(zt,Ct)):(It.currentProgram=Ct,It.uniformsList=null,It.outputColorSpace=Q,It.toneMapping=et),Ct}function rr(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=Xs.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function us(R,q){let st=Xt.get(R);st.outputColorSpace=q.outputColorSpace,st.batching=q.batching,st.batchingColor=q.batchingColor,st.instancing=q.instancing,st.instancingColor=q.instancingColor,st.instancingMorph=q.instancingMorph,st.skinning=q.skinning,st.morphTargets=q.morphTargets,st.morphNormals=q.morphNormals,st.morphColors=q.morphColors,st.morphTargetsCount=q.morphTargetsCount,st.numClippingPlanes=q.numClippingPlanes,st.numIntersection=q.numClipIntersection,st.vertexAlphas=q.vertexAlphas,st.vertexTangents=q.vertexTangents,st.toneMapping=q.toneMapping}function or(R,q,st,Q,et){q.isScene!==!0&&(q=re),$t.resetTextureUnits();let It=q.fog,zt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?q.environment:null,Ct=J===null?T.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:pe.workingColorSpace,Dt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Wt=D.get(Q.envMap||zt,Dt),ne=Q.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,fe=!!st.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),kt=!!st.morphAttributes.position,de=!!st.morphAttributes.normal,ke=!!st.morphAttributes.color,Ie=ii;Q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ie=T.toneMapping);let Ce=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,tn=Ce!==void 0?Ce.length:0,Ht=Xt.get(Q),fn=b.state.lights;if(xt===!0&&(Pt===!0||R!==Z)){let Oe=R===Z&&Q.id===k;ct.setState(Q,R,Oe)}let be=!1,Wi=!1;Q.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==fn.state.version||et.isBatchedMesh&&Ht.batching===!1||!et.isBatchedMesh&&Ht.batching===!0||et.isBatchedMesh&&Ht.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Ht.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Ht.instancing===!1||!et.isInstancedMesh&&Ht.instancing===!0||et.isSkinnedMesh&&Ht.skinning===!1||!et.isSkinnedMesh&&Ht.skinning===!0||et.isInstancedMesh&&Ht.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Ht.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Ht.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Ht.instancingMorph===!1&&et.morphTexture!==null||Ht.envMap!==Wt||Q.fog===!0&&Ht.fog!==It||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ct.numPlanes||Ht.numIntersection!==ct.numIntersection)||Ht.vertexAlphas!==ne||Ht.vertexTangents!==fe||Ht.morphTargets!==kt||Ht.morphNormals!==de||Ht.morphColors!==ke||Ht.morphTargetsCount!==tn||Ht.numLightProbeGrids!==bn(b.state.lightProbeGridArray)?be=!0:(Ht.outputColorSpace!==Ct||Ht.toneMapping!==Ie)&&(Wi=!0):(be=!0,Ht.__version=Q.version);let en=Ht.currentProgram;(be===!0||Wi===!0)&&(en=Wi===!0?sr(Q,q,et,Ct,Ie):Ln(Q,q,et),O&&Q.isNodeMaterial&&O.onUpdateProgram(Q,en,Ht));let _o=!1,Ti=!1,Xi=!1,ve=en.getUniforms(),Ke=Ht.uniforms;if(Rt.useProgram(en.program)&&(_o=!0,Ti=!0,Xi=!0),Q.id!==k&&(k=Q.id,Ti=!0),_o||Z!==R){Rt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ve.setValue(Y,"projectionMatrix",R.projectionMatrix),ve.setValue(Y,"viewMatrix",R.matrixWorldInverse);let qe=ve.map.cameraPosition;qe!==void 0&&qe.setValue(Y,Qt.setFromMatrixPosition(R.matrixWorld)),ue.logarithmicDepthBuffer&&ve.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ve.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,Ti=!0,Xi=!0)}if(Ht.needsLights&&(fn.state.sunShadowMap.length>0&&ve.setValue(Y,"sunShadowMap",fn.state.sunShadowMap,$t),fn.state.directionalShadowMap.length>0&&ve.setValue(Y,"directionalShadowMap",fn.state.directionalShadowMap,$t),fn.state.spotShadowMap.length>0&&ve.setValue(Y,"spotShadowMap",fn.state.spotShadowMap,$t),fn.state.pointShadowMap.length>0&&ve.setValue(Y,"pointShadowMap",fn.state.pointShadowMap,$t)),et.isSkinnedMesh){ve.setOptional(Y,et,"bindMatrix"),ve.setOptional(Y,et,"bindMatrixInverse");let Oe=et.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ve.setValue(Y,"boneTexture",Oe.boneTexture,$t))}et.isBatchedMesh&&(ve.setOptional(Y,et,"batchingTexture"),ve.setValue(Y,"batchingTexture",et._matricesTexture,$t),ve.setOptional(Y,et,"batchingIdTexture"),ve.setValue(Y,"batchingIdTexture",et._indirectTexture,$t),ve.setOptional(Y,et,"batchingColorTexture"),et._colorsTexture!==null&&ve.setValue(Y,"batchingColorTexture",et._colorsTexture,$t));let Gn=st.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&ht.update(et,st,en),(Ti||Ht.receiveShadow!==et.receiveShadow)&&(Ht.receiveShadow=et.receiveShadow,ve.setValue(Y,"receiveShadow",et.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&q.environment!==null&&(Ke.envMapIntensity.value=q.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=y_()),Ti){if(ve.setValue(Y,"toneMappingExposure",T.toneMappingExposure),Ht.needsLights&&ar(Ke,Xi),It&&Q.fog===!0&&Et.refreshFogUniforms(Ke,It),Et.refreshMaterialUniforms(Ke,Q,mt,lt,b.state.transmissionRenderTarget[R.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Oe=y,qe=0;for(let ci of b.state.lightProbeGridArray)ci.texture!==null&&(Oe.textures[qe]=ci.texture,Oe.min[qe]=ci.boundingBox.min,Oe.max[qe]=ci.boundingBox.max,Oe.resolution[qe]=ci.resolution,qe++);for(let ci in Oe)Oe[ci].length=qe;Ke.probesSH.value=Oe.textures,Ke.probesMin.value=Oe.min,Ke.probesMax.value=Oe.max,Ke.probesResolution.value=Oe.resolution}Xs.upload(Y,rr(Ht),Ke,$t)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Xs.upload(Y,rr(Ht),Ke,$t),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ve.setValue(Y,"center",et.center),ve.setValue(Y,"modelViewMatrix",et.modelViewMatrix),ve.setValue(Y,"normalMatrix",et.normalMatrix),ve.setValue(Y,"modelMatrix",et.matrixWorld),Q.uniformsGroups!==void 0){let Oe=Q.uniformsGroups;for(let qe=0,ci=Oe.length;qe<ci;qe++){let Ah=Oe[qe];C.update(Ah,en),C.bind(Ah,en)}}return en}function ar(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.sunLights.needsUpdate=q,R.sunLightShadows.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function lr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(R,q,st){let Q=Xt.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Xt.get(R.texture).__webglTexture=q,Xt.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:st,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let st=Xt.get(R);st.__webglFramebuffer=q,st.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,st=0){J=R,nt=q,U=st;let Q=null,et=!1,It=!1;if(R){let Ct=Xt.get(R);if(Ct.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(Y.FRAMEBUFFER,Ct.__webglFramebuffer),K.copy(R.viewport),ut.copy(R.scissor),ot=R.scissorTest,Rt.viewport(K),Rt.scissor(ut),Rt.setScissorTest(ot),k=-1;return}else if(Ct.__webglFramebuffer===void 0)$t.setupRenderTarget(R);else if(Ct.__hasExternalTextures)$t.rebindTextures(R,Xt.get(R.texture).__webglTexture,Xt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ne=R.depthTexture;if(Ct.__boundDepthTexture!==ne){if(ne!==null&&Xt.has(ne)&&(R.width!==ne.image.width||R.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(R)}}let Dt=R.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(It=!0);let Wt=Xt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Wt[q])?Q=Wt[q][st]:Q=Wt[q],et=!0):R.samples>0&&$t.useMultisampledRTT(R)===!1?Q=Xt.get(R).__webglMultisampledFramebuffer:Array.isArray(Wt)?Q=Wt[st]:Q=Wt,K.copy(R.viewport),ut.copy(R.scissor),ot=R.scissorTest}else K.copy(Ot).multiplyScalar(mt).floor(),ut.copy(qt).multiplyScalar(mt).floor(),ot=Jt;if(st!==0&&(Q=V),Rt.bindFramebuffer(Y.FRAMEBUFFER,Q)&&Rt.drawBuffers(R,Q),Rt.viewport(K),Rt.scissor(ut),Rt.setScissorTest(ot),et){let Ct=Xt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ct.__webglTexture,st)}else if(It){let Ct=q;for(let Dt=0;Dt<R.textures.length;Dt++){let Wt=Xt.get(R.textures[Dt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Dt,Wt.__webglTexture,st,Ct)}}else if(R!==null&&st!==0){let Ct=Xt.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ct.__webglTexture,st)}k=-1};function xo(R){let q=Xt.get(R);return(q.__readFormat!==R.format||q.__readType!==R.type)&&(q.__readFormat=R.format,q.__readType=R.type,q.__formatReadable=ue.textureFormatReadable(R.format),q.__typeReadable=ue.textureTypeReadable(R.type)),q}this.readRenderTargetPixels=function(R,q,st,Q,et,It,zt,Ct=0){if(!(R&&R.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Dt=Dt[zt],Array.isArray(Dt)&&(Dt=Dt[0])),Dt){Rt.bindFramebuffer(Y.FRAMEBUFFER,Dt);try{let Wt=R.textures[Ct],ne=Wt.format,fe=Wt.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ct);let kt=xo(Wt);if(kt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-Q&&st>=0&&st<=R.height-et&&Y.readPixels(q,st,Q,et,vt.convert(ne),vt.convert(fe),It)}finally{let Wt=J!==null?Xt.get(J).__webglFramebuffer:null;Rt.bindFramebuffer(Y.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,q,st,Q,et,It,zt,Ct=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Dt=Dt[zt],Array.isArray(Dt)&&(Dt=Dt[0])),Dt)if(q>=0&&q<=R.width-Q&&st>=0&&st<=R.height-et){Rt.bindFramebuffer(Y.FRAMEBUFFER,Dt);let Wt=R.textures[Ct],ne=Wt.format,fe=Wt.type;R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ct);let kt=xo(Wt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,de),Y.bufferData(Y.PIXEL_PACK_BUFFER,It.byteLength,Y.STREAM_READ),Y.readPixels(q,st,Q,et,vt.convert(ne),vt.convert(fe),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let ke=J!==null?Xt.get(J).__webglFramebuffer:null;Rt.bindFramebuffer(Y.FRAMEBUFFER,ke);let Ie=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Hu(Y,Ie,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,de),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,It),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(de),Y.deleteSync(Ie),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,st=0){let Q=Math.pow(2,-st),et=Math.floor(R.image.width*Q),It=Math.floor(R.image.height*Q),zt=q!==null?q.x:0,Ct=q!==null?q.y:0;$t.setTexture2D(R,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,st,0,0,zt,Ct,et,It),Rt.unbindTexture()},this.copyTextureToTexture=function(R,q,st=null,Q=null,et=0,It=0){let zt,Ct,Dt,Wt,ne,fe,kt,de,ke,Ie=R.isCompressedTexture?R.mipmaps[It]:R.image;if(st!==null)zt=st.max.x-st.min.x,Ct=st.max.y-st.min.y,Dt=st.isBox3?st.max.z-st.min.z:1,Wt=st.min.x,ne=st.min.y,fe=st.isBox3?st.min.z:0;else{let ve=Math.pow(2,-et);zt=Math.floor(Ie.width*ve),Ct=Math.floor(Ie.height*ve),R.isDataArrayTexture?Dt=Ie.depth:R.isData3DTexture?Dt=Math.floor(Ie.depth*ve):Dt=1,Wt=0,ne=0,fe=0}Q!==null?(kt=Q.x,de=Q.y,ke=Q.z):(kt=0,de=0,ke=0);let Ce=vt.convert(q.format),tn=vt.convert(q.type),Ht;q.isData3DTexture?($t.setTexture3D(q,0),Ht=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?($t.setTexture2DArray(q,0),Ht=Y.TEXTURE_2D_ARRAY):($t.setTexture2D(q,0),Ht=Y.TEXTURE_2D),Rt.activeTexture(Y.TEXTURE0),Rt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),Rt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Rt.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);let fn=Rt.getParameter(Y.UNPACK_ROW_LENGTH),be=Rt.getParameter(Y.UNPACK_IMAGE_HEIGHT),Wi=Rt.getParameter(Y.UNPACK_SKIP_PIXELS),en=Rt.getParameter(Y.UNPACK_SKIP_ROWS),_o=Rt.getParameter(Y.UNPACK_SKIP_IMAGES);Rt.pixelStorei(Y.UNPACK_ROW_LENGTH,Ie.width),Rt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ie.height),Rt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Wt),Rt.pixelStorei(Y.UNPACK_SKIP_ROWS,ne),Rt.pixelStorei(Y.UNPACK_SKIP_IMAGES,fe);let Ti=R.isDataArrayTexture||R.isData3DTexture,Xi=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let ve=Xt.get(R),Ke=Xt.get(q),Gn=Xt.get(ve.__renderTarget),Oe=Xt.get(Ke.__renderTarget);Rt.bindFramebuffer(Y.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Rt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let qe=0;qe<Dt;qe++)Ti&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Xt.get(R).__webglTexture,et,fe+qe),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Xt.get(q).__webglTexture,It,ke+qe)),Y.blitFramebuffer(Wt,ne,Wt+zt,ne+Ct,kt,de,kt+zt,de+Ct,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Rt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||Xt.has(R)){let ve=Xt.get(R),Ke=Xt.get(q);Rt.bindFramebuffer(Y.READ_FRAMEBUFFER,N),Rt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,$);for(let Gn=0;Gn<Dt;Gn++)Ti?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ve.__webglTexture,et,fe+Gn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ve.__webglTexture,et),Xi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ke.__webglTexture,It,ke+Gn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ke.__webglTexture,It),et!==0?Y.blitFramebuffer(Wt,ne,Wt+zt,ne+Ct,kt,de,kt+zt,de+Ct,Y.COLOR_BUFFER_BIT,Y.NEAREST):Xi?Y.copyTexSubImage3D(Ht,It,kt,de,ke+Gn,Wt,ne,zt,Ct):Y.copyTexSubImage2D(Ht,It,kt,de,Wt,ne,zt,Ct);Rt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Xi?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(Ht,It,kt,de,ke,zt,Ct,Dt,Ce,tn,Ie.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ht,It,kt,de,ke,zt,Ct,Dt,Ce,Ie.data):Y.texSubImage3D(Ht,It,kt,de,ke,zt,Ct,Dt,Ce,tn,Ie):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,It,kt,de,zt,Ct,Ce,tn,Ie.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,It,kt,de,Ie.width,Ie.height,Ce,Ie.data):Y.texSubImage2D(Y.TEXTURE_2D,It,kt,de,zt,Ct,Ce,tn,Ie);Rt.pixelStorei(Y.UNPACK_ROW_LENGTH,fn),Rt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,be),Rt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Wi),Rt.pixelStorei(Y.UNPACK_SKIP_ROWS,en),Rt.pixelStorei(Y.UNPACK_SKIP_IMAGES,_o),It===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ht),Rt.unbindTexture()},this.initRenderTarget=function(R){Xt.get(R).__webglFramebuffer===void 0&&$t.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$t.setTextureCube(R,0):R.isData3DTexture?$t.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$t.setTexture2DArray(R,0):$t.setTexture2D(R,0),Rt.unbindTexture()},this.resetState=function(){nt=0,U=0,J=null,Rt.reset(),A.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var zn="corner",Pn="curve",Pf={"kamakura-72-v2":{baseY:.42,r:.6,hills:[[-7,-3.9,.85,.7]],tiles:{T00:{at:[-11.15,1.45]},T01:{at:[-12.31,1.45]},T02:{at:[-13.6,1.45],turn:zn},T03:{at:[-13.6,.124]},T04:{at:[-13.6,-1.073],rise:.1},T05:{at:[-13.6,-2.4],turn:zn},T06:{at:[-12.214,-2.4]},T07:{at:[-10.957,-2.4]},T08:{at:[-9.7,-2.4]},T09:{at:[-9.7,-3.66]},T10:{at:[-9.7,-5.05],turn:zn},T11:{at:[-11.1,-5.05]},T12:{at:[-12.5,-5.05],turn:zn},T13:{at:[-12.5,-6.75]},T14:{at:[-12.5,-8.29]},T15:{at:[-12.5,-9.83]},T16:{at:[-12.5,-11.5],turn:zn},T17:{at:[-11.085,-11.5]},T18:{at:[-11.215,-6.75]},T19:{at:[-9.8,-6.75],turn:zn},T20:{at:[-9.8,-8.42]},T21:{at:[-9.8,-9.96]},T22:{at:[-9.8,-11.5]},T23:{at:[-9.8,-13.135],rise:-.1},T24:{at:[-9.8,-14.9],turn:zn},T25:{at:[-8.2,-14.9]},T26:{at:[-6.735,-14.9]},T27:{at:[-5.268,-14.9]},T28:{at:[-3.8,-14.9]},T29:{at:[-2.35,-14.9]},T30:{at:[-.9,-14.5],turn:Pn},T31:{at:[.15,-13.45],turn:Pn},T32:{at:[.5,-12.05],turn:Pn},T33:{at:[.2,-10.62],turn:Pn},T34:{at:[-.78,-9.42]},T35:{at:[-1.87,-8.33],rise:.45},T36:{at:[-3,-7.2]},T37:{at:[-4.435,-7.2],rise:.42},T38:{at:[-6,-7.2],turn:zn},T39:{at:[-6,-5.43],rise:.48},T40:{at:[-6,-3.785]},T41:{at:[-6,-2.143],rise:-.5},T42:{at:[-3,-5.557]},T43:{at:[-3,-3.914]},T44:{at:[-3,-2.271],rise:.4},T45:{at:[-3,-.5],turn:zn},T46:{at:[-4.565,-.5]},T47:{at:[-6,-.5]},T48:{at:[-7.06,.56],rise:-.46},T49:{at:[-8.12,1.62],rise:-.39},T50:{at:[-9.18,2.68]},T51:{at:[-10.24,3.74]},T52:{at:[-11.2,4.7]},T53:{at:[-11.9,5.85],turn:Pn},T54:{at:[-11.75,7.2],turn:Pn},T55:{at:[-10.6,7.95],turn:Pn},T56:{at:[-9.15,7.97],turn:Pn},T57:{at:[-7.65,7.87],turn:Pn},T58:{at:[-6.12,7.9],turn:Pn},T59:{at:[-4.58,8.1],turn:Pn},T60:{at:[-3.04,8.3],turn:Pn},T61:{at:[-1.5,8.35],turn:Pn},T62:{at:[.04,8.3]},T63:{at:[1.56,8.3]},T64:{at:[3.2,8.3],turn:zn},T65:{at:[3.2,6.843]},T66:{at:[3.2,5.515]},T67:{at:[3.2,4.187]},T68:{at:[3.2,2.859]},T69:{at:[3.2,1.4],turn:zn},T70:{at:[1.5,1.4],turn:zn},T71:{at:[1.5,3]}},fences:[[["T36","T37","T38","T39","T40","T41","T47"],1],[["T43","T44","T45","T46"],-1],[["T47","T48","T49"],1]],scenery:{r304:[[-14.6,10.2],[-13.7,8.6],[-13.25,6.9],[-12.95,5.3],[-12,4.04],[-11,3.04],[-9.6,1.64],[-8.45,.49],[-7.85,-.9],[-7.75,-2.6],[-7.85,-4.7],[-8.1,-6.8],[-8.15,-9],[-7.5,-12],[-6.35,-14],[-6.02,-15.6],[-6.2,-19.5]],monorail:[[-8.6,-19.6],[-11.8,-17.4],[-15.4,-14.6],[-16.2,-9.6],[-16,-5.2],[-15.8,-.6],[-15.6,2.6],[-14.95,4.9],[-16,6.1],[-19.5,7]],stationWest:[-14.95,4.9],schools:{nishi:[-14.4,-4.25,[.2,-1.3]],tebiro:[-14.6,-7.6,[.2,-1.35]],kamakura:[-15.3,7.6,null],shichiri:[-7.9,5.4,[.1,-1.25]]}}}};var Zs=.9,$e=.085;function Df(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function vl(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Lf(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=p=>p*p*(3-2*p),a=vl(e,n),c=vl(e+1,n),l=vl(e,n+1),u=vl(e+1,n+1),h=o(s),d=o(r);return a+(c-a)*h+(l-a)*d+(a-c-l+u)*h*d}var Qe=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},ki=(i,t,e)=>i+(t-i)*e,fh=[[-4.6,-4.4,2.2,2.3],[-.2,-3.6,1.8,1.9],[3.8,-12.6,2.6,3.2],[-1.7,-11.2,1.7,2],[2.4,-17.8,2.6,3],[-11.1,-10.9,.9,.7],[-17.6,-12,3,3],[-17.2,-3,2.8,2.6],[-15.3,4.6,1.5,1.2],[-6.2,3.6,2.4,1.6],[-1.6,4.2,1.9,1.7],[-3.5,10.9,1.2,1.3],[4.7,-2.7,2,2.2],[8.4,1.8,3,3.2],[7.6,-6.6,3.4,3.6],[-12.4,-.4,1.6,.35]];function xn(i){return 10.2+.06*(i+14)+1.25*Math.exp(-Math.pow((i+3.5)/1.3,2))}function v_(i,t,e){let n=.32+.22*Lf(i*.42+11,t*.42-7)+.1*Lf(i*1.1,t*1.1);for(let[r,o,a,c]of fh){let l=((i-r)*(i-r)+(t-o)*(t-o))/(a*a);l<9&&(n+=c*Math.exp(-l))}if(e)for(let[r,o,a,c]of e)n+=c*Math.exp(-((i-r)**2+(t-o)**2)/(a*a));t<-18.5&&(n+=(-18.5-t)*.55),i>8.5&&(n+=(i-8.5)*.5),i<-18.5&&(n+=(-18.5-i)*.45);let s=t-xn(i);return s>0?.06-Math.min(s,6)*.32:.06+(n-.06)*Qe(0,-1.8,s)}var Ml=i=>({x:-i.z,z:i.x}),os=.7,M_=.12,S_=.5,Nf=Zs/2;function b_(i,t,e,n){let s=t.x*e.z-t.z*e.x>0?1:-1,r=Ml(t),o=Ml(e),a=h=>{let d=s*h;return Math.max(.05,d>0?ki(n,M_,Math.min(1.2,d/Nf)):ki(n,S_,-d/Nf))},c=os-n+n*Math.PI/4,l=(h,d)=>{let p=h>1,f=p?2-h:h,x=a(d),m=s*d+x,g=os-m,_=f*(g+x*Math.PI/4),v=p?{x:-e.x,z:-e.z}:t,y=p?o:r;if(_<=g)return{x:i.x-v.x*(os-_)+y.x*d,z:i.z-v.z*(os-_)+y.z*d};let S=(_-g)/x,b=i.x-v.x*m+y.x*(d+s*x),M=i.z-v.z*m+y.z*(d+s*x);return{x:b+x*(-s*y.x*Math.cos(S)+v.x*Math.sin(S)),z:M+x*(-s*y.z*Math.cos(S)+v.z*Math.sin(S))}};return{V:i,r:n,half:c,at:l,dir:h=>{let d=h>1?2-h:h,p=Math.max(0,(d*c-(os-n))/n),f=h>1?Math.PI/2-p:p;return{x:t.x*Math.cos(f)+e.x*Math.sin(f),z:t.z*Math.cos(f)+e.z*Math.sin(f)}},side:s,mid:l(1,0),inward:{x:(e.x-t.x)*Math.SQRT1_2,z:(e.z-t.z)*Math.SQRT1_2}}}function E_(i,t,e,n){let s=Math.hypot(t.x-i.x,t.z-i.z),r=s*.95,o=64,a=p=>{let f=p*p,x=f*p,m=2*x-3*f+1,g=x-2*f+p,_=-2*x+3*f,v=x-f;return{x:m*i.x+g*r*e.x+_*t.x+v*r*n.x,z:m*i.z+g*r*e.z+_*t.z+v*r*n.z}},c=[0],l=a(0);for(let p=1;p<=o;p++){let f=a(p/o);c.push(c[p-1]+Math.hypot(f.x-l.x,f.z-l.z)),l=f}let u=c[o],h=p=>{let f=Math.max(0,Math.min(1,p))*u,x=0,m=o;for(;m-x>1;){let g=x+m>>1;c[g]<f?x=g:m=g}return(x+(f-c[x])/(c[m]-c[x]||1))/o},d=p=>{let f=a(Math.max(0,p-.002)),x=a(Math.min(1,p+.002)),m=x.x-f.x,g=x.z-f.z,_=Math.hypot(m,g)||1;return{x:m/_,z:g/_}};return{arc:u,uOf:h,at:(p,f)=>{let x=h(p),m=a(x);if(!f)return m;let g=Ml(d(x));return{x:m.x+g.x*f,z:m.z+g.z*f}},dir:p=>d(h(p))}}function Sl(i){let t=Pf[i.boardId]||null,e=(U,J)=>v_(U,J,t&&t.hills),n=t&&t.scenery||{},s=Object.assign({},w_,n,n.r304?{r304:Uf(n.r304)}:null),r=new Map(i.tiles.map(U=>[U.id,[]]));for(let U of i.tiles)for(let J of U.next)r.get(J).push(U.id);let o=new Map,a=i.tiles;if(t){let U=k=>{let[Z,K]=t.tiles[k].at;return{x:Z,z:K}},J=(k,Z)=>{let K=Z.x-k.x,ut=Z.z-k.z,ot=Math.hypot(K,ut)||1;return{x:K/ot,z:ut/ot}};for(let k of i.tiles)t.tiles[k.id].turn==="corner"&&o.set(k.id,b_(U(k.id),J(U(r.get(k.id)[0]),U(k.id)),J(U(k.id),U(k.next[0])),t.r));a=i.tiles.map(k=>{let Z=o.get(k.id),K=Z?Z.mid:U(k.id);return Object.assign({},k,{anchor:{x:K.x,z:K.z}})})}let c=new Map(a.map(U=>[U.id,U])),l=U=>c.get(U).anchor,u=U=>o.has(U)?o.get(U).V:l(U),h=new Map;for(let U of a){let J=u(U.id),k=(tt,dt)=>{let lt=0,mt=0;for(let Ft of tt){let ee=u(Ft),Ot=(ee.x-J.x)*dt,qt=(ee.z-J.z)*dt,Jt=t&&Math.hypot(Ot,qt)||1;lt+=Ot/Jt/tt.length,mt+=qt/Jt/tt.length}return{x:lt,z:mt}},Z=k(U.next,1),K=k(r.get(U.id),-1);if(t&&!t.tiles[U.id].turn&&U.next.length===1&&r.get(U.id).length===1){let tt=t.tiles[r.get(U.id)[0]].turn==="curve",dt=t.tiles[U.next[0]].turn==="curve";dt&&!tt?Z=K:tt&&!dt&&(K=Z)}let ut=Z.x+K.x,ot=Z.z+K.z,B=Math.hypot(ut,ot)||1;h.set(U.id,{x:ut/B,z:ot/B})}let d=[],p=new Map;for(let U of a)for(let J of U.next){let k=o.get(U.id),Z=o.get(J),K=U.anchor,ut=l(J),ot;if(!t||t.tiles[U.id].turn==="curve"||t.tiles[J].turn==="curve")ot=E_(K,ut,h.get(U.id),h.get(J));else{let tt=u(U.id),dt=u(J),lt=Math.hypot(dt.x-tt.x,dt.z-tt.z),mt={x:(dt.x-tt.x)/lt,z:(dt.z-tt.z)/lt},Ft=Ml(mt),ee=k?k.half:0,Ot=Z?Z.half:0,qt=k?os:0,Jt=lt-qt-(Z?os:0),ft=ee+Jt+Ot;ot={arc:ft,uOf:Mt=>Mt,at:(Mt,xt=0)=>{let Pt=Mt*ft;if(Pt<ee)return k.at(1+Pt/ee,xt);if(Pt>ee+Jt&&Ot)return Z.at((Pt-ee-Jt)/Ot,xt);let St=qt+Pt-ee;return{x:tt.x+mt.x*St+Ft.x*xt,z:tt.z+mt.z*St+Ft.z*xt}},dir:Mt=>{let xt=Mt*ft;return xt<ee?k.dir(1+xt/ee):xt>ee+Jt&&Ot?Z.dir((xt-ee-Jt)/Ot):mt}}}let B={from:U.id,to:J,len:Math.hypot(ut.x-K.x,ut.z-K.z),arc:ot.arc,plan:ot};d.push(B),p.set(U.id+">"+J,B)}let f=new Map,x=new Map;if(t){let U=k=>{let Z=r.get(k).map(ut=>p.get(ut+">"+k).arc/2),K=c.get(k).next.map(ut=>p.get(k+">"+ut).arc/2);return[Z[0]||0,K[0]||0]},J=new Map([[a[0].id,t.baseY]]);for(let k of a){let Z=J.get(k.id),K=t.tiles[k.id].rise||0,[ut,ot]=U(k.id);x.set(k.id,K/(ut+ot||1)),f.set(k.id,Z+K*ut/(ut+ot||1));for(let B of k.next)J.set(B,Z+K)}}else{for(let U of a){let{x:J,z:k}=U.anchor,Z=e(J,k)*2,K=2;for(let ut=0;ut<8;ut++){let ot=ut/8*Math.PI*2;Z+=e(J+Math.cos(ot)*.9,k+Math.sin(ot)*.9),K+=1}f.set(U.id,Math.max(.18,Z/K))}for(let U=0;U<2;U++){let J=new Map;for(let k of a){let Z=k.next.concat(r.get(k.id)),K=f.get(k.id)*2;for(let ut of Z)K+=f.get(ut);J.set(k.id,K/(2+Z.length))}for(let[k,Z]of J)f.set(k,Z)}for(let U of a)x.set(U.id,0)}let m=.12;for(let U of d){let{plan:J,arc:k}=U,Z=f.get(U.from),K=f.get(U.to),ut=x.get(U.from),ot=x.get(U.to),B=t?tt=>{let dt=tt*k,lt=dt-k/2,mt=lt<=-m?0:lt>=m?lt:(lt+m)**2/(4*m);return Z+ut*dt+(ot-ut)*mt}:tt=>ki(Z,K,Qe(0,1,J.uOf(tt)));U.atF=(tt,dt)=>{let lt=Math.max(0,Math.min(1,tt)),mt=J.at(lt,dt);return mt.y=B(lt),mt},U.dirF=tt=>J.dir(Math.max(0,Math.min(1,tt))),U.gradF=tt=>{let dt=Math.max(0,tt-.02),lt=Math.min(1,tt+.02);return(B(lt)-B(dt))/((lt-dt)*k||1)},U.uOf=J.uOf,U.at=U.atF,U.dir=U.dirF}let g=[];for(let U of d){let J=Math.max(8,Math.ceil(U.len/.12));for(let k=0;k<=J;k++){let Z=U.at(k/J);g.push(Z)}}for(let[U,J]of o)g.push({x:J.V.x,y:f.get(U),z:J.V.z});let _=1,v=new Map,y=(U,J)=>U*10007+J;for(let U of g){let J=y(Math.floor(U.x/_),Math.floor(U.z/_));v.has(J)||v.set(J,[]),v.get(J).push(U)}function S(U,J,k=3){let Z=Math.floor(U/_),K=Math.floor(J/_),ut=1/0,ot=0;for(let B=-k;B<=k;B++)for(let tt=-k;tt<=k;tt++){let dt=v.get(y(Z+B,K+tt));if(dt)for(let lt of dt){let mt=(lt.x-U)*(lt.x-U)+(lt.z-J)*(lt.z-J);mt<ut&&(ut=mt,ot=lt.y)}}return{d:Math.sqrt(ut),y:ot}}function b(U,J){let k=Math.floor(U/_),Z=Math.floor(J/_),K=0,ut=0;for(let ot=-3;ot<=3;ot++)for(let B=-3;B<=3;B++){let tt=v.get(y(k+ot,Z+B));if(tt)for(let dt of tt){let lt=(dt.x-U)**2+(dt.z-J)**2+.01,mt=1/(lt*lt*lt);K+=dt.y*mt,ut+=mt}}return K/ut}function M(U,J){let k=e(U,J),Z=S(U,J);return Z.d===1/0?k:(t&&Z.d>.75&&Z.d<2.1&&(Z.y=ki(Z.y,b(U,J),Qe(.75,1,Z.d))),ki(Z.y-.02,k,Qe(t?.82:.62,2.1,Z.d)))}let E=new Map;for(let U of[s.r304,dh.wakamiya]){let J=_n(U,.15),k=J.map(Z=>{let K=0,ut=0;for(let ot of[-.5,-.25,0,.25,.5])K+=M(Z.x-Z.dz*ot,Z.z+Z.dx*ot),ut++;return K/ut});J.forEach((Z,K)=>{let ut=0,ot=0;for(let dt=-6;dt<=6;dt++){let lt=Math.max(0,Math.min(J.length-1,K+dt));ut+=k[lt],ot++}let B={x:Z.x,z:Z.z,y:Math.max(.07,ut/ot)},tt=y(Math.floor(Z.x/_),Math.floor(Z.z/_));E.has(tt)||E.set(tt,[]),E.get(tt).push(B)})}function I(U,J){let k=Math.floor(U/_),Z=Math.floor(J/_),K=1/0,ut=0;for(let ot=-2;ot<=2;ot++)for(let B=-2;B<=2;B++){let tt=E.get(y(k+ot,Z+B));if(tt)for(let dt of tt){let lt=(dt.x-U)**2+(dt.z-J)**2;lt<K&&(K=lt,ut=dt.y)}}return{d:Math.sqrt(K),y:ut}}let T=[];function L(U,J){let k=O(U,J),Z=null,K=.45;for(let ut of T){let ot=Math.max(Math.abs(U-ut.x),Math.abs(J-ut.z))-ut.half;ot<K&&(K=ot,Z=ut)}return Z?ki(k,ki(Z.y,k,Qe(.12,.45,K)),Qe(t?.68:.58,t?.82:.72,S(U,J,1).d)):k}function O(U,J){let k=M(U,J),Z=I(U,J);if(Z.d>=1.5)return k;let K=S(U,J),ut=1-Qe(.55,.8,K.d),ot=Math.max(Qe(.5,1.5,Z.d),ut);return ki(Z.y-.01,k,ot)}function V(U,J){let k=null,Z=1/0;for(let K of a){let ut=(K.anchor.x-U)**2+(K.anchor.z-J)**2;ut<Z&&(Z=ut,k=K)}return{tile:k,d:Math.sqrt(Z)}}let N=a.map(U=>U.anchor.x),$=a.map(U=>U.anchor.z),nt={minX:Math.min(...N),maxX:Math.max(...N),minZ:Math.min(...$),maxZ:Math.max(...$)};return{def:i,tiles:a,byId:c,prev:r,tileY:f,slope:x,tangent:h,corners:o,street:!!t,scenery:s,fences:t&&t.fences||[],hills:t?fh.concat(t.hills):fh,edges:d,edgeMap:p,samples:g,nearestPath:S,height:L,nearestTile:V,bounds:nt,flats:T,edge:(U,J)=>p.get(U+">"+J)||null,tilePos:U=>{let J=c.get(U);return{x:J.anchor.x,y:f.get(U),z:J.anchor.z}}}}function Uf(i,t=8){let e=[];for(let n=0;n<i.length-1;n++){let s=i[Math.max(0,n-1)],r=i[n],o=i[n+1],a=i[Math.min(i.length-1,n+2)];for(let c=0;c<t;c++){let l=c/t,u=h=>.5*(2*r[h]+(o[h]-s[h])*l+(2*s[h]-5*r[h]+4*o[h]-a[h])*l*l+(3*r[h]-s[h]-3*o[h]+a[h])*l*l*l);e.push([u(0),u(1)])}}return e.push(i[i.length-1]),e}var dh={r304:Uf([[-14.8,10.2],[-14.2,6.9],[-12.6,3.05],[-10.95,.1],[-8.6,-1.7],[-8.15,-4.5],[-8.9,-7.1],[-8.2,-9],[-7.5,-12],[-6.35,-14.3],[-6.2,-19.5]]),wakamiya:[[4.95,11.6],[4.95,-.9]]},T_=[[-8.6,-19.6],[-11.8,-17.4],[-15.4,-14.6],[-16.2,-9.6],[-15.9,-5.2],[-15.6,-.6],[-14.4,2.4],[-13,3.8],[-15,5.6],[-19.5,7.6]],w_={r304:dh.r304,wakamiya:dh.wakamiya,monorail:T_,stationWest:[-14.3,5],schools:{nishi:[-14.3,-4.3,[.3,1.25]],tebiro:[-14.6,-7.6,[.2,-1.35]],kamakura:[-14.7,7,null],shichiri:[-8.4,5.2,[.1,-1.25]]}};function Js(i,t=-24,e=16,n=.5){let s=[];for(let r=t;r<=e;r+=n)s.push([r,xn(r)-i]);return s}function _n(i,t){let e=[],n=0;for(let o=0;o<i.length-1;o++){let[a,c]=i[o],[l,u]=i[o+1],h=Math.hypot(l-a,u-c);h<1e-6||(e.push({x0:a,z0:c,dx:(l-a)/h,dz:(u-c)/h,l:h,start:n}),n+=h)}let s=[],r=0;for(let o=0;o<=n+1e-6;o+=t){for(;r<e.length-1&&o>e[r].start+e[r].l;)r++;let a=e[r],c=Math.min(a.l,o-a.start);s.push({x:a.x0+a.dx*c,z:a.z0+a.dz*c,dx:a.dx,dz:a.dz,s:o})}return s}var $s={start:{fill:"#ffd86b",ink:"#3b2f0a"},goal:{fill:"#ffd86b",ink:"#3b2f0a"},moneyPlus:{fill:"#f6e3a6",ink:"#5a4510"},moneyMinus:{fill:"#f4a594",ink:"#6b1f12"},talk:{fill:"#c3cbf2",ink:"#24306b"},pay:{fill:"#9fe3c4",ink:"#0f4d35"},chance:{fill:"#d3bdf0",ink:"#45207a"},job:{fill:"#8fd3f4",ink:"#0d3c57"},fork:{fill:"#ffe08a",ink:"#1f4d2b",border:"#1f6b3a"},house:{fill:"#ffe08a",ink:"#1f4d2b",border:"#1f6b3a"},training:{fill:"#a9e0e8",ink:"#0e4750"},maintenance:{fill:"#f0c39a",ink:"#5e3210"},card:{fill:"#f7b8cf",ink:"#6b1840"}};function bl(i){return i.type==="money"?i.delta>=0?"moneyPlus":"moneyMinus":i.type}var Ff={start:"station",goal:"flag",money:"coin",talk:"talk",pay:"pay",chance:"dice",job:"job",fork:"fork",house:"house",training:"study",maintenance:"wrench",card:"card"};function Of(i){switch(i.type){case"money":return(i.delta>0?"+":"\u2212")+Math.abs(i.delta)+"\u4E07";case"pay":return"\u7D66\u6599";case"chance":return"+"+i.win+"\uFF0F\u2212"+Math.abs(i.lose);case"training":return i.salaryBonus?"\u2212"+i.cost+"\u4E07 \u7D66\u6599+"+i.salaryBonus:"\u7814\u4FEE";case"maintenance":return"\u7DAD\u6301\u8CBB";case"card":return"\u30AB\u30FC\u30C9";case"talk":return"\u30C8\u30FC\u30AF";case"job":return"STOP";case"fork":return"STOP";case"house":return"STOP";case"goal":return"GOAL";case"start":return"START"}return""}var El={west:"#1f8a80",tebiro:"#3b73b0",ofuna:"#7660ad",kitakamakura:"#a8693f",yama:"#4d8f4f",coastwest:"#c4664a",shichiri:"#25809a",central:"#946238"},ph={west:"#8cc35a",tebiro:"#74b552",ofuna:"#7fb257",kitakamakura:"#a7ad57",yama:"#86c05a",coastwest:"#80b955",shichiri:"#86bc58",central:"#a3ab5a"};var cn=i=>new Vt(i),A_=cn("#9c7a3c"),R_=cn("#6da055"),C_=cn("#a69a82"),I_=cn("#f0dfae"),P_=cn("#d8c48a"),L_=cn("#7cc0bd"),N_=cn("#c9c6bb"),zf={x0:-30,x1:20,z0:-32,z1:26};function kf(i,t={}){let{x0:e,x1:n,z0:s,z1:r}=zf,o=t.step||.3,a=Math.ceil((n-e)/o),c=Math.ceil((r-s)/o),l=Object.keys(ph),u=Object.fromEntries(l.map(I=>[I,cn(ph[I])])),h=t.urban||[],d=(I,T)=>{let L=new Vt(0,0,0),O=0;for(let V of i.tiles){let N=(V.anchor.x-I)**2+(V.anchor.z-T)**2,$=Math.exp(-N/9);$<1e-4||(L.r+=u[V.zone].r*$,L.g+=u[V.zone].g*$,L.b+=u[V.zone].b*$,O+=$)}return O<.001?cn("#86b85c"):(L.multiplyScalar(1/O),O<.6&&L.lerp(cn("#86b85c"),1-O/.6),L)},p=(I,T)=>{let L=0,O=0;for(let V of i.tiles){let N=Math.exp(-((V.anchor.x-I)**2+(V.anchor.z-T)**2)/12);L+=N*(V.zone==="kitakamakura"||V.zone==="central"?1:0),O+=N}return O>.001?L/O:0},f=new Float32Array((a+1)*(c+1)*3),x=new Float32Array((a+1)*(c+1)*3),m=new Vt;for(let I=0;I<=c;I++)for(let T=0;T<=a;T++){let L=I*(a+1)+T;f[L*3]=e+T*o,f[L*3+1]=i.height(e+T*o,s+I*o),f[L*3+2]=s+I*o}let g=(I,T)=>f[(Math.max(0,Math.min(c,T))*(a+1)+Math.max(0,Math.min(a,I)))*3+1];for(let I=0;I<=c;I++)for(let T=0;T<=a;T++){let L=I*(a+1)+T,O=e+T*o,V=s+I*o,N=f[L*3+1],$=(g(T+1,I)-g(T-1,I))/(2*o),nt=(g(T,I+1)-g(T,I-1))/(2*o),U=1/Math.hypot($,1,nt),J=V-xn(O),k=Bf(O*.9,V*.9),Z=Bf(O*3.1+7,V*3.1-3);if(J>.05)m.copy(L_).lerp(cn("#3f8fa6"),Math.min(1,J/3));else if(J>-1.1||N<.12)m.copy(I_).lerp(cn("#f3e6bd"),Z*.5),J>-.3&&m.lerp(P_,Qe(-.3,.05,J)*.8);else{m.copy(d(O,V)),m.lerp(cn("#6f9e4a"),k*.35),m.offsetHSL(0,-.04,(Z-.5)*.05);let K=p(O,V),ut=Qe(1,2.4,N),ot=R_.clone().lerp(A_,K*.8);m.lerp(ot,ut*.8),U<.82&&m.lerp(C_,Qe(.82,.62,U)*.6);for(let tt of h){let dt=Math.hypot(O-tt[0],V-tt[1]);dt<tt[2]&&m.lerp(N_,Qe(tt[2],tt[2]*.55,dt)*.8)}let B=i.nearestPath(O,V,1);B.d<1&&m.lerp(cn("#a7cf78"),Qe(1,.6,B.d)*.35)}x[L*3]=m.r,x[L*3+1]=m.g,x[L*3+2]=m.b}let _=new ye({vertexColors:!0,roughness:.95,metalness:0}),v=new me(f,3),y=new me(x,3),S=new Float32Array(f.length);for(let I=0;I<=c;I++)for(let T=0;T<=a;T++){let L=(g(T+1,I)-g(T-1,I))/(2*o),O=(g(T,I+1)-g(T,I-1))/(2*o),V=Math.hypot(L,1,O),N=(I*(a+1)+T)*3;S[N]=-L/V,S[N+1]=1/V,S[N+2]=-O/V}let b=new me(S,3),M=new Me,E=28;M.name="terrain";for(let I=0;I<c;I+=E)for(let T=0;T<a;T+=E){let L=[],O=new vn,V=new z;for(let nt=I;nt<Math.min(c,I+E);nt++)for(let U=T;U<Math.min(a,T+E);U++){let J=nt*(a+1)+U,k=J+1,Z=J+a+1,K=Z+1;L.push(J,Z,k,k,Z,K),O.expandByPoint(V.fromArray(f,J*3)),O.expandByPoint(V.fromArray(f,K*3))}let N=new Se;N.setAttribute("position",v),N.setAttribute("normal",b),N.setAttribute("color",y),N.setIndex(L),N.boundingSphere=O.getBoundingSphere(new Qn);let $=new Lt(N,_);$.receiveShadow=!0,M.add($)}return M}function Tl(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function Bf(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),c=Tl(e,n),l=Tl(e+1,n),u=Tl(e,n+1),h=Tl(e+1,n+1);return c+(l-c)*o+(u-c)*a+(c-l-u+h)*o*a}function Hf(){let{x0:i,x1:t}=zf,e=t-i+40,n=34,s=new Cn(e,n,100,44);s.rotateX(-Math.PI/2),s.translate((i+t)/2,0,8+n/2);let r=s.attributes.position.array,o=new Float32Array(s.attributes.position.count*3),a=cn("#5fc4cf"),c=cn("#1f6f9a"),l=new Vt;for(let f=0;f<s.attributes.position.count;f++){let x=r[f*3],g=r[f*3+2]-xn(x);l.copy(a).lerp(c,Qe(.2,6,g)),o[f*3]=l.r,o[f*3+1]=l.g,o[f*3+2]=l.b}s.setAttribute("color",new me(o,3));let u=new ye({vertexColors:!0,transparent:!0,opacity:.9,roughness:.5,metalness:0}),h={value:0};u.onBeforeCompile=f=>{f.uniforms.uT=h,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;
varying vec2 vSea;`).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(vec3(-(0.024 * cos(position.x * 0.8 + uT * 0.9) + 0.0075 * cos(position.z * 1.1 - uT * 0.7 + position.x * 0.3)), 1.0, -0.0275 * cos(position.z * 1.1 - uT * 0.7 + position.x * 0.3)));").replace("#include <begin_vertex>",`#include <begin_vertex>
        vSea = position.xz;
        transformed.y += 0.03 * sin(position.x * 0.8 + uT * 0.9) + 0.025 * sin(position.z * 1.1 - uT * 0.7 + position.x * 0.3);`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT;
varying vec2 vSea;`).replace("#include <color_fragment>",`#include <color_fragment>
        float w1 = sin(vSea.y * 5.0 + 1.3 * sin(vSea.x * 0.9 + uT * 0.25) - uT * 0.9);
        float w2 = sin(vSea.x * 1.7 + vSea.y * 0.6 + uT * 0.2) * sin(vSea.x * 0.53 - 1.7);
        diffuseColor.rgb += 0.16 * smoothstep(0.93, 1.0, w1) * smoothstep(0.25, 0.8, w2);`)};let d=new Lt(s,u);d.name="sea",d.receiveShadow=!0;let p=[.1,.45].map((f,x)=>{let m=[];for(let v=i-10;v<=t+10;v+=.4)m.push(new z(v,.03,xn(v)+f));let g=new Hr(new Di(m),400,x?.035:.06,6,!1);g.scale(1,.25,1),g.translate(0,.02,0);let _=new Lt(g,new Fn({color:16055295,transparent:!0,opacity:.85,depthWrite:!1}));return d.add(_),_});return d.userData.update=f=>{h.value=f,p.forEach((x,m)=>{let g=f*.6+m*1.7;x.position.z=Math.sin(g)*.12,x.material.opacity=.45+.4*(.5+.5*Math.sin(g+1.2))})},d}var kn={size:.84,title:.155,amount:.158,number:.106,icon:.158,line:1.05,pillH:.178,pillPad:.05},Ks=304,as=Ks/kn.size,D_='"M PLUS Rounded 1c"',U_='"Hiragino Maru Gothic ProN", "Hiragino Sans", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif',lo=(i,t)=>`${t} ${(i*as).toFixed(1)}px ${D_}, ${U_}`,Gf={\u5730\u57DF\u30D5\u30EA\u30FC\u30DE\u30FC\u30B1\u30C3\u30C8:["\u5730\u57DF\u306E","\u30D5\u30EA\u30DE"],\u5C06\u6765\u306E\u4ED5\u4E8B\u3092\u6C7A\u3081\u308B:["\u4ED5\u4E8B\u3092","\u6C7A\u3081\u308B"],\u5C06\u6765\u306E\u4ED5\u4E8B\u3092\u9078\u3076:["\u4ED5\u4E8B\u3092","\u9078\u3076"],\u3061\u3087\u3063\u3068\u3057\u305F\u8D08\u308A\u7269:["\u3061\u3087\u3063\u3068","\u3057\u305F\u8D08\u308A\u7269"],\u6D77\u8FBA\u306E\u30EF\u30FC\u30AF\u30B7\u30E7\u30C3\u30D7:["\u6D77\u8FBA\u306E","\u30EF\u30FC\u30AF","\u30B7\u30E7\u30C3\u30D7"],\u6280\u80FD\u3092\u78E8\u304F:["\u6280\u80FD\u3092","\u78E8\u304F"],\u307E\u3061\u3092\u6B69\u304F:["\u307E\u3061\u3092","\u6B69\u304F"],\u751F\u6D3B\u9053\u5177\u306E\u6545\u969C:["\u751F\u6D3B\u9053\u5177","\u306E\u6545\u969C"],\u65B0\u3057\u3044\u6280\u80FD:["\u65B0\u3057\u3044","\u6280\u80FD"],\u99C5\u5468\u8FBA\u3067\u8CB7\u3044\u7269:["\u99C5\u5468\u8FBA\u3067","\u8CB7\u3044\u7269"],\u5730\u57DF\u30B5\u30FC\u30D3\u30B9:["\u5730\u57DF","\u30B5\u30FC\u30D3\u30B9"],\u897F\u938C\u5009\u99C5\u304B\u3089\u51FA\u767A:["\u897F\u938C\u5009\u99C5","\u304B\u3089\u51FA\u767A"],\u4E18\u3092\u4E0B\u308B\u7D66\u6599\u65E5:["\u4E18\u3092\u4E0B\u308B","\u7D66\u6599\u65E5"],\u5730\u57DF\u30B3\u30FC\u30B9\u5408\u6D41:["\u5730\u57DF\u30B3\u30FC\u30B9","\u5408\u6D41"],\u4E8C\u5EA6\u76EE\u306E\u4F4F\u307E\u3044\u70B9\u691C:["\u4E8C\u5EA6\u76EE\u306E","\u4F4F\u307E\u3044\u70B9\u691C"]},F_="\u30FC\u3063\u3083\u3085\u3087\u30C3\u30E3\u30E5\u30E7\u3001\u3002\uFF09\u300D";function Vf(i){if(Gf[i])return Gf[i];if(i.length<=5&&!/[のをに].{2,}$/.test(i.slice(1)))return[i];let t=null;for(let e=1;e<i.length;e++){let n=i.slice(0,e),s=i.slice(e);if(F_.includes(s[0]))continue;let o=(Math.max(0,n.length-5)+Math.max(0,s.length-5))*20+Math.abs(n.length-s.length)+(/[のをにとへ・]$/.test(n)?0:/^[のをに]/.test(s)?3:6)+(s.length<2?6:0);(!t||o<t.cost)&&(t={cost:o,l:[n,s]})}return t?t.l:[i]}var Wf=i=>i.type==="training"?i.cost?"\u2212"+i.cost+"\u4E07":"\u7814\u4FEE":Of(i);function O_(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var B_=i=>i.stop?"#b62f22":i.type==="money"?i.delta>=0?"#14693a":"#b0301c":i.type==="pay"?"#14693a":"#3b4650";function z_(i,t,e,n){let s=n.event,r=$s[bl(s)]||$s.moneyPlus,o=Ks,a=t+o/2,c=Vf(s.title),l=kn.title*kn.line*as*(c.length>2?.95:1),u=c.length*l,h=kn.pillH*as,d=kn.icon*as,p=c.length>2?.006*as:.026*as,f=d+u+h+p*2,x=e+(o-f)/2;i.textBaseline="middle",i.fillStyle=r.ink,i.font=lo(kn.number,700),i.textAlign="right",i.fillText(n.id.slice(1),a-d*.62,x+d/2+1),typeof window!="undefined"&&window.JGIcons&&window.JGIcons.draw(i,Ff[s.type]||"star",a,x+d/2,d,r.ink),x+=d+p,i.textAlign="center",i.font=lo(kn.title,800);let m=0;for(let[v,y]of c.entries())i.fillText(y,a,x+l*(v+.5)+1),m=Math.max(m,i.measureText(y).width-o);x+=u+p;let g=Wf(s);i.font=lo(kn.amount,800);let _=i.measureText(g).width+kn.pillPad*2*as;return i.fillStyle=B_(s),O_(i,a-_/2,x,_,h,h*.3),i.fill(),i.fillStyle="#fff",i.fillText(g,a,x+h/2+2),Math.max(m,_-o)}var k_=Math.PI/4+.2,wl=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i};function Xf(i,t){let e=i.length,n=Math.ceil(Math.sqrt(e)),s=Math.ceil(e/n),r=document.createElement("canvas");r.width=n*Ks,r.height=s*Ks;let o=r.getContext("2d"),a={overflow:[],webfont:!1,count:e},c=()=>{o.clearRect(0,0,r.width,r.height),a.overflow=[],i.forEach((y,S)=>{z_(o,S%n*Ks,Math.floor(S/n)*Ks,y.tile)>0&&a.overflow.push(y.tile.id)})};c();let l=new ti(r);l.colorSpace=Ze,l.anisotropy=t?t.capabilities.getMaxAnisotropy():4,l.premultiplyAlpha=!0;let u=!0;if(document.fonts&&document.fonts.load){let y=[...new Set(i.map(S=>S.tile.id+S.tile.event.title+Vf(S.tile.event.title).join("")+Wf(S.tile.event)).join(""))].join("");Promise.all([document.fonts.load(lo(kn.title,800),y),document.fonts.load(lo(kn.number,700),"0123456789")]).then(S=>{u&&S[0].length&&(a.webfont=!0,c(),l.needsUpdate=!0)}).catch(()=>{})}let h=new Float32Array(e*12),d=new Float32Array(e*12),p=new Float32Array(e*8),f=[],x=i.map((y,S)=>{let b=Math.cos(Math.atan(y.slope||0)),M=Math.sin(Math.atan(y.slope||0)),E=S%n/n,I=1-Math.floor(S/n)/s,T=1/n,L=1/s;p.set([E,I-L,E+T,I-L,E+T,I,E,I],S*8),f.push(S*4,S*4+1,S*4+2,S*4,S*4+2,S*4+3);let O=[-y.fwd.x*M,b,-y.fwd.z*M];for(let V=0;V<4;V++)d.set(O,S*12+V*3);return{s:y,F:[y.fwd.x*b,M,y.fwd.z*b],R:[-y.fwd.z,0,y.fwd.x],yaw:Math.atan2(y.fwd.x,y.fwd.z),k:0,a:null}}),m=(y,S)=>{let b=kn.size/2,M=Math.cos(y.a),E=Math.sin(y.a),{F:I,R:T,s:L}=y;[[-b,-b],[b,-b],[b,b],[-b,b]].forEach(([O,V],N)=>{let $=O*M+V*E,nt=V*M-O*E,U=S*12+N*3;h[U]=L.pos.x+T[0]*$+I[0]*nt,h[U+1]=L.pos.y+T[1]*$+I[1]*nt,h[U+2]=L.pos.z+T[2]*$+I[2]*nt})},g=new Se;g.setAttribute("position",new me(h,3)),g.setAttribute("normal",new me(d,3)),g.setAttribute("uv",new me(p,2)),g.setIndex(f);let _=new Lt(g,new ye({map:l,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));_.name="tile-labels",_.receiveShadow=!0,_.frustumCulled=!1,_.renderOrder=2;let v=performance.now();return{mesh:_,info:a,marks:x,dispose(){u=!1},orient(y,S){let b=Math.atan2(y,S),M=performance.now(),E=Math.min(.1,(M-v)/1e3);v=M;let I=!1;x.forEach((T,L)=>{let O=wl(T.yaw-b),V;T.s.free?V=O:((T.a==null||Math.abs(wl(O-T.k*Math.PI/2))>k_)&&(T.k=Math.round(O/(Math.PI/2))),V=T.k*Math.PI/2);let N=T.a==null?0:wl(V-T.a),$=T.a==null||T.s.free||Math.abs(N)<.002?V:T.a+N*(1-Math.exp(-9*E));(T.a==null||Math.abs(wl($-T.a))>1e-4)&&(T.a=$,m(T,L),I=!0)}),I&&(g.attributes.position.needsUpdate=!0)}}}var H_=Zs+.18,qf=$e-.026,G_=Zs/2+.012,Yf=.03,js=.12,co=.018,V_=Zs*.74,ho=class{constructor(){this.pos=[],this.col=[],this.idx=[]}add(t,e,n,s){return this.pos.push(t,e,n),s&&this.col.push(s.r,s.g,s.b),this.pos.length/3-1}geometry(){let t=new Se;return t.setAttribute("position",new Zt(this.pos,3)),this.col.length&&t.setAttribute("color",new Zt(this.col,3)),t.setIndex(this.idx),t.computeVertexNormals(),t}};function W_(i,t,e,n,s){let r=n.length,o=i.pos.length/3;for(let a=0;a<=e;a++)for(let[c,l]of n){let u=t.atF(a/e,c);i.add(u.x,s(u)+l,u.z)}for(let a=0;a<e;a++)for(let c=0;c<r-1;c++){let l=o+a*r+c,u=l+1,h=l+r,d=h+1;i.idx.push(l,u,h,u,d,h)}}function mh(i,t,e){let n=t.map(r=>r.pts.map(o=>i.add(o[0],o[1],o[2],r.c))),s=n[0].length;for(let r=0;r+1<n.length;r++)if(!t[r+1].seam)for(let o=0;o<s;o++){let a=(o+1)%s,c=n[r][o],l=n[r][a],u=n[r+1][o],h=n[r+1][a];i.idx.push(c,u,l,l,u,h)}e(n[n.length-1],s)}var gh=(i,t,e=1)=>{let n=new Vt(i),s={};return n.getHSL(s),n.setHSL(s.h,Math.min(1,s.s*e),Math.max(0,Math.min(1,s.l+t)))};function Zf(i,t){let e=new Me;e.name="ribbon";let n=new Map;for(let f of i.tiles){let x=i.prev.get(f.id).length,m=f.next.length,g=i.street||f.event.stop||!x||!m;(x!==1||m!==1||f.event.stop)&&n.set(f.id,g?V_:Zs*.62)}let s=f=>$s[bl(f.event)]||$s.moneyPlus,r=new ho,o=H_/2,a=[[-o-.03,-$e-.05],[-o-.012,-.035],[-o,-.01],[-o+.02,0],[0,0],[o-.02,0],[o,-.01],[o+.012,-.035],[o+.03,-$e-.05]];for(let f of i.edges){let x=[f.from,f.to].filter(m=>n.has(m)).map(m=>[i.tilePos(m),n.get(m)]);W_(r,f,Math.max(16,Math.ceil(f.arc/.045)),a,m=>{let g=m.y;for(let[_,v]of x){let y=Math.max(0,Math.min(1,(Math.hypot(m.x-_.x,m.z-_.z)-v-.1)/.45));g>_.y-.012&&(g=_.y-.012+(g-_.y+.012)*y)}return g+qf})}let c=(f,x,m,g=56)=>Array.from({length:g},(_,v)=>{let y=v/g*Math.PI*2;return[f.x+Math.cos(y)*x,m,f.z+Math.sin(y)*x]}),l=f=>(x,m)=>{for(let g=1;g<m-1;g++)f.idx.push(x[0],x[g+1],x[g])};for(let[f,x]of n){let m=i.tilePos(f),g=x+(i.street?.12:.09),_=m.y+qf;mh(r,[[g+.03,-$e-.05],[g+.012,-.035],[g,-.01],[g-.02,.001]].map(([v,y])=>({pts:c(m,v,_+y)})),l(r))}let u=new ho,h=[];for(let f of i.tiles){let x=i.tilePos(f.id),m=s(f),g=gh(m.fill,-.025,1.22),_=gh(m.fill,-.13),v=gh(m.fill,.045);if(n.has(f.id)){let ot=n.get(f.id),B=x.y+$e,tt=m.border?new Vt(m.border):null,dt=[{pts:c(x,ot,B-.045),c:_},{pts:c(x,ot,B-co*.8),c:_},{pts:c(x,ot-co,B),c:v},{pts:c(x,ot-co,B),c:tt||g,seam:!0}];tt&&dt.push({pts:c(x,ot-.062,B),c:tt},{pts:c(x,ot-.062,B),c:g,seam:!0}),mh(u,dt,l(u)),h.push({tile:f,pos:{x:x.x,y:B+.004,z:x.z},fwd:i.tangent.get(f.id),slope:0,free:!0});continue}let y=i.edge(i.prev.get(f.id)[0],f.id),S=i.edge(f.id,f.next[0]),b=n.get(y.from),M=n.get(S.to),E=b?Math.min(.85*y.arc,b+.045):y.arc/2+Yf,I=M?Math.max(.15*S.arc,S.arc-M-.045):S.arc/2-Yf,T=y.arc-E,L=T+I,O=i.slope.get(f.id),V=(ot,B)=>{let tt=ot<=T?y.atF((E+ot)/y.arc,B):S.atF((ot-T)/S.arc,B);return i.street&&(tt.y=x.y+O*(ot-T)),tt},N=[];for(let ot=0;ot<=7;ot++)N.push(js*(1-Math.cos(ot/7*Math.PI/2)));let $=Math.max(6,Math.ceil((L-js*2)/.05));for(let ot=1;ot<$;ot++)N.push(js+(L-js*2)*ot/$);for(let ot=7;ot>=0;ot--)N.push(L-js*(1-Math.cos(ot/7*Math.PI/2)));let nt=(ot,B)=>{let tt=js-ot,dt=lt=>N.map(mt=>{let Ft=ot+(L-ot*2)*(mt/L),ee=Math.min(Ft-ot,L-ot-Ft),Ot=ee<tt?tt-Math.sqrt(Math.max(0,tt*tt-(tt-ee)**2)):0,qt=V(Ft,lt*(G_-ot-Ot));return[qt.x,qt.y+$e+B,qt.z]});return dt(-1).concat(dt(1).reverse())},U=nt(co,0);mh(u,[{pts:nt(0,-.045),c:_},{pts:nt(0,-co*.8),c:_},{pts:U,c:v},{pts:U,c:g,seam:!0}],(ot,B)=>{for(let tt=0;tt<B/2-1;tt++){let dt=ot[tt],lt=ot[tt+1],mt=ot[B-1-tt],Ft=ot[B-2-tt];u.idx.push(dt,mt,lt,mt,Ft,lt)}});let J=i.corners.get(f.id),k=V(L/2,0),Z=L/2<=T?y.dirF((E+L/2)/y.arc):S.dirF((L/2-T)/S.arc);J&&(k.x=J.V.x+J.inward.x*.07,k.z=J.V.z+J.inward.z*.07,k.y=x.y);let K=J?{x:Math.round(y.dirF(.5).x*1e6)/1e6,z:y.dirF(.5).z}:Z,ut=i.street?O:(V(L/2+.2,0).y-V(L/2-.2,0).y)/.4;h.push({tile:f,pos:{x:k.x,y:k.y+$e+.004,z:k.z},fwd:K,slope:ut,free:!1})}let d=(f,x)=>{let m=new Lt(f.geometry(),x);return m.receiveShadow=!0,e.add(m),m};if(d(r,new ye({color:16181968,roughness:.85})).name="under",d(u,new ye({vertexColors:!0,roughness:.7})).name="plates",i.fences.length){let f=new ho,x=[[-.013,.1],[-.013,.13],[.013,.13],[.013,.1],[-.013,.1]],m=[...n].map(([_,v])=>[i.tilePos(_),v+.17]);for(let[_,v]of i.fences)for(let y=0;y+1<_.length;y++){let S=i.edge(_[y],_[y+1]),b=v*(o+.07),M=I=>{let T=S.atF(I,b);return m.every(([L,O])=>Math.hypot(T.x-L.x,T.z-L.z)>O)},E=Math.ceil(S.arc/.06);for(let I=0;I<E;I++)if(!(!M(I/E)||!M((I+1)/E))){for(let T of[0,-.055]){let L=f.pos.length/3;for(let O of[I/E,(I+1)/E])for(let[V,N]of x){let $=S.atF(O,b+V);f.add($.x,$.y+N+T+.02,$.z)}for(let O=0;O<4;O++)f.idx.push(L+O,L+O+1,L+O+5,L+O+1,L+O+6,L+O+5)}if(I%5===0){let T=S.atF(I/E,b),L=.022,O=f.pos.length/3;for(let V of[-.12,.175])for(let[N,$]of[[-L,-L],[L,-L],[L,L],[-L,L]])f.add(T.x+N,T.y+V,T.z+$);for(let V=0;V<4;V++){let N=(V+1)%4;f.idx.push(O+V,O+V+4,O+N,O+N,O+V+4,O+N+4)}f.idx.push(O+4,O+6,O+5,O+4,O+7,O+6)}}}let g=d(f,new ye({color:12160867,roughness:.9,flatShading:!0}));g.name="fence",g.castShadow=!0}let p=Xf(h,t);return e.add(p.mesh),{group:e,spots:h,labels:p,orient:p.orient,dispose:p.dispose}}var uo=new z;function Hn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;uo.copy(t),uo[n]=0,uo.normalize();let l=.5*o/(o+a),u=1-uo.angleTo(i)/c;return Math.sign(uo[e])===1?u*l:a/(o+a)+l+l*(1-u)}var oi=class i extends Ge{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,u=new z(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,f=h.length/6,x=new z,m=.5/o;for(let g=0,_=0;g<h.length;g+=3,_+=2)switch(c.fromArray(h,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[g+0]=u.x*Math.sign(c.x)+l.x*r,h[g+1]=u.y*Math.sign(c.y)+l.y*r,h[g+2]=u.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/f)){case 0:x.set(1,0,0),p[_+0]=Hn(x,l,"z","y",r,n),p[_+1]=1-Hn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[_+0]=1-Hn(x,l,"z","y",r,n),p[_+1]=1-Hn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[_+0]=1-Hn(x,l,"x","z",r,t),p[_+1]=Hn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[_+0]=1-Hn(x,l,"x","z",r,t),p[_+1]=1-Hn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[_+0]=1-Hn(x,l,"x","y",r,t),p[_+1]=1-Hn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[_+0]=Hn(x,l,"x","y",r,t),p[_+1]=1-Hn(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function fo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Se;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(e){let u=0,h=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let f=0;f<p.count;++f)h.push(p.getX(f)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Jf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][d]);let f=Jf(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(f)}}}return c}function Jf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new me(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let d=0,p=u.count;d<p;d++)for(let f=0;f<e;f++){let x=u.getComponent(d,f);a.setComponent(d+h,f,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function xh(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c=[],l=new Map,u=[],h=["getX","getY","getZ","getW"],d=t*.5,p=Math.log10(1/t),f=Math.pow(10,p),x=d*f;for(let g=0;g<r;g++){let _=n?n.getX(g):g,v="";for(let y=0,S=a.length;y<S;y++){let b=a[y],M=i.getAttribute(b),E=M.itemSize;for(let I=0;I<E;I++)v+=`${Math.trunc(M[h[I]](_)*f+x)},`}v in e?u.push(e[v]):(c.push(_),e[v]=o,u.push(o),o++)}let m=i.clone();for(let g in i.attributes)m.setAttribute(g,$f(i.attributes[g],c,l));for(let g in i.morphAttributes)m.morphAttributes[g]=i.morphAttributes[g].map(_=>$f(_,c,l));return m.setIndex(u),m}function $f(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let c=new s.array.constructor(t.length*r);for(let l=0;l<t.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[t[l]*r+u];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var Ae=(i,t={})=>new ye(Object.assign({color:i,roughness:.82,metalness:0},t));function Ee(i,t,e,n=.03,s=2){let r=Math.max(.001,Math.min(n,i/2-.001,t/2-.001,e/2-.001));return new oi(i,t,e,s,r)}function ls(i){let t=i.map(e=>{let n=e.index?e.toNonIndexed():e.clone();for(let s of Object.keys(n.attributes))s!=="position"&&s!=="normal"&&n.deleteAttribute(s);return n.attributes.normal||n.computeVertexNormals(),n});return fo(t,!1)}function tr(){let t=new an;t.moveTo(-.5,0),t.lineTo(0,1),t.lineTo(.5,0),t.lineTo(.5-.12*.9,0),t.lineTo(0,1-.12*1.6),t.lineTo(-.5+.12*.9,0),t.closePath();let e=new mn(t,{depth:1,bevelEnabled:!0,bevelThickness:.02,bevelSize:.015,bevelSegments:2,curveSegments:1});return e.translate(0,0,-.5),e}function er(){let i=new an;i.moveTo(-.5,0),i.lineTo(0,1),i.lineTo(.5,0),i.closePath();let t=new mn(i,{depth:1,bevelEnabled:!1});return t.translate(0,0,-.5),t}function Il(i=.36){let t=i/2,e=[-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,0,1,-t,0,1,t],n=[0,4,1,1,4,5,1,5,2,2,5,3,3,5,4,3,4,0,0,1,2,0,2,3],s=new Se;s.setAttribute("position",new Zt(e,3)),s.setIndex(n);let r=s.toNonIndexed();r.computeVertexNormals();let o=Ee(1,.07,1,.03,2);return o.translate(0,0,0),ls([r,o])}function ai(i,t,e,n=.18){let s=new an,r=10,o=[];for(let h=0;h<=r;h++){let d=h/r,p=i/2*(1-d),f=e*Math.pow(d,1.7)+n*e*Math.pow(1-d,3)*.6;o.push([p,f])}let a=e*.12;s.moveTo(-o[0][0],o[0][1]);for(let h=1;h<=r;h++)s.lineTo(-o[h][0],o[h][1]);for(let h=r-1;h>=0;h--)s.lineTo(o[h][0],o[h][1]);for(let h=0;h<=r;h++)s.lineTo(o[h][0]*.97,o[h][1]-a);for(let h=r-1;h>=0;h--)s.lineTo(-o[h][0]*.97,o[h][1]-a);s.closePath();let c=new mn(s,{depth:t,bevelEnabled:!0,bevelThickness:.02,bevelSize:.012,bevelSegments:2,curveSegments:2});c.translate(0,a,-t/2);let l=c.attributes.position;for(let h=0;h<l.count;h++){let d=l.getZ(h),p=l.getX(h),f=Math.pow(Math.abs(d)/(t/2+.02),4),x=Math.pow(Math.abs(p)/(i/2+.02),4);l.setY(h,l.getY(h)+n*e*.35*f*(.4+x))}c.computeVertexNormals();let u=Ee(Math.max(.035,i*.07),Math.max(.025,e*.16),t*.94,.012);return u.translate(0,e+a*.9,0),ls([c,u])}function Qs(i,t,e,n,s=1,r=1){let o=new Mn(i,r);return o.scale(1,s,1),o.translate(t,e,n),o}function td(i){let t=ls(i);t.deleteAttribute("normal");let e=xh(t,1e-4);return e.computeVertexNormals(),e}function _h(i=0){let t=X_(i+11),e=[Qs(.78,0,0,0,.92)];for(let n=0;n<4;n++){let s=n/4*Math.PI*2+t()*.8;e.push(Qs(.5+t()*.12,Math.cos(s)*.48,.05+t()*.25,Math.sin(s)*.48,.9))}return e.push(Qs(.5,0,.42,0,.9)),td(e)}function ed(){let i=new On(.5,.7,12,1);i.translate(0,.35,0);let t=new On(.38,.6,12,1);return t.translate(0,.72,0),ls([i,t])}function nd(){return td([Qs(.6,0,0,0,.42),Qs(.45,.42,.28,.1,.4),Qs(.4,-.35,.45,-.05,.4)])}function Pl(){let i=new _e(.6,1,1,7,1);return i.translate(0,.5,0),i}function id(i=1,t="#d2402f",e="#2b2b2b"){let n=new Me,s=Ae(t,{roughness:.6}),r=Ae(e,{roughness:.5});for(let f of[-.42,.42]){let x=new Lt(new _e(.045,.055,.92,12),s);x.position.set(f,.46,0),x.rotation.z=-f*.06,n.add(x);let m=new Lt(new _e(.07,.075,.07,12),r);m.position.set(f,.035,0),n.add(m)}let o=new an,a=.68,c=12,l=[];for(let f=0;f<=c;f++){let x=-a+2*a*f/c;l.push([x,.075+Math.pow(Math.abs(x)/a,3)*.09])}o.moveTo(l[0][0],l[0][1]);for(let[f,x]of l)o.lineTo(f,x);for(let f=c;f>=0;f--){let[x,m]=l[f];o.lineTo(x*.96,m-.075+(Math.abs(x)>a*.9?.02:0))}o.closePath();let u=new Lt(new mn(o,{depth:.12,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:2}),r);u.position.set(0,.93,-.06),n.add(u);let h=new Lt(Ee(1.18,.06,.1,.02),s);h.position.y=.93,n.add(h);let d=new Lt(Ee(1.05,.055,.07,.02),s);d.position.y=.74,n.add(d);let p=new Lt(Ee(.12,.16,.04,.015),r);return p.position.y=.84,n.add(p),n.scale.setScalar(i),n.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),n}function sd(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.fillStyle="#fbf7ec",t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.strokeStyle="#3a3a3a",t.lineWidth=6,t.stroke(),t.lineCap="round";for(let n=0;n<12;n++){let s=n/12*Math.PI*2;t.lineWidth=4,t.beginPath(),t.moveTo(64+Math.sin(s)*46,64-Math.cos(s)*46),t.lineTo(64+Math.sin(s)*54,64-Math.cos(s)*54),t.stroke()}t.lineWidth=6,t.beginPath(),t.moveTo(64,64),t.lineTo(90,46),t.stroke(),t.lineWidth=4,t.beginPath(),t.moveTo(64,64),t.lineTo(58,20),t.stroke();let e=new ti(i);return e.colorSpace=Ze,e}function rd(){let i=document.createElement("canvas");i.width=256,i.height=160;let t=i.getContext("2d");t.fillStyle="#cfae7f",t.fillRect(0,0,256,160);for(let n=0;n<400;n++)t.fillStyle=`rgba(120,90,50,${Math.random()*.08})`,t.fillRect(Math.random()*256,Math.random()*160,3,3);t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=3;for(let n of[0,12])t.beginPath(),t.roundRect(30+n,24+n,196-2*n,112-2*n,56-n),t.stroke();let e=new ti(i);return e.colorSpace=Ze,e}function X_(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Kf=8,Al=new Vt,po=new z,Rl=new z,jf=new le,q_=new Un,Y_=new rn,Z_=new z,J_=new z,Qf=new jt;function yn(i){let t=i.index?i.toNonIndexed():i.clone();for(let n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&t.deleteAttribute(n);t.attributes.normal||t.computeVertexNormals();let e=xh(t,1e-4);return{pos:e.attributes.position.array,nor:e.attributes.normal.array,idx:e.index.array}}var Cl=class{constructor(){this.cells=new Map,this.tris=0}add(t,e,n,s,r,o=1,a=1,c=1,l=0,u=0){jf.compose(J_.set(n,s,r),q_.setFromEuler(Y_.set(0,l,0)),Z_.set(o,a,c)),this.addM(t,e,jf,u)}addM(t,e,n,s=0){let r=n.elements,o=Math.floor(r[12]/Kf)+","+Math.floor(r[14]/Kf),a=this.cells.get(o);a||this.cells.set(o,a={parts:[],nv:0,ni:0}),Qf.getNormalMatrix(n);let c=t.pos.length/3,l=new Float32Array(c*3),u=new Int8Array(c*4),h=1/0,d=-1/0;for(let x=0;x<c;x++)po.fromArray(t.pos,x*3).applyMatrix4(n).toArray(l,x*3),Rl.fromArray(t.nor,x*3).applyMatrix3(Qf).normalize(),u[x*4]=Rl.x*127,u[x*4+1]=Rl.y*127,u[x*4+2]=Rl.z*127,po.y<h&&(h=po.y),po.y>d&&(d=po.y);let p=t.idx,f=[];for(let x=0;x<p.length;x+=3){let m=p[x]*3,g=p[x+1]*3,_=p[x+2]*3,v=l[g]-l[m],y=l[g+1]-l[m+1],S=l[g+2]-l[m+2],b=l[_]-l[m],M=l[_+1]-l[m+1],E=l[_+2]-l[m+2],I=y*E-S*M,T=S*b-v*E,L=v*M-y*b,O=Math.hypot(I,T,L);O>1e-12&&T/O>-.55&&f.push(p[x],p[x+1],p[x+2])}Al.set(e),a.parts.push({pos:l,nor:u,idx:f,col:[Al.r*255,Al.g*255,Al.b*255],sway:s,y0:h,y1:d}),a.nv+=c,a.ni+=f.length,this.tris+=f.length/3}addMesh(t,e){return!t.isMesh||t.isInstancedMesh||!t.material||t.material.map||t.material.transparent||t.material.vertexColors||t.material.side===Ve||t.material.isMeshBasicMaterial?!1:(t.updateWorldMatrix(!0,!1),this.addM(yn(t.geometry),e||t.material.color,t.matrixWorld),!0)}build(t){let e=[];for(let n of this.cells.values()){let s=new Float32Array(n.nv*3),r=new Int8Array(n.nv*4),o=new Uint8Array(n.nv*4),a=new Float32Array(n.nv),c=new Uint32Array(n.ni),l=0,u=0;for(let p of n.parts){s.set(p.pos,l*3),r.set(p.nor,l*4);let f=p.pos.length/3,x=p.y1-p.y0||1;for(let m=0;m<f;m++){let g=(p.pos[m*3+1]-p.y0)/x,_=p.sway?.86+.2*g:1;for(let v=0;v<3;v++)o[(l+m)*4+v]=Math.min(255,p.col[v]*_);o[(l+m)*4+3]=255,a[l+m]=p.sway*g}for(let m=0;m<p.idx.length;m++)c[u+m]=p.idx[m]+l;l+=f,u+=p.idx.length}let h=new Se;h.setAttribute("position",new me(s,3)),h.setAttribute("normal",new me(r,4,!0)),h.setAttribute("color",new me(o,4,!0)),h.setAttribute("aSway",new me(a,1)),h.setIndex(new me(c,1)),h.computeBoundingSphere();let d=new Lt(h,t);d.castShadow=d.receiveShadow=!0,d.matrixAutoUpdate=!1,e.push(d)}return this.cells.clear(),e}};function Hi(i,t){let e=[];i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert();i.traverse(r=>{if(!r.isMesh)return;let o=yn(r.geometry),a=new Se,c=o.pos.length/3,l=new Float32Array(c*3),u=r.material.color;a.setAttribute("position",new me(o.pos.slice(),3)),a.setAttribute("normal",new me(o.nor.slice(),3));for(let h=0;h<c;h++)l[h*3]=u.r,l[h*3+1]=u.g,l[h*3+2]=u.b;a.setAttribute("color",new me(l,3)),a.setIndex(new me(new Uint32Array(o.idx),1)),a.applyMatrix4(n.clone().multiply(r.matrixWorld)),e.push(a)});let s=new Lt(fo(e,!1),t||new ye({vertexColors:!0,roughness:.42,metalness:.08}));return s.castShadow=!0,s}var ge={cream:"#f1e8d4",white:"#f7f5ef",vermilion:"#d4452f",copper:"#4d8a76",tile:"#474b52",wood:"#7a4f33",stone:"#bdb6a6",glass:"#5a83a0",bronze:"#5f8a78",brick:"#7a3e33"},Bt=(i,t,e,n)=>Math.max(i,t,e)>.7&&Math.min(i,t,e)>.2?Ee(i,t,e,n,2):Math.min(i,t,e)<.045?new Ge(i,t,e):Ee(i,t,e,n,1),yh=new Map;function cs(i,t){let e=i+JSON.stringify(t||{});return yh.has(e)||yh.set(e,Ae(i,t)),yh.get(e)}function od(i){let{group:t,H:e,occupy:n,label:s,L:r}=i,o=(d,p,f,x,m,g=0,_)=>{let v=new Lt(d,typeof p=="string"?cs(p,_):p);return v.position.set(f,x,m),v.rotation.y=g,v.castShadow=!0,v.receiveShadow=!0,t.add(v),v},a=(d,p,f)=>(x,m)=>[d+Math.cos(f)*x+Math.sin(f)*m,p-Math.sin(f)*x+Math.cos(f)*m],c=(d,p,f=.22,x="#5f9e4e")=>{let m=e(d,p);o(Pl().scale(.05,f*1.3,.05),"#7a5a3c",d,m,p),o(_h(Math.floor(d*7+p*13)).scale(f,f*.9,f),x,d,m+f*1.6,p)};{let x=a(-.3,3.2,.06),m=e(-.3,3.2);o(Bt(.9,.48,1.75,.05),ge.cream,-.3,m+.24,3.2,.06),o(Il(.9).scale(1.02,.26,1.88),"#9b4c3b",-.3,m+.48,3.2,.06),o(Bt(.05,.035,.8,.015),"#6e3226",-.3,m+.745,3.2,.06);for(let y of[-1,1])for(let S of[-1,0,1]){let[b,M]=x(y*.27,S*.42);o(Bt(.1,.1,.12,.02),ge.cream,b,m+.6,M,.06),o(Bt(.012,.06,.07,.004),ge.glass,...x(y*.326,S*.42).flatMap((E,I)=>I===0?[E,m+.6]:[E]),.06,{roughness:.2}),o(tr().scale(.13,.07,.17),"#6e3226",b,m+.65,M,.06+Math.PI/2)}for(let y=-2;y<=2;y++){let[S,b]=x(.452,y*.3);o(Bt(.02,.2,.16,.01),ge.glass,S,m+.27,b,.06,{roughness:.2,metalness:.2})}{let[y,S]=x(.58,.2);o(Bt(.3,.04,.8,.02),"#6b6f75",y,m+.38,S,.06);for(let b of[-.35,.35]){let[M,E]=x(.7,.2+b);o(new _e(.015,.015,.36,8),"#6b6f75",M,m+.18,E)}}{let[y,S]=x(.5,-.1);o(tr().scale(.62,.22,.36),ge.brick,y,m+.48,S,.06+Math.PI/2),o(er().scale(.58,.19,.3),ge.cream,y,m+.48,S,.06+Math.PI/2)}{let[y,S]=x(1,-.62),b=e(y,S);o(Bt(.22,1.05,.22,.04),ge.cream,y,b+.525,S,.06),o(Bt(.26,.06,.26,.02),"#d9cdb4",y,b+1.05,S,.06);let M=new On(.2,.34,4,1);M.rotateY(Math.PI/4),o(M,ge.brick,y,b+1.08+.17,S,.06);let E=new ye({map:sd(),roughness:.6});for(let I=0;I<4;I++){let T=.06+I*Math.PI/2,L=new Lt(new Ds(.075,24),E);L.position.set(y+Math.sin(T)*.112,b+.9,S+Math.cos(T)*.112),L.rotation.y=T,t.add(L)}n(y,S,.2)}let g=-1.1;o(Bt(.26,.1,3,.03),"#c9c4b8",g-.38,e(g-.38,3.2)+.05,3.2+.4,.02),o(Bt(.32,.03,2.6,.015),"#7c8790",g-.38,e(g-.38,3.2)+.42,3.2+.4,.02);for(let y=-1;y<=1;y++)o(new _e(.015,.015,.32,6),"#7c8790",g-.38,e(g-.38,3.2)+.26,3.2+.4+y*1);t.add(i.train(g,3.2+1.4,Math.PI+.02,4,"#f2ede2","#2f5fa8"));let[_,v]=x(.85,.3);o(Bt(.55,.025,1.4,.01),"#cfc9bb",_,e(_,v)+.012,v,.06),o(Bt(.16,.16,.5,.05),"#ffffff",_-.05,e(_,v)+.1,v+.35,.06),o(Bt(.162,.05,.5,.02),"#2f9a5e",_-.05,e(_,v)+.06,v+.35,.06);for(let y of[-.3,-.55])o(Bt(.1,.08,.18,.03),"#f2c230",_+.1,e(_,v)+.05,v+y,.06);c(_+.15,v+.05,.13),n(-.3,3.2,1.25),n(_,v,.6),s("\u938C\u5009\u99C5",-.3,m+1.5,3.2)}{let[d,p]=r.scenery.stationWest,f=i.monoY(d,p),x=i.monoDir(d,p),m=Math.atan2(x.x,x.z),g=a(d,p,m),_=f-.78;o(Bt(.9,.08,1.9,.03),"#e8e4da",d,_,p,m);for(let E of[-1,1]){let[I,T]=g(E*.42,0);o(Bt(.03,.22,1.85,.012),"#a9c4cf",I,_+.15,T,m,{transparent:!0,opacity:.6,roughness:.1})}let v=new _e(.5,.5,2,24,1,!0,-Math.PI/2,Math.PI);v.rotateZ(Math.PI/2),v.rotateY(Math.PI/2),o(v,"#2f7d74",d,f-.05,p,m,{side:Ve,roughness:.55}).scale.set(1,.55,1);for(let[E,I]of[[-.4,-.8],[.4,-.8],[-.4,.8],[.4,.8]]){let[T,L]=g(E,I),O=e(T,L);o(Bt(.1,_-O,.1,.03),"#c7cbd1",T,(O+_)/2,L)}let[S,b]=g(.75,.3),M=e(S,b);o(Bt(.36,_-M+.2,.5,.05),"#e9e6df",S,(M+_+.2)/2,b,m),o(Bt(.42,.04,.56,.02),"#2f7d74",S,_+.22,b,m),n(d,p,.6),n(S,b,.35),s("\u897F\u938C\u5009\u99C5",d,f+.55,p)}{for(let[x,m]of[[8.2,.78],[4.9,.68],[.35,.62]]){let g=id(m);g.position.set(4.95,e(4.95,x),x),t.add(g)}{let g=new Lt(new Ds(.62,40),cs("#5aaec0",{roughness:.2,metalness:.1}));g.scale.set(1,.68,1),g.rotation.x=-Math.PI/2,g.position.set(6.15,e(6.15,.55)+.03,.55),t.add(g);let _=new Lt(new Bs(.62,.03,6,40),cs(ge.stone));_.scale.set(1,.68,1),_.rotation.x=-Math.PI/2,_.position.copy(g.position),t.add(_),c(6.15+.1,.55,.12,"#ffb7c9");let v=new Lt(new Bs(.22,.03,6,16,Math.PI),cs(ge.vermilion));v.position.set(4.95+.55,e(4.95+.55,.55)+.02,.55),v.rotation.y=Math.PI/2,v.scale.set(1,.6,1.6),t.add(v),n(6.15,.55,.7)}{let g=e(4.95,-.45);o(Bt(.62,.08,.46,.02),"#d8cfbf",4.95,g+.04,-.45);for(let[_,v]of[[-.26,-.18],[.26,-.18],[-.26,.18],[.26,.18]])o(new _e(.018,.018,.26,8),ge.vermilion,4.95+_,g+.21,-.45+v);o(ai(.6,.78,.22),ge.copper,4.95,g+.32,-.45,Math.PI/2)}let p=-1.75,f=e(4.95,p)+.05;{let _=e(4.95,-.85);for(let v=0;v<9;v++){let y=v/8,S=-.85+(-1.3- -.85)*y,b=_+(f-_)*y;o(Bt(.5,Math.max(.04,b-_+.04),.07,.01),ge.stone,4.95,(_+b)/2,S)}}o(Bt(2.3,.14,1.3,.04),"#cfc6b4",4.95,f-.02,p-.15);{o(Bt(.7,.36,.3,.02),ge.vermilion,4.95,f+.18,-1.42),o(Bt(.26,.26,.32,.01),"#2b2b2b",4.95,f+.13,-1.42);for(let m of[-.24,.24])o(Bt(.14,.18,.31,.01),"#f4eedf",4.95+m,f+.2,-1.42);o(ai(.44,.84,.12,.12),ge.copper,4.95,f+.36,-1.42,Math.PI/2),o(Bt(.56,.2,.24,.02),ge.vermilion,4.95,f+.56,-1.42),o(ai(.42,.74,.22),ge.copper,4.95,f+.66,-1.42,Math.PI/2);for(let m of[-1,1])o(Bt(.62,.18,.12,.02),ge.vermilion,4.95+m*.72,f+.09,-1.42),o(Bt(.6,.1,.125,.01),"#f4eedf",4.95+m*.72,f+.1,-1.42),o(ai(.26,.66,.07,.08),ge.copper,4.95+m*.72,f+.18,-1.42,Math.PI/2),o(Bt(.12,.18,.62,.02),ge.vermilion,4.95+m*1.02,f+.09,-1.42-.36),o(ai(.26,.66,.07,.08),ge.copper,4.95+m*1.02,f+.18,-1.42-.36,0)}{o(Bt(1,.36,.44,.02),ge.vermilion,4.95,f+.18,-2);for(let m=-2;m<=2;m++)o(Bt(.14,.2,.02,.005),"#f4eedf",4.95+m*.19,f+.2,-2+.23);o(ai(.62,1.16,.28),ge.copper,4.95,f+.36,-2,Math.PI/2)}n(4.95,-1.55,1.4),n(4.95,-.45,.45),s("\u9DB4\u5CA1\u516B\u5E61\u5BAE",4.95,f+1.35,-1.6)}{let f=e(-2.4,6.4),x=.15,m=cs(ge.bronze,{roughness:.5,metalness:.35});o(Bt(.95,.1,.85,.03),ge.stone,-2.4,f+.05,6.4,x),o(new _e(.42,.46,.12,24),"#9f998a",-2.4,f+.16,6.4);let g=new Me,_=(v,y,S,b,M=1,E=1,I=1)=>{let T=new Lt(v,m);return T.position.set(y,S,b),T.scale.set(M,E,I),T.castShadow=!0,g.add(T),T};_(new ze(.36,28,16),0,.12,.06,1.25,.36,.85);for(let v of[-1,1])_(new ze(.13,20,12),v*.3,.12,.2,1.2,.6,1);_(new ze(.23,28,18),0,.37,-.05,1.08,1.2,.74),_(new ze(.19,24,14),0,.5,-.07,1.5,.55,.85),_(new ze(.11,18,10),0,.2,.18,1.35,.45,.8),_(new ze(.115,24,16),0,.71,-.03,1,1.12,1),_(new Mn(.11,2),0,.76,-.045,1.04,.85,1.02),_(new ze(.055,16,10),0,.84,-.05,1.1,.8,1.1);for(let v of[-1,1])_(new yi(.02,.1,4,8),v*.112,.68,-.02);g.position.set(-2.4,f+.22,6.4),g.rotation.y=x,g.scale.setScalar(1.25),t.add(g),n(-2.4,6.4,.8),s("\u9577\u8C37\u306E\u5927\u4ECF",-2.4,f+1.35,6.4)}{let f=new ze(1,48,24,0,Math.PI*2,0,Math.PI/2),x=f.attributes.position,m=[];for(let M=0;M<x.count;M++){let E=x.getX(M),I=x.getY(M),T=x.getZ(M),L=1+.08*Math.sin(E*7+T*5)+.05*Math.sin(T*11);x.setXYZ(M,E*L,I*L,T*L);let O=new Vt(I<.18?"#b9a98a":I<.3?"#8aa35a":"#4f8a45");m.push(O.r,O.g,O.b)}f.setAttribute("color",new Zt(m,3)),f.computeVertexNormals();let g=new Lt(f,Ae("#ffffff",{vertexColors:!0,roughness:.95}));g.scale.set(2.1,.95,1.5),g.position.set(-20.5,-.12,14.4),g.castShadow=g.receiveShadow=!0,t.add(g);let _=$_(5);for(let M=0;M<26;M++){let E=_()*Math.PI*2,I=Math.sqrt(_())*.85,T=-20.5+Math.cos(E)*I*2,L=14.4+Math.sin(E)*I*1.4,O=-.12+.95*Math.sqrt(Math.max(0,1-I*I))-.05,V=.16+_()*.1;o(nd().scale(V,V,V),_()<.5?"#3f7d43":"#4f8f4a",T,O+V*.6,L,_()*6)}let v=.83;o(new _e(.035,.07,1,16),"#e8e8e6",-20.5+.2,v+.5,14.4-.1),o(new _e(.17,.12,.08,24),"#d8dade",-20.5+.2,v+.98,14.4-.1),o(new _e(.06,.06,.12,16),"#bfe3f2",-20.5+.2,v+1.08,14.4-.1,0,{roughness:.1,metalness:.3}),o(new ze(.06,16,8,0,Math.PI*2,0,Math.PI/2),"#9aa0a8",-20.5+.2,v+1.14,14.4-.1);let y=-20.5+.9,S=14.4-1.2,b=10.2;o(Bt(.12,.04,S-b,.015),"#d9d4c6",y,.12,(S+b)/2,-.05),s("\u6C5F\u306E\u5CF6",-20.5,2,14.4)}{let f=e(-6.6,-18.4),x=a(-6.6,-18.4,.05),m=(g,_,v,y,S)=>{let[b,M]=x(v,S);return o(g,_,b,f+y,M,.05)};m(Bt(2.3,.62,.86,.04),"#f3ede0",-.35,.31,0),m(Bt(.95,1.2,.9,.04),"#f7f3ea",1.05,.6,0),m(Bt(.36,.86,.94,.03),"#7fb0c8",.42,.43,0);for(let g=0;g<3;g++)m(Bt(2,.09,.88,.01),"#6d95b0",-.45,.14+g*.19,0);for(let g=0;g<5;g++)m(Bt(.74,.09,.92,.01),"#6d95b0",1.05,.2+g*.2,0);m(Bt(.97,.05,.93,.01),"#c8683f",1.05,1.13,0),m(Bt(2.36,.05,.92,.02),"#cfd2cd",-.35,.64,0),m(Bt(1.5,.03,.56,.01),"#8fbf6a",-.55,.675,0);for(let[g,_]of[[-1.1,.1],[-.7,-.12],[-.3,.12],[.05,-.08]])m(_h(1).scale(.09,.08,.09),"#5f9e4e",g,.75,_);m(Bt(1,.06,.95,.02),"#b9bfc2",1.05,1.22,0),m(Bt(.34,.16,.4,.02),"#a9b1b5",1.12,1.32,0),m(Bt(2.5,.035,.3,.015),"#4f7f9c",-.2,.3,.55);for(let g of[-1.3,-.6,.1,.8])m(new _e(.014,.014,.3,8),"#8b9296",g,.15,.67);m(Bt(.7,.14,.03,.01),"#2f7d74",-.35,.52,.45);for(let g of[-.7,.05]){let[_,v]=x(g,1);o(Bt(.46,.15,.15,.03),"#ffffff",_,e(_,v)+.1,v,.05),o(Bt(.42,.05,.155,.01),"#5c6f7e",_,e(_,v)+.13,v,.05),o(Bt(.45,.03,.156,.01),"#d8662b",_,e(_,v)+.06,v,.05)}for(let[g,_]of[[-19.62,"#e7e1d2"]])o(Bt(4.2,.09,.22,.03),"#c9c4b8",-7.2,e(-7.2,g)+.05,g,.03),o(Bt(3.8,.03,.28,.015),"#7c8790",-7.2,e(-7.2,g)+.38,g,.03);t.add(i.train(-8.6,-19.38,Math.PI/2+.03,5,"#f2ede2","#d8662b")),n(-6.6,-18.4,1.7),s("\u5927\u8239\u99C5",-6.6,f+1.4,-18.4);{let v=e(-10.3,-21),y=cs("#f6f4ee",{roughness:.6}),S=new Me,b=(E,I,T,L,O=1,V=1,N=1)=>{let $=new Lt(E,y);$.position.set(I,T,L),$.scale.set(O,V,N),$.castShadow=!0,S.add($)};b(new ze(.42,28,16,0,Math.PI*2,0,Math.PI/2),0,0,0,1.15,1.1,.85),b(new _e(.09,.12,.2,16),0,.5,0),b(new ze(.2,24,16),0,.72,.02,.92,1.12,.95),b(new ze(.24,28,18),0,.7,-.07,1.02,1.3,.95),b(new ze(.3,28,14),0,.42,-.1,1.05,.9,.8),b(new ze(.06,16,10),0,.98,-.05,1.2,.8,1.2);let M=new Lt(new ze(.155,24,16),cs("#fbf8f1",{roughness:.5}));M.position.set(0,.7,.08),M.scale.set(.95,1.18,.8),S.add(M),S.position.set(-10.3,v+.02,-21),S.rotation.y=.5,t.add(S),o(Bt(1,.06,.8,.02),ge.stone,-10.3,v+.01,-21),n(-10.3,-21,.7),s("\u5927\u8239\u89B3\u97F3",-10.3,v+1.45,-21)}}let l=(d,p,f,x,m)=>{let g=e(d,p),_=a(d,p,f);o(Bt(1.25,.12,1,.03),ge.stone,d,g+.04,p,f),o(Bt(.95,.38,.7,.02),ge.wood,d,g+.29,p,f),o(Bt(.6,.22,.02,.005),"#efe6d0",...(()=>{let[v,y]=_(0,.36);return[v,g+.27,y]})(),f),o(ai(.92,1.18,.4),ge.tile,d,g+.47,p,f+Math.PI/2);for(let v of[-.35,.35]){let[y,S]=_(v,.75),b=e(y,S);o(new _e(.025,.035,.16,8),ge.stone,y,b+.08,S),o(new On(.06,.06,6),ge.stone,y,b+.19,S)}if(m){let[v,y]=_(0,1.35),S=e(v,y);o(Bt(.7,.3,.3,.02),ge.wood,v,S+.15,y,f),o(ai(.46,.86,.15,.12),ge.tile,v,S+.3,y,f+Math.PI/2),o(Bt(.56,.18,.24,.02),ge.wood,v,S+.48,y,f),o(ai(.42,.78,.22),ge.tile,v,S+.57,y,f+Math.PI/2),n(v,y,.5)}for(let v=0,y=m?1.62:.66;v<16;v++,y+=.15){let[S,b]=_(0,y);if(r.nearestPath(S,b).d<.74)break;let M=e(S,b);o(Bt(.6,.09,.165,.01),v%2?"#c9c4b6":"#b5b0a3",S,M+.035,b,f);for(let E of[-.35,.35]){let[I,T]=_(E,y);o(Bt(.07,.14,.17,.01),"#9c988c",I,e(I,T)+.05,T,f)}n(S,b,.4)}n(d,p,.85),x&&s(x,d,g+1.3,p)};l(1.9,-14.9,.4,"\u5BFA\u793E\u306E\u8C37\u6238",!0),l(2.6,-10.2,-.3,null,!1);let u=(d,p,f,x,m,g="#5f8fa0",_="#f3b9c9")=>{let v=e(d,p),y=a(d,p,f);o(Bt(2,.7,.6,.03),"#f7f1e2",d,v+.31,p,f);{let[S,b]=y(-1.28,.05),M=e(S,b);o(Bt(.5,.36,.7,.03),"#efe6d2",S,M+.18,b,f);let E=new _e(.29,.29,.76,20,1,!1,0,Math.PI);E.rotateZ(Math.PI/2),E.rotateY(Math.PI/2),E.scale(1,.5,1),o(E,g,S,M+.35,b,f),n(S,b,.45)}{let[S,b]=y(.75,.19),M=o(new _e(.075,.075,.02,20).rotateX(Math.PI/2),"#ffffff",S,v+.77,b,f);M.name="clock",o(Bt(.012,.05,.024,.003),"#333b42",...(()=>{let[E,I]=y(.75,.195);return[E,v+.79,I]})(),f)}for(let S of[-.8,-.45,.35]){let[b,M]=y(S,.52);r.nearestPath(b,M).d>.75&&c(b,M,.13,_)}for(let S=0;S<3;S++)for(let b of[-1,1]){let[M,E]=y(0,b*.302);o(Bt(1.8,.07,.01,.004),ge.glass,M,v+.14+S*.19,E,f,{roughness:.2,metalness:.2})}o(Bt(2.06,.05,.66,.02),g,d,v+.68,p,f),o(Bt(1.84,.02,.5,.01),"#d9dbd3",d,v+.71,p,f);{let[S,b]=y(.75,0);o(Bt(.3,.86,.36,.04),"#f2ede2",S,e(S,b)+.43,b,f)}if(m){let[S,b]=y(m[0],m[1]),M=new Lt(new Cn(1.8,1.1),new ye({map:rd(),roughness:1}));M.rotation.order="YXZ",M.rotation.y=f,M.rotation.x=-Math.PI/2,M.position.set(S,e(S,b)+.03,b),M.receiveShadow=!0,t.add(M),n(S,b,.95)}n(d,p,1.15),s(x,d,v+1.35,p)},h=r.scenery.schools;u(h.nishi[0],h.nishi[1],r.street?0:.35,"\u897F\u938C\u5009\u5C0F\u5B66\u6821",h.nishi[2],"#7d9c6a"),u(h.tebiro[0],h.tebiro[1],r.street?0:-.2,"\u624B\u5E83\u4E2D\u5B66\u6821",h.tebiro[2],"#b77a55","#6fb257"),u(h.kamakura[0],h.kamakura[1],.25,"\u938C\u5009\u9AD8\u6821",h.kamakura[2],"#4a86a5","#5aa24d"),u(h.shichiri[0],h.shichiri[1],.05,"\u4E03\u91CC\u30AC\u6D5C\u9AD8\u6821",h.shichiri[2],"#3f86a3","#5aa24d"),r.street&&s("\u938C\u5009\u5C71",-6.95,e(-6.95,-3.9)+.75,-3.9),s("\u624B\u5E83\u4EA4\u5DEE\u70B9",-7.7,e(-7.7,-11.6)+.9,-11.6),s("\u7A32\u6751\u30F6\u5D0E",-3.5,e(-3.5,11.2)+1,11.2),s("\u7531\u6BD4\u30F6\u6D5C",.8,.9,10.9)}function $_(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var li=.96,K_="#f3ead7",j_="#3b4048",Eh=class{constructor(){this.list=[],this.c=new Vt,this.m=new le,this.e=new rn}add(t,e,n,s,r,o=0,a=0,c=0){let l=t.index?t.toNonIndexed():t;for(let d of Object.keys(l.attributes))d!=="position"&&d!=="normal"&&l.deleteAttribute(d);l.attributes.normal||l.computeVertexNormals(),l.applyMatrix4(this.m.makeRotationFromEuler(this.e.set(a,o,c,"YXZ")).setPosition(n,s,r));let u=l.attributes.position.count,h=new Float32Array(u*3);this.c.set(e);for(let d=0;d<u;d++)h[d*3]=this.c.r,h[d*3+1]=this.c.g,h[d*3+2]=this.c.b;return l.setAttribute("color",new me(h,3)),this.list.push(l),this}box(t,e,n,s,r,o,a,c=.012,l=0){return this.add(Ee(e,n,s,c,1),t,r,o+n/2,a,l)}build(){return fo(this.list,!1)}},vh=(i,t,e)=>"#"+new Vt(i).lerp(new Vt(t),e).getHexString(),Q_="#5c87a5",bi="#fbfaf5",hs="#9a6b43",ty="#6b4630",ad="#b9b1a1",Ei="#cfcdc6",Mh="#4f8a45",mo="#69a657",nr="#f3b3c6",ld="#3f7d4a",Sh="#8a6a4a";function ey(i,t,e=K_,n=j_,s="#e74c3c"){let r=new Eh,o=vh(e,"#6f6a62",.45),a=(v,y,S,b,M,E=.9)=>r.add(new Mn(y,2).scale(1,E,1),v,S,b,M),c=(v,y,S,b,M=0)=>{r.add(new _e(b*.12,b*.18,b*1.3,6),Sh,y,M+b*.65,S),a(v,b*.72,y,M+b*1.6,S),a(v,b*.5,y+b*.45,M+b*1.35,S+b*.2),a(v,b*.46,y-b*.4,M+b*1.4,S-b*.15)},l=(v,y,S,b=0)=>{r.add(new _e(S*.1,S*.16,S*2,6),Sh,v,b+S,y),a(ld,S*.7,v,b+S*1.9,y,.42),a(ld,S*.5,v+S*.3,b+S*2.35,y,.42)},u=(v,y,S,b,M,E=0)=>{let I=E?Math.PI/2:0;r.add(Ee(v+.026,y+.026,.02,.006,1),bi,S,b,M,I),r.add(Ee(v,y,.026,.004,1),Q_,S,b,M,I),r.add(Ee(.008,y,.03,.002,1),bi,S,b,M,I)},h=(v,y,S)=>{r.box(ty,.085,.165,.02,v,y,S),r.box(bi,.105,.012,.03,v,y+.165,S)},d=(v,y,S,b,M,E)=>{r.box(o,v+.02,.03,S+.02,b,M,E,.006),r.box(e,v,y,S,b,M,E,.018)},p=(v,y,S,b,M,E,I=!0)=>{let T=I?[y,v]:[v,y],L=I?Math.PI/2:0;r.add(er().scale(T[0]-.012,S*.86,T[1]-.012),e,b,M-.004,E,L),r.add(tr().scale(T[0]+.11,S,T[1]+.08),n,b,M-.012,E,L)},f=(v,y,S,b,M,E)=>r.add(Il(.45).scale(y+.13,S,v+.13),n,b,M,E,Math.PI/2),x=(v,y,S,b,M,E,I)=>{let T=new an;T.moveTo(-y/2,0),T.lineTo(y/2,0),T.lineTo(y/2,b),T.lineTo(-y/2,S),T.closePath();let L=new mn(T,{depth:v,bevelEnabled:!1});L.translate(0,0,-v/2),r.add(L,e,M,E,I,Math.PI/2);let O=Math.hypot(y,S-b)+.13;r.add(Ee(v+.12,.032,O,.01,1),n,M,E+(S+b)/2+.018,I,0,-Math.atan2(S-b,y))},m=(v,y,S,b,M=.075)=>{let E=Math.abs(S-v)+.05,I=Math.abs(b-y)+.05;r.box(Mh,E,M,I,(v+S)/2,0,(y+b)/2,.022)},g=(v,y,S,b=0)=>{r.box(S,.1,.05,.19,v,.018,y,.018,b),r.box("#3c4a57",.086,.036,.1,v,.06,y,.012,b)},_=li/2-.03;if(i==="west")if(t==="compact")d(.42,.29,.36,-.02,0,-.06),p(.42,.36,.2,-.02,.29,-.06,!1),h(-.1,0,.125),u(.1,.09,.09,.17,.122),u(.07,.06,-.02,.36,.118),u(.12,.09,.192,.17,-.08,1),r.box(n,.16,.014,.09,-.1,.2,.16,.004),m(-_,_,-.2,_),m(.04,_,_,_),c(nr,.32,.26,.11);else if(t==="standard"){d(.48,.52,.38,-.12,0,-.1),p(.48,.38,.22,-.12,.52,-.1,!1),d(.26,.26,.3,.22,0,-.1),p(.26,.3,.13,.22,.26,-.1,!0),h(-.02,0,.095),r.box(n,.2,.018,.13,-.02,.21,.15,.005);for(let v of[-.1,.06])r.box(bi,.016,.21,.016,v,0,.2,.004);u(.14,.12,-.23,.14,.092),u(.11,.1,-.23,.39,.092),u(.11,.1,-.01,.39,.092),u(.12,.1,.22,.15,.052),u(.13,.1,-.362,.39,-.1,2),r.box(Ei,.22,.012,.36,.3,0,.26,.003),g(.3,.25,"#e8e6df"),m(-_,0,-_,_),m(-_,_,-.1,_),c(nr,-.35,.31,.125)}else d(.52,.56,.42,-.16,0,-.14),p(.52,.42,.24,-.16,.56,-.14,!1),d(.4,.5,.34,.24,0,-.18),p(.4,.34,.2,.24,.5,-.18,!0),d(.24,.24,.2,.06,0,.13),p(.24,.2,.12,.06,.24,.13,!1),h(.06,0,.236),u(.17,.13,-.28,.14,.072),u(.17,.12,-.16,.42,.072),u(.08,.07,-.16,.64,.068),u(.13,.12,.31,.14,-.008),u(.13,.11,.31,.38,-.008),u(.08,.1,.17,.38,-.008),u(.14,.11,.442,.38,-.2,1),r.box(hs,.3,.03,.14,-.28,0,.15,.006),r.box(Ei,.24,.012,.42,.32,0,.24,.003),g(.27,.27,"#4a78a8"),g(.39,.27,"#d9d6cd"),m(-_,-.05,-_,_,.09),m(-_,_,-.02,_,.09),c(nr,-.36,.33,.14),c(nr,-.16,.36,.1),a(Mh,.05,.16,.04,.32);else if(i==="tebiro"){let v=(y,S,b,M)=>{r.box(Sh,b,.016,M*.06,y,0,S,.004);for(let E=0;E<M;E++)r.box(E%2?"#7cb84f":"#a3c94f",b-.04,.03,.022,y,.014,S+(E-(M-1)/2)*.056,.01)};if(t==="compact")d(.56,.24,.36,0,0,-.1),f(.56,.36,.17,0,.25,-.1),h(.16,0,.085),u(.2,.12,-.12,.12,.082),u(.12,.09,-.282,.14,-.1,2),r.box(hs,.3,.03,.08,-.12,0,.13,.005),v(-.22,.34,.34,3),a(mo,.07,.34,.06,.3),r.box("#d9a441",.05,.05,.03,.24,0,.3,.006);else if(t==="standard")d(.66,.26,.44,-.04,0,-.14),f(.66,.44,.12,-.04,.27,-.14),d(.4,.2,.3,-.12,.3,-.16),f(.4,.3,.16,-.12,.5,-.16),h(.14,0,.085),r.box(n,.18,.016,.11,.14,.2,.13,.004),r.box(bi,.015,.2,.015,.215,0,.17,.003),u(.24,.13,-.18,.13,.082),u(.12,.09,-.2,.41,-.008),u(.12,.09,-.03,.41,-.008),u(.14,.1,.292,.14,-.14,1),r.box(hs,.34,.03,.08,-.18,0,.13,.005),r.box(Ei,.24,.012,.34,.33,0,.27,.003),g(.33,.27,"#e3b23c"),v(-.24,.35,.34,3),c(mo,.4,-.02,.09);else{d(.76,.27,.42,-.04,0,-.2),f(.76,.42,.12,-.04,.28,-.2),d(.5,.22,.32,-.12,.31,-.22),f(.5,.32,.18,-.12,.53,-.22),d(.28,.25,.28,-.28,0,.1),f(.28,.28,.14,-.28,.26,.1),h(.02,0,.015),r.box(n,.2,.018,.13,.02,.205,.07,.004),r.box(bi,.016,.205,.016,.1,0,.12,.003),u(.16,.13,-.28,.13,.244),u(.16,.13,.21,.14,.014);for(let y of[-.28,-.12,.04])u(.1,.09,y,.43,-.058);u(.16,.1,.342,.15,-.2,1),r.box("#a9835c",.2,.19,.18,.36,0,-.34,.008),r.add(tr().scale(.23,.1,.24),vh(n,"#777777",.3),.36,.185,-.34),r.box(Ei,.28,.012,.4,.31,0,.25,.003),g(.25,.26,"#f0efe9"),g(.38,.26,"#5a9a68"),v(-.27,.38,.32,2),v(.02,.34,.2,4),m(-_,-.2,-_,.3,.07),c(mo,-.42,-.4,.12)}}else{let v=(S,b,M,E,I)=>{r.box(ad,S,b,M,E,0,I,.014);for(let T=0;T<4;T++)r.box(vh(ad,"#7d7668",.35),S*.96,.006,.008,E,b*(T+.6)/4,I+M/2,.002)},y=(S,b,M,E)=>{r.box(hs,S,.012,.012,b,M+.07,E,.003);let I=Math.max(3,Math.round(S/.07));for(let T=0;T<I;T++)r.box(bi,.008,.07,.008,b-S/2+.006+T*(S-.012)/(I-1),M,E,.002)};if(t==="compact"){v(.62,.1,.52,0,-.12),x(.42,.34,.4,.24,0,.1,-.14),h(.13,.1,.035),u(.18,.2,-.08,.1+.18,.033),u(.1,.07,-.212,.1+.16,-.16,2);for(let b=0;b<3;b++)r.box(Ei,.12,.034*(3-b),.05,.13,0,.165+b*.05,.004);l(-.34,.24,.13),a(mo,.06,-.14,.04,.28),a(mo,.05,.34,.04,.26)}else if(t==="standard"){v(.78,.13,.6,-.02,-.14),x(.42,.38,.62,.46,-.14,.13,-.2),x(.3,.32,.36,.24,.2,.13,-.17),u(.28,.17,-.14,.13+.13,-.008),u(.28,.15,-.14,.13+.42,-.008),h(.16,.13,-.005),u(.08,.13,.27,.13+.18,-.008),u(.14,.12,-.352,.13+.4,-.22,2),r.box(hs,.44,.02,.13,-.14,.13+.27,.05,.004),y(.44,-.14,.13+.29,.11);for(let b of[-.34,.06])r.box(bi,.016,.27,.016,b,.13,.1,.003);for(let b=0;b<4;b++)r.box(Ei,.12,.13*(4-b)/4,.045,.16,0,.18+b*.045,.004);r.box(Ei,.2,.012,.26,.36,0,.32,.003),g(.36,.32,"#8d99a6"),l(-.4,.3,.14);for(let[b,M]of[[-.24,.27],[-.1,.27],[.02,.28]])a(Mh,.052,b,.04,M);c(nr,.42,-.02,.09)}else{v(.92,.1,.74,0,-.1),v(.88,.2,.44,0,-.24),x(.46,.4,.66,.5,-.16,.2,-.24),x(.36,.34,.42,.28,.24,.2,-.24),r.box(e,.3,.24,.2,.12,.1,.08,.012),r.box(n,.34,.024,.24,.12,.1+.24,.08,.006),u(.34,.18,-.16,.2+.14,-.038),u(.34,.17,-.16,.2+.44,-.038),u(.22,.16,.25,.2+.24,-.068),u(.12,.12,.18,.1+.12,.182),h(.05,.1,.185),u(.16,.14,-.392,.2+.42,-.26,2),r.box(hs,.5,.022,.17,-.18,.2+.28,.04,.004),y(.5,-.18,.2+.302,.12);for(let M of[-.41,.03])r.box(bi,.018,.38,.018,M,.1,.11,.003);r.box(hs,.36,.018,.16,-.24,.1,.17,.004);for(let M=0;M<4;M++)r.box(Ei,.13,.1*(4-M)/4,.04,.05,0,.3+M*.04,.004);r.box(Ei,.24,.012,.2,.34,0,.36,.003),g(.33,.36,"#2f4858",Math.PI/2),l(-.41,.36,.15),l(.42,.06,.11,.1),m(-.3,.32,-.08,.32,.07),m(-.28,.43,-.04,.43,.06),c(nr,-.42,.12,.1,.1)}}return r.add(new _e(.008,.008,.34,6),"#ffffff",-_+.02,.17,_-.06),r.add(Ee(.13,.08,.012,.004,1),s,-_+.09,.3,_-.06),r.build()}var bh=null;function Ll(i,t,e,n,s){bh=bh||new ye({vertexColors:!0,roughness:.78});let r=new Lt(ey(i,t,e,n,s),bh);return r.castShadow=!0,r.receiveShadow=!0,r}function Gi(i,t,e,n,s,r=.2,o=.02,a=e,c=0){let l=_n(t,r),u=[],h=[],d=[[-e/2-.02,-o],[-e/2,0],[e/2,0],[e/2+.02,-o]];l.forEach(m=>{let g=-m.dz,_=m.dx,v=Math.max(i.height(m.x-g*a/2,m.z-_*a/2),i.height(m.x+g*a/2,m.z+_*a/2),i.height(m.x,m.z),.07)+n;for(let[y,S]of d)u.push(m.x+g*(y+c),v+S,m.z+_*(y+c))});let p=d.length;for(let m=0;m<l.length-1;m++)for(let g=0;g<p-1;g++){let _=m*p+g,v=_+1,y=_+p,S=y+1;h.push(_,v,y,v,S,y)}let f=new Se;f.setAttribute("position",new Zt(u,3)),f.setIndex(h),f.computeVertexNormals();let x=new Lt(f,s);return x.receiveShadow=!0,x}function ny(i,t,e,n,s=.3,r=.3){let o=_n(t,(s+r)/2),a=[];for(let c=0;c<o.length;c+=2){let l=o[c],u=new Cn(.035,s);u.rotateX(-Math.PI/2),u.rotateY(Math.atan2(l.dx,l.dz)),u.translate(l.x,Math.max(i.height(l.x,l.z),.07)+e,l.z),a.push(u)}return new Lt(ls(a),n)}var ir={uCam:{value:new z},uCar:{value:new z},uOn:{value:0},uTime:{value:0}};function cd(i,t=!1){i.userData.occl||(i.userData.occl=!0,i.onBeforeCompile=e=>{Object.assign(e.uniforms,ir),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},i.customProgramCacheKey=()=>"occl"+t)}var hd={spring:["#7fb65c","#6ca851","#8cc067","#5f9a4c"],earlysummer:["#6fb257","#5aa24d","#88c05c","#4c9348"],summer:["#4f9a4c","#3f8a47","#62a855","#377c41"],autumn:["#7d9f50","#5f8f4a","#94a653"]},iy={spring:["#f3b9c9","#f7c9d5","#eaa6bb"],earlysummer:["#b7d86a","#a3cf5e"],summer:["#79b84f","#8cc35b"],autumn:["#d98a3a","#cc6433","#e0ac47","#c24f38","#b9803a"]},sy={spring:.3,earlysummer:.2,summer:.15,autumn:.62},ud={west:"spring",yama:"spring",tebiro:"earlysummer",ofuna:"summer",coastwest:"summer",shichiri:"summer",kitakamakura:"autumn",central:"autumn"},go={west:{walls:["#fbf5e6","#f4ead2","#f7f3ea","#e9e1d0"],roofs:["#5b6675","#8b5a45","#4f6173","#6e7a80","#a0644c"],gable:.8,tall:.6},tebiro:{walls:["#f6efdd","#efe3c8","#e7ddca","#f2ece0"],roofs:["#6f7780","#7d5a48","#557263","#8a6a52"],gable:.35,tall:.4},ofuna:{walls:["#f4f0e8","#e6e4df","#dfe6ea","#f1e2cf","#e8d5c4"],roofs:["#8d949b","#6d7780","#7b6a5c"],gable:.5,tall:.8},kitakamakura:{walls:["#efe3cb","#d9c4a2","#e6d9c0"],roofs:["#50555c","#5b4a3f","#454b52"],gable:.75,tall:.2},yama:{walls:["#fbf8f0","#efe9dc","#e4ddd0","#dbe0dc"],roofs:["#5c5248","#4c5b52","#6b6f73"],gable:.25,tall:.6,shed:.6},coastwest:{walls:["#ffffff","#f4f7f8","#fbf3e2","#dfeef2"],roofs:["#4a7f9c","#5f97a6","#c98257","#5d6b78"],gable:.6,tall:.6},shichiri:{walls:["#ffffff","#f6fafa","#fdf2df","#d9ecf1"],roofs:["#3f86a3","#64a3b0","#cf8a5d","#6b7f8a"],gable:.55,tall:.6},central:{walls:["#f5ead4","#efe0c4","#f8f2e6","#e3d0b0"],roofs:["#565c63","#6e4f40","#4e5a55"],gable:.7,tall:.5}};function ry(i,t,e){let n=new Me,s=Ae(t,{roughness:.45}),r=Ae(e,{roughness:.5}),o=Ae("#2b3a4a",{roughness:.15,metalness:.3}),a=Ae("#8e959c",{roughness:.6});for(let c=0;c<i;c++){let l=-c*.6,u=new Lt(Ee(.24,.24,.56,.06),s);u.position.set(0,.16,l);let h=new Lt(Ee(.245,.04,.54,.015),r);h.position.set(0,.11,l);let d=new Lt(Ee(.245,.06,.48,.02),o);d.position.set(0,.2,l);let p=new Lt(Ee(.2,.03,.5,.012),a);p.position.set(0,.29,l),n.add(u,h,d,p)}return Hi(n)}function oy(){let i=new Me,t=Ae("#2f7d4e",{roughness:.45}),e=Ae("#efe3b5",{roughness:.45}),n=Ae("#2b3a4a",{roughness:.15,metalness:.3}),s=Ae("#7d838a");for(let o of[-.36,.36]){let a=new Lt(Ee(.28,.14,.68,.06,3),t);a.position.set(0,.12,o);let c=new Lt(Ee(.28,.13,.68,.06,3),e);c.position.set(0,.25,o);let l=new Lt(Ee(.285,.06,.56,.025),n);l.position.set(0,.25,o);let u=new Lt(Ee(.24,.03,.6,.015),s);u.position.set(0,.325,o),i.add(a,c,l,u)}let r=new Lt(new Ge(.02,.1,.12),s);return r.position.set(0,.38,.36),r.rotation.x=.5,i.add(r),Hi(i)}function ay(){let i=new Me,t=Ae("#f5f5f2",{roughness:.35}),e=Ae("#d9502a",{roughness:.45}),n=Ae("#2b3a4a",{roughness:.15,metalness:.3}),s=Ae("#8f969e");for(let r of[-.3,.3]){let o=new Lt(new yi(.15,.42,6,14),t);o.rotation.x=Math.PI/2,o.position.set(0,0,r);let a=new Lt(new yi(.153,.42,6,14),e);a.rotation.x=Math.PI/2,a.scale.set(1,1,.25),a.position.set(0,-.06,r);let c=new Lt(new yi(.152,.38,6,14),n);c.rotation.x=Math.PI/2,c.scale.set(1,1,.35),c.position.set(0,.05,r);let l=new Lt(Ee(.08,.2,.18,.03),s);l.position.set(0,.24,r),i.add(o,a,c,l)}return Hi(i)}var ly=[[-.3,3.2,1.5],[.6,3.5,.8],[4.95,-1.4,1.7],[6.15,.55,.8],[-2.4,6.4,1],[-6.6,-18.4,2],[1.9,-14.9,1.1],[2.6,-10.2,1]];function fd(i){let t={west:[-11.9,0],tebiro:[-14.6,-10.6],yama:[-4.7,-4.3]},e=li/2,n=[],s=[[i.scenery.r304,.42],[i.scenery.wakamiya,.45],[i.scenery.monorail,.45],[[[-7.72,-11.3],[-6.6,-11],[-5.4,-10.4],[-4.4,-9.7]],.36],[[[-.9,11],[-1.05,6],[-1.1,3.2],[-1.4,-1.5],[-.2,-8]],.3]].map(([l,u])=>[_n(l,.15),u]),r=i.scenery,o=Object.values(r.schools).filter(l=>l[2]).map(([l,u,h])=>[l+h[0],u+h[1]]),a=ly.concat([[r.stationWest[0],r.stationWest[1],1.3]],Object.values(r.schools).map(([l,u])=>[l,u,1.3]),o.map(([l,u])=>[l,u,1])),c=(l,u)=>a.every(([h,d,p])=>(h-l)**2+(d-u)**2>p*p)&&s.every(([h,d])=>h.every(p=>(p.x-l)**2+(p.z-u)**2>d*d));i.plots={};for(let[l,[u,h]]of Object.entries(t)){let d=[];for(let f=-30;f<=30;f++)for(let x=-30;x<=30;x++){let m=u+f*.18,g=h+x*.18,_=1/0,v=-1/0,y=0,S=g<xn(m)-2.6;for(let b=-1;S&&b<=1;b++)for(let M=-1;M<=1;M++){let E=m+b*e,I=g+M*e,T=i.height(E,I);if(_=Math.min(_,T),v=Math.max(v,T),y+=T/9,i.nearestPath(E,I).d<(i.street?.82:.68)||!c(E,I)){S=!1;break}}S&&v-_<1.1&&d.push({x:m,z:g,y,w:(f*f+x*x)*.03+(v-_)*9})}d.sort((f,x)=>f.w-x.w);let p=i.plots[l]=[];for(let f of d){if(p.length>=8)break;if(n.some(_=>Math.abs(_.x-f.x)<li+.14&&Math.abs(_.z-f.z)<li+.14))continue;let x=0,m=1/0;for(let _=0;_<4;_++){let v=_*Math.PI/2,y=i.nearestPath(f.x+Math.sin(v)*.9,f.z+Math.cos(v)*.9).d;y<m-.02&&(m=y,x=v)}let g={x:f.x,y:f.y+(i.street?.06:.02),z:f.z,ry:x,half:e};p.push(g),n.push(g)}}if(i.street)for(let[l,u]of o)i.flats.push({x:l,z:u,y:i.height(l,u),half:.95});for(let l of n)i.flats.push({x:l.x,z:l.z,y:l.y-(i.street?.06:.02),half:e});return i.plots}function dd(i){let t=new Me;t.name="props";let e=new Me,n=new Me;t.add(n);let s=new Cl,r=Df(20261219),o=new Map,a=(A,C)=>A*4099+C,c=0,l=(A,C,P)=>{let F=a(Math.floor(A),Math.floor(C));o.has(F)||o.set(F,[]),o.get(F).push([A,C,P]),c=Math.max(c,P)},u=(A,C,P)=>{let F=Math.ceil(P+c),W=Math.floor(A),X=Math.floor(C);for(let G=-F;G<=F;G++)for(let it=-F;it<=F;it++){let gt=o.get(a(W+G,X+it));if(gt){for(let[yt,Ut,te]of gt)if((yt-A)**2+(Ut-C)**2<=(te+P)**2)return!1}}return!0};for(let A of Object.values(i.plots))for(let C of A)for(let P of[-.35,0,.35])for(let F of[-.35,0,.35])l(C.x+P,C.z+F,.24);let h=(A,C)=>i.height(A,C),d=[],p=(A,C,P,F)=>d.push({text:A,x:C,y:P,z:F}),f=Ae("#85888d",{roughness:.92}),x=Ae("#dcd7ca",{roughness:.95}),m=Ae("#a9a9a4",{roughness:.95}),g=new Fn({color:16052710}),_=Js(.62),v=[i.scenery.r304,i.scenery.wakamiya,_],y=[.56,.6,.62];v.forEach((A,C)=>{t.add(Gi(i,A,y[C]+.2,.014,x,.2,.03)),t.add(Gi(i,A,y[C],.022,f,.2,.02,y[C]+.2)),t.add(ny(i,A,.03,g));for(let P of _n(A,.35))l(P.x,P.z,y[C]/2+.14)});let S=[[-7.72,-11.3],[-6.6,-11],[-5.4,-10.4],[-4.4,-9.7]];t.add(Gi(i,S,.46,.02,f,.2,.02));for(let A of _n(S,.35))l(A.x,A.z,.36);t.add(Gi(i,[[4.95,7.6],[4.95,-.2]],.24,.07,Ae("#dccba4"),.2,.06)),t.add(Gi(i,Js(.2),.07,.1,Ae("#cfcabd"),.25,.14));let b=Ae("#a39785",{roughness:1}),M=Ae("#6e7075",{metalness:.5,roughness:.4}),E=(A,C)=>{t.add(Gi(i,A,C,.012,b));for(let P of[-.075,.075])t.add(Gi(i,A,.02,.03,M,.2,.005,C,P));for(let P of _n(A,.35))l(P.x,P.z,C/2+.1)},I=Js(1.32,-24,16,.5);E(I,.34);let T=oy();t.add(T);let L=_n(I,.05);E([[-.9,11],[-1.05,6],[-1.1,3.2],[-1.4,-1.5],[-.2,-8]],.36),E([[-14,-19.4],[-6.6,-19.38],[2,-19]],.36);let O=1.75,V=new Di(i.scenery.monorail.map(([A,C])=>new z(A,0,C)),!1,"centripetal"),N=_n(V.getSpacedPoints(400).map(A=>[A.x,A.z]),.2);{let A=N.map(C=>{let P=.1;for(let[F,W]of[[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]])P=Math.max(P,h(C.x+F,C.z+W));return P+O});for(let C=0;C<N.length;C++){let P=0,F=0;for(let W=-12;W<=12;W++){let X=Math.max(0,Math.min(N.length-1,C+W));P+=A[X],F++}N[C].y=Math.max(A[C],P/F)}for(let C=0;C<N.length;C++){let P=0,F=0;for(let X=-3;X<=3;X++){let G=N[Math.max(0,Math.min(N.length-1,C+X))];P+=G.dx,F+=G.dz}let W=Math.hypot(P,F)||1;N[C].sx=P/W,N[C].sz=F/W}}let $=(A,C)=>{let P=N[0],F=1/0;for(let W of N){let X=(W.x-A)**2+(W.z-C)**2;X<F&&(F=X,P=W)}return P},nt=(A,C)=>$(A,C).y,U=(A,C)=>{let P=$(A,C);return{x:P.sx,z:P.sz}};{let A=[[-.1,-.14],[-.11,-.12],[-.11,.1],[-.09,.12],[.09,.12],[.11,.1],[.11,-.12],[.1,-.14],[-.1,-.14]],C=[],P=[];N.forEach(G=>{for(let[it,gt]of A)C.push(G.x-G.sz*it,G.y+gt,G.z+G.sx*it)});let F=A.length;for(let G=0;G<N.length-1;G++)for(let it=0;it<F-1;it++){let gt=G*F+it,yt=gt+1,Ut=gt+F,te=Ut+1;P.push(gt,yt,Ut,yt,te,Ut)}let W=new Se;W.setAttribute("position",new Zt(C,3)),W.setIndex(P),W.computeVertexNormals();let X=new Lt(W,Ae("#d9dce1",{roughness:.55,side:Ve}));X.castShadow=!0,t.add(X)}let J=Ae("#9fb0a8",{roughness:.55,metalness:.2});for(let A=0;A<N.length;A+=7){let C=N[A],P=.36,F=C.x+C.sz*P,W=C.z-C.sx*P;if(i.nearestPath(F,W).d<.8)continue;let X=Math.max(h(F,W),.05),G=C.y+.2,it=new Lt(new _e(.06,.08,G-X,12),J);it.position.set(F,(X+G)/2,W),it.castShadow=!0,e.add(it);let gt=new Lt(Ee(P+.14,.08,.1,.03),J);gt.position.set((F+C.x)/2,G,(W+C.z)/2),gt.rotation.y=Math.atan2(C.sx,C.sz)+Math.PI/2,gt.castShadow=!0,e.add(gt);let yt=new Lt(Ee(.08,.1,.12,.03),J);yt.position.set(C.x,G-.08,C.z),e.add(yt)}let k=ay();t.add(k),od({group:e,H:h,occupy:l,free:u,label:p,L:i,monoY:nt,monoDir:U,train:(A,C,P,F,W,X)=>{let G=ry(F,W,X);return G.position.set(A,Math.max(h(A,C),.07)+.02,C),G.rotation.y=P,t.add(G),new Me}});let Z=A=>{A.deleteAttribute("normal"),A.deleteAttribute("uv");let C=A.attributes.position,P=new Float32Array(C.count*3),F=new z;for(let W=0;W<C.count;W++)F.fromBufferAttribute(C,W).normalize().toArray(P,W*3);return A.setAttribute("normal",new me(P,3)),yn(A)},K=(()=>{let A=[-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,0,1,-.22,0,1,.22],C=[0,4,1,1,4,5,1,5,2,2,5,3,3,5,4,3,4,0],P=new Se;P.setAttribute("position",new Zt(A,3)),P.setIndex(C);let F=P.toNonIndexed();return F.computeVertexNormals(),yn(F)})(),ut=(()=>{let A=new an;A.moveTo(-.5,0),A.lineTo(0,1),A.lineTo(.5,0),A.lineTo(.42,0),A.lineTo(0,.84),A.lineTo(-.42,0),A.closePath();let C=new mn(A,{depth:1,bevelEnabled:!1});return C.translate(0,0,-.5),yn(C)})(),ot=(()=>{let A=new an;A.moveTo(-.5,0),A.lineTo(.5,0),A.lineTo(.5,1),A.closePath();let C=new mn(A,{depth:1,bevelEnabled:!1});return C.translate(0,0,-.5),C.rotateY(-Math.PI/2),yn(C)})(),B={wall:yn(Ee(1,1,1,.035,1)),box:yn(new Ge(1,1,1)),gable:ut,fill:yn(er()),hip:K,shed:ot,trunk:yn(Pl()),blob:Z(new Mn(1,1)),bush:Z(new Mn(1,0)),cone:yn(ed()),cyl:yn(new _e(.5,.5,1,8)),leaf:yn(new On(.16,1,4,1).rotateX(Math.PI/2).translate(0,0,.5)),sail:yn(new On(.5,1,3,1))},tt=A=>A[Math.floor(r()*A.length)],dt=(A,C,P,F,W)=>[A+Math.cos(P)*F+Math.sin(P)*W,C-Math.sin(P)*F+Math.cos(P)*W],lt=(A,C,P,F,W,X,G,it,gt,yt,Ut,te,xe=0,oe=0)=>{let[Pe,Le]=dt(P,W,X,G,gt);s.add(A,C,Pe,F+it,Le,yt,Ut,te,X+xe,oe)},mt=(A,C,P,F=1,W=!0,X=null)=>{let G=h(A,C)-.02,it=(.17+r()*.1)*F,gt=X==null?r()<sy[P]:X,yt=tt(gt?iy[P]:hd[P]),Ut=r()*6;if(!gt&&P!=="earlysummer"&&r()<.16){s.add(B.trunk,"#7d5c40",A,G,C,it*.2,it*.8,it*.2),s.add(B.cone,yt,A,G+it*.4,C,it*1.7,it*3,it*1.7,Ut,.012);return}s.add(B.trunk,gt&&P==="spring"?"#6b4a3c":"#7d5c40",A,G,C,it*.18,it*1.5,it*.18);let te=G+it*1.75,xe=.03;W?(s.add(B.blob,yt,A,te,C,it*.86,it*.78,it*.86,Ut,xe),s.add(B.blob,yt,A+Math.cos(Ut)*it*.55,te-it*.12,C+Math.sin(Ut)*it*.55,it*.6,it*.52,it*.6,Ut,xe),s.add(B.bush,yt,A+Math.cos(Ut+2.3)*it*.55,te+it*.22,C+Math.sin(Ut+2.3)*it*.55,it*.58,it*.5,it*.58,Ut,xe)):(s.add(B.blob,yt,A,te,C,it*.92,it*.8,it*.92,Ut,xe),s.add(B.bush,yt,A+Math.cos(Ut)*it*.6,te-it*.1,C+Math.sin(Ut)*it*.6,it*.66,it*.56,it*.66,Ut,xe))},Ft=(A,C,P=.24)=>{let F=h(A,C),W=r()<.5?"#3f7a49":"#4e8a50",X=r()*6;s.add(B.trunk,"#7a5a43",A,F,C,P*.16,P*2.4,P*.16),s.add(B.blob,W,A,F+P*2.3,C,P*.75,P*.3,P*.75,X,.015),s.add(B.blob,W,A+Math.cos(X)*P*.5,F+P*1.75,C+Math.sin(X)*P*.5,P*.5,P*.22,P*.5,X,.012)},ee=(A,C,P=1)=>{let F=h(A,C);s.add(B.trunk,"#96795a",A,F,C,.028*P,.62*P,.028*P);for(let W=0;W<7;W++){let X=W/7*Math.PI*2;s.add(B.leaf,W%2?"#5aa04c":"#4c8f45",A,F+.62*P,C,.42*P,.1*P,.26*P,X,.03)}s.add(B.bush,"#5aa04c",A,F+.63*P,C,.05*P,.05*P,.05*P)},Ot=(A,C,P,F=.09)=>s.add(B.bush,P,A,h(A,C)+F*.4,C,F,F*.8,F,r()*6,.006),qt=(A,C,P,F,W)=>{for(let X of A){let G=i.tilePos(X),it=i.tangent.get(X);for(let gt of[-1,1])for(let yt of P){let Ut=G.x-it.z*gt*C+it.x*yt,te=G.z+it.x*gt*C+it.z*yt;i.nearestPath(Ut,te).d>.7&&u(Ut,te,.12)&&(mt(Ut,te,F,W,!0,!0),l(Ut,te,.2))}}};qt(["T02","T03","T04","T05"],i.street?1:.84,[-.35,.35],"spring",.95),qt(i.street?["T38","T39","T40","T41"]:["T38","T39","T40","T41","T43","T44"],i.street?1.05:.84,[0],"spring",1.05);for(let A=7.2;A>.9;A-=.6)for(let C of[-.075,.075])mt(4.95+C,A,"spring",.36,!0,!0);for(let A=7.4;A>-.3;A-=.9)for(let C of[-.38,.38])u(4.95+C*1.18,A,.02)&&(mt(4.95+C*1.18,A,"autumn",.55,!0,!0),l(4.95+C*1.18,A,.1));let Jt=i.plots,ft=[],Mt=li/2;for(let[A,C]of Object.entries(Jt))C.forEach((P,F)=>{s.add(B.wall,"#c3bbaa",P.x,P.y-.1,P.z,li+.04,.2,li+.04),s.add(B.box,"#a5cf78",P.x,P.y,P.z,li-.02,.014,li-.02),ft.push([A+"-"+F,P.x,P.y,P.z,P.ry])});let xt=new Li(ls([new Ge(.02,.18,.02).translate(0,.09,0),new Ge(.2,.11,.016).translate(0,.18,.012)]),Ae("#f7f0dc"),ft.length);xt.userData.index=new Map(ft.map((A,C)=>[A[0],C])),ft.forEach(([,A,C,P,F],W)=>{let[X,G]=dt(A,P,F,.2,.3);xt.setMatrixAt(W,new le().makeRotationY(F).setPosition(X,C,G))}),xt.userData.base=xt.instanceMatrix.array.slice(),xt.castShadow=!0,xt.computeBoundingSphere(),t.add(xt);let Pt=(A,C,P,F,W,X=.62,G=.5)=>{let it=1/0,gt=-1/0;for(let yt of[-.5,0,.5])for(let Ut of[-.5,0,.5]){let[te,xe]=dt(A,C,P,yt*F,Ut*W),oe=h(te,xe);if(it=Math.min(it,oe),gt=Math.max(gt,oe),i.nearestPath(te,xe).d<X||xe>xn(te)-1.75)return null}return gt-it>G||!u(A,C,Math.min(F,W)*.5)?null:{y:gt+.01,lo:it}},St="#6d95b0",Qt="#fbfaf5",Gt=(A,C,P,F,W,X,G,it)=>{for(let gt of[1,-1])for(let yt=0;yt<it;yt++){let Ut=((yt+.5)/it-.5)*W*.92;lt(B.box,Qt,A,C,P,F,Ut,G,gt*X/2,W*.2+.024,.124,.014),lt(B.box,St,A,C,P,F,Ut,G,gt*X/2,W*.2,.1,.022)}for(let gt of[1,-1])lt(B.box,St,A,C,P,F,gt*W/2,G,0,.02,.1,X*.32)},re=0,se=(A,C,P,F)=>{let W=go[F]||go.west,X=.56+r()*.2,G=.46+r()*.12,it=r()<W.tall&&i.nearestPath(A,C).d>1.45,gt=Pt(A,C,P,X+.12,G+.12);if(!gt)return!1;let yt=gt.y,Ut=it?.52:.29,te=tt(W.walls),xe=tt(W.roofs);s.add(B.box,"#b9b2a4",A,(yt+.03+gt.lo-.05)/2,C,X+.03,yt-gt.lo+.08,G+.03,P),lt(B.wall,te,A,yt,C,P,0,Ut/2+.02,0,X,Ut,G);let oe=Ut+.02;((Re,Fe,un,bn,Ln,sr)=>{let rr=r();if(W.shed&&rr<W.shed){lt(B.shed,te,A,yt,C,P,un,Ln,bn,Re,.14,Fe);let[xo,R]=dt(A,C,P,un,bn);ce.makeRotationFromEuler(Y.set(-Math.atan2(.14,Fe),P,0,"YXZ")).scale(Ue.set(Re+.12,.03,Math.hypot(Fe,.14)+.12)).setPosition(xo,yt+Ln+.085,R),s.addM(B.box,xe,ce);return}let us=Re>=Fe,or=us?Fe:Re,ar=us?Re:Fe,lr=us?Math.PI/2:0;rr<(W.shed||0)+W.gable?(lt(B.fill,te,A,yt,C,P,un,Ln-.005,bn,or-.01,sr*.84,ar-.01,lr),lt(B.gable,xe,A,yt,C,P,un,Ln-.02,bn,or+.14,sr,ar+.11,lr)):(lt(B.box,xe,A,yt,C,P,un,Ln+.008,bn,Re+.13,.024,Fe+.13),lt(B.hip,xe,A,yt,C,P,un,Ln+.02,bn,or+.13,sr*.82,ar+.13,lr))})(X,G,0,0,oe,G*.44),Gt(A,yt,C,P,X,G,.2,2),it&&Gt(A,yt,C,P,X,G,.42,2),lt(B.box,"#7a5438",A,yt,C,P,0,.1,G/2,.09,.17,.024);let Le=r();if(Le<.35)lt(B.box,xe,A,yt,C,P,0,.215,G/2+.05,.2,.02,.12);else if(Le<.6&&it)lt(B.box,Qt,A,yt,C,P,X*.1,.3,G/2+.045,X*.6,.07,.09),lt(B.box,"#9fb4bf",A,yt,C,P,X*.1,.325,G/2+.04,X*.55,.03,.08);else if(Le<.75){let[Re,Fe]=dt(A,C,P,X*.5+.1,.05);i.nearestPath(Re,Fe).d>.75&&(lt(B.wall,te,A,yt,C,P,X*.5+.06,.12,.04,.2,.24,G*.7),lt(B.box,xe,A,yt,C,P,X*.5+.06,.25,.04,.27,.025,G*.7+.08))}let hn=r(),Vi=(Re,Fe)=>{let[un,bn]=dt(A,C,P,Re,Fe);return i.nearestPath(un,bn).d>.66&&u(un,bn,.03)?[un,bn]:null};if(hn<.4){let Re=Vi(-X*.42,G/2+.13);Re&&Ot(Re[0],Re[1],"#5d9a4c",.075);let Fe=Vi(-X*.2,G/2+.14);Fe&&Ot(Fe[0],Fe[1],tt(["#6aa654","#e58fa8","#f0c24d"]),.06)}if(hn>.55){let Re=Vi(X/2+.17,G*.25);if(Re){let Fe=h(Re[0],Re[1]),un=tt(["#e9e7e0","#5a7fa8","#b84c42","#74808a","#e0b84a"]);s.add(B.wall,un,Re[0],Fe+.055,Re[1],.11,.06,.23,P),s.add(B.wall,"#465461",Re[0],Fe+.095,Re[1],.095,.04,.12,P)}}if(hn>.3&&hn<.75){let Re=Vi(-X/2-.14,-G*.2);Re&&mt(Re[0],Re[1],ud[F],.6)}return l(A,C,Math.max(X,G)*.56),re++,!0},ce=new le,Y=new rn,Ue=new z,ie=["#d9534a","#3f8f7c","#e0a13a","#4a78a8","#b85f8f","#5a9a4f"],ue=(A,C,P,F)=>{let W=go[F]||go.central,X=.6+r()*.24,G=.52,it=Pt(A,C,P,X+.06,G+.06);if(!it)return!1;let gt=it.y,yt=F==="ofuna"?2+Math.floor(r()*2):1+Math.floor(r()*2),Ut=.05+yt*.24,te=tt(W.walls),xe=tt(ie);s.add(B.box,"#b9b2a4",A,(gt+it.lo-.05)/2,C,X+.03,gt-it.lo+.06,G+.03,P),lt(B.wall,te,A,gt,C,P,0,Ut/2,0,X,Ut,G),lt(B.box,St,A,gt,C,P,-X*.08,.095,G/2,X*.7,.15,.02),lt(B.box,"#7a5438",A,gt,C,P,X*.36,.09,G/2,.1,.17,.024);for(let oe=0;oe<6;oe++)lt(B.box,oe%2?"#fdfaf2":xe,A,gt,C,P,(oe-2.5)*X/6,.215,G/2+.06,X/6,.026,.14);lt(B.box,xe,A,gt,C,P,0,.27,G/2+.012,X*.8,.06,.03);for(let oe=1;oe<yt;oe++)Gt(A,gt,C,P,X,G,.17+oe*.24,3);if(F==="central"||F==="tebiro"){let oe=tt(W.roofs);lt(B.fill,te,A,gt,C,P,0,Ut-.004,0,G-.01,.17,X-.01,Math.PI/2),lt(B.gable,oe,A,gt,C,P,0,Ut-.015,0,G+.13,.21,X+.08,Math.PI/2)}else lt(B.box,"#9aa0a4",A,gt,C,P,0,Ut+.012,0,X+.03,.03,G+.03),lt(B.box,"#c9ccc9",A,gt,C,P,X*.2,Ut+.07,-.08,.16,.09,.14);return l(A,C,Math.max(X,G)*.55),!0},Rt=(A,C,P,F,W="ofuna")=>{i.street&&(F=Math.min(F,Math.max(2,Math.floor((i.nearestPath(A,C).d-.4)/.5))));let X=.72+r()*.34,G=.6+r()*.18,it=Pt(A,C,P,X+.05,G+.05);if(!it)return!1;let gt=it.y,yt=.1+F*.2,Ut=tt(go[W].walls),te=r(),xe=tt(["#b7674a","#5f7f98","#7d8a72","#c9a05c"]);s.add(B.box,"#b5b1a8",A,(gt+it.lo-.05)/2,C,X+.05,gt-it.lo+.06,G+.05,P),lt(B.wall,Ut,A,gt,C,P,0,yt/2,0,X,yt,G),te<.5&&lt(B.box,xe,A,gt,C,P,X*.38,yt/2+.03,0,X*.2,yt+.06,G+.03);for(let oe=0;oe<F;oe++)for(let Pe of[1,-1]){let Le=.17+oe*.2;if(te<.55)lt(B.box,St,A,gt,C,P,-X*.08,Le+.03,Pe*G/2,X*.72,.09,.02),lt(B.box,Qt,A,gt,C,P,-X*.08,Le-.035,Pe*(G/2+.03),X*.76,.045,.06);else for(let hn=0;hn<4;hn++)lt(B.box,St,A,gt,C,P,(hn-1.5)*X*.23,Le+.02,Pe*G/2,X*.15,.11,.02)}for(let oe of[1,-1])lt(B.box,St,A,gt,C,P,oe*X/2,yt*.55,0,.02,yt*.6,.09);return lt(B.box,tt(ie),A,gt,C,P,0,.11,G/2+.03,X*.92,.035,.08),lt(B.box,"#a7abad",A,gt,C,P,0,yt+.015,0,X+.03,.035,G+.03),lt(B.box,"#d5d6d2",A,gt,C,P,0,yt+.03,0,X-.06,.02,G-.06),lt(B.wall,"#c4c8c8",A,gt,C,P,-X*.22,yt+.09,0,X*.26,.13,G*.36),lt(B.box,"#8f979b",A,gt,C,P,X*.15,yt+.06,.06,.12,.07,.1),r()<.45&&lt(B.box,tt(ie),A,gt,C,P,0,yt+.13,G/2-.04,X*.5,.15,.025),l(A,C,Math.max(X,G)*.58),!0},Te=(A,C,P,F)=>{let W=_n(A,P);for(let X of W)for(let G of[1,-1]){let it=X.x-X.dz*G*C,gt=X.z+X.dx*G*C,yt=i.nearestTile(it,gt).tile.zone;F(it,gt,Math.atan2(X.dz*G,-X.dx*G),yt,X)}};_n(i.scenery.r304.filter(A=>A[1]>-7.4&&A[1]<3.4),.62).forEach((A,C,P)=>{let F=P[Math.min(P.length-1,C+1)],W=P[Math.max(0,C-1)],X=Math.hypot(F.x-W.x,F.z-W.z)||1,G=-(F.z-W.z)/X,it=(F.x-W.x)/X;for(let gt of[-.5,.5]){let yt=A.x+G*gt,Ut=A.z+it*gt;i.nearestPath(yt,Ut).d>.72&&u(yt,Ut,.03)&&(mt(yt,Ut,"spring",.62,!0,!0),l(yt,Ut,.12))}});let Xt=i.scenery.r304.filter(A=>A[1]<-12.2),$t=i.scenery.r304.filter(A=>A[1]>-12.6&&A[1]<-8);Te(Xt,.86,.98,(A,C,P)=>{C>-18.6&&(r()<.7?Rt(A,C,P,3+Math.floor(r()*3)):ue(A,C,P,"ofuna"))}),Te($t,.8,.9,(A,C,P)=>ue(A,C,P,"tebiro")),Te(S,.76,.86,(A,C,P)=>ue(A,C,P,"tebiro")),Te([[4.95,8.6],[4.95,.6]],.98,.86,(A,C,P)=>ue(A,C,P,"central"));for(let A=0;A<260;A++){let C=r()*6.3,P=.8+r()*3.3,F=-6.6+Math.cos(C)*P,W=-16.6+Math.sin(C)*P*.9,X=i.nearestTile(F,W).tile,G=i.tangent.get(X.id);X.zone==="ofuna"&&(r()<.6?Rt(F,W,Math.atan2(G.x,G.z)+Math.PI/2,2+Math.floor(r()*4)):ue(F,W,Math.atan2(G.x,G.z)+Math.PI/2,"ofuna"))}let D=[];{let A=(F,W,X)=>{let G=[],it=()=>{G.length>14&&D.push(G),G=[]};for(let gt=0;gt<F.length-1;gt++){let yt=i.edge(F[gt],F[gt+1]);if(!yt){it();continue}for(let Ut=0;Ut<1;Ut+=.12/yt.arc){let te=yt.atF(Ut),xe=yt.dirF(Ut),oe=te.x-xe.z*W,Pe=te.z+xe.x*W,Le=Math.abs(h(oe+.3,Pe)-h(oe-.3,Pe))+Math.abs(h(oe,Pe+.3)-h(oe,Pe-.3));i.nearestPath(oe,Pe).d>Math.abs(W)-.12&&Le<.75&&Pe<xn(oe)-2.3&&u(oe,Pe,.22)&&X(i.nearestTile(oe,Pe).tile.zone)?G.push([oe,Pe]):it()}}it()},C=F=>{let W=[],X="T00";for(;;){W.push(X);let G=i.byId.get(X).next;if(!G.length)return W;X=G[F&&G.length>1?1:0]}},P=F=>F!=="kitakamakura"&&F!=="ofuna";for(let F of[!1,!0])for(let W of[1.95,-1.95])A(C(F),W,P)}let w=[];for(let A of D){let C=A.filter(([W,X])=>w.every(([G,it])=>(G-W)**2+(it-X)**2>.8));if(C.length<14)continue;let P=C.filter((W,X)=>X%5===0),F=!0;for(let W=1;W<P.length;W++)Math.hypot(P[W][0]-P[W-1][0],P[W][1]-P[W-1][1])>1.2&&(F=!1);if(!(!F||P.length<3)){t.add(Gi(i,P,.36,.016,m,.15,.02));for(let W of _n(P,.3))l(W.x,W.z,.2),w.push([W.x,W.z]);Te(P,.58,.82,(W,X,G,it)=>se(W,X,G,it));for(let W of _n(P,1.9)){let X=W.x-W.dz*.24,G=W.z+W.dx*.24,it=h(X,G);s.add(B.cyl,"#9a938a",X,it+.42,G,.022,.84,.022),s.add(B.box,"#8a837a",X,it+.76,G,.2,.014,.014,Math.atan2(W.dx,W.dz))}}}Te(i.scenery.r304.filter(A=>A[1]>-8),.86,.9,(A,C,P,F)=>r()<.2?ue(A,C,P,"tebiro"):se(A,C,P,F)),Te(Js(2.3),0,.95,(A,C,P,F)=>{A>-15&&A<6&&(r()<.3?ue(A,C,0,F):se(A,C,0,F))});let j={west:1,tebiro:.8,ofuna:.4,yama:.75,coastwest:.95,shichiri:1,central:.95,kitakamakura:.1};for(let A=0;A<5200;A++){let C=-19.5+r()*27,P=-17+r()*26.5,F=i.nearestPath(C,P).d;if(F<1.02||F>6.2||!u(C,P,.4))continue;let W=i.nearestTile(C,P).tile,X=i.tangent.get(W.id);if(r()>j[W.zone]*(F<3?1:.3))continue;let G=Math.atan2(X.x,X.z)+Math.PI/2;(W.anchor.x-C)*Math.sin(G)+(W.anchor.z-P)*Math.cos(G)<0&&(G+=Math.PI),r()<.08&&W.zone!=="west"&&W.zone!=="yama"?ue(C,P,G,W.zone):se(C,P,G,W.zone)}for(let[A,C,P]of[[-7.62,-10.8,0],[-7.86,-11.8,0],[-7.15,-11.15,Math.PI/2]])for(let F=-2;F<=2;F++){let[W,X]=dt(A,C,P+.2,F*.095,0);s.add(B.box,"#f7f5ec",W,h(W,X)+.03,X,.045,.008,.24,P+.2)}for(let[A,C]of[[-7.3,-10.75],[-8.15,-11.75]]){let P=h(A,C);s.add(B.cyl,"#7f868a",A,P+.3,C,.024,.6,.024),s.add(B.box,"#4a5358",A+.09,P+.58,C,.2,.06,.04),["#4fae6a","#e6b93e","#d8483c"].forEach((F,W)=>s.add(B.bush,F,A+.03+W*.06,P+.58,C+.022,.022,.022,.014))}for(let A=0,C=0;A<300&&C<7;A++){let P=-17+r()*9,F=-13.6+r()*6,W=.2,X=Pt(P,F,W,1.15,.85,.7,.16);if(!X||i.nearestTile(P,F).tile.zone!=="tebiro"||!u(P,F,.6))continue;C++,l(P,F,.62),s.add(B.box,"#93714e",P,X.y-.02,F,1.1,.06,.8,W);let G=tt(["#7cbf4e","#a8cc52","#62aa52","#d9c04e"]);for(let it=0;it<7;it++){let[gt,yt]=dt(P,F,W,0,(it-3)*.105);s.add(B.box,G,gt,X.y+.03,yt,1,.05,.05,W)}}for(let A=-15;A<7;A+=.62){let C=A+r()*.3,P=xn(C),F=r();if(!(Math.abs(C+3.5)<1.6)){if(F<.34){let W=P+.02,X=Math.max(h(C,W),.03),G=tt(["#e8574a","#f2b63c","#4aa3c2","#ffffff","#f28ba8"]);s.add(B.cyl,"#f4f1e8",C,X+.12,W,.014,.24,.014),s.add(B.hip,G,C,X+.2,W,.28,.09,.28,r()*3),s.add(B.box,tt(["#fff3d6","#bfe0ea","#f7c9b8"]),C+.16,X+.012,W+.02,.1,.012,.22,r())}else if(F<.46){let W=P-.04,X=h(C,W);s.add(B.wall,tt(["#fdf6e4","#ff9f7a","#5fb8c9"]),C,X+.1,W,.05,.24,.018,r())}}}for(let A=-14.5;A<6;A+=1.05){let C=xn(A)-1.06;Math.abs(A+3.5)>1.9&&u(A,C,-.1)&&ee(A,C,.85+r()*.3)}for(let[A,C,P]of[[-13,15.5,1],[-9.2,13.6,.8],[-6.4,16,1.1],[.8,14.4,.9],[3.4,13.2,.75],[-16.5,13.4,.7]])s.add(B.wall,"#ffffff",A,.05,C,.16*P,.09*P,.5*P,.5),s.add(B.sail,tt(["#ffffff","#f7d8c8","#cfe6ee"]),A,.42*P,C,.32*P,.7*P,.05*P,.5+Math.PI/2);let _t=.52;for(let A=-24;A<=14;A+=_t)for(let C=-24;C<=14;C+=_t){let P=C+(r()-.5)*_t*.8,F=A+(r()-.5)*_t*.8,W=F-xn(P);if(W>-1.4){W<-1&&r()<.2&&u(P,F,.12)&&Ft(P,F,.2+r()*.08);continue}let X=i.nearestPath(P,F).d;if(X<.74)continue;let G=h(P,F),it=i.nearestTile(P,F),gt=it.d<6?it.tile.zone:F<-14?"kitakamakura":F>3?"central":"yama",yt=ud[gt],Ut=.5+.5*Math.sin(P*.9+Math.sin(F*.7)*1.6)*Math.cos(F*.8-P*.25),te=gt==="kitakamakura"?.75:G>1.25?.9:X>5?.8:gt==="ofuna"?.12:.18+Ut*.34;if(X>.95&&u(P,F,.17)&&r()<te)mt(P,F,yt,G>1.25||X>5?1.25:.95,X<3.4,X>6&&yt==="spring"?r()<.12:null),l(P,F,.13);else if(X<3.2&&u(P,F,.09)){let xe=r();if(xe<.3)Ot(P,F,tt(hd[yt]),.06+r()*.05);else if(xe<.5){let oe=tt({spring:["#f7b6c6","#fff2a8","#ffffff"],earlysummer:["#8fa6e8","#b9a0e6","#ffffff"],summer:["#ffd24d","#ff9f6b","#ffffff"],autumn:["#e8964a","#d9645a","#f0d070"]}[yt]);for(let Pe=0;Pe<4;Pe++){let Le=P+(r()-.5)*.24,hn=F+(r()-.5)*.24;s.add(B.bush,oe,Le,h(Le,hn)+.022,hn,.022,.02,.022)}}else xe<.55&&s.add(B.bush,"#b3ab9c",P,G+.02,F,.07,.05,.06,r()*6)}}let pt=(()=>{let A=new Me,C=(P,F,W,X,G)=>{let it=new Lt(P,Ae(F));it.position.set(W,X,G),A.add(it)};return C(Ee(.12,.06,.25,.022,1),"#ffffff",0,.05,0),C(Ee(.105,.05,.13,.018,1),"#5c6f7e",0,.095,-.01),C(new Ge(.128,.03,.045),"#30363c",0,.026,.075),C(new Ge(.128,.03,.045),"#30363c",0,.026,-.075),Hi(A).geometry})(),Et=(()=>{let A=new Me,C=(P,F,W,X,G)=>{let it=new Lt(P,Ae(F));it.position.set(W,X,G),A.add(it)};return C(Ee(.14,.15,.44,.022,1),"#ffffff",0,.105,0),C(new Ge(.145,.05,.4),"#5c6f7e",0,.13,0),C(new Ge(.146,.025,.43),"#3f9a6a",0,.07,0),Hi(A).geometry})(),At=new Me;n.add(At);let at=new ye({vertexColors:!0,roughness:.5}),ct=[i.scenery.r304.slice(0,-4),Js(.62,-19,11)].map(A=>_n(A,.08)),Tt=[];ct.forEach((A,C)=>{for(let P=0;P<(C?9:10);P++)Tt.push({pts:A,dir:P%2?1:-1,off:P/(C?9:10),v:.42+P%3*.03,bus:P%5===3,c:["#f2f1ec","#d9584c","#5b86b0","#e8bf4c","#7d8891","#69a37e"][(P*5+C)%6]})}),ct.forEach(A=>A.forEach(C=>{C.y=Math.max(h(C.x,C.z),h(C.x-C.dz*.14,C.z+C.dx*.14),h(C.x+C.dz*.14,C.z-C.dx*.14),.07)+.03,C.k=Qe(.68,.95,i.nearestPath(C.x,C.z).d)}));let H=[!1,!0].map(A=>{let C=Tt.filter(F=>F.bus===A),P=new Li(A?Et:pt,at,C.length);return C.forEach((F,W)=>P.setColorAt(W,new Vt(A?"#ffffff":F.c))),P.castShadow=!0,P.frustumCulled=!1,At.add(P),{m:P,d:C}}),ht=A=>{for(let{m:C,d:P}of H)P.forEach((F,W)=>{let X=F.pts.length,G=X*.08,it=(F.off*G+A*F.v)%G/.08;F.dir<0&&(it=X-1-it);let gt=Math.max(0,Math.min(X-2,Math.floor(it))),yt=it-gt,Ut=F.pts[gt],te=F.pts[gt+1],xe=Math.min(1,Math.min(it,X-1-it)*.08/.6),oe=Math.max(.001,(Ut.k+(te.k-Ut.k)*yt)*xe),Pe=Ut.dx*F.dir,Le=Ut.dz*F.dir;ce.makeRotationY(Math.atan2(Pe,Le)).scale(Ue.setScalar(oe)).setPosition(Ut.x+(te.x-Ut.x)*yt+Le*.14,Ut.y+(te.y-Ut.y)*yt,Ut.z+(te.z-Ut.z)*yt-Pe*.14),C.setMatrixAt(W,ce)}),C.instanceMatrix.needsUpdate=!0};ht(3),e.updateMatrixWorld(!0);let rt=[];e.traverse(A=>{A.isMesh&&!s.addMesh(A)&&rt.push(A)});for(let A of rt){A.updateWorldMatrix(!0,!1);let C=A.matrixWorld.clone();t.add(A),C.decompose(A.position,A.quaternion,A.scale)}let bt=new ye({vertexColors:!0,roughness:.84,shadowSide:ni});cd(bt,!0);for(let A of s.build(bt))t.add(A);t.traverse(A=>{A.isMesh&&A.material&&A.material!==bt&&!A.material.isMeshBasicMaterial&&cd(A.material)});let vt=!1;return{group:t,labels:d,plots:Jt,signs:xt,houseCount:re,setStill(A){vt=A,At.visible=!A},update(A){if(vt)return;ir.uTime.value=A,ht(A);let C=L.length,P=A*.03%2,F=P<1?P:2-P,W=F*F*(3-2*F),X=L[Math.floor(W*(C-1))];T.position.set(X.x,Math.max(h(X.x,X.z),.07)+.035,X.z),T.rotation.y=Math.atan2(X.dx,X.dz);let G=(A*.04+.3)%2,it=G<1?G:2-G,gt=it*it*(3-2*it),yt=N[Math.floor(gt*(N.length-1))];k.position.set(yt.x,yt.y-.4,yt.z),k.rotation.y=Math.atan2(yt.sx,yt.sz)}}}var Nl=null;function cy(){if(Nl)return Nl;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,30);return e.addColorStop(0,"rgba(0,0,0,0.55)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Nl=new ti(i),Nl}function pd(i){let t=new Me,e=new Me,n=new ye({color:i,roughness:.32,metalness:.15}),s=new ye({color:"#262c33",roughness:.7}),r=new ye({color:"#9fd3f0",roughness:.08,metalness:.4}),o=new ye({color:"#e8ecef",roughness:.25,metalness:.8}),a=new Lt(new oi(.42,.16,.68,4,.07),n);a.position.y=.135;let c=new oi(.36,.16,.4,4,.07),l=c.attributes.position;for(let _=0;_<l.count;_++)l.getY(_)>0&&(l.setX(_,l.getX(_)*.88),l.setZ(_,l.getZ(_)*.82));c.computeVertexNormals();let u=new Lt(c,r);u.position.set(0,.27,-.04);let h=new Lt(new oi(.3,.035,.3,3,.015),n);h.position.set(0,.35,-.05);let d=new ye({color:"#fff7d1",emissive:"#fff1b0",emissiveIntensity:.5,roughness:.2}),p=new ye({color:"#e0453a",emissive:"#a01e14",emissiveIntensity:.3,roughness:.3});for(let _ of[-.13,.13]){let v=new Lt(new ze(.035,16,10),d);v.scale.set(1.2,.8,.5),v.position.set(_,.15,.338),e.add(v);let y=new Lt(new oi(.07,.035,.02,2,.008),p);y.position.set(_,.16,-.342),e.add(y)}for(let _ of[.335,-.335]){let v=new Lt(new oi(.4,.04,.04,2,.018),o);v.position.set(0,.075,_),e.add(v)}e.add(a,u,h);let f=new _e(.075,.075,.07,20);f.rotateZ(Math.PI/2);let x=new _e(.04,.04,.074,16);x.rotateZ(Math.PI/2);for(let[_,v]of[[-.19,.22],[.19,.22],[-.19,-.22],[.19,-.22]]){let y=new Lt(f,s);y.position.set(_,.075,v);let S=new Lt(x,o);S.position.set(_,.075,v),e.add(y,S)}let m=Hi(e);e.clear(),e.add(m);let g=new Lt(new Cn(.62,.86),new Fn({map:cy(),transparent:!0,depthWrite:!1}));return g.rotation.x=-Math.PI/2,g.position.y=.006,g.renderOrder=3,t.add(g),t.add(e),e.scale.setScalar(.92),t.userData={body:e},t}function md(){let i=new Me,t=new Lt(new Os(.48,.56,40),new Fn({color:16777215,transparent:!0,opacity:.95,depthWrite:!1,side:Ve}));t.rotation.x=-Math.PI/2;let e=new Lt(new Os(.56,.7,40),new Fn({color:16777215,transparent:!0,opacity:.35,depthWrite:!1,side:Ve}));return e.rotation.x=-Math.PI/2,t.renderOrder=e.renderOrder=4,i.add(t,e),i.userData={ring:t,glow:e},i}function Th(i="#ffffff"){let t=new an;t.moveTo(0,.32),t.lineTo(.22,.06),t.lineTo(.09,.06),t.lineTo(.09,-.22),t.lineTo(-.09,-.22),t.lineTo(-.09,.06),t.lineTo(-.22,.06),t.closePath();let e=new mn(t,{depth:.03,bevelEnabled:!0,bevelThickness:.01,bevelSize:.012,bevelSegments:3});e.rotateX(-Math.PI/2),e.rotateY(Math.PI);let n=new Lt(e,new Gr({color:i,emissive:i,emissiveIntensity:.35}));return n.castShadow=!0,n}var Dl=Math.PI/180,Ul=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},Fl=class{constructor(t){this.camera=t,this.fov=45,this.pitch=59,this.dist=12,this.distNow=12,this.lookK=.15,this.yaw=0,this.yawVel=0,this.lookKNow=.15,this.pitchNow=59,this.yawTarget=0,this.target=new z,this.carPos=new z,this.carYaw=0,this.smoothAim=new z,this.manual={yaw:0,pitch:0,dist:0,active:!1},this.tween=null,this.mode="LOBBY",this.initialized=!1,this.ov=null,t.fov=this.fov,t.near=.1,t.far=160,t.updateProjectionMatrix()}setTarget(t,e){if(this.carPos.copy(t),this.ov){e&&(this.carYaw=Math.atan2(e.x,e.z));return}this.target.copy(t),e&&(this.yawTarget=Math.atan2(e.x,e.z))}focus(t,e,{far:n=!1,instant:s=!1}={}){if(this.setTarget(t,e),this.resetManual(),s||!this.initialized){this.snap();return}let r=this.smoothAim.clone(),o=n?950:560;this.tween={t0:performance.now(),dur:o,from:r,fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:n}}get D(){return this.ov?this.ov.dist:this.dist}get P(){return this.ov?this.ov.pitch:this.pitch}get K(){return this.ov?0:this.lookK}goVisit(t,e,n,s){this.resetManual(),this.ov={dist:n,pitch:s},this.target.copy(t),this.yawTarget=Math.atan2(e.x,e.z),this.tween={t0:performance.now(),dur:900,from:this.smoothAim.clone(),fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:!0}}leaveVisit(){this.ov&&(this.ov=null,this.target.copy(this.carPos),this.yawTarget=this.carYaw,this.tween={t0:performance.now(),dur:900,from:this.smoothAim.clone(),fromYaw:this.yaw,fromD:this.distNow,fromP:this.pitchNow,far:!0})}resetManual(){this.manual={yaw:0,pitch:0,dist:0,active:!1}}manualRotate(t,e){this.manual.yaw=Ul(this.manual.yaw+t),this.manual.pitch=Math.max(55-this.pitch,Math.min(65-this.pitch,this.manual.pitch+e)),this.manual.active=!0}manualZoom(t){let e=this.dist;this.manual.dist=Math.max(8.5-e,Math.min(18-e,this.manual.dist+t)),this.manual.active=!0}pose(t,e,n,s,r){let o=new z(Math.sin(e),0,Math.cos(e)),a=s*Dl,c=t.clone().addScaledVector(o,n*r);c.y+=.12;let l=c.clone().addScaledVector(o,-n*Math.cos(a));return l.y+=n*Math.sin(a),{aim:c,pos:l}}snap(){this.yaw=this.yawTarget+this.manual.yaw,this.distNow=this.dist+this.manual.dist;let{aim:t,pos:e}=this.pose(this.target,this.yaw,this.distNow,this.pitch+this.manual.pitch,this.lookK);this.camera.position.copy(e),this.smoothAim.copy(t),this.camera.lookAt(t),this.initialized=!0,this.tween=null,this.yawVel=0,this.lookKNow=this.lookK,this.pitchNow=this.pitch+this.manual.pitch}update(t){t=Math.min(t,.1);let e=1-Math.exp(-12*t),n=this.yawTarget+this.manual.yaw;if(this.tween){let d=this.tween,p=Math.min(1,(performance.now()-d.t0)/d.dur),f=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;this.yaw=d.fromYaw+Ul(n-d.fromYaw)*f;let x=d.far?Math.sin(p*Math.PI)*3:Math.sin(p*Math.PI)*.8;this.distNow=(d.fromD==null?this.D:d.fromD+(this.D-d.fromD)*f)+x,this.pitchNow=d.fromP==null?this.P:d.fromP+(this.P-d.fromP)*f;let m=this.pose(this.target,this.yaw,this.distNow,this.pitchNow,this.K),g=d.from.clone().lerp(m.aim,f),_=g.clone(),v=this.pitchNow*Dl,y=new z(Math.sin(this.yaw),0,Math.cos(this.yaw));_.addScaledVector(y,-this.distNow*Math.cos(v)),_.y+=this.distNow*Math.sin(v),this.camera.position.copy(_),this.smoothAim.copy(g),this.camera.lookAt(g),p>=1&&(this.tween=null,this.yawVel=0,this.pitchNow=this.P,this.lookKNow=this.K);return}let s=Ul(n-this.yaw),r=this.manual.active?9:3.2;this.yawVel+=(r*r*s-2*r*this.yawVel)*t;let o=66*Dl*(this.manual.active?4:1);this.yawVel=Math.max(-o,Math.min(o,this.yawVel)),this.yaw=Ul(this.yaw+this.yawVel*t);let a=this.D+this.manual.dist;this.distNow+=(a-this.distNow)*(1-Math.exp(-2.5*t)),this.lookKNow+=(this.K-this.lookKNow)*(1-Math.exp(-2*t));let c=this.P+this.manual.pitch;this.pitchNow+=(c-this.pitchNow)*(1-Math.exp(-8*t));let{aim:l}=this.pose(this.target,this.yaw,this.distNow,this.pitchNow,this.lookKNow);this.smoothAim.lerp(l,e);let u=this.pitchNow*Dl,h=new z(Math.sin(this.yaw),0,Math.cos(this.yaw));this.camera.position.copy(this.smoothAim).addScaledVector(h,-this.distNow*Math.cos(u)),this.camera.position.y+=this.distNow*Math.sin(u),this.camera.lookAt(this.smoothAim)}adapt(t,e){this.manual.active||this.tween||this.ov||!t||(t.carY!=null&&(t.carY<.63?this.lookK=Math.min(.3,this.lookK+.05*e):t.carY>.73&&(this.lookK=Math.max(.04,this.lookK-.05*e))),t.visible>30?this.dist=Math.max(9,this.dist-(.8+(t.visible-30)*.12)*e):t.visible<15&&(this.dist=Math.min(16,this.dist+(.8+(15-t.visible)*.25)*e)),t.carWpct>3.8&&t.visible<30?this.dist=Math.min(16,this.dist+(.6+(t.carWpct-3.8)*3)*e):t.carWpct>0&&t.carWpct<2.4&&t.visible>15&&(this.dist=Math.max(9,this.dist-(.6+(2.4-t.carWpct)*3)*e)))}};var hy=new z,wh=i=>new z(i.x,i.y,i.z),Ol=class{constructor(){this.cars=new Map,this.houses=new Map,this.state=null,this.listeners={},this.labelEls=new Map,this.offs=[]}on(t,e){(this.listeners[t]=this.listeners[t]||[]).push(e)}fire(t,e){(this.listeners[t]||[]).forEach(n=>n(e))}init({mount:t,overlay:e,def:n,quality:s="high",still:r=!1}){this.mount=t,this.overlay=e,this.def=n;let o=this.L=Sl(n),a=this.renderer=new qs({antialias:!0,powerPreference:"high-performance"});a.shadowMap.enabled=!0,a.shadowMap.type=Aa,a.toneMapping=ns,a.toneMappingExposure=.92,a.domElement.className="k3d-canvas",t.appendChild(a.domElement),a.domElement.addEventListener("webglcontextlost",v=>{v.preventDefault(),this.fire("contextlost")});let c=this.scene=new Ki,l=new Vt("#bfe3f2");c.background=l,c.fog=new Er(l,30,66);let u=this.camera=new je(45,16/9,.1,160);this.cam=new Fl(u),c.add(new Qi(15398143,9077864,1.5));let h=this.sun=new Bi(16773336,2.65);h.position.set(6,14,8),h.castShadow=!0,h.shadow.mapSize.set(2048,2048);let d=h.shadow.camera;d.left=-13,d.right=13,d.top=13,d.bottom=-13,d.near=1,d.far=50,h.shadow.bias=-5e-4,h.shadow.radius=3,h.shadow.normalBias=.02,c.add(h,h.target);let p=new Bi(15331839,.75);p.position.set(-7,6,-6),c.add(p),fd(o);let f=[[-7,-17,2.6],[.4,3.2,1.6],[-11.6,1.2,1.1]];c.add(kf(o,{urban:f})),this.sea=Hf(),c.add(this.sea);let x=this.rib=Zf(o,a);c.add(x.group),this.props=dd(o),c.add(this.props.group),this.plots=this.props.plots,this.still=r,this.setQuality(s),this.puffs=uy(),c.add(this.puffs.mesh),this.ring=md(),this.ring.visible=!1,c.add(this.ring),this.arrows=[Th("#ffffff"),Th("#ffffff")],this.arrows.forEach(v=>{v.visible=!1,c.add(v)});for(let v of this.props.labels){let y=document.createElement("div");y.className="k3d-lm",y.textContent=v.text,e.appendChild(y),this.labelEls.set("lm:"+v.text,{el:y,pos:new z(v.x,v.y,v.z),kind:"lm"})}this.forkLabels=[0,1].map(()=>{let v=document.createElement("div");return v.className="k3d-fork",v.hidden=!0,e.appendChild(v),v});let m=a.domElement,g=null;m.addEventListener("pointerdown",v=>{g={x:v.clientX,y:v.clientY},m.setPointerCapture(v.pointerId)}),m.addEventListener("pointermove",v=>{if(!g||!this.manualAllowed())return;let y=v.clientX-g.x,S=v.clientY-g.y;g={x:v.clientX,y:v.clientY},this.cam.manualRotate(-y*.006,S*.06),this.fire("manual",!0)}),m.addEventListener("pointerup",()=>{g=null}),m.addEventListener("wheel",v=>{this.manualAllowed()&&(v.preventDefault(),this.cam.manualZoom(v.deltaY*.01),this.fire("manual",!0))},{passive:!1}),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.resize(),this.clock=new Zr,this.diagTimer=0,this.lobbyYaw=-1.9,this.focusAt("T00",{instant:!0});let _=()=>{this.raf=requestAnimationFrame(_),!document.hidden&&this.update(this.clock.getDelta())};return _(),this}setQuality(t){this.quality=t==="low"?"low":"high";let e=this.quality==="low";this.renderer.setPixelRatio(Math.min(e?1:1.5,window.devicePixelRatio||1)),this.sun.castShadow=!e,this.props.setStill(e||this.still),this.vw&&this.resize()}setInsetRight(t){this.insetTarget=t||0}manualAllowed(){let t=this.state;return!t||t.phase!=="playing"||t.stage==="await_spin"||t.stage==="event"}resetView(){this.cam.resetManual(),this.fire("manual",!1)}resize(){let t=this.mount.getBoundingClientRect(),e=Math.max(1,t.width),n=Math.max(1,t.height);this.renderer.setSize(e,n,!1),this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.vw=e,this.vh=n}applySnapshot(t,{fast:e=!1}={}){let n=this.state;this.state=t;let s=this.L;this.stepMs=t.timing?t.timing.stepMs:380;let r=e||this.stepMs<40,o=new Set;t.players.forEach(u=>{o.add(u.id);let h=this.cars.get(u.id);if(!s.byId.has(u.tileId))return;if(!h||h.color!==u.color){h&&this.scene.remove(h.obj);let f=pd(u.color);this.scene.add(f);let x=document.createElement("div");x.className="k3d-tag",this.overlay.appendChild(x),h&&h.tag&&h.tag.remove(),h={obj:f,color:u.color,tileId:u.tileId,queue:[],prog:0,v:0,pos:wh(s.tilePos(u.tileId)),yaw:0,tag:x},h.pos.y+=$e,this.cars.set(u.id,h)}h.tag.textContent=u.name,h.tag.style.setProperty("--pc",u.color),h.offline=!u.connected;let d=t.motion;if(d&&d.playerId===u.id&&d.id!==h.motionId&&!r&&n){h.motionId=d.id;let f=[],x=d.from||h.tileId;for(let m of d.plannedPath){let g=s.edge(x,m);if(!g){f.length=0;break}f.push(g),x=m}f.length&&(d.from===h.tileId||s.edge(h.tileId,d.plannedPath[0]))&&(h.queue=f,h.prog=0,h.planTiles=d.plannedPath.slice(),h.planLen=f.length)}if(h.tileId!==u.tileId){if(!(h.planTiles&&h.planTiles.includes(u.tileId))){h.restTile=null;let x=s.edge(h.tileId,u.tileId);if(h.planTiles=null,h.planLen=0,x&&!r&&n)h.queue.push(x);else{h.queue=[],h.prog=0,h.v=0;let m=s.tilePos(u.tileId);h.pos.set(m.x,m.y+$e,m.z)}}h.tileId=u.tileId}h.restTile===h.tileId&&!h.queue.length&&(h.restTile=null);let p=d&&d.playerId===u.id&&h.planTiles?d.cursor:null;p!==h.serverDone&&(h.serverDone=p,h.serverT=performance.now())});for(let[u,h]of this.cars)o.has(u)||(this.scene.remove(h.obj),h.tag.remove(),this.cars.delete(u));this.layoutSlots(),this.syncHouses(t);let a=t.players.find(u=>u.id===t.currentId),c=!n||n.turnId!==t.turnId||n.currentId!==t.currentId,l=!n||n.stage!==t.stage;if(t.phase==="lobby")this.cam.mode="LOBBY";else if(t.phase==="over")this.cam.mode="RESULT";else if(a&&(this.cam.mode=t.stage==="moving"?"FOLLOW":t.stage==="spinning"?"SPIN":t.stage==="choice"?"CHOICE":t.stage==="event"?"EVENT":"READY",l&&["spinning","moving"].includes(t.stage)&&this.endVisit(),l&&["spinning","moving","choice"].includes(t.stage)&&this.resetView(),c)){this.endVisit(),this.resetView();let u=this.cars.get(a.id),h=u?u.pos.distanceTo(this.cam.target)>7:!1,d=this.forwardFrom(a);this.lookF={x:d.x,z:d.z},this.cam.focus(u?u.pos.clone():wh(s.tilePos(a.tileId)),d,{far:h,instant:!n})}t.phase==="playing"&&n&&n.phase!=="playing"&&this.resetView()}layoutSlots(){let t={};for(let[n,s]of this.cars)(t[s.tileId]=t[s.tileId]||[]).push(n);let e=this.state?this.state.players.map(n=>n.id):[];for(let[n,s]of Object.entries(t)){s.sort((h,d)=>e.indexOf(h)-e.indexOf(d));let r=s.length,o=this.L.tangent.get(n),a=o.x,c=o.z,l=-c,u=a;s.forEach((h,d)=>{let p=this.cars.get(h),f=0,x=0,m=1;r===1||(r===2?f=d?.21:-.21:r<=4?(f=d%2?.21:-.21,x=d<2?.3:-.3,m=.92):r>4&&(f=d%2?.2:-.2,x=.66-Math.floor(d/2)*.44,m=.72)),p.slot={x:l*f+a*x,z:u*f+c*x,s:m}})}}houseLook(t){let e=t.house,n=this.def.housing,s=n&&(n.regions||[]).find(o=>o.id===e.regionId),r=(o,a,c)=>{let l=o&&(o.find(u=>u.id===a)||o.find(u=>u.id===c));return l?l.hex:void 0};return{wall:r(n&&n.wallColors,e.wall,s&&s.defaultWall),roof:r(n&&n.roofColors,e.roof,s&&s.defaultRoof)}}syncHouses(t){let e=new Map;t.players.forEach(s=>{s.house&&(s.house.owning||s.house.sold)&&s.house.plotId&&e.set(s.id,s)});let n=(s,r)=>{this.scene.remove(r.obj),r.obj.geometry.dispose(),r.el.remove(),this.houses.delete(s),this.showSign(r.plotId,!0),this.visit&&this.visit.id===s&&this.endVisit()};for(let[s,r]of this.houses){let o=e.get(s);(!o||r.key!==[o.house.plotId,o.house.gradeId,o.house.wall,o.house.roof,o.color].join())&&n(s,r)}for(let[s,r]of e){let o=this.houses.get(s);if(!o){let[c,l]=r.house.plotId.split("-"),u=(this.plots[c]||[])[+l]||(this.plots[c]||[])[0];if(!u)continue;let h=this.houseLook(r),d=Ll(c,r.house.gradeId,h.wall,h.roof,r.color);d.position.set(u.x,u.y+.006,u.z),d.rotation.y=u.ry||0,this.scene.add(d);let p=document.createElement("button");p.type="button",p.className="k3d-house",p.style.setProperty("--pc",r.color),p.addEventListener("click",()=>this.fire("house",s)),this.overlay.appendChild(p),o={obj:d,el:p,plot:u,plotId:r.house.plotId,key:[r.house.plotId,r.house.gradeId,r.house.wall,r.house.roof,r.color].join(),top:new vn().setFromObject(d).max.y},this.houses.set(s,o),this.showSign(o.plotId,!1)}let a=r.name+"\u306E\u5BB6"+(r.house.sold?"\uFF08\u58F2\u5374\u6E08\u307F\uFF09":"");o.el.textContent!==a&&(o.el.textContent=a),o.el.classList.toggle("sold",!!r.house.sold)}}showSign(t,e){let n=this.props.signs,s=n.userData.index.get(t);if(s!=null){for(let r=0;r<12;r++)n.instanceMatrix.array[s*16+r]=e?n.userData.base[s*16+r]:0;n.instanceMatrix.needsUpdate=!0}}playHouse(t){let e=this.houses.get(t);if(!e)return!1;this.resetView();let n=e.plot.ry||0,s=performance.now();return this.visit={id:t,t0:s,build0:s+900,build1:s+2700,end:s+4300},e.el.classList.add("building"),e.obj.scale.set(1,this.still?1:.001,1),this.cam.goVisit(new z(e.plot.x,e.plot.y+.1,e.plot.z),{x:-Math.sin(n+.35),z:-Math.cos(n+.35)},5.4,48),!0}endVisit(){let t=this.visit;if(!t)return;this.visit=null;let e=this.houses.get(t.id);e&&(e.obj.scale.set(1,1,1),e.el.classList.remove("building","fresh")),this.puffs.mesh.visible=!1,this.cam.leaveVisit()}updateVisit(t){let e=this.visit,n=e&&this.houses.get(e.id);if(!n)return;let s=Math.max(0,Math.min(1,(t-e.build0)/(e.build1-e.build0))),r=s<.8?1-Math.pow(1-s/.8,2.2):1+.05*Math.sin((s-.8)/.2*Math.PI);this.still||n.obj.scale.set(1,Math.max(.001,r),1),this.puffs.play(n.plot,s,this.still),s>=1&&n.el.classList.contains("building")&&(n.el.classList.remove("building"),n.el.classList.add("fresh"),this.fire("built",e.id)),t>e.end&&this.endVisit()}forwardFrom(t){let e=this.L,n=e.tilePos(t.tileId),s=[t.tileId],r=(h,d)=>{let p=e.byId.get(h);if(!p||!d||!p.next.length)return[];let f;if(p.next.length>1){let x=t.forkChoices&&t.forkChoices[h];if(!x)return p.next.slice();f=x}else f=p.next[0];return[f].concat(r(f,d-1))};if(s=r(t.tileId,3),!s.length){let h=e.tangent.get(t.tileId);return{x:h.x,z:h.z}}let o=0,a=0,c=0;s.forEach((h,d)=>{let p=e.tilePos(h),f=1/(d+1);o+=(p.x-n.x)*f,a+=(p.z-n.z)*f,c+=f});let l=e.tangent.get(t.tileId);o=o/c+l.x*.8,a=a/c+l.z*.8;let u=Math.hypot(o,a)||1;return{x:o/u,z:a/u}}routePoint(t,e){let n=this.L,s=t.prog+e,r=0,o=t.queue;for(;r<o.length&&s>=1;)s-=1,r++;if(r<o.length)return o[r].atF(s);let a=o.length?o[o.length-1].to:t.tileId,c=this.walkFrom(t,a,4);for(let l of c){let u=n.edge(a,l);if(!u)break;if(s<1)return u.atF(s);s-=1,a=l}return n.tilePos(a)}walkFrom(t,e,n){let s=this.state,r=this.L,o=[],a=s&&s.players.find(c=>this.cars.get(c.id)===t);for(;o.length<n;){let c=r.byId.get(e);if(!c||!c.next.length)break;let l=a&&a.forkChoices&&a.forkChoices[e];if(c.next.length>1&&!l)break;e=c.next.length>1?l:c.next[0],o.push(e)}return o}futureTiles(t,e){let n=this.state,s=this.L,r=[],o=n&&n.players.find(l=>this.cars.get(l.id)===t),a=n&&n.motion;if(a&&o&&a.playerId===o.id){let l=a.plannedPath.slice(a.cursor);for(let u of l)if(r.push(u),r.length>=e)return r}let c=r.length?r[r.length-1]:t.tileId;for(;r.length<e;){let l=s.byId.get(c);if(!l||!l.next.length)break;let u=o&&o.forkChoices&&o.forkChoices[c];if(l.next.length>1&&!u)break;c=l.next.length>1?u:l.next[0],r.push(c)}return r}lookDir(t,e,n){let s,r;if(e.moving){let l=e.pos,u=0,h=0,d=0;for(let[p,f]of[[.6,1],[1.4,.8],[2.4,.6]]){let x=this.routePoint(e,p),m=x.x-l.x,g=x.z-l.z,_=Math.hypot(m,g);_>.001&&(u+=m/_*f,h+=g/_*f,d+=f)}d&&(s=u/d,r=h/d)}if(s==null){let l=this.forwardFrom(Object.assign({},t,{tileId:e.tileId}));s=l.x,r=l.z}let o=Math.hypot(s,r)||1;s/=o,r/=o,this.lookF||(this.lookF={x:s,z:r});let a=1-Math.exp(-3.5*n);this.lookF.x+=(s-this.lookF.x)*a,this.lookF.z+=(r-this.lookF.z)*a;let c=Math.hypot(this.lookF.x,this.lookF.z)||1;return{x:this.lookF.x/c,z:this.lookF.z/c}}focusAt(t,e){let n=this.L.tilePos(t),s=this.L.tangent.get(t);this.cam.focus(new z(n.x,n.y+$e,n.z),s,e)}update(t){let e=performance.now(),n=e/1e3,s=this.L;!this.still&&this.quality!=="low"&&this.sea.userData.update(n),this.visit&&this.updateVisit(e),this.props.update(n);let r=this.state;for(let[u,h]of this.cars){let d=h.obj.userData.body;if(h.queue.length){let m=h.queue.reduce((N,$)=>N+$.arc,0)/h.queue.length*1e3/Math.max(120,this.stepMs||380),g=(1-h.prog)*h.queue[0].arc;for(let N=1;N<h.queue.length;N++)g+=h.queue[N].arc;let _=m*3.2,v=1.02,y=h.queue.length-h.prog;if(h.planLen&&h.serverDone!=null){let N=Math.min(h.planLen,h.serverDone+Math.min(1,(e-h.serverT)/Math.max(120,this.stepMs||380))),$=h.planLen-y-(N-.5);v=Math.max(.8,Math.min(1.4,1-$*.45))}else y>2.5&&(v=1.35);let S=Math.min(m*v,Math.sqrt(2*_*g)+.04),b=(S>h.v?Math.min(S,h.v+_*t)-h.v:S-h.v)/Math.max(t,.001);h.v=S>h.v?Math.min(S,h.v+_*t):S;let M=h.v*t;for(;M>0&&h.queue.length;){let N=(1-h.prog)*h.queue[0].arc;M<N?(h.prog+=M/h.queue[0].arc,M=0):(M-=N,h.prog=0,h.restTile=h.queue[0].to,h.queue.shift())}h.queue.length||(h.prog=0,h.v=0,h.planTiles=null,h.planLen=0);let E=this.routePoint(h,0),I=this.routePoint(h,.18),T=E.y;if(h.grade=0,h.queue.length){let N=h.queue[0],$=.2/N.arc,nt=Math.max(0,h.prog-$),U=Math.min(1,h.prog+$),J=N.atF(nt).y,k=N.atF(U).y;h.grade=(k-J)/((U-nt)*N.arc),T=Math.max(E.y-.012,J+(k-J)*(h.prog-nt)/(U-nt))}else h.grade=s.slope.get(h.restTile||h.tileId)||0;h.pos.set(E.x,T+$e,E.z);let O=Math.atan2(I.x-E.x,I.z-E.z)-h.yaw;for(;O>Math.PI;)O-=Math.PI*2;for(;O<-Math.PI;)O+=Math.PI*2;h.yaw+=O*(1-Math.exp(-16*t));let V=Math.max(-.08,Math.min(.08,-b*.006));d.rotation.x+=(V-d.rotation.x)*(1-Math.exp(-10*t)),h.obj.scale.setScalar(h.obj.scale.x+(1-h.obj.scale.x)*(1-Math.exp(-10*t))),h.moving=!0}else{let x=h.restTile&&s.byId.has(h.restTile)?h.restTile:h.tileId,m=s.tilePos(x),g=x===h.tileId?h.slot||{x:0,z:0,s:1}:{x:0,z:0,s:1},_=s.tangent.get(x);h.grade=s.slope.get(x)||0;let v=new z(m.x+g.x,m.y+$e+(g.x*_.x+g.z*_.z)*h.grade,m.z+g.z);h.pos.lerp(v,1-Math.exp(-7*t));let S=Math.atan2(_.x,_.z)-h.yaw;for(;S>Math.PI;)S-=Math.PI*2;for(;S<-Math.PI;)S+=Math.PI*2;h.yaw+=S*(1-Math.exp(-6*t));let b=h.obj.scale.x+((g.s||1)-h.obj.scale.x)*(1-Math.exp(-8*t));h.obj.scale.setScalar(b),d.rotation.x+=(0-d.rotation.x)*(1-Math.exp(-8*t)),h.moving=!1}h.obj.position.copy(h.pos);let p=-Math.atan(h.grade||0);h.lean=h.lean==null?p:h.lean+(p-h.lean)*(1-Math.exp(-(h.moving?30:8)*t)),h.obj.rotation.set(h.lean,h.yaw,0,"YXZ");let f=r&&r.phase==="playing"&&r.currentId===u;d.position.y=f&&!h.moving?Math.abs(Math.sin(n*3.2))*.02:d.position.y*.85}let o=r&&r.phase==="playing"?r.players.find(u=>u.id===r.currentId):null,a=o&&this.cars.get(o.id);if(o&&a){let u=s.tilePos(a.tileId);this.ring.visible=!0,a.moving?this.ring.position.set(a.pos.x,a.pos.y+.012,a.pos.z):this.ring.position.lerp(new z(u.x,u.y+$e+.012,u.z),1-Math.exp(-10*t)),this.ring.rotation.set(a.lean,a.yaw,0,"YXZ");let h=1+.06*Math.sin(n*5);this.ring.scale.setScalar(h*(s.byId.get(a.tileId).event.stop?1.25:1)),this.ring.userData.ring.material.color.set(o.color),this.ring.userData.glow.material.color.set(o.color),this.updateArrows(o,r,n);let d=this.routePoint(a,1.3).y+$e,p=a.pos.y+(d-a.pos.y)*.5;(this.lookId!==o.id||this.lookY==null)&&(this.lookY=p,this.lookId=o.id),this.lookY+=(p-this.lookY)*(1-Math.exp(-4*t)),this.cam.setTarget(hy.set(a.pos.x,this.lookY,a.pos.z),this.lookDir(o,a,t))}else if(this.ring.visible=!1,this.arrows.forEach(u=>{u.visible=!1}),this.forkLabels.forEach(u=>{u.hidden=!0}),this.debugCam){let u=this.debugCam;this.cam.dist=u.dist,this.cam.setTarget(new z(u.x,u.y,u.z),{x:Math.sin(u.yaw),z:Math.cos(u.yaw)})}else if(!r||r.phase==="lobby"){this.lobbyYaw+=t*.06;let u=s.tilePos("T00");this.cam.setTarget(new z(u.x,u.y,u.z),{x:Math.sin(this.lobbyYaw),z:Math.cos(this.lobbyYaw)})}this.cam.update(t);{let u=this.cam.yaw;this.rib.orient(Math.sin(u),Math.cos(u))}let c=(this.insetTarget||0)*.32;this.inset=(this.inset||0)+(c-(this.inset||0))*(1-Math.exp(-6*t)),Math.abs(this.inset)>.5?this.camera.setViewOffset(this.vw,this.vh,this.inset,0,this.vw,this.vh):this.camera.view&&this.camera.view.enabled&&this.camera.clearViewOffset(),ir.uOn.value=a?1:0,a&&(ir.uCam.value.copy(this.camera.position),ir.uCar.value.copy(a.pos));let l=this.cam.smoothAim;if(this.sun.position.set(l.x+6,l.y+14,l.z+8),this.sun.target.position.copy(l),this.renderer.render(this.scene,this.camera),this.updateLabels(o),this.diagTimer+=t,this.diagTimer>.25){let u=this.diag();this.lastDiag=u,o&&!this.visit&&["READY","FOLLOW","EVENT"].includes(this.cam.mode)&&this.cam.adapt(u,this.diagTimer),this.diagTimer=0,this.fire("frame",u)}}updateArrows(t,e,n){let s=this.L,r=s.byId.get(t.tileId),o=e.stage==="await_spin"||e.stage==="choice",a=[];if(o&&r.next.length){let c=t.forkChoices&&t.forkChoices[r.id];a=r.next.length>1&&!c?r.next:[c||r.next[0]]}this.arrows.forEach((c,l)=>{let u=a[l];if(!u){c.visible=!1,this.forkLabels[l].hidden=!0;return}let h=s.edge(r.id,u),d=.5+(.045*Math.sin(n*3)-.08)/h.arc,p=h.at(d),f=h.dir(d);c.visible=!0,c.position.set(p.x,p.y+$e+.03,p.z),c.rotation.set(-Math.atan(h.gradF(d)),Math.atan2(f.x,f.z),0,"YXZ"),c.scale.setScalar(.82),c.material.color.set(a.length>1?"#ffffff":t.color),c.material.emissive.set(a.length>1?"#ffffff":t.color);let x=this.forkLabels[l];if(a.length>1){let m=(r.event.options||[]).find(_=>_.to===u);x.textContent=m?m.label:u,x.hidden=!1;let g=h.at(1);x.dataset.x=g.x,x.dataset.y=g.y+.45,x.dataset.z=g.z}else x.hidden=!0})}project(t){let e=t.clone().project(this.camera);return{x:(e.x+1)/2*this.vw,y:(1-e.y)/2*this.vh,z:e.z,inFront:e.z<1&&e.z>-1}}updateLabels(t){let e=this.camera.position;for(let[,n]of this.cars){let s=this.project(n.pos.clone().add(new z(0,.55,0))),r=t&&this.cars.get(t.id)===n,o=e.distanceTo(n.pos),a=s.inFront&&s.x>-50&&s.x<this.vw+50&&s.y>-50&&s.y<this.vh+50&&o<26;n.tag.style.display=a?"":"none",a&&(n.tag.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`,n.tag.classList.toggle("active",!!r),n.tag.classList.toggle("offline",!!n.offline),n.tag.style.zIndex=r?5:2)}for(let[,n]of this.labelEls){let s=this.project(n.pos),r=e.distanceTo(n.pos),o=s.inFront&&r<20&&s.x>0&&s.x<this.vw&&s.y>40&&s.y<this.vh;n.el.style.display=o?"":"none",o&&(n.el.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`,n.el.style.opacity=String(Math.max(0,Math.min(1,(20-r)/6))))}for(let[n,s]of this.houses){let r=new z(s.plot.x,s.top+.12,s.plot.z),o=this.project(r),a=e.distanceTo(r),c=this.visit&&this.visit.id===n,l=o.inFront&&o.x>0&&o.x<this.vw&&o.y>30&&o.y<this.vh&&a<30;s.el.style.display=l?"":"none",l&&(s.el.classList.toggle("far",a>14&&!c),s.el.style.transform=`translate(${o.x.toFixed(1)}px, ${o.y.toFixed(1)}px) translate(-50%, -100%)`)}for(let n of this.forkLabels){if(n.hidden)continue;let s=this.project(new z(+n.dataset.x,+n.dataset.y,+n.dataset.z));n.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`}}diag(){let t=this.state;this.camera.updateMatrixWorld();let n=0,s=new Set;for(let c of this.L.tiles){let l=this.project(wh(this.L.tilePos(c.id)));l.inFront&&l.x>=0&&l.x<=this.vw&&l.y>=0&&l.y<=this.vh&&(n++,s.add(c.id))}let r={visible:n,fov:this.cam.fov,pitch:this.cam.pitch+this.cam.manual.pitch,dist:+this.cam.distNow.toFixed(2),lookK:+this.cam.lookK.toFixed(3),mode:this.cam.mode,vw:this.vw,vh:this.vh},o=t&&t.players.find(c=>c.id===t.currentId),a=o&&this.cars.get(o.id);if(a){let c=this.project(a.pos);r.carX=+(c.x/this.vw).toFixed(3),r.carY=+(c.y/this.vh).toFixed(3);let l=1/0,u=-1/0,h=new z;a.obj.userData.body.updateMatrixWorld(!0),a.obj.userData.body.traverse(f=>{if(!f.isMesh)return;let x=f.geometry.attributes.position;for(let m=0;m<x.count;m++){h.fromBufferAttribute(x,m).applyMatrix4(f.matrixWorld);let g=this.project(h);l=Math.min(l,g.x),u=Math.max(u,g.x)}}),r.carWpx=Math.round(u-l),r.carWpct=+((u-l)/this.vw*100).toFixed(2);let d=0,p=a.tileId;for(let f=0;f<30;f++){let x=this.L.byId.get(p);if(!x||!x.next.length)break;if(p=x.next.length>1&&o.forkChoices[p]||x.next[0],s.has(p))d++;else break}r.ahead=d,r.tileId=a.tileId}return r}viewPolygon(){let t=new Yr,e=new wn(new z(0,1,0),-.3),n=[];for(let[s,r]of[[-1,1],[1,1],[1,-1],[-1,-1]]){t.setFromCamera(new wt(s,r*(r>0?.85:1)),this.camera);let o=new z;if(!t.ray.intersectPlane(e,o))return null;let a=o.x-this.camera.position.x,c=o.z-this.camera.position.z,l=Math.hypot(a,c);l>40&&(o.x=this.camera.position.x+a/l*40,o.z=this.camera.position.z+c/l*40),n.push({x:o.x,z:o.z})}return n}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material;e&&(e.map&&e.map.dispose(),e.dispose()),t.isInstancedMesh&&t.dispose()}),this.sun.shadow.map&&this.sun.shadow.map.dispose(),this.renderer.dispose(),this.overlay.textContent="",this.mount.removeChild(this.renderer.domElement)}};function uy(){let t=new Li(new Mn(.05,1),new ye({roughness:1}),26),e=new le,n=new z,s=["#efe6d2","#efe6d2","#f7d774","#f28ba8","#7cc6e0"];for(let r=0;r<26;r++)t.setColorAt(r,new Vt(s[r%5]));return t.visible=!1,t.frustumCulled=!1,{mesh:t,play(r,o,a){if(t.visible=!a&&o>0&&o<1,!!t.visible){for(let c=0;c<26;c++){let l=c%5<2,u=c*2.4,h=(o*(l?2.6:1)+c*.13)%1,d=l?.4+h*.35:.2+h*.6,p=l?.04+h*.12:.5+h*1.1-h*h*1.1,f=l?1.2*(1-h):o>.7?.45*(1-h):.001;e.makeRotationY(u).scale(n.setScalar(Math.max(.001,f))).setPosition(r.x+Math.cos(u)*d,r.y+p,r.z+Math.sin(u)*d),t.setMatrixAt(c,e)}t.instanceMatrix.needsUpdate=!0}}}}function gd(){try{let i=document.createElement("canvas");return!!(window.WebGL2RenderingContext&&i.getContext("webgl2"))||!!i.getContext("webgl")}catch{return!1}}var Bl=class{constructor(t,e,n={}){this.cv=t,this.L=e,this.big=!!n.big,this.pad=n.pad||(this.big?40:10);let s=e.bounds;this.world={x0:s.minX-2.2,x1:s.maxX+2.4,z0:s.minZ-2.2,z1:s.maxZ+2.6}}resize(){let t=this.cv.getBoundingClientRect(),e=Math.min(2,window.devicePixelRatio||1);this.w=Math.max(10,t.width),this.h=Math.max(10,t.height),this.cv.width=Math.round(this.w*e),this.cv.height=Math.round(this.h*e),this.dpr=e;let n=this.world,s=(this.w-this.pad*2)/(n.x1-n.x0),r=(this.h-this.pad*2)/(n.z1-n.z0);this.s=Math.min(s,r),this.ox=(this.w-(n.x1-n.x0)*this.s)/2-n.x0*this.s,this.oz=(this.h-(n.z1-n.z0)*this.s)/2-n.z0*this.s}P(t,e){return[this.ox+t*this.s,this.oz+e*this.s]}draw(t,e){if(this.w||this.resize(),!(this.s>0))return;let n=this.cv.getContext("2d"),s=this.L,r=this.s;n.setTransform(this.dpr,0,0,this.dpr,0,0),n.clearRect(0,0,this.w,this.h),n.fillStyle="#dcebc9",n.fillRect(0,0,this.w,this.h);for(let[h,d,p,f]of s.hills){let[x,m]=this.P(h,d),g=n.createRadialGradient(x,m,0,x,m,p*r*1.4);g.addColorStop(0,`rgba(96,150,80,${Math.min(.55,f*.18)})`),g.addColorStop(1,"rgba(96,150,80,0)"),n.fillStyle=g,n.beginPath(),n.arc(x,m,p*r*1.4,0,Math.PI*2),n.fill()}let o=this.world;n.beginPath();for(let h=o.x0-2;h<=o.x1+2;h+=.3){let[d,p]=this.P(h,xn(h));h===o.x0-2?n.moveTo(d,p):n.lineTo(d,p)}n.lineTo(this.w+10,this.h+10),n.lineTo(-10,this.h+10),n.closePath(),n.fillStyle="#8fcbd3",n.fill(),n.strokeStyle="#f3dfa6",n.lineWidth=Math.max(2,r*.35),n.stroke(),n.setLineDash([r*.4,r*.35]),n.strokeStyle="rgba(110,110,110,0.55)",n.lineWidth=Math.max(1,r*.12);for(let h of[s.scenery.r304,s.scenery.wakamiya,s.scenery.monorail])n.beginPath(),h.forEach(([d,p],f)=>{let[x,m]=this.P(d,p);f?n.lineTo(x,m):n.moveTo(x,m)}),n.stroke();n.setLineDash([]);let a={},c=t&&t.players?t.players.find(h=>h.id===t.currentId):null;for(let h of s.edges){let d=s.byId.get(h.from).zone;n.strokeStyle="#ffffff",n.lineWidth=Math.max(3,r*.55),n.lineCap="round",n.beginPath();for(let p=0;p<=12;p++){let f=h.at(p/12),[x,m]=this.P(f.x,f.z);p?n.lineTo(x,m):n.moveTo(x,m)}n.stroke(),n.strokeStyle=El[d],n.lineWidth=Math.max(2,r*.32),n.stroke()}if(c&&c.forkChoices)for(let[h,d]of Object.entries(c.forkChoices)){let p=s.edge(h,d);if(p){n.strokeStyle=c.color,n.lineWidth=Math.max(3,r*.42),n.beginPath();for(let f=0;f<=12;f++){let x=p.at(f/12),[m,g]=this.P(x.x,x.z);f?n.lineTo(m,g):n.moveTo(m,g)}n.stroke()}}for(let h of s.tiles){let[d,p]=this.P(h.anchor.x,h.anchor.z),f=h.event,x=f.stop||f.type==="start",m=x?Math.max(4,r*.42):Math.max(2,r*.2);n.fillStyle=x?"#ffd86b":"#ffffff",n.strokeStyle=x?"#1f4d2b":El[h.zone],n.lineWidth=x?2:1.2,n.beginPath(),n.arc(d,p,m,0,Math.PI*2),n.fill(),n.stroke(),this.big&&(n.fillStyle="#1f2a24",n.font=`800 ${Math.max(9,r*.36)}px "M PLUS Rounded 1c", sans-serif`,n.textAlign="center",n.textBaseline="middle",x?n.fillText(h.id.slice(1),d,p+.5):(n.fillStyle="rgba(31,42,36,0.8)",n.fillText(h.id.slice(1),d+m+r*.25,p-m-r*.1)))}if(this.big){n.textAlign="center",n.textBaseline="middle";let h={};for(let f of s.tiles){let x=h[f.zone]||(h[f.zone]=[0,0,0]);x[0]+=f.anchor.x,x[1]+=f.anchor.z,x[2]++}let d=Object.fromEntries((s.def.zones||[]).map(f=>[f.id,f.label+"\uFF08"+f.season+"\uFF09"])),p={west:[-2.6,-.4],tebiro:[-3.2,0],ofuna:[0,-2.4],kitakamakura:[2.6,0],yama:[.4,-.2],coastwest:[-2.6,.4],shichiri:[0,-2.2],central:[2.8,0]};for(let[f,[x,m,g]]of Object.entries(h)){let[_,v]=this.P(x/g+(p[f]||[0,0])[0],m/g+(p[f]||[0,0])[1]);n.font=`800 ${Math.max(12,r*.62)}px "M PLUS Rounded 1c", sans-serif`;let y=n.measureText(d[f]).width+14;n.fillStyle="rgba(255,253,245,0.88)",fy(n,_-y/2,v-r*.45,y,r*.9,6),n.fill(),n.fillStyle=El[f],n.fillText(d[f],_,v)}n.font=`700 ${Math.max(10,r*.4)}px "M PLUS Rounded 1c", sans-serif`;for(let f of s.tiles){if(!f.landmarkMotifs.length)continue;let[x,m]=this.P(f.anchor.x,f.anchor.z),g=f.landmarkMotifs[0].replace(/（.*?）/g,"");n.fillStyle="rgba(40,40,40,0.75)",n.fillText("\u25C6"+g,x,m+r*.75)}}if(e&&e.length===4&&(n.beginPath(),e.forEach((h,d)=>{let[p,f]=this.P(h.x,h.z);d?n.lineTo(p,f):n.moveTo(p,f)}),n.closePath(),n.fillStyle="rgba(255,255,255,0.18)",n.fill(),n.strokeStyle="rgba(30,60,40,0.85)",n.lineWidth=1.5,n.stroke()),t&&t.players){let h={};t.players.forEach(d=>{(h[d.tileId]=h[d.tileId]||[]).push(d)});for(let[d,p]of Object.entries(h)){let f=s.byId.get(d);f&&p.forEach((x,m)=>{let[g,_]=this.P(f.anchor.x,f.anchor.z),v=m/p.length*Math.PI*2,y=p.length>1?Math.max(4,r*.35):0,S=g+Math.cos(v)*y,b=_+Math.sin(v)*y,M=t.currentId===x.id,E=(M?1.5:1)*Math.max(4,r*(this.big?.42:.3));M&&(n.fillStyle="rgba(255,255,255,0.85)",n.beginPath(),n.arc(S,b,E+4,0,Math.PI*2),n.fill()),n.fillStyle=x.color,n.strokeStyle="#1b1b1b",n.lineWidth=2,n.beginPath(),n.arc(S,b,E,0,Math.PI*2),n.fill(),n.stroke(),this.big&&(n.fillStyle="#1b1b1b",n.font=`800 ${Math.max(10,E*1.1)}px "M PLUS Rounded 1c", sans-serif`,n.fillText(Array.from(x.name)[0]||"?",S,b+.5))})}}let l=this.w-(this.big?34:16),u=this.big?34:16;n.fillStyle="#1f4d2b",n.font=`800 ${this.big?16:11}px sans-serif`,n.textAlign="center",n.beginPath(),n.moveTo(l,u-(this.big?14:9)),n.lineTo(l+(this.big?7:5),u+2),n.lineTo(l-(this.big?7:5),u+2),n.closePath(),n.fill(),n.fillText("N",l,u+(this.big?14:10))}};function fy(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function xd(i){let t;try{t=new qs({antialias:!0,alpha:!0,powerPreference:"low-power"})}catch{return null}t.toneMapping=ns,t.toneMappingExposure=.92,t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.shadowMap.enabled=!0;let e=t.domElement,n=new Ki,s=new je(32,1.8,.1,20);n.add(new Qi(15398143,9077864,1.5));let r=new Bi(16773336,2.65);r.position.set(1.6,3.6,2.6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-8e-4,r.shadow.normalBias=.01,Object.assign(r.shadow.camera,{left:-1,right:1,top:1,bottom:-1,near:.5,far:9}),n.add(r);let o=new Me;n.add(o);let a=new Lt(new _e(.72,.75,.05,48),new ye({color:"#8fc163",roughness:1}));a.position.y=-.026,a.receiveShadow=!0,o.add(a);let c=null,l=0,u=.5,h=null,d=0,p=0,f=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;function x(g){c&&(o.remove(c),c.geometry.dispose()),c=Ll(g.regionId,g.gradeId,g.wall,g.roof,g.color),o.add(c)}x(i),e.addEventListener("pointerdown",g=>{h=g.clientX,e.setPointerCapture(g.pointerId)}),e.addEventListener("pointermove",g=>{h!=null&&(u+=(g.clientX-h)*.012,h=g.clientX,d=0)}),e.addEventListener("pointerup",()=>{h=null}),e.addEventListener("pointercancel",()=>{h=null});function m(g){if(l=requestAnimationFrame(m),document.hidden)return;let _=Math.min(.1,(g-p)/1e3);p=g,d+=_;let v=e.parentNode?e.parentNode.clientWidth:0,y=e.parentNode?e.parentNode.clientHeight:0;!v||!y||(e.dataset.s!==v+"x"+y&&(e.dataset.s=v+"x"+y,t.setSize(v,y,!1),s.aspect=v/y,s.updateProjectionMatrix()),!f&&h==null&&d>1.5&&(u+=_*.35),o.rotation.y=u,s.position.set(0,1.5,2.35),s.lookAt(0,.24,0),t.render(n,s))}return{canvas:e,set:x,start(){p=performance.now(),l=requestAnimationFrame(m)},dispose(){cancelAnimationFrame(l),c&&c.geometry.dispose(),a.geometry.dispose(),a.material.dispose(),t.dispose(),t.forceContextLoss&&t.forceContextLoss()}}}window.K3D={BoardView3D:Ol,MiniMap:Bl,buildLayout:Sl,webglAvailable:gd,createHousePreview:xd};})();
