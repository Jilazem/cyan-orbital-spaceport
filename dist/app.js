(()=>{var uc=2;var Wr=1,Un=2,En=0;var Ei=2;var dc=5;var Gs=100;var Hs=200;var jo=206;var Qo=208;var fc=1,pc=2,mc=3,Vr=4,gc=5,xc=6,vc=7;var jn=1000,$o=1001;var rs=1003;var Xr=1006;var _c=1008;var yc=1009;var an=1016;var Mc=1020;var Sc=1023;var bc=1027;var Tc="",qr="srgb",Ec="srgb-linear";var wc="srgb";function pu(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function mu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function kr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function gu(){let e=kr("canvas");return e.style.display="block",e}var ll={},es=null;function cl(...e){let t="THREE."+e.shift();if(es)es("log",t,...e);else console.log(t,...e)}function Ac(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function He(...e){e=Ac(e);let t="THREE."+e.shift();if(es)es("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Ve(...e){e=Ac(e);let t="THREE."+e.shift();if(es)es("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Qi(...e){let t=e.join(" ");if(t in ll)return;ll[t]=!0,He(...e)}function xu(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var vu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class di{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hl=1234567,Ds=Math.PI/180,Os=180/Math.PI;function wi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[e&255]+Jt[e>>8&255]+Jt[e>>16&255]+Jt[e>>24&255]+"-"+Jt[t&255]+Jt[t>>8&255]+"-"+Jt[t>>16&15|64]+Jt[t>>24&255]+"-"+Jt[n&63|128]+Jt[n>>8&255]+"-"+Jt[n>>16&255]+Jt[n>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function nt(e,t,n){return Math.max(t,Math.min(n,e))}function ea(e,t){return(e%t+t)%t}function _u(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function yu(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Ls(e,t,n){return(1-n)*e+n*t}function Mu(e,t,n,i){return Ls(e,t,1-Math.exp(-n*i))}function Su(e,t=1){return t-Math.abs(ea(e,t*2)-t)}function bu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Tu(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Eu(e,t){return e+Math.floor(Math.random()*(t-e+1))}function wu(e,t){return e+Math.random()*(t-e)}function Au(e){return e*(0.5-Math.random())}function Ru(e){if(e!==void 0)hl=e;let t=hl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cu(e){return e*Ds}function Pu(e){return e*Os}function Iu(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Du(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Rc(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Lu(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),p=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*u,l*d,a*c);break;case"YZY":e.set(l*d,a*h,l*u,a*c);break;case"ZXZ":e.set(l*u,l*d,a*h,a*c);break;case"XZX":e.set(a*h,l*m,l*p,a*c);break;case"YXY":e.set(l*p,a*h,l*m,a*c);break;case"ZYZ":e.set(l*m,l*p,a*h,a*c);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ta(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cc(e,t){if(t.constructor===Float32Array)return e;let n=ta(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Pc(e,t){if(t.constructor===Float32Array)return e;let n=ta(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var na={DEG2RAD:Ds,RAD2DEG:Os,generateUUID:wi,clamp:nt,euclideanModulo:ea,mapLinear:_u,inverseLerp:yu,lerp:Ls,damp:Mu,pingpong:Su,smoothstep:bu,smootherstep:Tu,randInt:Eu,randFloat:wu,randFloatSpread:Au,seededRandom:Ru,degToRad:Cu,radToDeg:Pu,isPowerOfTwo:Iu,ceilPowerOfTwo:Du,floorPowerOfTwo:Rc,setQuaternionFromProperEuler:Lu,normalize:Pc,denormalize:Cc};class ie{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class un{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],p=s[r+2],m=s[r+3];if(h!==m||a!==u||l!==d||c!==p){let v=a*u+l*d+c*p+h*m;if(v<0)u=-u,d=-d,p=-p,m=-m,v=-v;let g=1-o;if(v<0.9995){let x=Math.acos(v),S=Math.sin(x);g=Math.sin(g*x)/S,o=Math.sin(o*x)/S,a=a*g+u*o,l=l*g+d*o,c=c*g+p*o,h=h*g+m*o}else{a=a*g+u*o,l=l*g+d*o,c=c*g+p*o,h=h*g+m*o;let x=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=x,l*=x,c*=x,h*=x}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],p=s[r+3];return e[t]=o*p+c*h+a*d-l*u,e[t+1]=a*p+c*u+l*h-o*d,e[t+2]=l*p+c*d+o*u-a*h,e[t+3]=c*p-o*h-a*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),u=a(n/2),d=a(i/2),p=a(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],u=n+o+h;if(u>0){let d=0.5/Math.sqrt(u+1);this._w=0.25/d,this._x=(c-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(c-a)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:c}=t;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,o=this.dot(e);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-t;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ul.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ul.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),c=2*(o*t-s*i),h=2*(s*n-r*t);return this.x=t+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var yo=new P,ul=new un;class Ye{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],p=n[8],m=i[0],v=i[3],g=i[6],x=i[1],S=i[4],M=i[7],_=i[2],E=i[5],R=i[8];return s[0]=r*m+o*x+a*_,s[3]=r*v+o*S+a*E,s[6]=r*g+o*M+a*R,s[1]=l*m+c*x+h*_,s[4]=l*v+c*S+h*E,s[7]=l*g+c*M+h*R,s[2]=u*m+d*x+p*_,s[5]=u*v+d*S+p*E,s[8]=u*g+d*M+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*r-o*l,u=o*a-c*s,d=l*s-r*a,p=t*h+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=h*m,e[1]=(i*l-c*n)*m,e[2]=(o*n-i*r)*m,e[3]=u*m,e[4]=(c*t-i*a)*m,e[5]=(i*s-o*t)*m,e[6]=d*m,e[7]=(n*a-l*t)*m,e[8]=(r*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mo.makeScale(e,t)),this}rotate(e){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mo.makeRotation(-e)),this}translate(e,t){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mo.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Mo=new Ye,dl=new Ye().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),fl=new Ye().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Nu(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:dl,fromXYZ:fl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:dl,fromXYZ:fl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ot=Nu();function Jn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function $i(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Oi;class Ic{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Oi===void 0)Oi=kr("canvas");Oi.width=e.width,Oi.height=e.height;let i=Oi.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Oi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Jn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Jn(t[n]/255)*255);else t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Uu=0;class Yr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(So(i[r].image));else s.push(So(i[r]))}else s=So(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function So(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Ic.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return He("Texture: Unable to serialize Texture."),{}}var Fu=0,bo=new P;class Nt extends di{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=Nt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=wi(),this.name="",this.source=new Yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=300;Nt.DEFAULT_ANISOTROPY=1;class Rt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,o=0.1,a=e.elements,l=a[0],c=a[4],h=a[8],u=a[1],d=a[5],p=a[9],m=a[2],v=a[6],g=a[10];if(Math.abs(c-u)<0.01&&Math.abs(h-m)<0.01&&Math.abs(p-v)<0.01){if(Math.abs(c+u)<0.1&&Math.abs(h+m)<0.1&&Math.abs(p+v)<0.1&&Math.abs(l+d+g-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,M=(d+1)/2,_=(g+1)/2,E=(c+u)/4,R=(h+m)/4,y=(p+v)/4;if(S>M&&S>_)if(S<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(S),i=E/n,s=R/n;else if(M>_)if(M<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(M),n=E/i,s=y/i;else if(_<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(_),n=R/s,i=y/s;return this.set(n,i,s,t),this}let x=Math.sqrt((v-p)*(v-p)+(h-m)*(h-m)+(u-c)*(u-c));if(Math.abs(x)<0.001)x=1;return this.x=(v-p)/x,this.y=(h-m)/x,this.z=(u-c)/x,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dc extends di{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Nt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Yr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class St extends Dc{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class ia extends Nt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lc extends Nt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Qe{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,o,a,l,c,h,u,d,p,m,v){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,c,h,u,d,p,m,v)}set(e,t,n,i,s,r,o,a,l,c,h,u,d,p,m,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=o,g[13]=a,g[2]=l,g[6]=c,g[10]=h,g[14]=u,g[3]=d,g[7]=p,g[11]=m,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Bi.setFromMatrixColumn(e,0).length(),s=1/Bi.setFromMatrixColumn(e,1).length(),r=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,p=o*c,m=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=d+p*l,t[5]=u-m*l,t[9]=-o*a,t[2]=m-u*l,t[6]=p+d*l,t[10]=r*a}else if(e.order==="YXZ"){let u=a*c,d=a*h,p=l*c,m=l*h;t[0]=u+m*o,t[4]=p*o-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=d*o-p,t[6]=m+u*o,t[10]=r*a}else if(e.order==="ZXY"){let u=a*c,d=a*h,p=l*c,m=l*h;t[0]=u-m*o,t[4]=-r*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=r*c,t[9]=m-u*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let u=r*c,d=r*h,p=o*c,m=o*h;t[0]=a*c,t[4]=p*l-d,t[8]=u*l+m,t[1]=a*h,t[5]=m*l+u,t[9]=d*l-p,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let u=r*a,d=r*l,p=o*a,m=o*l;t[0]=a*c,t[4]=m-u*h,t[8]=p*h+d,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*h+p,t[10]=u-m*h}else if(e.order==="XZY"){let u=r*a,d=r*l,p=o*a,m=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=u*h+m,t[5]=r*c,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*c,t[10]=m*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ou,e,Bu)}lookAt(e,t,n){let i=this.elements;if(cn.subVectors(e,t),cn.lengthSq()===0)cn.z=1;if(cn.normalize(),ai.crossVectors(n,cn),ai.lengthSq()===0){if(Math.abs(n.z)===1)cn.x+=0.0001;else cn.z+=0.0001;cn.normalize(),ai.crossVectors(n,cn)}return ai.normalize(),dr.crossVectors(cn,ai),i[0]=ai.x,i[4]=dr.x,i[8]=cn.x,i[1]=ai.y,i[5]=dr.y,i[9]=cn.y,i[2]=ai.z,i[6]=dr.z,i[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],p=n[2],m=n[6],v=n[10],g=n[14],x=n[3],S=n[7],M=n[11],_=n[15],E=i[0],R=i[4],y=i[8],b=i[12],A=i[1],L=i[5],I=i[9],U=i[13],B=i[2],D=i[6],H=i[10],Y=i[14],z=i[3],ne=i[7],X=i[11],J=i[15];return s[0]=r*E+o*A+a*B+l*z,s[4]=r*R+o*L+a*D+l*ne,s[8]=r*y+o*I+a*H+l*X,s[12]=r*b+o*U+a*Y+l*J,s[1]=c*E+h*A+u*B+d*z,s[5]=c*R+h*L+u*D+d*ne,s[9]=c*y+h*I+u*H+d*X,s[13]=c*b+h*U+u*Y+d*J,s[2]=p*E+m*A+v*B+g*z,s[6]=p*R+m*L+v*D+g*ne,s[10]=p*y+m*I+v*H+g*X,s[14]=p*b+m*U+v*Y+g*J,s[3]=x*E+S*A+M*B+_*z,s[7]=x*R+S*L+M*D+_*ne,s[11]=x*y+S*I+M*H+_*X,s[15]=x*b+S*U+M*Y+_*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],p=e[3],m=e[7],v=e[11],g=e[15],x=a*d-l*u,S=o*d-l*h,M=o*u-a*h,_=r*d-l*c,E=r*u-a*c,R=r*h-o*c;return t*(m*x-v*S+g*M)-n*(p*x-v*_+g*E)+i*(p*S-m*_+g*R)-s*(p*M-m*E+v*R)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],p=e[12],m=e[13],v=e[14],g=e[15],x=t*o-n*r,S=t*a-i*r,M=t*l-s*r,_=n*a-i*o,E=n*l-s*o,R=i*l-s*a,y=c*m-h*p,b=c*v-u*p,A=c*g-d*p,L=h*v-u*m,I=h*g-d*m,U=u*g-d*v,B=x*U-S*I+M*L+_*A-E*b+R*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/B;return e[0]=(o*U-a*I+l*L)*D,e[1]=(i*I-n*U-s*L)*D,e[2]=(m*R-v*E+g*_)*D,e[3]=(u*E-h*R-d*_)*D,e[4]=(a*A-r*U-l*b)*D,e[5]=(t*U-i*A+s*b)*D,e[6]=(v*M-p*R-g*S)*D,e[7]=(c*R-u*M+d*S)*D,e[8]=(r*I-o*A+l*y)*D,e[9]=(n*A-t*I-s*y)*D,e[10]=(p*E-m*M+g*x)*D,e[11]=(h*M-c*E-d*x)*D,e[12]=(o*b-r*L-a*y)*D,e[13]=(t*L-n*b+i*y)*D,e[14]=(m*S-p*_-v*x)*D,e[15]=(c*_-h*S+u*x)*D,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,c=r+r,h=o+o,u=s*l,d=s*c,p=s*h,m=r*c,v=r*h,g=o*h,x=a*l,S=a*c,M=a*h,{x:_,y:E,z:R}=n;return i[0]=(1-(m+g))*_,i[1]=(d+M)*_,i[2]=(p-S)*_,i[3]=0,i[4]=(d-M)*E,i[5]=(1-(u+g))*E,i[6]=(v+x)*E,i[7]=0,i[8]=(p+S)*R,i[9]=(v-x)*R,i[10]=(1-(u+m))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Bi.set(i[0],i[1],i[2]).length(),o=Bi.set(i[4],i[5],i[6]).length(),a=Bi.set(i[8],i[9],i[10]).length();if(s<0)r=-r;yn.copy(this);let l=1/r,c=1/o,h=1/a;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=c,yn.elements[5]*=c,yn.elements[6]*=c,yn.elements[8]*=h,yn.elements[9]*=h,yn.elements[10]*=h,t.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,m;if(a)p=s/(r-s),m=r*s/(r-s);else if(o===2000)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===2001)p=-r/(r-s),m=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),p,m;if(a)p=1/(r-s),m=r/(r-s);else if(o===2000)p=-2/(r-s),m=-(r+s)/(r-s);else if(o===2001)p=-1/(r-s),m=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Bi=new P,yn=new Qe,Ou=new P(0,0,0),Bu=new P(1,1,1),ai=new P,dr=new P,cn=new P,pl=new Qe,ml=new un;class Tn{constructor(e=0,t=0,n=0,i=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-nt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(nt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-nt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return pl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ml.setFromEuler(this),this.setFromQuaternion(ml,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class sa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var zu=0,gl=new P,zi=new un,Wn=new Qe,fr=new P,bs=new P,ku=new P,Gu=new un,xl=new P(1,0,0),vl=new P(0,1,0),_l=new P(0,0,1),yl={type:"added"},Hu={type:"removed"},ki={type:"childadded",child:null},To={type:"childremoved",child:null};class bt extends di{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();let e=new P,t=new Tn,n=new un,i=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Ye}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(xl,e)}rotateY(e){return this.rotateOnAxis(vl,e)}rotateZ(e){return this.rotateOnAxis(_l,e)}translateOnAxis(e,t){return gl.copy(e).applyQuaternion(this.quaternion),this.position.add(gl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xl,e)}translateY(e){return this.translateOnAxis(vl,e)}translateZ(e){return this.translateOnAxis(_l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)fr.copy(e);else fr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Wn.lookAt(bs,fr,this.up);else Wn.lookAt(fr,bs,this.up);if(this.quaternion.setFromRotationMatrix(Wn),i)Wn.extractRotation(i.matrixWorld),zi.setFromRotationMatrix(Wn),this.quaternion.premultiply(zi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Ve("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yl),ki.child=e,this.dispatchEvent(ki),ki.child=null;else Ve("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hu),To.child=e,this.dispatchEvent(To),To.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yl),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,ku),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Gu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),p=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(p.length>0)n.nodes=p}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bt.DEFAULT_UP=new P(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class We extends bt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Wu={type:"move"};class zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let m of e.hand.values()){let v=t.getJointPose(m,n),g=this._getHandJoint(l,m);if(v!==null)g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius;g.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=0.02,p=0.005;if(l.inputState.pinching&&u>d+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Wu)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},pr={h:0,s:0,l:0};function Eo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=ea(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Eo(r,s,e+0.3333333333333333),this.g=Eo(r,s,e),this.b=Eo(r,s,e-0.3333333333333333)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)He("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Nc[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else He("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ot.workingToColorSpace(Kt.copy(this),e),Math.round(nt(Kt.r*255,0,255))*65536+Math.round(nt(Kt.g*255,0,255))*256+Math.round(nt(Kt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Kt.copy(this),t);let{r:n,g:i,b:s}=Kt,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e="srgb"){ot.workingToColorSpace(Kt.copy(this),e);let{r:t,g:n,b:i}=Kt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(pr);let n=Ls(li.h,pr.h,t),i=Ls(li.s,pr.s,t),s=Ls(li.l,pr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Kt=new Ne;Ne.NAMES=Nc;class Zr{constructor(e,t=0.00025){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new Zr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ws extends bt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Mn=new P,Vn=new P,wo=new P,Xn=new P,Gi=new P,Hi=new P,Ml=new P,Ao=new P,Ro=new P,Co=new P,Po=new Rt,Io=new Rt,Do=new Rt;class bn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Mn.subVectors(e,t),i.cross(Mn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Mn.subVectors(i,t),Vn.subVectors(n,t),wo.subVectors(e,t);let r=Mn.dot(Mn),o=Mn.dot(Vn),a=Mn.dot(wo),l=Vn.dot(Vn),c=Vn.dot(wo),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*a-o*c)*u,p=(r*c-o*a)*u;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Xn)===null)return!1;return Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,Xn)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Xn.x),a.addScaledVector(r,Xn.y),a.addScaledVector(o,Xn.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return Po.setScalar(0),Io.setScalar(0),Do.setScalar(0),Po.fromBufferAttribute(e,t),Io.fromBufferAttribute(e,n),Do.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Po,s.x),r.addScaledVector(Io,s.y),r.addScaledVector(Do,s.z),r}static isFrontFacing(e,t,n,i){return Mn.subVectors(n,t),Vn.subVectors(e,t),Mn.cross(Vn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Mn.cross(Vn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Gi.subVectors(i,n),Hi.subVectors(s,n),Ao.subVectors(e,n);let a=Gi.dot(Ao),l=Hi.dot(Ao);if(a<=0&&l<=0)return t.copy(n);Ro.subVectors(e,i);let c=Gi.dot(Ro),h=Hi.dot(Ro);if(c>=0&&h<=c)return t.copy(i);let u=a*h-c*l;if(u<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),t.copy(n).addScaledVector(Gi,r);Co.subVectors(e,s);let d=Gi.dot(Co),p=Hi.dot(Co);if(p>=0&&d<=p)return t.copy(s);let m=d*l-a*p;if(m<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Hi,o);let v=c*p-d*h;if(v<=0&&h-c>=0&&d-p>=0)return Ml.subVectors(s,i),o=(h-c)/(h-c+(d-p)),t.copy(i).addScaledVector(Ml,o);let g=1/(v+m+u);return r=m*g,o=u*g,t.copy(n).addScaledVector(Gi,r).addScaledVector(Hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fi{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,Sn);else Sn.fromBufferAttribute(s,r);Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();mr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();mr.copy(n.boundingBox)}mr.applyMatrix4(e.matrixWorld),this.union(mr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),gr.subVectors(this.max,Ts),Wi.subVectors(e.a,Ts),Vi.subVectors(e.b,Ts),Xi.subVectors(e.c,Ts),ci.subVectors(Vi,Wi),hi.subVectors(Xi,Vi),yi.subVectors(Wi,Xi);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-yi.z,yi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,yi.z,0,-yi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-yi.y,yi.x,0];if(!Lo(t,Wi,Vi,Xi,gr))return!1;if(t=[1,0,0,0,1,0,0,0,1],!Lo(t,Wi,Vi,Xi,gr))return!1;return xr.crossVectors(ci,hi),t=[xr.x,xr.y,xr.z],Lo(t,Wi,Vi,Xi,gr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Sn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var qn=[new P,new P,new P,new P,new P,new P,new P,new P],Sn=new P,mr=new fi,Wi=new P,Vi=new P,Xi=new P,ci=new P,hi=new P,yi=new P,Ts=new P,gr=new P,xr=new P,Mi=new P;function Lo(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Mi.fromArray(e,r);let a=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=t.dot(Mi),c=n.dot(Mi),h=i.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Dt=new P,vr=new ie,Vu=0;class kt extends di{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?ta(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pc(e,this.array)}}class ra extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class oa extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Xu=new fi,Es=new P,No=new P;class Qn{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Xu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Es,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else No.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(No)),this.expandByPoint(Es.copy(e.center).sub(No));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var qu=0,mn=new Qe,Uo=new bt,qi=new P,hn=new fi,ws=new fi,zt=new P;class At extends di{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((pu(e))?oa:ra)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ye().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return Uo.lookAt(e),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new fi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(hn.setFromBufferAttribute(s),this.morphTargetsRelative)zt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(zt);else this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Qn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(ws.setFromBufferAttribute(o),this.morphTargetsRelative)zt.addVectors(hn.min,ws.min),hn.expandByPoint(zt),zt.addVectors(hn.max,ws.max),hn.expandByPoint(zt);else hn.expandByPoint(ws.min),hn.expandByPoint(ws.max)}hn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)zt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(zt.fromBufferAttribute(o,l),a)qi.fromBufferAttribute(e,l),zt.add(qi);i=Math.max(i,n.distanceToSquared(zt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)o[b]=new P,a[b]=new P;let c=new P,h=new P,u=new P,d=new ie,p=new ie,m=new ie,v=new P,g=new P;function x(b,A,L){l[b]=l[A]=l[L]=1,c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,L),d.fromBufferAttribute(s,b),p.fromBufferAttribute(s,A),m.fromBufferAttribute(s,L),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let I=1/(p.x*m.y-m.x*p.y);if(!isFinite(I))return;v.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(I),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(I),o[b].add(v),o[A].add(v),o[L].add(v),a[b].add(g),a[A].add(g),a[L].add(g)}let S=this.groups;if(S.length===0)S=[{start:0,count:e.count}];for(let b=0,A=S.length;b<A;++b){let L=S[b],{start:I,count:U}=L;for(let B=I,D=I+U;B<D;B+=3)x(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new P,_=new P,E=new P,R=new P;function y(b){E.fromBufferAttribute(i,b),R.copy(E);let A=o[b];M.copy(A),M.sub(E.multiplyScalar(E.dot(A))).normalize(),_.crossVectors(R,A);let I=_.dot(a[b])<0?-1:1;r.setXYZW(b,M.x,M.y,M.z,I)}for(let b=0,A=n.count;b<A;++b)if(l[b])y(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new P,s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),m=e.getX(u+1),v=e.getX(u+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,p),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),o.add(c),a.add(c),l.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:h}=o,u=new l.constructor(a.length*c),d=0,p=0;for(let m=0,v=a.length;m<v;m++){if(o.isInterleavedBufferAttribute)d=a[m]*o.data.stride+o.offset;else d=a[m]*c;for(let g=0;g<c;g++)u[p++]=l[d++]}return new kt(u,c,h)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new At,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);a.push(d)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[a]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Fo=new P,Yu=new P,Zu=new Ye;class Zn{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Fo.subVectors(n,t).cross(Yu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Fo),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zu.getNormalMatrix(e),i=this.coplanarPoint(Fo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Ju=0;class $n extends di{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ne().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Zn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ie().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Yn=new P,Oo=new P,_r=new P,yr=new P;class aa{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Oo.copy(e).add(t).multiplyScalar(0.5),_r.copy(t).sub(e).normalize(),yr.copy(this.origin).sub(Oo);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(_r),o=yr.dot(this.direction),a=-yr.dot(_r),l=yr.lengthSq(),c=Math.abs(1-r*r),h,u,d,p;if(c>0)if(h=r*a-o,u=r*o-a,p=s*c,h>=0)if(u>=-p)if(u<=p){let m=1/c;h*=m,u*=m,d=h*(h+r*u+2*o)+u*(r*h+u+2*a)+l}else u=s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u=-s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else if(u<=-p)h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else if(u<=p)h=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+l;else h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Oo).addScaledVector(_r,u);return d}intersectSphere(e,t){if(e.radius<0)return null;Yn.subVectors(e.center,this.origin);let n=Yn.dot(this.direction),i=Yn.dot(Yn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(e.min.z-u.z)*h,a=(e.max.z-u.z)*h;else o=(e.max.z-u.z)*h,a=(e.min.z-u.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,p=t.x-r.x,m=t.y-r.y,v=t.z-r.z,g=n.x-r.x,x=n.y-r.y,S=n.z-r.z,M=Math.abs(a),_=Math.abs(l),E=Math.abs(c),R,y,b,A,L,I,U,B,D,H,Y,z;if(M>=_&&M>=E)if(b=a,I=h,D=p,z=g,a>=0)R=l,y=c,A=u,L=d,U=m,B=v,H=x,Y=S;else R=c,y=l,A=d,L=u,U=v,B=m,H=S,Y=x;else if(_>=E)if(b=l,I=u,D=m,z=x,l>=0)R=c,y=a,A=d,L=h,U=v,B=p,H=S,Y=g;else R=a,y=c,A=h,L=d,U=p,B=v,H=g,Y=S;else if(b=c,I=d,D=v,z=S,c>=0)R=a,y=l,A=h,L=u,U=p,B=m,H=g,Y=x;else R=l,y=a,A=u,L=h,U=m,B=p,H=x,Y=g;if(b===0)return null;let ne=R/b,X=y/b,J=1/b,se=A-ne*I,Se=L-X*I,j=U-ne*D,oe=B-X*D,we=H-ne*z,Re=Y-X*z,Ce=we*oe-Re*j,ge=se*Re-Se*we,Ze=j*Se-oe*se;if(i){if(Ce<0||ge<0||Ze<0)return null}else if((Ce<0||ge<0||Ze<0)&&(Ce>0||ge>0||Ze>0))return null;let Je=Ce+ge+Ze;if(Je===0)return null;let Be=J*(Ce*I+ge*D+Ze*z);if(Je>0?Be<0:Be>0)return null;return this.at(Be/Je,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class os extends $n{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Sl=new Qe,Si=new aa,Mr=new Qn,bl=new P,Sr=new P,br=new P,Tr=new P,Bo=new P,Er=new P,Tl=new P,wr=new P;class st extends bt{constructor(e=new At,t=new os){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Er.set(0,0,0);for(let a=0,l=s.length;a<l;a++){let c=o[a],h=s[a];if(c===0)continue;if(Bo.fromBufferAttribute(h,e),r)Er.addScaledVector(Bo,c);else Er.addScaledVector(Bo.sub(t),c)}t.add(Er)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Mr.copy(n.boundingSphere),Mr.applyMatrix4(s),Si.copy(e.ray).recast(e.near),Mr.containsPoint(Si.origin)===!1){if(Si.intersectSphere(Mr,bl)===null)return;if(Si.origin.distanceToSquared(bl)>(e.far-e.near)**2)return}if(Sl.copy(s).invert(),Si.copy(e.ray).applyMatrix4(Sl),n.boundingBox!==null){if(Si.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Si)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(o!==null)if(Array.isArray(r))for(let p=0,m=u.length;p<m;p++){let v=u[p],g=r[v.materialIndex],x=Math.max(v.start,d.start),S=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let M=x,_=S;M<_;M+=3){let E=o.getX(M),R=o.getX(M+1),y=o.getX(M+2);if(i=Ar(this,g,e,n,l,c,h,E,R,y),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let x=o.getX(v),S=o.getX(v+1),M=o.getX(v+2);if(i=Ar(this,r,e,n,l,c,h,x,S,M),i)i.faceIndex=Math.floor(v/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,m=u.length;p<m;p++){let v=u[p],g=r[v.materialIndex],x=Math.max(v.start,d.start),S=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let M=x,_=S;M<_;M+=3){let E=M,R=M+1,y=M+2;if(i=Ar(this,g,e,n,l,c,h,E,R,y),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let x=v,S=v+1,M=v+2;if(i=Ar(this,r,e,n,l,c,h,x,S,M),i)i.faceIndex=Math.floor(v/3),t.push(i)}}}}function Ku(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;wr.copy(a),wr.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(wr);if(c<n.near||c>n.far)return null;return{distance:c,point:wr.clone(),object:e}}function Ar(e,t,n,i,s,r,o,a,l,c){e.getVertexPosition(a,Sr),e.getVertexPosition(l,br),e.getVertexPosition(c,Tr);let h=Ku(e,t,n,i,Sr,br,Tr,Tl);if(h){let u=new P;if(bn.getBarycoord(Tl,Sr,br,Tr,u),s)h.uv=bn.getInterpolatedAttribute(s,a,l,c,u,new ie);if(r)h.uv1=bn.getInterpolatedAttribute(r,a,l,c,u,new ie);if(o){if(h.normal=bn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new P,materialIndex:0};bn.getNormal(Sr,br,Tr,d.normal),h.face=d,h.barycoord=u}return h}class Ai extends Nt{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,c=1003,h,u){super(null,r,o,a,l,c,i,s,h,u);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gr extends kt{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Yi=new Qe,El=new Qe,Rr=[],wl=new fi,ju=new Qe,As=new st,Rs=new Qn;class pi extends st{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ju)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new fi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),wl.copy(e.boundingBox).applyMatrix4(Yi),this.boundingBox.union(wl)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Qn;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),Rs.copy(e.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),e.ray.intersectsSphere(Rs)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Yi),El.multiplyMatrices(n,Yi),As.matrixWorld=El,As.raycast(e,Rr);for(let r=0,o=Rr.length;r<o;r++){let a=Rr[r];a.instanceId=s,a.object=this,t.push(a)}Rr.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Ai(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var bi=new Qn,Qu=new ie(0.5,0.5),Cr=new P;class ts{constructor(e=new Zn,t=new Zn,n=new Zn,i=new Zn,s=new Zn,r=new Zn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],m=s[9],v=s[10],g=s[11],x=s[12],S=s[13],M=s[14],_=s[15];if(i[0].setComponents(l-r,d-c,g-p,_-x).normalize(),i[1].setComponents(l+r,d+c,g+p,_+x).normalize(),i[2].setComponents(l+o,d+h,g+m,_+S).normalize(),i[3].setComponents(l-o,d-h,g-m,_-S).normalize(),n)i[4].setComponents(a,u,v,M).normalize(),i[5].setComponents(l-a,d-u,g-v,_-M).normalize();else if(i[4].setComponents(l-a,d-u,g-v,_-M).normalize(),t===2000)i[5].setComponents(l+a,d+u,g+v,_+M).normalize();else if(t===2001)i[5].setComponents(a,u,v,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);let t=Qu.distanceTo(e.center);return bi.radius=0.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Cr.x=i.normal.x>0?e.max.x:e.min.x,Cr.y=i.normal.y>0?e.max.y:e.min.y,Cr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Al=new Qe;class la{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Al.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new ts;n[i].setFromProjectionMatrix(Al,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new ts;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new la().copy(this)}}class Uc extends $n{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Rl=new Qe,Xo=new aa,Pr=new Qn,Ir=new P;class Jr extends bt{constructor(e=new At,t=new Uc){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Pr.copy(n.boundingSphere),Pr.applyMatrix4(i),Pr.radius+=s,e.ray.intersectsSphere(Pr)===!1)return;Rl.copy(i).invert(),Xo.copy(e.ray).applyMatrix4(Rl);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let p=u,m=d;p<m;p++){let v=l.getX(p);Ir.fromBufferAttribute(h,v),Cl(Ir,v,a,i,e,t,this)}}else{let u=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let p=u,m=d;p<m;p++)Ir.fromBufferAttribute(h,p),Cl(Ir,p,a,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Cl(e,t,n,i,s,r,o){let a=Xo.distanceSqToPoint(e);if(a<n){let l=new P;Xo.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ca extends Nt{constructor(e=[],t=301,n,i,s,r,o,a,l,c){super(e,t,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ha extends Nt{constructor(e,t,n,i,s,r,o,a,l){super(e,t,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Kn extends Nt{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ua extends Kn{constructor(e,t=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,o,a,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class da extends Nt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class gn extends At{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(h,2));function p(m,v,g,x,S,M,_,E,R,y,b){let A=M/R,L=_/y,I=M/2,U=_/2,B=E/2,D=R+1,H=y+1,Y=0,z=0,ne=new P;for(let X=0;X<H;X++){let J=X*L-U;for(let se=0;se<D;se++){let Se=se*A-I;ne[m]=Se*x,ne[v]=J*S,ne[g]=B,l.push(ne.x,ne.y,ne.z),ne[m]=0,ne[v]=0,ne[g]=E>0?1:-1,c.push(ne.x,ne.y,ne.z),h.push(se/R),h.push(1-X/y),Y+=1}}for(let X=0;X<y;X++)for(let J=0;J<R;J++){let se=u+J+D*X,Se=u+J+D*(X+1),j=u+(J+1)+D*(X+1),oe=u+(J+1)+D*X;a.push(se,Se,oe),a.push(Se,j,oe),z+=6}o.addGroup(d,z,b),d+=z,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Kr extends At{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],o=[],a=[],l=new P,c=new ie;r.push(0,0,0),o.push(0,0,1),a.push(0.5,0.5);for(let h=0,u=3;h<=t;h++,u+=3){let d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(r[u]/e+1)/2,c.y=(r[u+1]/e+1)/2,a.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class tn extends At{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],p=0,m=[],v=n/2,g=0;if(x(),r===!1){if(e>0)S(!0);if(t>0)S(!1)}this.setIndex(c),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(d,2));function x(){let M=new P,_=new P,E=0,R=(t-e)/n;for(let y=0;y<=s;y++){let b=[],A=y/s,L=A*(t-e)+e;for(let I=0;I<=i;I++){let U=I/i,B=U*a+o,D=Math.sin(B),H=Math.cos(B);_.x=L*D,_.y=-A*n+v,_.z=L*H,h.push(_.x,_.y,_.z),M.set(D,R,H).normalize(),u.push(M.x,M.y,M.z),d.push(U,1-A),b.push(p++)}m.push(b)}for(let y=0;y<i;y++)for(let b=0;b<s;b++){let A=m[b][y],L=m[b+1][y],I=m[b+1][y+1],U=m[b][y+1];if(e>0||b!==0)c.push(A,L,U),E+=3;if(t>0||b!==s-1)c.push(L,I,U),E+=3}l.addGroup(g,E,0),g+=E}function S(M){let _=p,E=new ie,R=new P,y=0,b=M===!0?e:t,A=M===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,v*A,0),u.push(0,A,0),d.push(0.5,0.5),p++;let L=p;for(let I=0;I<=i;I++){let B=I/i*a+o,D=Math.cos(B),H=Math.sin(B);R.x=b*H,R.y=v*A,R.z=b*D,h.push(R.x,R.y,R.z),u.push(0,A,0),E.x=D*0.5+0.5,E.y=H*0.5*A+0.5,d.push(E.x,E.y),p++}for(let I=0;I<i;I++){let U=_+I,B=L+I;if(M===!0)c.push(B,B+1,U);else c.push(B+1,B,U);y+=3}l.addGroup(g,y,M===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jr extends tn{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,s,r,o);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new jr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qr extends At{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(o(i),l(n),c(),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(s.slice(),3)),this.setAttribute("uv",new dt(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function o(x){let S=new P,M=new P,_=new P;for(let E=0;E<t.length;E+=3)d(t[E+0],S),d(t[E+1],M),d(t[E+2],_),a(S,M,_,x)}function a(x,S,M,_){let E=_+1,R=[];for(let y=0;y<=E;y++){R[y]=[];let b=x.clone().lerp(M,y/E),A=S.clone().lerp(M,y/E),L=E-y;for(let I=0;I<=L;I++)if(I===0&&y===E)R[y][I]=b;else R[y][I]=b.clone().lerp(A,I/L)}for(let y=0;y<E;y++)for(let b=0;b<2*(E-y)-1;b++){let A=Math.floor(b/2);if(b%2===0)u(R[y][A+1]),u(R[y+1][A]),u(R[y][A]);else u(R[y][A+1]),u(R[y+1][A+1]),u(R[y+1][A])}}function l(x){let S=new P;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(x),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function c(){let x=new P;for(let S=0;S<s.length;S+=3){x.x=s[S+0],x.y=s[S+1],x.z=s[S+2];let M=v(x)/2/Math.PI+0.5,_=g(x)/Math.PI+0.5;r.push(M,1-_)}p(),h()}function h(){for(let x=0;x<r.length;x+=6){let S=r[x+0],M=r[x+2],_=r[x+4],E=Math.max(S,M,_),R=Math.min(S,M,_);if(E>0.9&&R<0.1){if(S<0.2)r[x+0]+=1;if(M<0.2)r[x+2]+=1;if(_<0.2)r[x+4]+=1}}}function u(x){s.push(x.x,x.y,x.z)}function d(x,S){let M=x*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function p(){let x=new P,S=new P,M=new P,_=new P,E=new ie,R=new ie,y=new ie;for(let b=0,A=0;b<s.length;b+=9,A+=6){x.set(s[b+0],s[b+1],s[b+2]),S.set(s[b+3],s[b+4],s[b+5]),M.set(s[b+6],s[b+7],s[b+8]),E.set(r[A+0],r[A+1]),R.set(r[A+2],r[A+3]),y.set(r[A+4],r[A+5]),_.copy(x).add(S).add(M).divideScalar(3);let L=v(_);m(E,A+0,x,L),m(R,A+2,S,L),m(y,A+4,M,L)}}function m(x,S,M,_){if(_<0&&x.x===1)r[S]=x.x-1;if(M.x===0&&M.z===0)r[S]=_/2/Math.PI+0.5}function v(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.vertices,e.indices,e.radius,e.detail)}}class wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new ie:new P);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],s=[],r=[],o=new P,a=new Qe;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(nt(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,p))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(nt(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0)d=-d;for(let p=1;p<=e;p++)s[p].applyMatrix4(a.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class $r extends wn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new ie){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=a-this.aX,d=l-this.aY;a=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Fc extends $r{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function fa(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var Pl=new P,Il=new P,zo=new fa,ko=new fa,Go=new fa;class Oc extends wn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Il.subVectors(i[0],i[1]).add(i[0]),l=Il;let h=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else Pl.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Pl;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?0.5:0.25,p=Math.pow(l.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(c),d);if(m<0.0001)m=1;if(p<0.0001)p=m;if(v<0.0001)v=m;zo.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,p,m,v),ko.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,p,m,v),Go.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,p,m,v)}else if(this.curveType==="catmullrom")zo.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),ko.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),Go.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(zo.calc(a),ko.calc(a),Go.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Dl(e,t,n,i,s){let r=(i-t)*0.5,o=(s-n)*0.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function $u(e,t){let n=1-e;return n*n*t}function ed(e,t){return 2*(1-e)*e*t}function td(e,t){return e*e*t}function Ns(e,t,n,i){return $u(e,t)+ed(e,n)+td(e,i)}function nd(e,t){let n=1-e;return n*n*n*t}function id(e,t){let n=1-e;return 3*n*n*e*t}function sd(e,t){return 3*(1-e)*e*e*t}function rd(e,t){return e*e*e*t}function Us(e,t,n,i,s){return nd(e,t)+id(e,n)+sd(e,i)+rd(e,s)}class pa extends wn{constructor(e=new ie,t=new ie,n=new ie,i=new ie){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ie){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Us(e,i.x,s.x,r.x,o.x),Us(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bc extends wn{constructor(e=new P,t=new P,n=new P,i=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Us(e,i.x,s.x,r.x,o.x),Us(e,i.y,s.y,r.y,o.y),Us(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ma extends wn{constructor(e=new ie,t=new ie){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zc extends wn{constructor(e=new P,t=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ga extends wn{constructor(e=new ie,t=new ie,n=new ie){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ns(e,i.x,s.x,r.x),Ns(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kc extends wn{constructor(e=new P,t=new P,n=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Ns(e,i.x,s.x,r.x),Ns(e,i.y,s.y,r.y),Ns(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xa extends wn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Dl(o,a.x,l.x,c.x,h.x),Dl(o,a.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ie().fromArray(i))}return this}}var qo=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:Oc,CubicBezierCurve:pa,CubicBezierCurve3:Bc,EllipseCurve:$r,LineCurve:ma,LineCurve3:zc,QuadraticBezierCurve:ga,QuadraticBezierCurve3:kc,SplineCurve:xa});class Gc extends wn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new qo[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Yo extends Gc{constructor(e){super();if(this.type="Path",this.currentPoint=new ie,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ma(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ga(this.currentPoint.clone(),new ie(e,t),new ie(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let o=new pa(this.currentPoint.clone(),new ie(e,t),new ie(n,i),new ie(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+o,t+a,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,o,a),this}absellipse(e,t,n,i,s,r,o,a){let l=new $r(e,t,n,i,s,r,o,a);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Vs extends Yo{constructor(e){super(e);this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Yo().fromJSON(i))}return this}}function od(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Hc(e,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=ud(e,t,r,n);if(e.length>80*n){a=e[0],l=e[1];let h=a,u=l;for(let d=n;d<s;d+=n){let p=e[d],m=e[d+1];if(p<a)a=p;if(m<l)l=m;if(p>h)h=p;if(m>u)u=m}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Bs(r,o,n,a,l,c,0),o}function Hc(e,t,n,i,s){let r;if(s===Sd(e,t,n,i)>0)for(let o=t;o<n;o+=i)r=Ll(o/i|0,e[o],e[o+1],r);else for(let o=n-i;o>=t;o-=i)r=Ll(o/i|0,e[o],e[o+1],r);if(r&&ns(r,r.next))ks(r),r=r.next;return r}function Ti(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(ns(n,n.next)||wt(n.prev,n,n.next)===0)){if(ks(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Bs(e,t,n,i,s,r,o){if(!e)return;if(!o&&r)gd(e,i,s,r);let a=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?ld(e,i,s,r):ad(e)){t.push(l.i,e.i,c.i),ks(e),e=c.next,a=c.next;continue}if(e=c,e===a){if(!o)Bs(Ti(e),t,n,i,s,r,1);else if(o===1)e=cd(Ti(e),t),Bs(e,t,n,i,s,r,2);else if(o===2)hd(e,t,n,i,s,r);break}}}function ad(e){let t=e.prev,n=e,i=e.next;if(wt(t,n,i)>=0)return!1;let s=t.x,r=n.x,o=i.x,a=t.y,l=n.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),m=i.next;while(m!==t){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Ps(s,a,r,l,o,c,m.x,m.y)&&wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ld(e,t,n,i){let s=e.prev,r=e,o=e.next;if(wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,l,c),m=Math.min(h,u,d),v=Math.max(a,l,c),g=Math.max(h,u,d),x=Zo(p,m,t,n,i),S=Zo(v,g,t,n,i),{prevZ:M,nextZ:_}=e;while(M&&M.z>=x&&_&&_.z<=S){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Ps(a,h,l,u,c,d,M.x,M.y)&&wt(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,_.x>=p&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ps(a,h,l,u,c,d,_.x,_.y)&&wt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}while(M&&M.z>=x){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Ps(a,h,l,u,c,d,M.x,M.y)&&wt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(_&&_.z<=S){if(_.x>=p&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ps(a,h,l,u,c,d,_.x,_.y)&&wt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function cd(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!ns(i,s)&&Vc(i,n,n.next,s)&&zs(i,s)&&zs(s,i))t.push(i.i,n.i,s.i),ks(n),ks(n.next),n=e=s;n=n.next}while(n!==e);return Ti(n)}function hd(e,t,n,i,s,r){let o=e;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&_d(o,a)){let l=Xc(o,a);o=Ti(o,o.next),l=Ti(l,l.next),Bs(o,t,n,i,s,r,0),Bs(l,t,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==e)}function ud(e,t,n,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:e.length,c=Hc(e,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(vd(c))}s.sort(dd);for(let r=0;r<s.length;r++)n=fd(s[r],n);return n}function dd(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function fd(e,t){let n=pd(e,t);if(!n)return t;let i=Xc(n,e);return Ti(i,i.next),Ti(n,n.next)}function pd(e,t){let n=t,{x:i,y:s}=e,r=-1/0,o;if(ns(e,n))return n;do{if(ns(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,o=n.x<n.next.x?n:n.next,u===i)return o}}n=n.next}while(n!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Wc(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(zs(n,e)&&(u<h||u===h&&(n.x>o.x||n.x===o.x&&md(o,n))))o=n,h=u}n=n.next}while(n!==a);return o}function md(e,t){return wt(e.prev,e,t.prev)<0&&wt(t.next,e,e.next)<0}function gd(e,t,n,i){let s=e;do{if(s.z===0)s.z=Zo(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,xd(s)}function xd(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(t>1);return e}function Zo(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function vd(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function Wc(e,t,n,i,s,r,o,a){return(s-o)*(t-a)>=(e-o)*(r-a)&&(e-o)*(i-a)>=(n-o)*(t-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function Ps(e,t,n,i,s,r,o,a){return!(e===o&&t===a)&&Wc(e,t,n,i,s,r,o,a)}function _d(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!yd(e,t)&&(zs(e,t)&&zs(t,e)&&Md(e,t)&&(wt(e.prev,e,t.prev)||wt(e,t.prev,t))||ns(e,t)&&wt(e.prev,e,e.next)>0&&wt(t.prev,t,t.next)>0)}function wt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ns(e,t){return e.x===t.x&&e.y===t.y}function Vc(e,t,n,i){let s=Lr(wt(e,t,n)),r=Lr(wt(e,t,i)),o=Lr(wt(n,i,e)),a=Lr(wt(n,i,t));if(s!==r&&o!==a)return!0;if(s===0&&Dr(e,n,t))return!0;if(r===0&&Dr(e,i,t))return!0;if(o===0&&Dr(n,e,i))return!0;if(a===0&&Dr(n,t,i))return!0;return!1}function Dr(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Lr(e){return e>0?1:e<0?-1:0}function yd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Vc(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function zs(e,t){return wt(e.prev,e,e.next)<0?wt(e,t,e.next)>=0&&wt(e,e.prev,t)>=0:wt(e,t,e.prev)<0||wt(e,e.next,t)<0}function Md(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Xc(e,t){let n=Jo(e.i,e.x,e.y),i=Jo(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Ll(e,t,n,i){let s=Jo(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function ks(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Jo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sd(e,t,n,i){let s=0;for(let r=t,o=n-i;r<n;r+=i)s+=(e[o]-e[r])*(e[r+1]+e[o+1]),o=r;return s}class qc{static triangulate(e,t,n=2){return od(e,t,n)}}class ji{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return ji.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Nl(e),Ul(n,e);let r=e.length;t.forEach(Nl);for(let a=0;a<t.length;a++)i.push(r),r+=t[a].length,Ul(n,t[a]);let o=qc.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function Nl(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Ul(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Xs extends At{constructor(e=new Vs([new ie(0.5,0.5),new ie(-0.5,0.5),new ie(-0.5,-0.5),new ie(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,a=e.length;o<a;o++){let l=e[o];r(l)}this.setAttribute("position",new dt(i,3)),this.setAttribute("uv",new dt(s,2)),this.computeVertexNormals();function r(o){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:0.2,p=t.bevelSize!==void 0?t.bevelSize:d-0.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:bd,S,M=!1,_,E,R,y;if(g){S=g.getSpacedPoints(c),M=!0,u=!1;let te=g.isCatmullRomCurve3?g.closed:!1;_=g.computeFrenetFrames(c,te),E=new P,R=new P,y=new P}if(!u)v=0,d=0,p=0,m=0;let b=o.extractPoints(l),{shape:A,holes:L}=b;if(!ji.isClockWise(A)){A=A.reverse();for(let te=0,ae=L.length;te<ae;te++){let he=L[te];if(ji.isClockWise(he))L[te]=he.reverse()}}function U(te){let Ee=te[0];for(let be=1;be<=te.length;be++){let Oe=be%te.length,De=te[Oe],Ke=De.x-Ee.x,je=De.y-Ee.y,ht=Ke*Ke+je*je,O=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(Ee.x),Math.abs(Ee.y)),Tt=0.000000000000000000010000000000000001*O*O;if(ht<=Tt){te.splice(Oe,1),be--;continue}Ee=De}}U(A),L.forEach(U);let B=L.length,D=A;for(let te=0;te<B;te++){let ae=L[te];A=A.concat(ae)}function H(te,ae,he){if(!ae)Ve("ExtrudeGeometry: vec does not exist");return te.clone().addScaledVector(ae,he)}let Y=A.length;function z(te,ae,he){let Ee,be,Oe,De=te.x-ae.x,Ke=te.y-ae.y,je=he.x-te.x,ht=he.y-te.y,O=De*De+Ke*Ke,Tt=De*ht-Ke*je;if(Math.abs(Tt)>Number.EPSILON){let Xe=Math.sqrt(O),Mt=Math.sqrt(je*je+ht*ht),fe=ae.x-Ke/Xe,ut=ae.y+De/Xe,Ue=he.x-ht/Mt,Ge=he.y+je/Mt,Ct=((Ue-fe)*ht-(Ge-ut)*je)/(De*ht-Ke*je);Ee=fe+De*Ct-te.x,be=ut+Ke*Ct-te.y;let C=Ee*Ee+be*be;if(C<=2)return new ie(Ee,be);else Oe=Math.sqrt(C/2)}else{let Xe=!1;if(De>Number.EPSILON){if(je>Number.EPSILON)Xe=!0}else if(De<-Number.EPSILON){if(je<-Number.EPSILON)Xe=!0}else if(Math.sign(Ke)===Math.sign(ht))Xe=!0;if(Xe)Ee=-Ke,be=De,Oe=Math.sqrt(O);else Ee=De,be=Ke,Oe=Math.sqrt(O/2)}return new ie(Ee/Oe,be/Oe)}let ne=[];for(let te=0,ae=D.length,he=ae-1,Ee=te+1;te<ae;te++,he++,Ee++){if(he===ae)he=0;if(Ee===ae)Ee=0;ne[te]=z(D[te],D[he],D[Ee])}let X=[],J,se=ne.concat();for(let te=0,ae=B;te<ae;te++){let he=L[te];J=[];for(let Ee=0,be=he.length,Oe=be-1,De=Ee+1;Ee<be;Ee++,Oe++,De++){if(Oe===be)Oe=0;if(De===be)De=0;J[Ee]=z(he[Ee],he[Oe],he[De])}X.push(J),se=se.concat(J)}let Se;if(v===0)Se=ji.triangulateShape(D,L);else{let te=[],ae=[];for(let he=0;he<v;he++){let Ee=he/v,be=d*Math.cos(Ee*Math.PI/2),Oe=p*Math.sin(Ee*Math.PI/2)+m;for(let De=0,Ke=D.length;De<Ke;De++){let je=H(D[De],ne[De],Oe);if(ge(je.x,je.y,-be),Ee===0)te.push(je)}for(let De=0,Ke=B;De<Ke;De++){let je=L[De];J=X[De];let ht=[];for(let O=0,Tt=je.length;O<Tt;O++){let Xe=H(je[O],J[O],Oe);if(ge(Xe.x,Xe.y,-be),Ee===0)ht.push(Xe)}if(Ee===0)ae.push(ht)}}Se=ji.triangulateShape(te,ae)}let j=Se.length,oe=p+m;for(let te=0;te<Y;te++){let ae=u?H(A[te],se[te],oe):A[te];if(!M)ge(ae.x,ae.y,0);else R.copy(_.normals[0]).multiplyScalar(ae.x),E.copy(_.binormals[0]).multiplyScalar(ae.y),y.copy(S[0]).add(R).add(E),ge(y.x,y.y,y.z)}for(let te=1;te<=c;te++)for(let ae=0;ae<Y;ae++){let he=u?H(A[ae],se[ae],oe):A[ae];if(!M)ge(he.x,he.y,h/c*te);else R.copy(_.normals[te]).multiplyScalar(he.x),E.copy(_.binormals[te]).multiplyScalar(he.y),y.copy(S[te]).add(R).add(E),ge(y.x,y.y,y.z)}for(let te=v-1;te>=0;te--){let ae=te/v,he=d*Math.cos(ae*Math.PI/2),Ee=p*Math.sin(ae*Math.PI/2)+m;for(let be=0,Oe=D.length;be<Oe;be++){let De=H(D[be],ne[be],Ee);ge(De.x,De.y,h+he)}for(let be=0,Oe=L.length;be<Oe;be++){let De=L[be];J=X[be];for(let Ke=0,je=De.length;Ke<je;Ke++){let ht=H(De[Ke],J[Ke],Ee);if(!M)ge(ht.x,ht.y,h+he);else ge(ht.x,ht.y+S[c-1].y,S[c-1].x+he)}}}we(),Re();function we(){let te=i.length/3;if(u){let ae=0,he=Y*ae;for(let Ee=0;Ee<j;Ee++){let be=Se[Ee];Ze(be[2]+he,be[1]+he,be[0]+he)}ae=c+v*2,he=Y*ae;for(let Ee=0;Ee<j;Ee++){let be=Se[Ee];Ze(be[0]+he,be[1]+he,be[2]+he)}}else{for(let ae=0;ae<j;ae++){let he=Se[ae];Ze(he[2],he[1],he[0])}for(let ae=0;ae<j;ae++){let he=Se[ae];Ze(he[0]+Y*c,he[1]+Y*c,he[2]+Y*c)}}n.addGroup(te,i.length/3-te,0)}function Re(){let te=i.length/3,ae=0;Ce(D,ae),ae+=D.length;for(let he=0,Ee=L.length;he<Ee;he++){let be=L[he];Ce(be,ae),ae+=be.length}n.addGroup(te,i.length/3-te,1)}function Ce(te,ae){let he=te.length;while(--he>=0){let Ee=he,be=he-1;if(be<0)be=te.length-1;for(let Oe=0,De=c+v*2;Oe<De;Oe++){let Ke=Y*Oe,je=Y*(Oe+1),ht=ae+Ee+Ke,O=ae+be+Ke,Tt=ae+be+je,Xe=ae+Ee+je;Je(ht,O,Tt,Xe)}}}function ge(te,ae,he){a.push(te),a.push(ae),a.push(he)}function Ze(te,ae,he){Be(te),Be(ae),Be(he);let Ee=i.length/3,be=x.generateTopUV(n,i,Ee-3,Ee-2,Ee-1);tt(be[0]),tt(be[1]),tt(be[2])}function Je(te,ae,he,Ee){Be(te),Be(ae),Be(Ee),Be(ae),Be(he),Be(Ee);let be=i.length/3,Oe=x.generateSideWallUV(n,i,be-6,be-3,be-2,be-1);tt(Oe[0]),tt(Oe[1]),tt(Oe[3]),tt(Oe[1]),tt(Oe[2]),tt(Oe[3])}function Be(te){i.push(a[te*3+0]),i.push(a[te*3+1]),i.push(a[te*3+2])}function tt(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Td(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new qo[i.type]().fromJSON(i);return new Xs(n,e.options)}}var bd={generateTopUV:function(e,t,n,i,s){let r=t[n*3],o=t[n*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ie(r,o),new ie(a,l),new ie(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let o=t[n*3],a=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],x=t[r*3+2];if(Math.abs(a-h)<Math.abs(o-c))return[new ie(o,1-l),new ie(c,1-u),new ie(d,1-m),new ie(v,1-x)];else return[new ie(a,1-l),new ie(h,1-u),new ie(p,1-m),new ie(g,1-x)]}};function Td(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class eo extends Qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new eo(e.radius,e.detail)}}class ei extends Qr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t);this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ei(e.radius,e.detail)}}class as extends At{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=e/o,u=t/a,d=[],p=[],m=[],v=[];for(let g=0;g<c;g++){let x=g*u-r;for(let S=0;S<l;S++){let M=S*h-s;p.push(M,-x,0),m.push(0,0,1),v.push(S/o),v.push(1-g/a)}}for(let g=0;g<a;g++)for(let x=0;x<o;x++){let S=x+l*g,M=x+l*(g+1),_=x+1+l*(g+1),E=x+1+l*g;d.push(S,M,E),d.push(M,_,E)}this.setIndex(d),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(m,3)),this.setAttribute("uv",new dt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.width,e.height,e.widthSegments,e.heightSegments)}}class to extends At{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],a=[],l=[],c=[],h=e,u=(t-e)/i,d=new P,p=new ie;for(let m=0;m<=i;m++){for(let v=0;v<=n;v++){let g=s+v/n*r;d.x=h*Math.cos(g),d.y=h*Math.sin(g),a.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,c.push(p.x,p.y)}h+=u}for(let m=0;m<i;m++){let v=m*(n+1);for(let g=0;g<n;g++){let x=g+v,S=x,M=x+n+1,_=x+n+2,E=x+1;o.push(S,M,E),o.push(M,_,E)}}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new to(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class An extends At{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new P,u=new P,d=[],p=[],m=[],v=[];for(let g=0;g<=n;g++){let x=[],S=g/n,M=r+S*o,_=e*Math.cos(M),E=Math.sqrt(e*e-_*_),R=0;if(g===0&&r===0)R=0.5/t;else if(g===n&&a===Math.PI)R=-0.5/t;for(let y=0;y<=t;y++){let b=y/t,A=i+b*s;h.x=-E*Math.cos(A),h.y=_,h.z=E*Math.sin(A),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),v.push(b+R,1-S),x.push(l++)}c.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let S=c[g][x+1],M=c[g][x],_=c[g+1][x],E=c[g+1][x+1];if(g!==0||r>0)d.push(S,M,E);if(g!==n-1||a<Math.PI)d.push(M,_,E)}this.setIndex(d),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(m,3)),this.setAttribute("uv",new dt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class no extends At{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new P,d=new P,p=new P;for(let m=0;m<=n;m++){let v=r+m/n*o;for(let g=0;g<=i;g++){let x=g/i*s;d.x=(e+t*Math.cos(v))*Math.cos(x),d.y=(e+t*Math.cos(v))*Math.sin(x),d.z=t*Math.sin(v),l.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),h.push(g/i),h.push(m/n)}}for(let m=1;m<=n;m++)for(let v=1;v<=i;v++){let g=(i+1)*m+v-1,x=(i+1)*(m-1)+v-1,S=(i+1)*(m-1)+v,M=(i+1)*m+v;a.push(g,x,M),a.push(x,S,M)}this.setIndex(a),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new no(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function is(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Fl(s))if(s.isRenderTargetTexture)He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Fl(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function en(e){let t={};for(let n=0;n<e.length;n++){let i=is(e[n]);for(let s in i)t[s]=i[s]}return t}function Fl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ed(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Yc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ot.workingColorSpace}var Gt={clone:is,merge:en},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pt extends $n{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=Ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(i.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class io extends pt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ti extends $n{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class va extends ti{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+0.4*t)/(1-0.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class _a extends $n{constructor(e){super();this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class ya extends $n{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zc extends $n{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jc extends $n{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Zi(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Nr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class ls{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Kc extends ls{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),m=p*p,v=m*p,g=-u*v+2*u*m-u*p,x=(1+u)*v+(-1.5-2*u)*m+(-0.5+u)*p+1,S=(-1-d)*v+(1.5+d)*m+0.5*p,M=d*v-d*m;for(let _=0;_!==o;++_)s[_]=g*r[c+_]+x*r[l+_]+S*r[a+_]+M*r[h+_];return s}}class jc extends ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==o;++u)s[u]=r[l+u]*h+r[a+u]*c;return s}}class Qc extends ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class $c extends ls{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-t)/(i-t),m=1-p;for(let v=0;v!==o;++v)s[v]=r[l+v]*m+r[a+v]*p;return s}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let m=r[l+p],v=r[a+p],g=d*u+p*2,x=h[g],S=h[g+1],M=e*u+p*2,_=c[M],E=c[M+1],R=Cd(n,t,x,_,i);s[p]=eh(R,m,S,E,v)}return s}}function eh(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Rd(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Cd(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=eh(r,t,n,i,s)-e;if(Math.abs(a)<0.0000000001)break;let l=Rd(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Rn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zi(t,this.TimeBufferType),this.values=Zi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zi(e.times,Array),values:Zi(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Nr(e.settings))n.settings={inTangents:Zi(e.settings.inTangents,Array),outTangents:Zi(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $c(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Nr(this.settings))Ol(this.settings.inTangents,e),Ol(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Nr(this.settings))Bl(this.settings.inTangents,e),Bl(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Ve("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Ve("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Ve("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){Ve("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(mu(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!i){let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let h=o*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Nr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Ol(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Bl(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=2301;class cs extends Rn{constructor(e,t,n){super(e,t,n)}}cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=2300;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;class th extends Rn{constructor(e,t,n,i){super(e,t,n,i)}}th.prototype.ValueTypeName="color";class nh extends Rn{constructor(e,t,n,i){super(e,t,n,i)}}nh.prototype.ValueTypeName="number";class ih extends ls{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)un.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Ma extends Rn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}}Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;class hs extends Rn{constructor(e,t,n){super(e,t,n)}}hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=2300;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;class sh extends Rn{constructor(e,t,n,i){super(e,t,n,i)}}sh.prototype.ValueTypeName="vector";class rh{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],p=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Pd=new rh;class oh{constructor(e){if(this.manager=e!==void 0?e:Pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}oh.DEFAULT_MATERIAL_NAME="__DEFAULT";class so extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Sa extends so{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var Ho=new Qe,zl=new P,kl=new P;class ba{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zl.setFromMatrixPosition(e.matrixWorld),t.position.copy(zl),kl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ho,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Ur=new P,Fr=new un,Dn=new P;class Ta extends bt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Ur,Fr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ur,Fr,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){if(super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ur,Fr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ur,Fr,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var ui=new P,Gl=new ie,Hl=new ie;class on extends Ta{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Ds*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ui.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,Gl,Hl),t.subVectors(Hl,Gl)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ah extends ba{constructor(){super(new on(90,1,0.5,500));this.isPointLightShadow=!0}}class qs extends so{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ys extends Ta{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class lh extends ba{constructor(){super(new Ys(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ea extends so{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new lh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var Ji=-90,Ki=1;class Hr extends bt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new on(Ji,Ki,e,t);i.layers=this.layers,this.add(i);let s=new on(Ji,Ki,e,t);s.layers=this.layers,this.add(s);let r=new on(Ji,Ki,e,t);r.layers=this.layers,this.add(r);let o=new on(Ji,Ki,e,t);o.layers=this.layers,this.add(o);let a=new on(Ji,Ki,e,t);a.layers=this.layers,this.add(a);let l=new on(Ji,Ki,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;if(e.isWebGLRenderer===!0)v=e.state.buffers.depth.getReversed();else v=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,3,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,4,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,i),v&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ch extends on{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class wa{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=Id.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function Id(){if(this._document.hidden===!1)this.reset()}var Aa="\\[\\]\\.:\\/",Dd=new RegExp("["+Aa+"]","g"),Ra="[^"+Aa+"]",Ld="[^"+Aa.replace("\\.","")+"]",Nd=/((?:WC+[\/:])*)/.source.replace("WC",Ra),Ud=/(WCOD+)?/.source.replace("WCOD",Ld),Fd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ra),Od=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ra),Bd=new RegExp("^"+Nd+Ud+Fd+Od+"$"),zd=["material","materials","bones","map"];class hh{constructor(e,t,n){let i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class vt{constructor(e,t,n){this.path=t,this.parsedPath=n||vt.parseTrackName(t),this.node=vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new vt(e,t,n);else return new vt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dd,"")}static parseTrackName(e){let t=Bd.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(zd.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=vt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=hh;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sx=new Float32Array(1);class kd{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Wl(e,t,n,i){let s=Gd(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Gd(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)He("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function uh(){let e=null,t=!1,n=null,i=null;function s(r,o){i=e.requestAnimationFrame(s),n(r,o)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Hd(e){let t=new WeakMap;function n(a,l){let{array:c,usage:h}=a,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)if(a.isFloat16BufferAttribute)p=e.HALF_FLOAT;else p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let{array:h,updateRanges:u}=l;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],v=u[p];if(v.start<=m.start+m.count+1)m.count=Math.max(m.count,v.start+v.count-m.start);else++d,u[d]=v}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let v=u[p];e.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){if(a.isInterleavedBufferAttribute)a=a.data;return t.get(a)}function r(a){if(a.isInterleavedBufferAttribute)a=a.data;let l=t.get(a);if(l)e.deleteBuffer(l.buffer),t.delete(a)}function o(a,l){if(a.isInterleavedBufferAttribute)a=a.data;if(a.isGLBufferAttribute){let h=t.get(a);if(!h||h.version<a.version)t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd=`#ifdef USE_BATCHING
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
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nf=`#ifdef USE_IRIDESCENCE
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
#endif`,sf=`#ifdef USE_BUMPMAP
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ff=`#define PI 3.141592653589793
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
} // validated`,pf=`vec3 transformedNormal = objectNormal;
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
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_f="gl_FragColor = linearToOutputTexel( gl_FragColor );",yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pf=`#ifdef USE_GRADIENTMAP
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
}`,If=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kf=`PhysicalMaterial material;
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
#endif`,Gf=`uniform sampler2D dfgLUT;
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
}`,Hf=`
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
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$f=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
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
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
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
#endif`,fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rp=`float getShadowMask() {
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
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
}`;var Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform float backgroundBlurriness;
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,Qp=`#define DISTANCE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,h0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,x0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,M0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Wd,alphahash_pars_fragment:Vd,alphamap_fragment:Xd,alphamap_pars_fragment:qd,alphatest_fragment:Yd,alphatest_pars_fragment:Zd,aomap_fragment:Jd,aomap_pars_fragment:Kd,batching_pars_vertex:jd,batching_vertex:Qd,begin_vertex:$d,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:nf,bumpmap_pars_fragment:sf,clipping_planes_fragment:rf,clipping_planes_pars_fragment:of,clipping_planes_pars_vertex:af,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:hf,color_pars_vertex:uf,color_vertex:df,common:ff,defaultnormal_vertex:pf,displacementmap_pars_vertex:mf,displacementmap_vertex:gf,emissivemap_fragment:xf,emissivemap_pars_fragment:vf,colorspace_fragment:_f,colorspace_pars_fragment:yf,envmap_fragment:Mf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:bf,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Uf,envmap_vertex:Ef,fog_vertex:wf,fog_pars_vertex:Af,fog_fragment:Rf,fog_pars_fragment:Cf,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:If,lights_lambert_fragment:Df,lights_lambert_pars_fragment:Lf,lights_pars_begin:Nf,lights_toon_fragment:Ff,lights_toon_pars_fragment:Of,lights_phong_fragment:Bf,lights_phong_pars_fragment:zf,lights_physical_fragment:kf,lights_physical_pars_fragment:Gf,lights_fragment_begin:Hf,lights_fragment_maps:Wf,lights_fragment_end:Vf,lightprobes_pars_fragment:Xf,logdepthbuf_fragment:qf,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:Zf,logdepthbuf_vertex:Jf,map_fragment:Kf,map_pars_fragment:jf,map_particle_fragment:Qf,map_particle_pars_fragment:$f,metalnessmap_fragment:ep,metalnessmap_pars_fragment:tp,morphinstance_vertex:np,morphcolor_vertex:ip,morphnormal_vertex:sp,morphtarget_pars_vertex:rp,morphtarget_vertex:op,normal_fragment_begin:ap,normal_fragment_maps:lp,normal_pars_fragment:cp,normal_pars_vertex:hp,normal_vertex:up,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:fp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:xp,packing:vp,premultiplied_alpha_fragment:_p,project_vertex:yp,dithering_fragment:Mp,dithering_pars_fragment:Sp,roughnessmap_fragment:bp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:wp,shadowmap_vertex:Ap,shadowmask_pars_fragment:Rp,skinbase_vertex:Cp,skinning_pars_vertex:Pp,skinning_vertex:Ip,skinnormal_vertex:Dp,specularmap_fragment:Lp,specularmap_pars_fragment:Np,tonemapping_fragment:Up,tonemapping_pars_fragment:Fp,transmission_fragment:Op,transmission_pars_fragment:Bp,uv_pars_fragment:zp,uv_pars_vertex:kp,uv_vertex:Gp,worldpos_vertex:Hp,background_vert:Wp,background_frag:Vp,backgroundCube_vert:Xp,backgroundCube_frag:qp,cube_vert:Yp,cube_frag:Zp,depth_vert:Jp,depth_frag:Kp,distance_vert:jp,distance_frag:Qp,equirect_vert:$p,equirect_frag:e0,linedashed_vert:t0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:s0,meshlambert_vert:r0,meshlambert_frag:o0,meshmatcap_vert:a0,meshmatcap_frag:l0,meshnormal_vert:c0,meshnormal_frag:h0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:f0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:x0,points_frag:v0,shadow_vert:_0,shadow_frag:y0,sprite_vert:M0,sprite_frag:S0},_e={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ie(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Nn={basic:{uniforms:en([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:en([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:en([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:en([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:en([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ne(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:en([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:en([_e.points,_e.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:en([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:en([_e.common,_e.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:en([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:en([_e.sprite,_e.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:en([_e.common,_e.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:en([_e.lights,_e.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Nn.physical={uniforms:en([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Or={r:0,b:0,g:0},b0=new Qe,dh=new Ye;dh.set(-1,0,0,0,1,0,0,0,1);function T0(e,t,n,i,s,r){let o=new Ne(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function p(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let _=S.backgroundBlurriness>0;M=t.get(M,_)}return M}function m(S){let M=!1,_=p(S);if(_===null)g(o,a);else if(_&&_.isColor)g(_,1),M=!0;let E=e.xr.getEnvironmentBlendMode();if(E==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(E==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||M)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function v(S,M){let _=p(M);if(_&&_.isCubeTexture){if(c===void 0)c=new st(new gn(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:is(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,R,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(dh);if(c.material.toneMapped=ot.getTransfer(_.colorSpace)!=="srgb",h!==_||u!==_.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=_,u=_.version,d=e.toneMapping;c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)}else if(_&&_.isTexture){if(l===void 0)l=new st(new as(2,2),new pt({name:"BackgroundMaterial",uniforms:is(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ot.getTransfer(_.colorSpace)!=="srgb",_.matrixAutoUpdate===!0)_.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(_.matrix),h!==_||u!==_.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=_,u=_.version,d=e.toneMapping;l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)}}function g(S,M){S.getRGB(Or,Yc(e)),n.buffers.color.setClear(Or.r,Or.g,Or.b,M,r)}function x(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,g(o,a)},render:m,addToRenderList:v,dispose:x}}function E0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,U,B,D,H){let Y=!1,z=u(I,D,B,U);if(r!==z)r=z,c(r.object);if(Y=p(I,D,B,H),Y)m(I,D,B,H);if(H!==null)t.update(H,e.ELEMENT_ARRAY_BUFFER);if(Y||o){if(o=!1,_(I,U,B,D),H!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer)}}function l(){return e.createVertexArray()}function c(I){return e.bindVertexArray(I)}function h(I){return e.deleteVertexArray(I)}function u(I,U,B,D){let H=D.wireframe===!0,Y=i[U.id];if(Y===void 0)Y={},i[U.id]=Y;let z=I.isInstancedMesh===!0?I.id:0,ne=Y[z];if(ne===void 0)ne={},Y[z]=ne;let X=ne[B.id];if(X===void 0)X={},ne[B.id]=X;let J=X[H];if(J===void 0)J=d(l()),X[H]=J;return J}function d(I){let U=[],B=[],D=[];for(let H=0;H<n;H++)U[H]=0,B[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:D,object:I,attributes:{},index:null}}function p(I,U,B,D){let H=r.attributes,Y=U.attributes,z=0,ne=B.getAttributes();for(let X in ne)if(ne[X].location>=0){let se=H[X],Se=Y[X];if(Se===void 0){if(X==="instanceMatrix"&&I.instanceMatrix)Se=I.instanceMatrix;if(X==="instanceColor"&&I.instanceColor)Se=I.instanceColor}if(se===void 0)return!0;if(se.attribute!==Se)return!0;if(Se&&se.data!==Se.data)return!0;z++}if(r.attributesNum!==z)return!0;if(r.index!==D)return!0;return!1}function m(I,U,B,D){let H={},Y=U.attributes,z=0,ne=B.getAttributes();for(let X in ne)if(ne[X].location>=0){let se=Y[X];if(se===void 0){if(X==="instanceMatrix"&&I.instanceMatrix)se=I.instanceMatrix;if(X==="instanceColor"&&I.instanceColor)se=I.instanceColor}let Se={};if(Se.attribute=se,se&&se.data)Se.data=se.data;H[X]=Se,z++}r.attributes=H,r.attributesNum=z,r.index=D}function v(){let I=r.newAttributes;for(let U=0,B=I.length;U<B;U++)I[U]=0}function g(I){x(I,0)}function x(I,U){let B=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;if(B[I]=1,D[I]===0)e.enableVertexAttribArray(I),D[I]=1;if(H[I]!==U)e.vertexAttribDivisor(I,U),H[I]=U}function S(){let I=r.newAttributes,U=r.enabledAttributes;for(let B=0,D=U.length;B<D;B++)if(U[B]!==I[B])e.disableVertexAttribArray(B),U[B]=0}function M(I,U,B,D,H,Y,z){if(z===!0)e.vertexAttribIPointer(I,U,B,H,Y);else e.vertexAttribPointer(I,U,B,D,H,Y)}function _(I,U,B,D){v();let H=D.attributes,Y=B.getAttributes(),z=U.defaultAttributeValues;for(let ne in Y){let X=Y[ne];if(X.location>=0){let J=H[ne];if(J===void 0){if(ne==="instanceMatrix"&&I.instanceMatrix)J=I.instanceMatrix;if(ne==="instanceColor"&&I.instanceColor)J=I.instanceColor}if(J!==void 0){let se=J.normalized,Se=J.itemSize,j=t.get(J);if(j===void 0)continue;let{buffer:oe,type:we,bytesPerElement:Re}=j,Ce=we===e.INT||we===e.UNSIGNED_INT||J.gpuType===1013;if(J.isInterleavedBufferAttribute){let ge=J.data,Ze=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Je=J.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Be=0;Be<X.locationSize;Be++)x(X.location+Be,ge.meshPerAttribute);if(I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=ge.meshPerAttribute*ge.count}else for(let Be=0;Be<X.locationSize;Be++)g(X.location+Be);e.bindBuffer(e.ARRAY_BUFFER,oe);for(let Be=0;Be<X.locationSize;Be++)M(X.location+Be,Se/X.locationSize,we,se,Ze*Re,(Je+Se/X.locationSize*Be)*Re,Ce)}else{if(J.isInstancedBufferAttribute){for(let ge=0;ge<X.locationSize;ge++)x(X.location+ge,J.meshPerAttribute);if(I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=J.meshPerAttribute*J.count}else for(let ge=0;ge<X.locationSize;ge++)g(X.location+ge);e.bindBuffer(e.ARRAY_BUFFER,oe);for(let ge=0;ge<X.locationSize;ge++)M(X.location+ge,Se/X.locationSize,we,se,Se*Re,Se/X.locationSize*ge*Re,Ce)}}else if(z!==void 0){let se=z[ne];if(se!==void 0)switch(se.length){case 2:e.vertexAttrib2fv(X.location,se);break;case 3:e.vertexAttrib3fv(X.location,se);break;case 4:e.vertexAttrib4fv(X.location,se);break;default:e.vertexAttrib1fv(X.location,se)}}}}S()}function E(){A();for(let I in i){let U=i[I];for(let B in U){let D=U[B];for(let H in D){let Y=D[H];for(let z in Y)h(Y[z].object),delete Y[z];delete D[H]}}delete i[I]}}function R(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let B in U){let D=U[B];for(let H in D){let Y=D[H];for(let z in Y)h(Y[z].object),delete Y[z];delete D[H]}}delete i[I.id]}function y(I){for(let U in i){let B=i[U];for(let D in B){let H=B[D];if(H[I.id]===void 0)continue;let Y=H[I.id];for(let z in Y)h(Y[z].object),delete Y[z];delete H[I.id]}}}function b(I){for(let U in i){let B=i[U],D=I.isInstancedMesh===!0?I.id:0,H=B[D];if(H===void 0)continue;for(let Y in H){let z=H[Y];for(let ne in z)h(z[ne].object),delete z[ne];delete H[Y]}if(delete B[D],Object.keys(B).length===0)delete i[U]}}function A(){if(L(),o=!0,r===s)return;r=s,c(r.object)}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function w0(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function A0(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){if(y!==1023&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(y){let b=y===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(y!==1009&&y!==1015&&!b&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}if(y==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),x=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),R=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:R}}function R0(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Zn,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,p){let{clippingPlanes:m,clipIntersection:v,clipShadows:g}=u,x=e.get(u);if(!s||m===null||m.length===0||r&&!g)if(r)h(null);else c();else{let S=r?0:i,M=S*4,_=x.clippingState||null;l.value=_,_=h(m,d,M,p);for(let E=0;E!==M;++E)_[E]=n[E];x.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let x=p+v*4,S=d.matrixWorldInverse;if(a.getNormalMatrix(S),g===null||g.length<x)g=new Float32Array(x);for(let M=0,_=p;M!==v;++M,_+=4)o.copy(u[M]).applyMatrix4(S,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}class ro extends St{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ca(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new gn(5,5,5),s=new pt({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new st(i,s),o=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Hr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}var Vl=256,C0=3,P0=20,fh=256,ph=16,I0=3,D0=new P,L0=new Ne;class ss{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new st(new gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:o=D0}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:p}=a,m=e.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,m===null)e.background=a.getClearColor(L0);let v=new Hr(n,i,c);if(v.position.copy(o),v.update(a,e),a.autoClear=h,a.autoClearColor=u,a.autoClearDepth=d,a.autoClearStencil=p,e.background=m,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=ql(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vl,Rc(e))}_fromTexture(e,t){if(e.mapping===301||e.mapping===302)this._setSize(e.image.length===0?Vl:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xl(e,!1,!1),n=Math.log2(e)-C0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Xl(t,!0,e)}return this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;if(e.mapping===301||e.mapping===302){if(this._cubemapMaterial===null)this._cubemapMaterial=Yl();t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=ql();t=this._equirectMaterial}t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=N0(),this._integrationMaterial=U0();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ph);for(let r=0;r<=n;r++){let o=ss.lodToRoughness(r,n);if(r>n-I0)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let a=o>0?Math.log2(t)+0.5*Math.log2(6/(fh*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=F0();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function Xl(e,t,n){return new ro(e,{minFilter:1008,generateMipmaps:t,type:1016,colorSpace:"srgb-linear",depthBuffer:n})}function Zs(e,t,n){return new pt({name:e,uniforms:t,vertexShader:et.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function N0(){return Zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fh}u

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
	`)}function U0(){return Zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ph}},`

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
	`)}function F0(){return Zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P0}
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
	`)}function ql(){return Zs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yl(){return Zs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function O0(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){if(d===null||d===void 0)return null;if(p)return o(d);return r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===303||p===304)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new ro(m.height);return v.fromEquirectangularTexture(e,d),t.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===303||p===304,v=p===301||p===302;if(m||v){let g=n.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x){if(i===null)i=new ss(e);return g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture}else if(g!==void 0)return g.texture;else{let S=d.image;if(m&&S&&S.height>0||v&&S&&l(S)){if(i===null)i=new ss(e);return g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",h),g.texture}else return null}}}return d}function a(d,p){if(p===303)d.mapping=301;else if(p===304)d.mapping=302;return d}function l(d){let p=0,m=6;for(let v=0;v<m;v++)if(d[v]!==void 0)p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);if(m!==void 0)t.delete(p),m.dispose()}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=n.get(p);if(m!==void 0)n.delete(p),m.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function B0(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Qi("WebGLRenderer: "+i+" extension not supported.");return s}}}function z0(e,t,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((m)=>delete s[m]);function a(m){l(m.target)}function l(m){if(m.index!==null)t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);if(v)t.remove(v),r.delete(m);if(i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0)delete m._maxInstanceCount;n.memory.geometries--}function c(m,v){if(s[v.id]!==void 0)return v;return v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),n.memory.geometries++,v}function h(m){let v=m.attributes;for(let g in v)t.update(v[g],e.ARRAY_BUFFER)}function u(m){let v=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let S=v!==null?v.array.length:g.array.length/3-1,_=new(g.count>=65535?oa:ra)(Math.ceil(S/3)*6,1),E=_.array;if(v!==null){let y=v.array;x=v.version;for(let b=0,A=0;b<S;b+=3){let L=y[b+0],I=y[b+1],U=y[b+2];E[A++]=L,E[A++]=I,E[A++]=I,E[A++]=U,E[A++]=U,E[A++]=L}}else{x=g.version;for(let y=0,b=0;y<S;y+=3){let A=y+0,L=y+1,I=y+2;E[b++]=A,E[b++]=L,E[b++]=L,E[b++]=I,E[b++]=I,E[b++]=A}}_.version=x;let R=r.get(m);if(R)t.remove(R);r.set(m,_)}function d(m){let v=r.get(m);if(v){let g=m.index;if(g!==null){if(v.version<g.version)u(m)}}else u(m);return r.get(m)}function p(){for(let m in s){let v=s[m].deref();if(v!==void 0)l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function k0(e,t,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*o),n.update(d,i,1)}function c(u,d,p){if(p===0)return;e.drawElementsInstanced(i,d,r,u*o,p),n.update(d,i,p)}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let v=0;for(let g=0;g<p;g++)v+=d[g];n.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function G0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:Ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function H0(e,t,n){let i=new WeakMap,s=new Rt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let A=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",A)};if(d!==void 0)d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;if(p===!0)M=1;if(m===!0)M=2;if(v===!0)M=3;let _=a.attributes.position.count*M,E=1;if(_>t.maxTextureSize)E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize;let R=new Float32Array(_*E*4*u),y=new ia(R,_,E,u);y.type=1015,y.needsUpdate=!0;let b=M*4;for(let L=0;L<u;L++){let I=g[L],U=x[L],B=S[L],D=_*E*4*L;for(let H=0;H<I.count;H++){let Y=H*b;if(p===!0)s.fromBufferAttribute(I,H),R[D+Y+0]=s.x,R[D+Y+1]=s.y,R[D+Y+2]=s.z,R[D+Y+3]=0;if(m===!0)s.fromBufferAttribute(U,H),R[D+Y+4]=s.x,R[D+Y+5]=s.y,R[D+Y+6]=s.z,R[D+Y+7]=0;if(v===!0)s.fromBufferAttribute(B,H),R[D+Y+8]=s.x,R[D+Y+9]=s.y,R[D+Y+10]=s.z,R[D+Y+11]=B.itemSize===4?s.w:1}}d={count:u,texture:y,size:new ie(_,E)},i.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function W0(e,t,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let p=c.skeleton;if(r.get(p)!==h)p.update(),r.set(p,h)}return d}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var V0={[1]:"LINEAR_TONE_MAPPING",[2]:"REINHARD_TONE_MAPPING",[3]:"CINEON_TONE_MAPPING",[4]:"ACES_FILMIC_TONE_MAPPING",[6]:"AGX_TONE_MAPPING",[7]:"NEUTRAL_TONE_MAPPING",[5]:"CUSTOM_TONE_MAPPING"};function X0(e,t,n,i,s,r){let o=new St(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new At;h.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dt([0,2,0,0,2,0],2));let u=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new st(h,u),p=new Ys(-1,1,1,-1,0,1),m=null,v=null,g=!1,x,S=null,M=[],_=!1;this.setSize=function(E,R){if(o.setSize(E,R),a!==null)a.setSize(E,R);if(l!==null)l.setSize(E,R);for(let y=0;y<M.length;y++){let b=M[y];if(b.setSize)b.setSize(E,R)}},this.setEffects=function(E){M=E,_=M.length>0&&M[0].isRenderPass===!0;let{width:R,height:y}=o;if(M.length>0&&a===null)a=new St(R,y,{type:1016,depthBuffer:!1,stencilBuffer:!1}),l=new St(R,y,{type:1016,depthBuffer:!1,stencilBuffer:!1});let b=s===!0&&M.some((A)=>A.needsDepthTexture===!0);if(b!==(o.depthTexture!==null)){if(b===!0&&c===null){if(c=new Kn(R,y),r===!0)c.format=1027,c.type=1020}o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b}for(let A=0;A<M.length;A++){let L=M[A];if(L.setSize)L.setSize(R,y);if(b&&L.needsDepthTexture===!0&&L.setDepthTexture)L.setDepthTexture(c)}},this.begin=function(E,R){if(g)return!1;if(E.toneMapping===0&&M.length===0)return!1;if(S=R,R!==null){let{width:y,height:b}=R;if(o.width!==y||o.height!==b)this.setSize(y,b)}if(_===!1)E.setRenderTarget(o);return x=E.toneMapping,E.toneMapping=0,!0},this.hasRenderPass=function(){return _},this.end=function(E,R){E.toneMapping=x,g=!0;let y=o,b=a;for(let A=0;A<M.length;A++){let L=M[A];if(L.enabled===!1)continue;if(L.render(E,b,y,R),L.needsSwap!==!1)y=b,b=b===a?l:a}if(m!==E.outputColorSpace||v!==E.toneMapping){if(m=E.outputColorSpace,v=E.toneMapping,u.defines={},ot.getTransfer(m)==="srgb")u.defines.SRGB_TRANSFER="";let A=V0[v];if(A)u.defines[A]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(S),E.render(d,p),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();h.dispose(),u.dispose()}}var mh=new Nt,gh=new Kn(1,1),xh=new ua(1),vh=new ia,_h=new Lc,yh=new ca,Zl=[],Jl=[],Kl=new Float32Array(16),jl=new Float32Array(9),Ql=new Float32Array(4);function us(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Zl[s];if(r===void 0)r=new Float32Array(s),Zl[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Ut(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ft(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function oo(e,t){let n=Jl[t];if(n===void 0)n=new Int32Array(t),Jl[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function q0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function Y0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ut(n,t))return;e.uniform2fv(this.addr,t),Ft(n,t)}}function Z0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Ut(n,t))return;e.uniform3fv(this.addr,t),Ft(n,t)}}function J0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ut(n,t))return;e.uniform4fv(this.addr,t),Ft(n,t)}}function K0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ut(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ft(n,t)}else{if(Ut(n,i))return;Ql.set(i),e.uniformMatrix2fv(this.addr,!1,Ql),Ft(n,i)}}function j0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ut(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ft(n,t)}else{if(Ut(n,i))return;jl.set(i),e.uniformMatrix3fv(this.addr,!1,jl),Ft(n,i)}}function Q0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ut(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ft(n,t)}else{if(Ut(n,i))return;Kl.set(i),e.uniformMatrix4fv(this.addr,!1,Kl),Ft(n,i)}}function $0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function em(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ut(n,t))return;e.uniform2iv(this.addr,t),Ft(n,t)}}function tm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Ut(n,t))return;e.uniform3iv(this.addr,t),Ft(n,t)}}function nm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ut(n,t))return;e.uniform4iv(this.addr,t),Ft(n,t)}}function im(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function sm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Ut(n,t))return;e.uniform2uiv(this.addr,t),Ft(n,t)}}function rm(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Ut(n,t))return;e.uniform3uiv(this.addr,t),Ft(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Ut(n,t))return;e.uniform4uiv(this.addr,t),Ft(n,t)}}function ao(e){if(e.version===0)e.compareFunction=519,e.needsUpdate=!0;return e}function am(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=ao(gh);else r=mh;n.setTexture2D(t||r,s)}function lm(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||_h,s)}function cm(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=ao(xh);else r=yh;n.setTextureCube(t||r,s)}function hm(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||vh,s)}function um(e){switch(e){case 5126:return q0;case 35664:return Y0;case 35665:return Z0;case 35666:return J0;case 35674:return K0;case 35675:return j0;case 35676:return Q0;case 5124:case 35670:return $0;case 35667:case 35671:return em;case 35668:case 35672:return tm;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return hm}}function dm(e,t){e.uniform1fv(this.addr,t)}function fm(e,t){let n=us(t,this.size,2);e.uniform2fv(this.addr,n)}function pm(e,t){let n=us(t,this.size,3);e.uniform3fv(this.addr,n)}function mm(e,t){let n=us(t,this.size,4);e.uniform4fv(this.addr,n)}function gm(e,t){let n=us(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function xm(e,t){let n=us(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vm(e,t){let n=us(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function _m(e,t){e.uniform1iv(this.addr,t)}function ym(e,t){e.uniform2iv(this.addr,t)}function Mm(e,t){e.uniform3iv(this.addr,t)}function Sm(e,t){e.uniform4iv(this.addr,t)}function bm(e,t){e.uniform1uiv(this.addr,t)}function Tm(e,t){e.uniform2uiv(this.addr,t)}function Em(e,t){e.uniform3uiv(this.addr,t)}function wm(e,t){e.uniform4uiv(this.addr,t)}function Am(e,t,n){let i=this.cache,s=t.length,r=oo(n,s);if(!Ut(i,r))e.uniform1iv(this.addr,r),Ft(i,r);let o;if(this.type===e.SAMPLER_2D_SHADOW)o=ao(gh);else o=mh;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function Rm(e,t,n){let i=this.cache,s=t.length,r=oo(n,s);if(!Ut(i,r))e.uniform1iv(this.addr,r),Ft(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||_h,r[o])}function Cm(e,t,n){let i=this.cache,s=t.length,r=oo(n,s);if(!Ut(i,r))e.uniform1iv(this.addr,r),Ft(i,r);let o;if(this.type===e.SAMPLER_CUBE_SHADOW)o=ao(xh);else o=yh;for(let a=0;a!==s;++a)n.setTextureCube(t[a]||o,r[a])}function Pm(e,t,n){let i=this.cache,s=t.length,r=oo(n,s);if(!Ut(i,r))e.uniform1iv(this.addr,r),Ft(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||vh,r[o])}function Im(e){switch(e){case 5126:return dm;case 35664:return fm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return xm;case 35676:return vm;case 5124:case 35670:return _m;case 35667:case 35671:return ym;case 35668:case 35672:return Mm;case 35669:case 35673:return Sm;case 5125:return bm;case 36294:return Tm;case 36295:return Em;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Pm}}class Mh{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=um(t.type)}}class Sh{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Im(t.type)}}class bh{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var Wo=/(\w+)(\])?(\[|\.)?/g;function $l(e,t){e.seq.push(t),e.map[t.id]=t}function Dm(e,t,n){let i=e.name,s=i.length;Wo.lastIndex=0;while(!0){let r=Wo.exec(i),o=Wo.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){$l(n,c===void 0?new Mh(a,e,t):new Sh(a,e,t));break}else{let u=n.map[a];if(u===void 0)u=new bh(a),$l(n,u);n=u}}}class Fs{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);Dm(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function ec(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Lm=37297,Nm=0;function Um(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var tc=new Ye;function Fm(e){ot._getMatrix(tc,ot.workingColorSpace,e);let t=`mat3( ${tc.elements.map((n)=>n.toFixed(4))} )`;switch(ot.getTransfer(e)){case"linear":return[t,"LinearTransferOETF"];case"srgb":return[t,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function nc(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Um(e.getShaderSource(t),a)}else return r}function Om(e,t){let n=Fm(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bm={[1]:"Linear",[2]:"Reinhard",[3]:"Cineon",[4]:"ACESFilmic",[6]:"AgX",[7]:"Neutral",[5]:"Custom"};function zm(e,t){let n=Bm[t];if(n===void 0)return He("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Br=new P;function km(){ot.getLuminanceCoefficients(Br);let e=Br.x.toFixed(4),t=Br.y.toFixed(4),n=Br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Gm(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function Hm(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Wm(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Is(e){return e!==""}function ic(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(e){return e.replace(Vm,Xm)}function Xm(e,t){let n=et[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ko(n)}var qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(e){return e.replace(qm,Ym)}function Ym(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oc(e){let t=`precision ${e.precision} float;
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
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var Zm={[1]:"SHADOWMAP_TYPE_PCF",[3]:"SHADOWMAP_TYPE_VSM"};function Jm(e){return Zm[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Km={[302]:"ENVMAP_MODE_REFRACTION"};function jm(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Km[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qm={[0]:"ENVMAP_BLENDING_MULTIPLY",[1]:"ENVMAP_BLENDING_MIX",[2]:"ENVMAP_BLENDING_ADD"};function $m(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Qm[e.combine]||"ENVMAP_BLENDING_NONE"}function eg(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=Jm(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jm(n),u=$m(n),d=Gm(n),p=Hm(r),m=s.createProgram(),v,g,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Is).join(`
`),v.length>0)v+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Is).join(`
`),g.length>0)g+=`
`}else v=[oc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),g=[oc(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==0?"#define TONE_MAPPING":"",n.toneMapping!==0?et.tonemapping_pars_fragment:"",n.toneMapping!==0?zm("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Om("linearToOutputTexel",n.outputColorSpace),km(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Is).join(`
`);if(o=Ko(o),o=ic(o,n),o=sc(o,n),a=Ko(a),a=ic(a,n),a=sc(a,n),o=rc(o),a=rc(a),n.isRawShaderMaterial!==!0)x=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",n.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let S=x+v+o,M=x+g+a,_=ec(s,s.VERTEX_SHADER,S),E=ec(s,s.FRAGMENT_SHADER,M);if(s.attachShader(m,_),s.attachShader(m,E),n.index0AttributeName!==void 0)s.bindAttribLocation(m,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(m,0,"position");s.linkProgram(m);function R(L){if(e.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(_)||"",B=s.getShaderInfoLog(E)||"",D=I.trim(),H=U.trim(),Y=B.trim(),z=!0,ne=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,m,_,E);else{let X=nc(s,_,"vertex"),J=nc(s,E,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+X+`
`+J)}else if(D!=="")He("WebGLProgram: Program Info Log:",D);else if(H===""||Y==="")ne=!1;if(ne)L.diagnostics={runnable:z,programLog:D,vertexShader:{log:H,prefix:v},fragmentShader:{log:Y,prefix:g}}}s.deleteShader(_),s.deleteShader(E),y=new Fs(s,m),b=Wm(s,m)}let y;this.getUniforms=function(){if(y===void 0)R(this);return y};let b;this.getAttributes=function(){if(b===void 0)R(this);return b};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(m,Lm);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Nm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=E,this}var tg=0;class Th{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Eh(e),t.set(e,n);return n}}class Eh{constructor(e){this.id=tg++,this.code=e,this.usedTimes=0}}function ng(e){return e===1030||e===37490||e===36285}function ig(e,t,n,i,s,r){let o=new sa,a=new Th,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){if(l.add(y),y===0)return"uv";return`uv${y}`}function m(y,b,A,L,I,U){let B=L.fog,D=I.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=t.get(y.envMap||H,Y),ne=d[y.type],X=i.precision;if(y.precision!==null){if(X=i.getMaxPrecision(y.precision),X!==y.precision)He("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead.")}let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,se=J!==void 0?J.length:0,Se=0;if(D.morphAttributes.position!==void 0)Se=1;if(D.morphAttributes.normal!==void 0)Se=2;if(D.morphAttributes.color!==void 0)Se=3;let j,oe,we,Re;if(ne){let Me=Nn[ne];j=Me.vertexShader,oe=Me.fragmentShader}else{j=y.vertexShader,oe=y.fragmentShader;let Me=a.getVertexShaderStage(y),xt=a.getFragmentShaderStage(y);a.update(y,Me,xt),we=Me.id,Re=xt.id}let Ce=e.getRenderTarget(),ge=e.state.buffers.depth.getReversed(),Ze=I.isInstancedMesh===!0,Je=I.isBatchedMesh===!0,Be=!!y.map,tt=!!y.matcap,te=!!z,ae=te&&z.isPMREMTexture===!0,he=!!y.aoMap,Ee=!!y.lightMap,be=!!y.bumpMap&&y.wireframe===!1,Oe=!!y.normalMap,De=!!y.displacementMap,Ke=!!y.emissiveMap,je=!!y.metalnessMap,ht=!!y.roughnessMap,O=y.anisotropy>0,Tt=y.clearcoat>0,Xe=y.diffuseRoughness>0,Mt=y.dispersion>0,fe=y.retroreflectivity>0,ut=y.iridescence>0,Ue=y.sheen>0,Ge=y.transmission>0,Ct=O&&!!y.anisotropyMap,C=Tt&&!!y.clearcoatMap,T=Tt&&!!y.clearcoatNormalMap,k=Tt&&!!y.clearcoatRoughnessMap,re=Xe&&!!y.diffuseRoughnessMap,ee=ut&&!!y.iridescenceMap,le=ut&&!!y.iridescenceThicknessMap,ue=Ue&&!!y.sheenColorMap,q=Ue&&!!y.sheenRoughnessMap,K=!!y.specularMap,pe=!!y.specularColorMap,N=!!y.specularIntensityMap,Q=Ge&&!!y.transmissionMap,Z=Ge&&!!y.thicknessMap,ce=!!y.gradientMap,de=!!y.alphaMap,ve=y.alphaTest>0,ze=!!y.alphaHash,Fe=!!y.extensions,ye=0;if(y.toneMapped){if(Ce===null||Ce.isXRRenderTarget===!0)ye=e.toneMapping}let ke=ae?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,$e={shaderID:ne,shaderType:y.type,shaderName:y.name,vertexShader:j,fragmentShader:oe,defines:y.defines,customVertexShaderID:we,customFragmentShaderID:Re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:Je,batchingColor:Je&&I._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&I.instanceColor!==null,instancingMorph:Ze&&I.morphTexture!==null,outputColorSpace:Ce===null?e.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Be,matcap:tt,envMap:te,envMapMode:te&&z.mapping,envMapPMREM:ae,envMapMaxLod:ae?ke.length-1:null,envMapSize:ae?ke[0].width:null,aoMap:he,lightMap:Ee,bumpMap:be,normalMap:Oe,displacementMap:De,emissiveMap:Ke,normalMapObjectSpace:Oe&&y.normalMapType===1,normalMapTangentSpace:Oe&&y.normalMapType===0,packedNormalMap:Oe&&y.normalMapType===0&&ng(y.normalMap.format),metalnessMap:je,roughnessMap:ht,anisotropy:O,anisotropyMap:Ct,clearcoat:Tt,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:Xe,diffuseRoughnessMap:re,dispersion:Mt,retroreflection:fe,iridescence:ut,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:Ue,sheenColorMap:ue,sheenRoughnessMap:q,specularMap:K,specularColorMap:pe,specularIntensityMap:N,transmission:Ge,transmissionMap:Q,thicknessMap:Z,gradientMap:ce,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:de,alphaTest:ve,alphaHash:ze,combine:y.combine,mapUv:Be&&p(y.map.channel),aoMapUv:he&&p(y.aoMap.channel),lightMapUv:Ee&&p(y.lightMap.channel),bumpMapUv:be&&p(y.bumpMap.channel),normalMapUv:Oe&&p(y.normalMap.channel),displacementMapUv:De&&p(y.displacementMap.channel),emissiveMapUv:Ke&&p(y.emissiveMap.channel),metalnessMapUv:je&&p(y.metalnessMap.channel),roughnessMapUv:ht&&p(y.roughnessMap.channel),anisotropyMapUv:Ct&&p(y.anisotropyMap.channel),clearcoatMapUv:C&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(y.sheenRoughnessMap.channel),specularMapUv:K&&p(y.specularMap.channel),specularColorMapUv:pe&&p(y.specularColorMap.channel),specularIntensityMapUv:N&&p(y.specularIntensityMap.channel),transmissionMapUv:Q&&p(y.transmissionMap.channel),thicknessMapUv:Z&&p(y.thicknessMap.channel),alphaMapUv:de&&p(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Oe||O),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Be||de),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&Oe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Se,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter((Me)=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:ye,decodeVideoTexture:Be&&y.map.isVideoTexture===!0&&ot.getTransfer(y.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Ke&&y.emissiveMap.isVideoTexture===!0&&ot.getTransfer(y.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Fe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&y.extensions.multiDraw===!0||Je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function v(y){let b=[];if(y.shaderID)b.push(y.shaderID);else b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID);if(y.defines!==void 0)for(let A in y.defines)b.push(A),b.push(y.defines[A]);if(y.isRawShaderMaterial===!1)g(b,y),x(b,y),b.push(e.outputColorSpace);return b.push(y.customProgramCacheKey),b.join()}function g(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function x(y,b){if(o.disableAll(),b.instancing)o.enable(0);if(b.instancingColor)o.enable(1);if(b.instancingMorph)o.enable(2);if(b.matcap)o.enable(3);if(b.envMap)o.enable(4);if(b.normalMapObjectSpace)o.enable(5);if(b.normalMapTangentSpace)o.enable(6);if(b.clearcoat)o.enable(7);if(b.iridescence)o.enable(8);if(b.alphaTest)o.enable(9);if(b.vertexColors)o.enable(10);if(b.vertexAlphas)o.enable(11);if(b.vertexUv1s)o.enable(12);if(b.vertexUv2s)o.enable(13);if(b.vertexUv3s)o.enable(14);if(b.vertexTangents)o.enable(15);if(b.anisotropy)o.enable(16);if(b.alphaHash)o.enable(17);if(b.batching)o.enable(18);if(b.dispersion)o.enable(19);if(b.retroreflection)o.enable(24);if(b.diffuseRoughness)o.enable(25);if(b.batchingColor)o.enable(20);if(b.gradientMap)o.enable(21);if(b.packedNormalMap)o.enable(22);if(b.vertexNormals)o.enable(23);if(y.push(o.mask),o.disableAll(),b.fog)o.enable(0);if(b.useFog)o.enable(1);if(b.flatShading)o.enable(2);if(b.logarithmicDepthBuffer)o.enable(3);if(b.reversedDepthBuffer)o.enable(4);if(b.skinning)o.enable(5);if(b.morphTargets)o.enable(6);if(b.morphNormals)o.enable(7);if(b.morphColors)o.enable(8);if(b.premultipliedAlpha)o.enable(9);if(b.shadowMapEnabled)o.enable(10);if(b.doubleSided)o.enable(11);if(b.flipSided)o.enable(12);if(b.useDepthPacking)o.enable(13);if(b.dithering)o.enable(14);if(b.transmission)o.enable(15);if(b.sheen)o.enable(16);if(b.opaque)o.enable(17);if(b.pointsUvs)o.enable(18);if(b.decodeVideoTexture)o.enable(19);if(b.decodeVideoTextureEmissive)o.enable(20);if(b.alphaToCoverage)o.enable(21);if(b.numLightProbeGrids>0)o.enable(22);if(b.hasPositionAttribute)o.enable(23);y.push(o.mask)}function S(y){let b=d[y.type],A;if(b){let L=Nn[b];A=Gt.clone(L.uniforms)}else A=y.uniforms;return A}function M(y,b){let A=h.get(b);if(A!==void 0)++A.usedTimes;else A=new eg(e,b,y,s),c.push(A),h.set(b,A);return A}function _(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function R(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:S,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:R}}function sg(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function rg(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function ac(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function lc(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(d){let p=0;if(d.isInstancedMesh)p+=2;if(d.isSkinnedMesh)p+=1;return p}function a(d,p,m,v,g,x){let S=e[t];if(S===void 0)S={id:d.id,object:d,geometry:p,material:m,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:x},e[t]=S;else S.id=d.id,S.object=d,S.geometry=p,S.material=m,S.materialVariant=o(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=g,S.group=x;return t++,S}function l(d,p,m,v,g,x,S){if(S.reversedDepth===!0)g=-g;let M=a(d,p,m,v,g,x);if(m.transmission>0)i.push(M);else if(m.transparent===!0)s.push(M);else n.push(M)}function c(d,p,m,v,g,x){let S=a(d,p,m,v,g,x);if(m.transmission>0)i.unshift(S);else if(m.transparent===!0)s.unshift(S);else n.unshift(S)}function h(d,p){if(n.length>1)n.sort(d||rg);if(i.length>1)i.sort(p||ac);if(s.length>1)s.sort(p||ac)}function u(){for(let d=t,p=e.length;d<p;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function og(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new lc,e.set(i,[o]);else if(s>=r.length)o=new lc,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function ag(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new Ne};break;case"SpotLight":n={position:new P,direction:new P,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":n={color:new Ne,position:new P,halfWidth:new P,halfHeight:new P};break}return e[t.id]=n,n}}}function lg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var cg=0;function hg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function ug(e){let t=new ag,n=lg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new Qe,o=new Qe;function a(c){let h=0,u=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,m=0,v=0,g=0,x=0,S=0,M=0,_=0,E=0,R=0,y=0,b=0,A=0,L=0;c.sort(hg);for(let U=0,B=c.length;U<B;U++){let D=c[U],{color:H,intensity:Y,distance:z}=D,ne=null;if(D.shadow&&D.shadow.map)if(D.shadow.map.texture.format===1030)ne=D.shadow.map.texture;else ne=D.shadow.map.depthTexture||D.shadow.map.texture;if(D.isAmbientLight)h+=H.r*Y,u+=H.g*Y,d+=H.b*Y;else if(D.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(D.sh.coefficients[X],Y);L++}else if(D.isSunLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,se=n.get(D);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[m]=se,i.sunShadowMap[m]=ne;let Se=J.getViewportCount();for(let j=0;j<Se;j++)i.sunShadowMatrix[v+j]=J.getMatrix(j),i.sunShadowCascade[v+j]=J._cascadeData[j];v+=Se,m++}i.sun[p]=X,p++}else if(D.isDirectionalLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let J=D.shadow,se=n.get(D);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.directionalShadow[g]=se,i.directionalShadowMap[g]=ne,i.directionalShadowMatrix[g]=D.shadow.matrix,E++}i.directional[g]=X,g++}else if(D.isSpotLight){let X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(H).multiplyScalar(Y),X.distance=z,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,i.spot[S]=X;let J=D.shadow;if(D.map){if(i.spotLightMap[b]=D.map,b++,J.updateMatrices(D),D.castShadow)A++}if(i.spotLightMatrix[S]=J.matrix,D.castShadow){let se=n.get(D);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.spotShadow[S]=se,i.spotShadowMap[S]=ne,y++}S++}else if(D.isRectAreaLight){let X=t.get(D);X.color.copy(H).multiplyScalar(Y),X.halfWidth.set(D.width*0.5,0,0),X.halfHeight.set(0,D.height*0.5,0),i.rectArea[M]=X,M++}else if(D.isPointLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let J=D.shadow,se=n.get(D);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,se.shadowCameraNear=J.camera.near,se.shadowCameraFar=J.camera.far,i.pointShadow[x]=se,i.pointShadowMap[x]=ne,i.pointShadowMatrix[x]=D.shadow.matrix,R++}i.point[x]=X,x++}else if(D.isHemisphereLight){let X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(Y),X.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[_]=X,_++}}if(M>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2;else i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;if(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==x||I.spotLength!==S||I.rectAreaLength!==M||I.hemiLength!==_||I.numSunShadows!==m||I.numDirectionalShadows!==E||I.numPointShadows!==R||I.numSpotShadows!==y||I.numSpotMaps!==b||I.numLightProbes!==L)i.sun.length=p,i.directional.length=g,i.spot.length=S,i.rectArea.length=M,i.point.length=x,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-A,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=L,I.sunLength=p,I.directionalLength=g,I.pointLength=x,I.spotLength=S,I.rectAreaLength=M,I.hemiLength=_,I.numSunShadows=m,I.numDirectionalShadows=E,I.numPointShadows=R,I.numSpotShadows=y,I.numSpotMaps=b,I.numLightProbes=L,i.version=cg++}function l(c,h){let u=0,d=0,p=0,m=0,v=0,g=0,x=h.matrixWorldInverse;for(let S=0,M=c.length;S<M;S++){let _=c[S];if(_.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(x),u++}else if(_.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),d++}else if(_.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(_.width*0.5,0,0),E.halfHeight.set(0,_.height*0.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(x),p++}else if(_.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function cc(e){let t=new ug(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function o(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function a(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function dg(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new cc(e),t.set(s,[a]);else if(r>=o.length)a=new cc(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pg=`uniform sampler2D shadow_pass;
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
}`,mg=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],gg=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],hc=new Qe,Cs=new P,Vo=new P;function xg(e,t,n){let i=new ts,s=new ie,r=new ie,o=new Rt,a=new Zc,l=new Jc,c={},h=n.maxTextureSize,u={[0]:1,[1]:0,[2]:2},d=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:fg,fragmentShader:pg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new At;m.setAttribute("position",new kt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new st(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(R,y,b){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(R.length===0)return;if(this.type===2)He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1;let A=e.getRenderTarget(),L=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),U=e.state;if(U.setBlending(0),U.buffers.depth.getReversed()===!0)U.buffers.color.setClear(0,0,0,0);else U.buffers.color.setClear(1,1,1,1);U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=x!==this.type;if(B)y.traverse(function(D){if(D.material)if(Array.isArray(D.material))D.material.forEach((H)=>H.needsUpdate=!0);else D.material.needsUpdate=!0});for(let D=0,H=R.length;D<H;D++){let Y=R[D],z=Y.shadow;if(z===void 0){He("WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ne=z.getFrameExtents();if(s.multiply(ne),r.copy(z.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,z.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,z.mapSize.y=r.y}let X=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||B===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===3){if(Y.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new St(s.x,s.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),z.map.texture.name=Y.name+".shadowMap",z.map.depthTexture=new Kn(s.x,s.y,1015),z.map.depthTexture.name=Y.name+".shadowMapDepth",z.map.depthTexture.format=1026,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=1003,z.map.depthTexture.magFilter=1003}else{if(Y.isPointLight)z.map=new ro(s.x),z.map.depthTexture=new ua(s.x,1014);else z.map=new St(s.x,s.y),z.map.depthTexture=new Kn(s.x,s.y,1014);if(z.map.depthTexture.name=Y.name+".shadowMap",z.map.depthTexture.format=1026,this.type===1)z.map.depthTexture.compareFunction=X?518:515,z.map.depthTexture.minFilter=1006,z.map.depthTexture.magFilter=1006;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=1003,z.map.depthTexture.magFilter=1003}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let J=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(Y.isPointLight!==!0)z.updateMatrices(Y,b);let se=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let Se=0;Se<J;Se++){let j=z.getCamera(Se);if(Y.isPointLight){let{camera:oe,matrix:we}=z,Re=Y.distance||oe.far;if(Re!==oe.far)oe.far=Re,oe.updateProjectionMatrix();Cs.setFromMatrixPosition(Y.matrixWorld),oe.position.copy(Cs),Vo.copy(oe.position),Vo.add(mg[Se]),oe.up.copy(gg[Se]),oe.lookAt(Vo),oe.updateMatrixWorld(),we.makeTranslation(-Cs.x,-Cs.y,-Cs.z),hc.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),z._frustum.setFromProjectionMatrix(hc,oe.coordinateSystem,oe.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,Se),e.clear();else{if(Se===0)e.setRenderTarget(z.map),e.clear();let oe=z.getViewport(Se);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),U.viewport(o)}i=z.getFrustum(Se),_(y,b,j,Y,se,this.type)}if(z.isPointLightShadow!==!0&&this.type===3)S(z,b);z.needsUpdate=!1}x=this.type,g.needsUpdate=!1,e.setRenderTarget(A,L,I)};function S(R,y){let b=t.update(v);if(d.defines.VSM_SAMPLES!==R.blurSamples)d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0;if(R.mapPass===null)R.mapPass=new St(s.x,s.y,{format:1030,type:1016});else if(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)R.mapPass.setSize(R.map.width,R.map.height);d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(y,null,b,d,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(y,null,b,p,v,null)}function M(R,y,b,A){let L=null,I=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)L=I;else if(L=b.isPointLight===!0?l:a,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=L.uuid,B=y.uuid,D=c[U];if(D===void 0)D={},c[U]=D;let H=D[B];if(H===void 0)H=L.clone(),D[B]=H,y.addEventListener("dispose",E);L=H}if(L.visible=y.visible,L.wireframe=y.wireframe,A===3)L.side=y.shadowSide!==null?y.shadowSide:y.side;else L.side=y.shadowSide!==null?y.shadowSide:u[y.side];if(L.alphaMap=y.alphaMap,L.alphaTest=y.alphaToCoverage===!0?0.5:y.alphaTest,L.map=y.map,L.clipShadows=y.clipShadows,L.clippingPlanes=y.clippingPlanes,L.clipIntersection=y.clipIntersection,L.displacementMap=y.displacementMap,L.displacementScale=y.displacementScale,L.displacementBias=y.displacementBias,L.wireframeLinewidth=y.wireframeLinewidth,L.linewidth=y.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let U=e.properties.get(L);U.light=b}return L}function _(R,y,b,A,L,I){if(R.visible===!1)return;if(R.layers.test(L)&&(R.isMesh||R.isLine||R.isPoints)){if((R.castShadow||R.receiveShadow&&I===3)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);let D=t.update(R),H=R.material;if(Array.isArray(H)){let Y=D.groups;for(let z=0,ne=Y.length;z<ne;z++){let X=Y[z],J=H[X.materialIndex];if(J&&J.visible){let se=M(R,J,A,I);R.onBeforeShadow(e,R,y,b,D,se,X),e.renderBufferDirect(b,null,D,se,R,X),R.onAfterShadow(e,R,y,b,D,se,X)}}}else if(H.visible){let Y=M(R,H,A,I);R.onBeforeShadow(e,R,y,b,D,Y,null),e.renderBufferDirect(b,null,D,Y,R,null),R.onAfterShadow(e,R,y,b,D,Y,null)}}}let B=R.children;for(let D=0,H=B.length;D<H;D++)_(B[D],y,b,A,L,I)}function E(R){R.target.removeEventListener("dispose",E);for(let b in c){let A=c[b],L=R.target.uuid;if(L in A)A[L].dispose(),delete A[L]}}}function vg(e,t){function n(){let N=!1,Q=new Rt,Z=null,ce=new Rt(0,0,0,0);return{setMask:function(de){if(Z!==de&&!N)e.colorMask(de,de,de,de),Z=de},setLocked:function(de){N=de},setClear:function(de,ve,ze,Fe,ye){if(ye===!0)de*=Fe,ve*=Fe,ze*=Fe;if(Q.set(de,ve,ze,Fe),ce.equals(Q)===!1)e.clearColor(de,ve,ze,Fe),ce.copy(Q)},reset:function(){N=!1,Z=null,ce.set(-1,0,0,0)}}}function i(){let N=!1,Q=!1,Z=null,ce=null,de=null;return{setReversed:function(ve){if(Q!==ve){let ze=t.get("EXT_clip_control");if(ve)ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT);else ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);Q=ve;let Fe=de;de=null,this.setClear(Fe)}},getReversed:function(){return Q},setTest:function(ve){if(ve)ge(e.DEPTH_TEST);else Ze(e.DEPTH_TEST)},setMask:function(ve){if(Z!==ve&&!N)e.depthMask(ve),Z=ve},setFunc:function(ve){if(Q)ve=vu[ve];if(ce!==ve){switch(ve){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ce=ve}},setLocked:function(ve){N=ve},setClear:function(ve){if(de!==ve){if(de=ve,Q)ve=1-ve;e.clearDepth(ve)}},reset:function(){N=!1,Z=null,ce=null,de=null,Q=!1}}}function s(){let N=!1,Q=null,Z=null,ce=null,de=null,ve=null,ze=null,Fe=null,ye=null;return{setTest:function(ke){if(!N)if(ke)ge(e.STENCIL_TEST);else Ze(e.STENCIL_TEST)},setMask:function(ke){if(Q!==ke&&!N)e.stencilMask(ke),Q=ke},setFunc:function(ke,$e,Me){if(Z!==ke||ce!==$e||de!==Me)e.stencilFunc(ke,$e,Me),Z=ke,ce=$e,de=Me},setOp:function(ke,$e,Me){if(ve!==ke||ze!==$e||Fe!==Me)e.stencilOp(ke,$e,Me),ve=ke,ze=$e,Fe=Me},setLocked:function(ke){N=ke},setClear:function(ke){if(ye!==ke)e.clearStencil(ke),ye=ke},reset:function(){N=!1,Q=null,Z=null,ce=null,de=null,ve=null,ze=null,Fe=null,ye=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],v=null,g=!1,x=null,S=null,M=null,_=null,E=null,R=null,y=null,b=new Ne(0,0,0),A=0,L=!1,I=null,U=null,B=null,D=null,H=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ne=0,X=e.getParameter(e.VERSION);if(X.indexOf("WebGL")!==-1)ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=ne>=1;else if(X.indexOf("OpenGL ES")!==-1)ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=ne>=2;let J=null,se={},Se=e.getParameter(e.SCISSOR_BOX),j=e.getParameter(e.VIEWPORT),oe=new Rt().fromArray(Se),we=new Rt().fromArray(j);function Re(N,Q,Z,ce){let de=new Uint8Array(4),ve=e.createTexture();e.bindTexture(N,ve),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ze=0;ze<Z;ze++)if(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)e.texImage3D(Q,0,e.RGBA,1,1,ce,0,e.RGBA,e.UNSIGNED_BYTE,de);else e.texImage2D(Q+ze,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,de);return ve}let Ce={};Ce[e.TEXTURE_2D]=Re(e.TEXTURE_2D,e.TEXTURE_2D,1),Ce[e.TEXTURE_CUBE_MAP]=Re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[e.TEXTURE_2D_ARRAY]=Re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ce[e.TEXTURE_3D]=Re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(e.DEPTH_TEST),o.setFunc(3),be(!1),Oe(1),ge(e.CULL_FACE),he(0);function ge(N){if(h[N]!==!0)e.enable(N),h[N]=!0}function Ze(N){if(h[N]!==!1)e.disable(N),h[N]=!1}function Je(N,Q){if(d[N]!==Q){if(e.bindFramebuffer(N,Q),d[N]=Q,N===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=Q;if(N===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=Q;return!0}return!1}function Be(N,Q){let Z=m,ce=!1;if(N){if(Z=p.get(Q),Z===void 0)Z=[],p.set(Q,Z);let de=N.textures;if(Z.length!==de.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let ve=0,ze=de.length;ve<ze;ve++)Z[ve]=e.COLOR_ATTACHMENT0+ve;Z.length=de.length,ce=!0}}else if(Z[0]!==e.BACK)Z[0]=e.BACK,ce=!0;if(ce)e.drawBuffers(Z)}function tt(N){if(v!==N)return e.useProgram(N),v=N,!0;return!1}let te={[100]:e.FUNC_ADD,[101]:e.FUNC_SUBTRACT,[102]:e.FUNC_REVERSE_SUBTRACT};te[103]=e.MIN,te[104]=e.MAX;let ae={[200]:e.ZERO,[201]:e.ONE,[202]:e.SRC_COLOR,[204]:e.SRC_ALPHA,[210]:e.SRC_ALPHA_SATURATE,[208]:e.DST_COLOR,[206]:e.DST_ALPHA,[203]:e.ONE_MINUS_SRC_COLOR,[205]:e.ONE_MINUS_SRC_ALPHA,[209]:e.ONE_MINUS_DST_COLOR,[207]:e.ONE_MINUS_DST_ALPHA,[211]:e.CONSTANT_COLOR,[212]:e.ONE_MINUS_CONSTANT_COLOR,[213]:e.CONSTANT_ALPHA,[214]:e.ONE_MINUS_CONSTANT_ALPHA};function he(N,Q,Z,ce,de,ve,ze,Fe,ye,ke){if(N===0){if(g===!0)Ze(e.BLEND),g=!1;return}if(g===!1)ge(e.BLEND),g=!0;if(N!==5){if(N!==x||ke!==L){if(S!==100||E!==100)e.blendEquation(e.FUNC_ADD),S=100,E=100;if(ke)switch(N){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ve("WebGLState: Invalid blending: ",N);break}else switch(N){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",N);break}M=null,_=null,R=null,y=null,b.set(0,0,0),A=0,x=N,L=ke}return}if(de=de||Q,ve=ve||Z,ze=ze||ce,Q!==S||de!==E)e.blendEquationSeparate(te[Q],te[de]),S=Q,E=de;if(Z!==M||ce!==_||ve!==R||ze!==y)e.blendFuncSeparate(ae[Z],ae[ce],ae[ve],ae[ze]),M=Z,_=ce,R=ve,y=ze;if(Fe.equals(b)===!1||ye!==A)e.blendColor(Fe.r,Fe.g,Fe.b,ye),b.copy(Fe),A=ye;x=N,L=!1}function Ee(N,Q){N.side===2?Ze(e.CULL_FACE):ge(e.CULL_FACE);let Z=N.side===1;if(Q)Z=!Z;be(Z),N.blending===1&&N.transparent===!1?he(0):he(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ce=N.stencilWrite;if(a.setTest(ce),ce)a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);Ke(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ge(e.SAMPLE_ALPHA_TO_COVERAGE):Ze(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(N){if(I!==N){if(N)e.frontFace(e.CW);else e.frontFace(e.CCW);I=N}}function Oe(N){if(N!==0){if(ge(e.CULL_FACE),N!==U)if(N===1)e.cullFace(e.BACK);else if(N===2)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ze(e.CULL_FACE);U=N}function De(N){if(N!==B){if(z)e.lineWidth(N);B=N}}function Ke(N,Q,Z){if(N){if(ge(e.POLYGON_OFFSET_FILL),D!==Q||H!==Z){if(D=Q,H=Z,o.getReversed())Q=-Q,Z=-Z;e.polygonOffset(Q,Z)}}else Ze(e.POLYGON_OFFSET_FILL)}function je(N){if(N)ge(e.SCISSOR_TEST);else Ze(e.SCISSOR_TEST)}function ht(N){if(N===void 0)N=e.TEXTURE0+Y-1;if(J!==N)e.activeTexture(N),J=N}function O(N,Q,Z){if(Z===void 0)if(J===null)Z=e.TEXTURE0+Y-1;else Z=J;let ce=se[Z];if(ce===void 0)ce={type:void 0,texture:void 0},se[Z]=ce;if(ce.type!==N||ce.texture!==Q){if(J!==Z)e.activeTexture(Z),J=Z;e.bindTexture(N,Q||Ce[N]),ce.type=N,ce.texture=Q}}function Tt(){let N=se[J];if(N!==void 0&&N.type!==void 0)e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function Xe(){try{e.compressedTexImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Mt(){try{e.compressedTexImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function fe(){try{e.texSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function ut(){try{e.texSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Ue(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Ge(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function Ct(){try{e.texStorage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function C(){try{e.texStorage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function T(){try{e.texImage2D(...arguments)}catch(N){Ve("WebGLState:",N)}}function k(){try{e.texImage3D(...arguments)}catch(N){Ve("WebGLState:",N)}}function re(N){if(u[N]!==void 0)return u[N];else return e.getParameter(N)}function ee(N,Q){if(u[N]!==Q)e.pixelStorei(N,Q),u[N]=Q}function le(N){if(oe.equals(N)===!1)e.scissor(N.x,N.y,N.z,N.w),oe.copy(N)}function ue(N){if(we.equals(N)===!1)e.viewport(N.x,N.y,N.z,N.w),we.copy(N)}function q(N,Q){let Z=c.get(Q);if(Z===void 0)Z=new WeakMap,c.set(Q,Z);let ce=Z.get(N);if(ce===void 0)ce=e.getUniformBlockIndex(Q,N.name),e.uniformBlockBinding(Q,ce,ce),Z.set(N,ce)}function K(N,Q,Z){let de=c.get(Q).get(N);if(l[de]!==Z)e.bindBufferBase(e.UNIFORM_BUFFER,de,Z),l[de]=Z}function pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,se={},d={},l={},p=new WeakMap,m=[],v=null,g=!1,x=null,S=null,M=null,_=null,E=null,R=null,y=null,b=new Ne(0,0,0),A=0,L=!1,I=null,U=null,B=null,D=null,H=null,oe.set(0,0,e.canvas.width,e.canvas.height),we.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Ze,bindFramebuffer:Je,drawBuffers:Be,useProgram:tt,setBlending:he,setMaterial:Ee,setFlipSided:be,setCullFace:Oe,setLineWidth:De,setPolygonOffset:Ke,setScissorTest:je,activeTexture:ht,bindTexture:O,unbindTexture:Tt,compressedTexImage2D:Xe,compressedTexImage3D:Mt,texImage2D:T,texImage3D:k,pixelStorei:ee,getParameter:re,updateUBOMapping:q,uniformBlockBinding:K,texStorage2D:Ct,texStorage3D:C,texSubImage2D:fe,texSubImage3D:ut,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ge,scissor:le,viewport:ue,reset:pe}}function _g(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,v=new FinalizationRegistry((C)=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function x(C,T){return g?new OffscreenCanvas(C,T):kr("canvas")}function S(C,T,k){let re=1,ee=Ct(C);if(ee.width>k||ee.height>k)re=k/Math.max(ee.width,ee.height);if(re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let le=Math.floor(re*ee.width),ue=Math.floor(re*ee.height);if(d===void 0)d=x(le,ue);let q=T?x(le,ue):d;return q.width=le,q.height=ue,q.getContext("2d").drawImage(C,0,0,le,ue),He("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+ue+")."),q}else{if("data"in C)He("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+").");return C}return C}function M(C){return C.generateMipmaps}function _(C){e.generateMipmap(C)}function E(C){if(C.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function R(C,T,k,re,ee,le=!1){if(C!==null){if(e[C]!==void 0)return e[C];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;if(re){if(ue=t.get("EXT_texture_norm16"),!ue)He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let q=T;if(T===e.RED){if(k===e.FLOAT)q=e.R32F;if(k===e.HALF_FLOAT)q=e.R16F;if(k===e.UNSIGNED_BYTE)q=e.R8;if(k===e.UNSIGNED_SHORT&&ue)q=ue.R16_EXT;if(k===e.SHORT&&ue)q=ue.R16_SNORM_EXT}if(T===e.RED_INTEGER){if(k===e.UNSIGNED_BYTE)q=e.R8UI;if(k===e.UNSIGNED_SHORT)q=e.R16UI;if(k===e.UNSIGNED_INT)q=e.R32UI;if(k===e.BYTE)q=e.R8I;if(k===e.SHORT)q=e.R16I;if(k===e.INT)q=e.R32I}if(T===e.RG){if(k===e.FLOAT)q=e.RG32F;if(k===e.HALF_FLOAT)q=e.RG16F;if(k===e.UNSIGNED_BYTE)q=e.RG8;if(k===e.UNSIGNED_SHORT&&ue)q=ue.RG16_EXT;if(k===e.SHORT&&ue)q=ue.RG16_SNORM_EXT}if(T===e.RG_INTEGER){if(k===e.UNSIGNED_BYTE)q=e.RG8UI;if(k===e.UNSIGNED_SHORT)q=e.RG16UI;if(k===e.UNSIGNED_INT)q=e.RG32UI;if(k===e.BYTE)q=e.RG8I;if(k===e.SHORT)q=e.RG16I;if(k===e.INT)q=e.RG32I}if(T===e.RGB_INTEGER){if(k===e.UNSIGNED_BYTE)q=e.RGB8UI;if(k===e.UNSIGNED_SHORT)q=e.RGB16UI;if(k===e.UNSIGNED_INT)q=e.RGB32UI;if(k===e.BYTE)q=e.RGB8I;if(k===e.SHORT)q=e.RGB16I;if(k===e.INT)q=e.RGB32I}if(T===e.RGBA_INTEGER){if(k===e.UNSIGNED_BYTE)q=e.RGBA8UI;if(k===e.UNSIGNED_SHORT)q=e.RGBA16UI;if(k===e.UNSIGNED_INT)q=e.RGBA32UI;if(k===e.BYTE)q=e.RGBA8I;if(k===e.SHORT)q=e.RGBA16I;if(k===e.INT)q=e.RGBA32I}if(T===e.RGB){if(k===e.UNSIGNED_SHORT&&ue)q=ue.RGB16_EXT;if(k===e.SHORT&&ue)q=ue.RGB16_SNORM_EXT;if(k===e.UNSIGNED_INT_5_9_9_9_REV)q=e.RGB9_E5;if(k===e.UNSIGNED_INT_10F_11F_11F_REV)q=e.R11F_G11F_B10F}if(T===e.RGBA){let K=le?"linear":ot.getTransfer(ee);if(k===e.FLOAT)q=e.RGBA32F;if(k===e.HALF_FLOAT)q=e.RGBA16F;if(k===e.UNSIGNED_BYTE)q=K==="srgb"?e.SRGB8_ALPHA8:e.RGBA8;if(k===e.UNSIGNED_SHORT&&ue)q=ue.RGBA16_EXT;if(k===e.SHORT&&ue)q=ue.RGBA16_SNORM_EXT;if(k===e.UNSIGNED_SHORT_4_4_4_4)q=e.RGBA4;if(k===e.UNSIGNED_SHORT_5_5_5_1)q=e.RGB5_A1}if(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)t.get("EXT_color_buffer_float");return q}function y(C,T){let k;if(C){if(T===null||T===1014||T===1020)k=e.DEPTH24_STENCIL8;else if(T===1015)k=e.DEPTH32F_STENCIL8;else if(T===1012)k=e.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(T===null||T===1014||T===1020)k=e.DEPTH_COMPONENT24;else if(T===1015)k=e.DEPTH_COMPONENT32F;else if(T===1012)k=e.DEPTH_COMPONENT16;return k}function b(C,T){if(M(C)===!0||C.isFramebufferTexture&&C.minFilter!==1003&&C.minFilter!==1006)return Math.log2(Math.max(T.width,T.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return T.mipmaps.length;else return 1}function A(C){let T=new WeakRef(C);i.get(C).__ref=T,m.add(T),v.register(C,T,T)}function L(C){let T=i.get(C).__ref;if(T===void 0)return;m.delete(T),v.unregister(T)}function I(C){B(C.target)}function U(C){D(C.target)}function B(C){if(C.removeEventListener("dispose",I),L(C),Y(C),C.isVideoTexture)h.delete(C);if(C.isHTMLTexture)u.delete(C)}function D(C){C.removeEventListener("dispose",U),L(C),ne(C)}function H(){for(let C of m){let T=C.deref();if(T===void 0)continue;if(T.isRenderTarget===!0)D(T);else B(T)}m.clear(),u.clear()}function Y(C){let T=i.get(C);if(T.__webglInit===void 0)return;let k=C.source,re=p.get(k);if(re){let ee=re[T.__cacheKey];if(ee.usedTimes--,ee.usedTimes===0)z(C);if(Object.keys(re).length===0)p.delete(k)}i.remove(C)}function z(C){let T=i.get(C);e.deleteTexture(T.__webglTexture);let k=C.source,re=p.get(k);delete re[T.__cacheKey],o.memory.textures--}function ne(C){let T=i.get(C);if(T.__depthDisposeCallback)T.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C)B(k);if(C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let le=0;le<T.__webglFramebuffer[ee].length;le++)e.deleteFramebuffer(T.__webglFramebuffer[ee][le]);else e.deleteFramebuffer(T.__webglFramebuffer[ee]);if(T.__webglDepthbuffer)e.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)e.deleteFramebuffer(T.__webglFramebuffer[ee]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer)e.deleteRenderbuffer(T.__webglDepthbuffer);if(T.__webglMultisampledFramebuffer)e.deleteFramebuffer(T.__webglMultisampledFramebuffer);if(T.__webglColorRenderbuffer){for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)if(T.__webglColorRenderbuffer[ee])e.deleteRenderbuffer(T.__webglColorRenderbuffer[ee])}if(T.__webglDepthRenderbuffer)e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let re=C.textures;for(let ee=0,le=re.length;ee<le;ee++){let ue=i.get(re[ee]);if(ue.__webglTexture)e.deleteTexture(ue.__webglTexture),o.memory.textures--;i.remove(re[ee])}i.remove(C)}let X=0;function J(){X=0}function se(){return X}function Se(C){X=C}function j(){let C=X;if(C>=s.maxTextures)He("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures);return X+=1,C}function oe(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function we(C,T){let k=i.get(C);if(C.isVideoTexture)Ue(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let re=C.image;if(re===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(k,C,T);return}}else if(C.isExternalTexture)k.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+T)}function Re(C,T){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Ee(k,C,T);return}else if(C.isExternalTexture)k.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+T)}function Ce(C,T){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){Ee(k,C,T);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+T)}function ge(C,T){let k=i.get(C);if(C.version>0&&k.__version!==C.version){be(k,C,T);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+T)}let Ze={[1000]:e.REPEAT,[1001]:e.CLAMP_TO_EDGE,[1002]:e.MIRRORED_REPEAT},Je={[1003]:e.NEAREST,[1004]:e.NEAREST_MIPMAP_NEAREST,[1005]:e.NEAREST_MIPMAP_LINEAR,[1006]:e.LINEAR,[1007]:e.LINEAR_MIPMAP_NEAREST,[1008]:e.LINEAR_MIPMAP_LINEAR},Be={[512]:e.NEVER,[519]:e.ALWAYS,[513]:e.LESS,[515]:e.LEQUAL,[514]:e.EQUAL,[518]:e.GEQUAL,[516]:e.GREATER,[517]:e.NOTEQUAL};function tt(C,T){if(T.type===1015&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===1006||T.magFilter===1007||T.magFilter===1005||T.magFilter===1008||T.minFilter===1006||T.minFilter===1007||T.minFilter===1005||T.minFilter===1008))He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(C,e.TEXTURE_WRAP_S,Ze[T.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,Ze[T.wrapT]),C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texParameteri(C,e.TEXTURE_WRAP_R,Ze[T.wrapR]);if(e.texParameteri(C,e.TEXTURE_MAG_FILTER,Je[T.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Je[T.minFilter]),T.compareFunction)e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Be[T.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===1003)return;if(T.minFilter!==1005&&T.minFilter!==1008)return;if(T.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function te(C,T){let k=!1;if(C.__webglInit===void 0)C.__webglInit=!0,T.addEventListener("dispose",I),A(T);let re=T.source,ee=p.get(re);if(ee===void 0)ee={},p.set(re,ee);let le=oe(T);if(le!==C.__cacheKey){if(ee[le]===void 0)ee[le]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,k=!0;ee[le].usedTimes++;let ue=ee[C.__cacheKey];if(ue!==void 0){if(ee[C.__cacheKey].usedTimes--,ue.usedTimes===0)z(T)}C.__cacheKey=le,C.__webglTexture=ee[le].texture}return k}function ae(C,T,k){return Math.floor(Math.floor(C/k)/T)}function he(C,T,k,re){let le=C.updateRanges;if(le.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,k,re,T.data);else{le.sort((N,Q)=>N.start-Q.start);let ue=0;for(let N=1;N<le.length;N++){let Q=le[ue],Z=le[N],ce=Q.start+Q.count,de=ae(Z.start,T.width,4),ve=ae(Q.start,T.width,4);if(Z.start<=ce+1&&de===ve&&ae(Z.start+Z.count-1,T.width,4)===de)Q.count=Math.max(Q.count,Z.start+Z.count-Q.start);else++ue,le[ue]=Z}le.length=ue+1;let q=n.getParameter(e.UNPACK_ROW_LENGTH),K=n.getParameter(e.UNPACK_SKIP_PIXELS),pe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let N=0,Q=le.length;N<Q;N++){let Z=le[N],ce=Math.floor(Z.start/4),de=Math.ceil(Z.count/4),ve=ce%T.width,ze=Math.floor(ce/T.width),Fe=de,ye=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(e.UNPACK_SKIP_ROWS,ze),n.texSubImage2D(e.TEXTURE_2D,0,ve,ze,Fe,1,k,re,T.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,q),n.pixelStorei(e.UNPACK_SKIP_PIXELS,K),n.pixelStorei(e.UNPACK_SKIP_ROWS,pe)}}function Ee(C,T,k){let re=e.TEXTURE_2D;if(T.isDataArrayTexture||T.isCompressedArrayTexture)re=e.TEXTURE_2D_ARRAY;if(T.isData3DTexture)re=e.TEXTURE_3D;let ee=te(C,T),le=T.source;n.bindTexture(re,C.__webglTexture,e.TEXTURE0+k);let ue=i.get(le);if(le.version!==ue.__version||ee===!0){if(n.activeTexture(e.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ye=ot.getPrimaries(ot.workingColorSpace),ke=T.colorSpace===""?null:ot.getPrimaries(T.colorSpace),$e=T.colorSpace===""||ye===ke?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}n.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let K=S(T.image,!1,s.maxTextureSize);K=Ge(T,K);let pe=r.convert(T.format,T.colorSpace),N=r.convert(T.type),Q=R(T.internalFormat,pe,N,T.normalized,T.colorSpace,T.isVideoTexture);tt(re,T);let Z,ce=T.mipmaps,de=T.isVideoTexture!==!0,ve=ue.__version===void 0||ee===!0,ze=le.dataReady,Fe=b(T,K);if(T.isDepthTexture){if(Q=y(T.format===1027,T.type),ve)if(de)n.texStorage2D(e.TEXTURE_2D,1,Q,K.width,K.height);else n.texImage2D(e.TEXTURE_2D,0,Q,K.width,K.height,0,pe,N,null)}else if(T.isDataTexture)if(ce.length>0){if(de&&ve)n.texStorage2D(e.TEXTURE_2D,Fe,Q,ce[0].width,ce[0].height);for(let ye=0,ke=ce.length;ye<ke;ye++)if(Z=ce[ye],de){if(ze)n.texSubImage2D(e.TEXTURE_2D,ye,0,0,Z.width,Z.height,pe,N,Z.data)}else n.texImage2D(e.TEXTURE_2D,ye,Q,Z.width,Z.height,0,pe,N,Z.data);T.generateMipmaps=!1}else if(de){if(ve)n.texStorage2D(e.TEXTURE_2D,Fe,Q,K.width,K.height);if(ze)he(T,K,pe,N)}else n.texImage2D(e.TEXTURE_2D,0,Q,K.width,K.height,0,pe,N,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){if(de&&ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,Q,ce[0].width,ce[0].height,K.depth);for(let ye=0,ke=ce.length;ye<ke;ye++)if(Z=ce[ye],T.format!==1023)if(pe!==null)if(de){if(ze)if(T.layerUpdates.size>0){let $e=Wl(Z.width,Z.height,T.format,T.type);for(let Me of T.layerUpdates){let xt=Z.data.subarray(Me*$e/Z.data.BYTES_PER_ELEMENT,(Me+1)*$e/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,Me,Z.width,Z.height,1,pe,xt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,0,Z.width,Z.height,K.depth,pe,Z.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ye,Q,Z.width,Z.height,K.depth,0,Z.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(de){if(ze)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,0,Z.width,Z.height,K.depth,pe,N,Z.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ye,Q,Z.width,Z.height,K.depth,0,pe,N,Z.data);if(T.layerUpdates.size>0)T.clearLayerUpdates()}else{if(de&&ve)n.texStorage2D(e.TEXTURE_2D,Fe,Q,ce[0].width,ce[0].height);for(let ye=0,ke=ce.length;ye<ke;ye++)if(Z=ce[ye],T.format!==1023)if(pe!==null)if(de){if(ze)n.compressedTexSubImage2D(e.TEXTURE_2D,ye,0,0,Z.width,Z.height,pe,Z.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ye,Q,Z.width,Z.height,0,Z.data);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(de){if(ze)n.texSubImage2D(e.TEXTURE_2D,ye,0,0,Z.width,Z.height,pe,N,Z.data)}else n.texImage2D(e.TEXTURE_2D,ye,Q,Z.width,Z.height,0,pe,N,Z.data)}else if(T.isDataArrayTexture)if(de){if(ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,Q,K.width,K.height,K.depth);if(ze)if(T.layerUpdates.size>0){let ye=Wl(K.width,K.height,T.format,T.type);for(let ke of T.layerUpdates){let $e=K.data.subarray(ke*ye/K.data.BYTES_PER_ELEMENT,(ke+1)*ye/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ke,K.width,K.height,1,pe,N,$e)}T.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,pe,N,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,pe,N,K.data);else if(T.isData3DTexture)if(de){if(ve)n.texStorage3D(e.TEXTURE_3D,Fe,Q,K.width,K.height,K.depth);if(ze)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,pe,N,K.data)}else n.texImage3D(e.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,pe,N,K.data);else if(T.isFramebufferTexture){if(ve)if(de)n.texStorage2D(e.TEXTURE_2D,Fe,Q,K.width,K.height);else{let ye=K.width,ke=K.height;for(let $e=0;$e<Fe;$e++)n.texImage2D(e.TEXTURE_2D,$e,Q,ye,ke,0,pe,N,null),ye>>=1,ke>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in e){let ye=e.canvas;if(!ye.hasAttribute("layoutsubtree"))ye.setAttribute("layoutsubtree","true");if(K.parentNode!==ye){ye.appendChild(K),u.add(T),ye.onpaint=(ke)=>{let $e=ke.changedElements;for(let Me of u)if($e.includes(Me.image))Me.needsUpdate=!0},ye.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,K);else{let{RGBA:$e,RGBA:Me,UNSIGNED_BYTE:xt}=e;e.texElementImage2D(e.TEXTURE_2D,0,$e,Me,xt,K)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ce.length>0){if(de&&ve){let ye=Ct(ce[0]);n.texStorage2D(e.TEXTURE_2D,Fe,Q,ye.width,ye.height)}for(let ye=0,ke=ce.length;ye<ke;ye++)if(Z=ce[ye],de){if(ze)n.texSubImage2D(e.TEXTURE_2D,ye,0,0,pe,N,Z)}else n.texImage2D(e.TEXTURE_2D,ye,Q,pe,N,Z);T.generateMipmaps=!1}else if(de){if(ve){let ye=Ct(K);n.texStorage2D(e.TEXTURE_2D,Fe,Q,ye.width,ye.height)}if(ze)n.texSubImage2D(e.TEXTURE_2D,0,0,0,pe,N,K)}else n.texImage2D(e.TEXTURE_2D,0,Q,pe,N,K);if(M(T)&&T.mipmapsAutoUpdate===!0)_(re);if(ue.__version=le.version,T.onUpdate)T.onUpdate(T)}C.__version=T.version}function be(C,T,k){if(T.image.length!==6)return;let re=te(C,T),ee=T.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+k);let le=i.get(ee);if(ee.version!==le.__version||re===!0){n.activeTexture(e.TEXTURE0+k);let ue=ot.getPrimaries(ot.workingColorSpace),q=T.colorSpace===""?null:ot.getPrimaries(T.colorSpace),K=T.colorSpace===""||ue===q?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let pe=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,Q=[];for(let Me=0;Me<6;Me++){if(!pe&&!N)Q[Me]=S(T.image[Me],!0,s.maxCubemapSize);else Q[Me]=N?T.image[Me].image:T.image[Me];Q[Me]=Ge(T,Q[Me])}let Z=Q[0],ce=r.convert(T.format,T.colorSpace),de=r.convert(T.type),ve=R(T.internalFormat,ce,de,T.normalized,T.colorSpace),ze=T.isVideoTexture!==!0,Fe=le.__version===void 0||re===!0,ye=ee.dataReady,ke=b(T,Z);tt(e.TEXTURE_CUBE_MAP,T);let $e;if(T.isDepthTexture){if(ve=y(T.format===1027,T.type),Fe)if(ze)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ve,Z.width,Z.height);else for(let Me=0;Me<6;Me++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,Z.width,Z.height,0,ce,de,null)}else if(pe){if(ze&&Fe)n.texStorage2D(e.TEXTURE_CUBE_MAP,ke,ve,Z.width,Z.height);for(let Me=0;Me<6;Me++){$e=Q[Me].mipmaps;for(let xt=0;xt<$e.length;xt++){let Ot=$e[xt];if(T.format!==1023)if(ce!==null)if(ze){if(ye)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt,0,0,Ot.width,Ot.height,ce,Ot.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt,ve,Ot.width,Ot.height,0,Ot.data);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(ze){if(ye)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt,0,0,Ot.width,Ot.height,ce,de,Ot.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt,ve,Ot.width,Ot.height,0,ce,de,Ot.data)}}}else{if($e=T.mipmaps,ze&&Fe){if($e.length>0)ke++;let Me=Ct(Q[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,ke,ve,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(N){if(ze){if(ye)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Q[Me].width,Q[Me].height,ce,de,Q[Me].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,Q[Me].width,Q[Me].height,0,ce,de,Q[Me].data);for(let xt=0;xt<$e.length;xt++){let Gn=$e[xt].image[Me].image;if(ze){if(ye)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt+1,0,0,Gn.width,Gn.height,ce,de,Gn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt+1,ve,Gn.width,Gn.height,0,ce,de,Gn.data)}}else{if(ze){if(ye)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ce,de,Q[Me])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,ce,de,Q[Me]);for(let xt=0;xt<$e.length;xt++){let Ot=$e[xt];if(ze){if(ye)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt+1,0,0,ce,de,Ot.image[Me])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,xt+1,ve,ce,de,Ot.image[Me])}}}if(M(T)&&T.mipmapsAutoUpdate===!0)_(e.TEXTURE_CUBE_MAP);if(le.__version=ee.version,T.onUpdate)T.onUpdate(T)}C.__version=T.version}function Oe(C,T,k,re,ee,le){let ue=r.convert(k.format,k.colorSpace),q=r.convert(k.type),K=R(k.internalFormat,ue,q,k.normalized,k.colorSpace),pe=i.get(T),N=i.get(k);if(N.__renderTarget=T,!pe.__hasExternalTextures){let Q=Math.max(1,T.width>>le),Z=Math.max(1,T.height>>le);if(ee===e.TEXTURE_3D||ee===e.TEXTURE_2D_ARRAY)n.texImage3D(ee,le,K,Q,Z,T.depth,0,ue,q,null);else n.texImage2D(ee,le,K,Q,Z,0,ue,q,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,C),ut(T))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,ee,N.__webglTexture,0,fe(T));else if(ee===e.TEXTURE_2D||ee>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,re,ee,N.__webglTexture,le);n.bindFramebuffer(e.FRAMEBUFFER,null)}function De(C,T,k){if(e.bindRenderbuffer(e.RENDERBUFFER,C),T.depthBuffer){let re=T.depthTexture,ee=re&&re.isDepthTexture?re.type:null,le=y(T.stencilBuffer,ee),ue=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ut(T))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(T),le,T.width,T.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(T),le,T.width,T.height);else e.renderbufferStorage(e.RENDERBUFFER,le,T.width,T.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,C)}else{let re=T.textures;for(let ee=0;ee<re.length;ee++){let le=re[ee],ue=r.convert(le.format,le.colorSpace),q=r.convert(le.type),K=R(le.internalFormat,ue,q,le.normalized,le.colorSpace);if(ut(T))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(T),K,T.width,T.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(T),K,T.width,T.height);else e.renderbufferStorage(e.RENDERBUFFER,K,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ke(C,T,k){let re=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(T.depthTexture);ee.__renderTarget=T;let le=re?T.depthTexture.image[0]:T.depthTexture.image;if(!ee.__webglTexture||le.width!==T.width||le.height!==T.height)le.width=T.width,le.height=T.height,T.depthTexture.needsUpdate=!0;if(re)ge(T.depthTexture,0);else we(T.depthTexture,0);let ue=ee.__webglTexture,q=fe(T),K=re?e.TEXTURE_CUBE_MAP_POSITIVE_X+k:e.TEXTURE_2D,pe=T.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===1026)if(ut(T))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,pe,K,ue,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,pe,K,ue,0);else if(T.depthTexture.format===1027)if(ut(T))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,pe,K,ue,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,pe,K,ue,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(C){let T=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(T.__depthDisposeCallback)T.__depthDisposeCallback();if(re){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,re.removeEventListener("dispose",ee)};re.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=re}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let re=0;re<6;re++)Ke(T.__webglFramebuffer[re],C,re);else if(C.texture.mipmaps.length>0)Ke(T.__webglFramebuffer[0],C,0);else Ke(T.__webglFramebuffer,C,0);else if(k){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]===void 0)T.__webglDepthbuffer[re]=e.createRenderbuffer(),De(T.__webglDepthbuffer[re],C,!1);else{let ee=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,le)}}else{if(C.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer);if(T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),De(T.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,ee,e.RENDERBUFFER,le)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ht(C,T,k){let re=i.get(C);if(T!==void 0)Oe(re.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(k!==void 0)je(C)}function O(C){let T=C.texture,k=i.get(C),re=i.get(T);C.addEventListener("dispose",U),A(C);let ee=C.textures,le=C.isWebGLCubeRenderTarget===!0,ue=ee.length>1;if(!ue){if(re.__webglTexture===void 0)re.__webglTexture=e.createTexture();re.__version=T.version,o.memory.textures++}if(le){k.__webglFramebuffer=[];for(let q=0;q<6;q++)if(T.mipmaps.length>0){k.__webglFramebuffer[q]=[];for(let K=0;K<T.mipmaps.length;K++)k.__webglFramebuffer[q][K]=e.createFramebuffer()}else k.__webglFramebuffer[q]=e.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let q=0;q<T.mipmaps.length;q++)k.__webglFramebuffer[q]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(ue)for(let q=0,K=ee.length;q<K;q++){let pe=i.get(ee[q]);if(pe.__webglTexture===void 0)pe.__webglTexture=e.createTexture(),o.memory.textures++}if(C.samples>0&&ut(C)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<ee.length;q++){let K=ee[q];k.__webglColorRenderbuffer[q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let pe=r.convert(K.format,K.colorSpace),N=r.convert(K.type),Q=R(K.internalFormat,pe,N,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),Z=fe(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Z,Q,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+q,e.RENDERBUFFER,k.__webglColorRenderbuffer[q])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer)k.__webglDepthRenderbuffer=e.createRenderbuffer(),De(k.__webglDepthRenderbuffer,C,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(le){n.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),tt(e.TEXTURE_CUBE_MAP,T);for(let q=0;q<6;q++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Oe(k.__webglFramebuffer[q][K],C,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else Oe(k.__webglFramebuffer[q],C,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);if(M(T))_(e.TEXTURE_CUBE_MAP);else if(T.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);n.unbindTexture()}else if(ue){for(let q=0,K=ee.length;q<K;q++){let pe=ee[q],N=i.get(pe),Q=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)Q=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Q,N.__webglTexture),tt(Q,pe),Oe(k.__webglFramebuffer,C,pe,e.COLOR_ATTACHMENT0+q,Q,0),M(pe))_(Q)}n.unbindTexture()}else{let q=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)q=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(q,re.__webglTexture),tt(q,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Oe(k.__webglFramebuffer[K],C,T,e.COLOR_ATTACHMENT0,q,K);else Oe(k.__webglFramebuffer,C,T,e.COLOR_ATTACHMENT0,q,0);if(M(T))_(q);else if(T.mipmaps.length>0)e.texParameteri(q,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);n.unbindTexture()}if(C.depthBuffer)je(C)}function Tt(C){let T=C.textures;for(let k=0,re=T.length;k<re;k++){let ee=T[k];if(M(ee)&&ee.mipmapsAutoUpdate===!0){let le=E(C),ue=i.get(ee).__webglTexture;n.bindTexture(le,ue),_(le),n.unbindTexture()}}}let Xe=[];function Mt(C){if(C.samples>0){if(ut(C)===!1){let{textures:T,width:k,height:re}=C,ee=e.COLOR_BUFFER_BIT,le=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=i.get(C),q=T.length>1;if(q)for(let pe=0;pe<T.length;pe++)n.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(C.resolveDepthBuffer){if(C.depthBuffer)ee|=e.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)ee|=e.STENCIL_BUFFER_BIT}if(q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ue.__webglColorRenderbuffer[pe]);let N=i.get(T[pe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0)}if(e.blitFramebuffer(0,0,k,re,0,0,k,re,ee,e.NEAREST),l===!0){if(Xe.length=0,Xe.push(e.COLOR_ATTACHMENT0+pe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)Xe.push(le);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Xe)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),q)for(let pe=0;pe<T.length;pe++){n.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.RENDERBUFFER,ue.__webglColorRenderbuffer[pe]);let N=i.get(T[pe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+pe,e.TEXTURE_2D,N,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function fe(C){return Math.min(s.maxSamples,C.samples)}function ut(C){let T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ue(C){let T=o.render.frame;if(h.get(C)!==T)h.set(C,T),C.update()}function Ge(C,T){let{colorSpace:k,format:re,type:ee}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return T;if(k!=="srgb-linear"&&k!=="")if(ot.getTransfer(k)==="srgb"){if(re!==1023||ee!==1009)He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Ve("WebGLTextures: Unsupported texture color space:",k);return T}function Ct(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)c.width=C.displayWidth,c.height=C.displayHeight;else c.width=C.width,c.height=C.height;return c}this.allocateTextureUnit=j,this.resetTextureUnits=J,this.getTextureUnits=se,this.setTextureUnits=Se,this.setTexture2D=we,this.setTexture2DArray=Re,this.setTexture3D=Ce,this.setTextureCube=ge,this.rebindTextures=ht,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=ut,this.dispose=H}function yg(e,t){function n(i,s=""){let r,o=ot.getTransfer(s);if(i===1009)return e.UNSIGNED_BYTE;if(i===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return e.BYTE;if(i===1011)return e.SHORT;if(i===1012)return e.UNSIGNED_SHORT;if(i===1013)return e.INT;if(i===1014)return e.UNSIGNED_INT;if(i===1015)return e.FLOAT;if(i===1016)return e.HALF_FLOAT;if(i===1021)return e.ALPHA;if(i===1022)return e.RGB;if(i===1023)return e.RGBA;if(i===1026)return e.DEPTH_COMPONENT;if(i===1027)return e.DEPTH_STENCIL;if(i===1028)return e.RED;if(i===1029)return e.RED_INTEGER;if(i===1030)return e.RG;if(i===1031)return e.RG_INTEGER;if(i===1033)return e.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(o==="srgb")if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===36196||i===37492)return o==="srgb"?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===37496)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return r.COMPRESSED_R11_EAC;if(i===37489)return r.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return r.COMPRESSED_RG11_EAC;if(i===37491)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===37808)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===36492)return o==="srgb"?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===1020)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sg=`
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

}`;class wh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new da(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new pt({vertexShader:Mg,fragmentShader:Sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new as(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ah extends di{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,u=null,d=null,p=null,m=typeof XRWebGLBinding<"u",v=new wh,g={},x=t.getContextAttributes(),S=null,M=null,_=[],E=[],R=new ie,y=null,b=null,A=new on;A.viewport=new Rt;let L=new on;L.viewport=new Rt;let I=[A,L],U=new ch,B=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let oe=_[j];if(oe===void 0)oe=new zr,_[j]=oe;return oe.getTargetRaySpace()},this.getControllerGrip=function(j){let oe=_[j];if(oe===void 0)oe=new zr,_[j]=oe;return oe.getGripSpace()},this.getHand=function(j){let oe=_[j];if(oe===void 0)oe=new zr,_[j]=oe;return oe.getHandSpace()};function H(j){let oe=E.indexOf(j.inputSource);if(oe===-1)return;let we=_[oe];if(we!==void 0)we.update(j.inputSource,j.frame,l||r),we.dispatchEvent({type:j.type,data:j.inputSource})}function Y(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",z);for(let j=0;j<_.length;j++){let oe=E[j];if(oe===null)continue;E[j]=null,_[j].disconnect(oe)}B=null,D=null,v.reset();for(let j in g)delete g[j];if(e.setRenderTarget(S),d=null,u=null,h=null,i=null,M=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(R.width,R.height,!1),b!==null){let j=b.camera;j.fov=b.fov,j.zoom=b.zoom,j.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(s=j,n.isPresenting===!0)He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(o=j,n.isPresenting===!0)He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&m)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",z),x.xrCompatible!==!0)await t.makeXRCompatible();if(y=e.getPixelRatio(),e.getSize(R),!(m&&("createProjectionLayer"in XRWebGLBinding.prototype))){let we={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,we),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new St(d.framebufferWidth,d.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we=null,Re=null,Ce=null;if(x.depth)Ce=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=x.stencil?1027:1026,Re=x.stencil?1020:1014;let ge={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(ge),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new St(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new Kn(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),Se.setContext(i),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(j){for(let oe=0;oe<j.removed.length;oe++){let we=j.removed[oe],Re=E.indexOf(we);if(Re>=0)E[Re]=null,_[Re].disconnect(we)}for(let oe=0;oe<j.added.length;oe++){let we=j.added[oe],Re=E.indexOf(we);if(Re===-1){for(let ge=0;ge<_.length;ge++)if(ge>=E.length){E.push(we),Re=ge;break}else if(E[ge]===null){E[ge]=we,Re=ge;break}if(Re===-1)break}let Ce=_[Re];if(Ce)Ce.connect(we)}}function ne(j,oe){if(oe===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(oe.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let{near:oe,far:we}=j;if(v.texture!==null){if(v.depthNear>0)oe=v.depthNear;if(v.depthFar>0)we=v.depthFar}if(U.near=L.near=A.near=oe,U.far=L.far=A.far=we,B!==U.near||D!==U.far)i.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,D=U.far;U.layers.mask=j.layers.mask|6,A.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let Re=j.parent,Ce=U.cameras;ne(U,Re);for(let ge=0;ge<Ce.length;ge++)ne(Ce[ge],Re);if(U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),b===null&&j.isPerspectiveCamera)b={camera:j,fov:j.fov,zoom:j.zoom};X(j,U,Re)};function X(j,oe,we){if(we===null)j.matrix.copy(oe.matrixWorld);else j.matrix.copy(we.matrixWorld),j.matrix.invert(),j.matrix.multiply(oe.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=Os*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return U},this.getFoveation=function(){if(u===null&&d===null)return;return a},this.setFoveation=function(j){if(a=j,u!==null)u.fixedFoveation=j;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=j},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(U)},this.getCameraTexture=function(j){return g[j]};let J=null;function se(j,oe){if(c=oe.getViewerPose(l||r),p=oe,c!==null){let we=c.views;if(d!==null)e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M);let Re=!1;if(we.length!==U.cameras.length)U.cameras.length=0,Re=!0;for(let Je=0;Je<we.length;Je++){let Be=we[Je],tt=null;if(d!==null)tt=d.getViewport(Be);else{let ae=h.getViewSubImage(u,Be);if(tt=ae.viewport,Je===0)e.setRenderTargetTextures(M,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(M)}let te=I[Je];if(te===void 0)te=new on,te.layers.enable(Je),te.viewport=new Rt,I[Je]=te;if(te.matrix.fromArray(Be.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Be.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(tt.x,tt.y,tt.width,tt.height),Je===0)U.matrix.copy(te.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale);if(Re===!0)U.cameras.push(te)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let Je=h.getDepthInformation(we[0]);if(Je&&Je.isValid&&Je.texture)v.init(Je,i.renderState)}if(Ce&&Ce.includes("camera-access")&&m){e.state.unbindTexture(),h=n.getBinding();for(let Je=0;Je<we.length;Je++){let Be=we[Je].camera;if(Be){let tt=g[Be];if(!tt)tt=new da,g[Be]=tt;let te=h.getCameraImage(Be);tt.sourceTexture=te}}}}for(let we=0;we<_.length;we++){let Re=E[we],Ce=_[we];if(Re!==null&&Ce!==void 0)Ce.update(Re,oe,l||r)}if(J)J(j,oe);if(oe.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:oe});p=null}let Se=new uh;Se.setAnimationLoop(se),this.setAnimationLoop=function(j){J=j},this.dispose=function(){}}}var bg=new Qe,Rh=new Ye;Rh.set(-1,0,0,0,1,0,0,0,1);function Tg(e,t){function n(g,x){if(g.matrixAutoUpdate===!0)g.updateMatrix();x.value.copy(g.matrix)}function i(g,x){if(x.color.getRGB(g.fogColor.value,Yc(e)),x.isFog)g.fogNear.value=x.near,g.fogFar.value=x.far;else if(x.isFogExp2)g.fogDensity.value=x.density}function s(g,x,S,M,_){if(x.isNodeMaterial)x.uniformsNeedUpdate=!1;else if(x.isMeshBasicMaterial)r(g,x);else if(x.isMeshLambertMaterial){if(r(g,x),x.envMap)g.envMapIntensity.value=x.envMapIntensity}else if(x.isMeshToonMaterial)r(g,x),u(g,x);else if(x.isMeshPhongMaterial){if(r(g,x),h(g,x),x.envMap)g.envMapIntensity.value=x.envMapIntensity}else if(x.isMeshStandardMaterial){if(r(g,x),d(g,x),x.isMeshPhysicalMaterial)p(g,x,_)}else if(x.isMeshMatcapMaterial)r(g,x),m(g,x);else if(x.isMeshDepthMaterial)r(g,x);else if(x.isMeshDistanceMaterial)r(g,x),v(g,x);else if(x.isMeshNormalMaterial)r(g,x);else if(x.isLineBasicMaterial){if(o(g,x),x.isLineDashedMaterial)a(g,x)}else if(x.isPointsMaterial)l(g,x,S,M);else if(x.isSpriteMaterial)c(g,x);else if(x.isShadowMaterial)g.color.value.copy(x.color),g.opacity.value=x.opacity;else if(x.isShaderMaterial)x.uniformsNeedUpdate=!1}function r(g,x){if(g.opacity.value=x.opacity,x.color)g.diffuse.value.copy(x.color);if(x.emissive)g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity);if(x.map)g.map.value=x.map,n(x.map,g.mapTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,n(x.alphaMap,g.alphaMapTransform);if(x.bumpMap){if(g.bumpMap.value=x.bumpMap,n(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===1)g.bumpScale.value*=-1}if(x.normalMap){if(g.normalMap.value=x.normalMap,n(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===1)g.normalScale.value.negate()}if(x.displacementMap)g.displacementMap.value=x.displacementMap,n(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias;if(x.emissiveMap)g.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,g.emissiveMapTransform);if(x.specularMap)g.specularMap.value=x.specularMap,n(x.specularMap,g.specularMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest;let S=t.get(x),{envMap:M,envMapRotation:_}=S;if(M){if(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(Rh);g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio}if(x.lightMap)g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,g.lightMapTransform);if(x.aoMap)g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,g.aoMapTransform)}function o(g,x){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map)g.map.value=x.map,n(x.map,g.mapTransform)}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,S,M){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*S,g.scale.value=M*0.5,x.map)g.map.value=x.map,n(x.map,g.uvTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,n(x.alphaMap,g.alphaMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest}function c(g,x){if(g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map)g.map.value=x.map,n(x.map,g.mapTransform);if(x.alphaMap)g.alphaMap.value=x.alphaMap,n(x.alphaMap,g.alphaMapTransform);if(x.alphaTest>0)g.alphaTest.value=x.alphaTest}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,0.0001)}function u(g,x){if(x.gradientMap)g.gradientMap.value=x.gradientMap}function d(g,x){if(g.metalness.value=x.metalness,x.metalnessMap)g.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=x.roughness,x.roughnessMap)g.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,g.roughnessMapTransform);if(x.envMap)g.envMapIntensity.value=x.envMapIntensity}function p(g,x,S){if(g.ior.value=x.ior,x.diffuseRoughness>0){if(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap)g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,n(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(x.sheen>0){if(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap)g.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,g.sheenColorMapTransform);if(x.sheenRoughnessMap)g.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(x.clearcoat>0){if(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap)g.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,g.clearcoatMapTransform);if(x.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(x.clearcoatNormalMap){if(g.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===1)g.clearcoatNormalScale.value.negate()}}if(x.dispersion>0)g.dispersion.value=x.dispersion;if(x.retroreflectivity>0)g.retroreflectivity.value=x.retroreflectivity;if(x.iridescence>0){if(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap)g.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,g.iridescenceMapTransform);if(x.iridescenceThicknessMap)g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(x.transmission>0){if(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),x.transmissionMap)g.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=x.thickness,x.thicknessMap)g.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)}if(x.anisotropy>0){if(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap)g.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap)g.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,g.specularColorMapTransform);if(x.specularIntensityMap)g.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,g.specularIntensityMapTransform)}function m(g,x){if(x.matcap)g.matcap.value=x.matcap}function v(g,x){let S=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Eg(e,t,n,i){let s={},r={};function o(S,M){let _=M.program;i.uniformBlockBinding(S,_,s[S.id])}function a(S,M){let _=s[S.id];if(_===void 0)m(S),_=l(S),s[S.id]=_,S.addEventListener("dispose",g);let E=M.program;i.updateUBOMapping(S,E);let R=t.render.frame;if(r[S.id]!==R)c(S),r[S.id]=R}function l(S){let M=e.createBuffer(),{__size:_,usage:E}=S;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,_,E),e.bindBuffer(e.UNIFORM_BUFFER,null),M}function c(S){let M=s[S.id],{uniforms:_,__cache:E}=S;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let R=0,y=_.length;R<y;R++){let b=_[R];if(Array.isArray(b))for(let A=0,L=b.length;A<L;A++)h(b[A],R,A,E);else h(b,R,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(S,M,_,E){if(d(S,M,_,E)===!0){let{__offset:R,value:y}=S;if(Array.isArray(y)){let b=0;for(let A=0;A<y.length;A++){let L=y[A],I=v(L,!0);u(L,S.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,R,S.__data)}}function u(S,M,_){if(typeof S==="number"||typeof S==="boolean")M[_]=S;else if(S.isMatrix3)M[_]=S.elements[0],M[_+1]=S.elements[1],M[_+2]=S.elements[2],M[_+3]=0,M[_+4]=S.elements[3],M[_+5]=S.elements[4],M[_+6]=S.elements[5],M[_+7]=0,M[_+8]=S.elements[6],M[_+9]=S.elements[7],M[_+10]=S.elements[8],M[_+11]=0;else if(ArrayBuffer.isView(S))M.set(S.subarray(0,M.length-_),_);else S.toArray(M,_)}function d(S,M,_,E){let R=S.value,y=M+"_"+_;if(Array.isArray(R)){if(E[y]===void 0)E[y]=[];let b=E[y],A=!1;for(let L=0;L<R.length;L++)if(p(R[L],b,L)===!0)A=!0;return A}return p(R,E,y)}function p(S,M,_){if(M[_]===void 0){if(typeof S==="number"||typeof S==="boolean")M[_]=S;else if(ArrayBuffer.isView(S))M[_]=S.slice();else M[_]=S.clone();return!0}else{let E=M[_];if(typeof S==="number"||typeof S==="boolean"){if(E!==S)return M[_]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function m(S){let M=S.uniforms,_=0,E=16;for(let y=0,b=M.length;y<b;y++){let A=Array.isArray(M[y])?M[y]:[M[y]];for(let L=0,I=A.length;L<I;L++){let U=A[L],B=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(M[y])||Array.isArray(U.value),H=_;for(let z=0,ne=B.length;z<ne;z++){let X=B[z],J=v(X,D),se=_%E,Se=se%J.boundary,j=se+Se;if(_+=Se,j!==0&&E-j<J.storage)_+=E-j;if(z===0)H=_;_+=J.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((_-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let R=_%E;if(R>0)_+=E-R;return S.__size=_,S.__cache={},this}function v(S,M){let _={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")_.boundary=4,_.storage=4;else if(S.isVector2)_.boundary=8,_.storage=8;else if(S.isVector3||S.isColor)_.boundary=16,_.storage=12;else if(S.isVector4)_.boundary=16,_.storage=16;else if(S.isMatrix3)_.boundary=16,_.storage=48;else if(S.isMatrix4)_.boundary=16,_.storage=64;else if(S.isTexture)He("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))_.boundary=16,_.storage=S.byteLength;else He("WebGLRenderer: Unsupported uniform value type.",S);if(M===!0)_.boundary=16,_.storage=Math.ceil(_.storage/16)*16;return _}function g(S){let M=S.target;M.removeEventListener("dispose",g),e.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(let S in s)e.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:x}}var wg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ln=null;function Ag(){if(Ln===null)Ln=new Ai(wg,16,16,1030,1016),Ln.name="DFG_LUT",Ln.minFilter=1006,Ln.magFilter=1006,Ln.wrapS=1001,Ln.wrapT=1001,Ln.generateMipmaps=!1,Ln.needsUpdate=!0;return Ln}class Ca{constructor(e={}){let{canvas:t=gu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=1009}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let m=d,v=new Set([1033,1031,1029]),g=new Set([1009,1014,1012,1020,1017,1018]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},_=null,E=null,R=[],y=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,I=null,U=null,B=null,D=null;this._outputColorSpace="srgb";let H=0,Y=0,z=null,ne=-1,X=null,J=new Rt,se=new Rt,Se=null,j=new Ne(0),oe=0,{width:we,height:Re}=t,Ce=1,ge=null,Ze=null,Je=new Rt(0,0,we,Re),Be=new Rt(0,0,we,Re),tt=!1,te=new ts,ae=new la,he=!1,Ee=!1,be=new Qe,Oe=new P,De=new Rt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function ht(){return z===null?Ce:1}let O=n;function Tt(w,F){return t.getContext(w,F)}let Xe,Mt,fe,ut,Ue,Ge,Ct,C,T,k,re,ee,le,ue,q,K,pe,N,Q,Z,ce,de,ve;try{let w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine","three.js r187");if(t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",$e,!1),O===null){if(O=Tt("webgl2",w),O===null)if(Tt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(w){throw t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),Ve("WebGLRenderer: "+w.message),w}function ze(){if(Xe=new B0(O),Xe.init(),ce=new yg(O,Xe),Mt=new A0(O,Xe,e,ce),fe=new vg(O,Xe),Mt.reversedDepthBuffer&&u)fe.buffers.depth.setReversed(!0);U=O.createFramebuffer(),B=O.createFramebuffer(),D=O.createFramebuffer(),ut=new G0(O),Ue=new sg,Ge=new _g(O,Xe,fe,Ue,Mt,ce,ut),Ct=new O0(A),C=new Hd(O),de=new E0(O,C),T=new z0(O,C,ut,de),k=new W0(O,T,C,de,ut),N=new H0(O,Mt,Ge),q=new R0(Ue),re=new ig(A,Ct,Xe,Mt,de,q),ee=new Tg(A,Ue),le=new og,ue=new dg(Xe),pe=new T0(A,Ct,fe,k,p,a),K=new xg(A,k,Mt),ve=new Eg(O,ut,Mt,fe),Q=new w0(O,Xe,ut),Z=new k0(O,Xe,ut),ut.programs=re.programs,A.capabilities=Mt,A.extensions=Xe,A.properties=Ue,A.renderLists=le,A.shadowMap=K,A.state=fe,A.info=ut}if(m!==1009)b=new X0(m,t.width,t.height,o,i,s);let Fe=new Ah(A,O);this.xr=Fe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Xe.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=Xe.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(w){if(w===void 0)return;Ce=w,this.setSize(we,Re,!1)},this.getSize=function(w){return w.set(we,Re)},this.setSize=function(w,F,V=!0){if(Fe.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}if(we=w,Re=F,t.width=Math.floor(w*Ce),t.height=Math.floor(F*Ce),V===!0)t.style.width=w+"px",t.style.height=F+"px";if(b!==null)b.setSize(t.width,t.height);this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(we*Ce,Re*Ce).floor()},this.setDrawingBufferSize=function(w,F,V){we=w,Re=F,Ce=V,t.width=Math.floor(w*V),t.height=Math.floor(F*V),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(m===1009){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(J)},this.getViewport=function(w){return w.copy(Je)},this.setViewport=function(w,F,V,G){if(w.isVector4)Je.set(w.x,w.y,w.z,w.w);else Je.set(w,F,V,G);fe.viewport(J.copy(Je).multiplyScalar(ht()).round())},this.getScissor=function(w){return w.copy(Be)},this.setScissor=function(w,F,V,G){if(w.isVector4)Be.set(w.x,w.y,w.z,w.w);else Be.set(w,F,V,G);fe.scissor(se.copy(Be).multiplyScalar(ht()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(w){fe.setScissorTest(tt=w)},this.setOpaqueSort=function(w){ge=w},this.setTransparentSort=function(w){Ze=w},this.getClearColor=function(w){return w.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,V=!0){let G=0;if(w){let W=!1;if(z!==null){let xe=z.texture.format;W=v.has(xe)}if(W){let xe=z.texture.type,Ae=g.has(xe),me=pe.getClearColor(),Te=pe.getClearAlpha(),{r:Le,g:qe,b:lt}=me;if(Ae)x[0]=Le,x[1]=qe,x[2]=lt,x[3]=Te,O.clearBufferuiv(O.COLOR,0,x);else S[0]=Le,S[1]=qe,S[2]=lt,S[3]=Te,O.clearBufferiv(O.COLOR,0,S)}else G|=O.COLOR_BUFFER_BIT}if(F)G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(V)G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),pe.dispose(),le.dispose(),ue.dispose(),Ge.dispose(),Ue.dispose(),Ct.dispose(),k.dispose(),T.dispose(),de.dispose(),ve.dispose(),re.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",Qa),Fe.removeEventListener("sessionend",$a),xi.stop()};function ye(w){w.preventDefault(),cl("WebGLRenderer: Context Lost."),L=!0}function ke(){cl("WebGLRenderer: Context Restored."),L=!1;let w=ut.autoReset,F=K.enabled,V=K.autoUpdate,G=K.needsUpdate,W=K.type;ze(),ut.autoReset=w,K.enabled=F,K.autoUpdate=V,K.needsUpdate=G,K.type=W}function $e(w){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Me(w){let F=w.target;F.removeEventListener("dispose",Me),xt(F)}function xt(w){Ot(w),Ue.remove(w)}function Ot(w){let F=Ue.get(w).programs;if(F!==void 0){if(F.forEach(function(V){re.releaseProgram(V)}),w.isShaderMaterial)re.releaseShaderCache(w)}}this.renderBufferDirect=function(w,F,V,G,W,xe){if(F===null)F=Ke;let Ae=W.isMesh&&W.matrixWorld.determinantAffine()<0,me=uu(w,F,V,G,W);fe.setMaterial(G,Ae);let Te=V.index,Le=1;if(G.wireframe===!0){if(Te=T.getWireframeAttribute(V),Te===void 0)return;Le=2}let qe=V.drawRange,lt=V.attributes.position,Pe=qe.start*Le,ct=(qe.start+qe.count)*Le;if(xe!==null)Pe=Math.max(Pe,xe.start*Le),ct=Math.min(ct,(xe.start+xe.count)*Le);if(Te!==null)Pe=Math.max(Pe,0),ct=Math.min(ct,Te.count);else if(lt!==void 0&&lt!==null)Pe=Math.max(Pe,0),ct=Math.min(ct,lt.count);let It=ct-Pe;if(It<0||It===1/0)return;de.setup(W,G,me,V,Te);let yt,_t=Q;if(Te!==null)yt=C.get(Te),_t=Z,_t.setIndex(yt);if(W.isMesh)if(G.wireframe===!0)fe.setLineWidth(G.wireframeLinewidth*ht()),_t.setMode(O.LINES);else _t.setMode(O.TRIANGLES);else if(W.isLine){let Yt=G.linewidth;if(Yt===void 0)Yt=1;if(fe.setLineWidth(Yt*ht()),W.isLineSegments)_t.setMode(O.LINES);else if(W.isLineLoop)_t.setMode(O.LINE_LOOP);else _t.setMode(O.LINE_STRIP)}else if(W.isPoints)_t.setMode(O.POINTS);else if(W.isSprite)_t.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(!Xe.get("WEBGL_multi_draw")){let{_multiDrawStarts:Yt,_multiDrawCounts:Ie,_multiDrawCount:$t}=W,gt=Te?C.get(Te).bytesPerElement:1,vi=Ue.get(G).currentProgram.getUniforms();for(let Zt=0;Zt<$t;Zt++)vi.setValue(O,"_gl_DrawID",Zt),_t.render(Yt[Zt]/gt,Ie[Zt])}else _t.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)_t.renderInstances(Pe,It,W.count);else if(V.isInstancedBufferGeometry){let Yt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ie=Math.min(V.instanceCount,Yt);_t.renderInstances(Pe,It,Ie)}else _t.render(Pe,It)};function Gn(w,F,V,G){if(I!==null&&w.isNodeMaterial)I.setObject(G,w);if(he===!0)q.setState(w,V,!1);if(w.transparent===!0&&w.side===2&&w.forceSinglePass===!1)w.side=1,w.needsUpdate=!0,Ss(w,F,G),w.side=0,w.needsUpdate=!0,Ss(w,F,G),w.side=2;else Ss(w,F,G)}this.compile=function(w,F,V=null){if(V===null)V=w;if(I!==null)I.renderStart(w,F,V);if(E=ue.get(V),E.init(F),y.push(E),V.traverseVisible(function(W){if(W.isLight&&W.layers.test(F.layers)){if(E.pushLight(W),W.castShadow)E.pushShadow(W)}}),w!==V)w.traverseVisible(function(W){if(W.isLight&&W.layers.test(F.layers)){if(E.pushLight(W),W.castShadow)E.pushShadow(W)}});if(E.setupLights(),I!==null)I.updateLights(E.state.lightsArray);if(Ee=this.localClippingEnabled,he=q.init(this.clippingPlanes,Ee),he===!0)q.setGlobalState(this.clippingPlanes,F);if(I!==null)K.render(E.state.shadowsArray,V,F);let G=new Set;if(w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xe=W.material;if(xe)if(Array.isArray(xe))for(let Ae=0;Ae<xe.length;Ae++){let me=xe[Ae];Gn(me,V,F,W),G.add(me)}else Gn(xe,V,F,W),G.add(xe)}),E=y.pop(),I!==null)I.renderEnd();return G},this.compileAsync=function(w,F,V=null){let G=this.compile(w,F,V);return new Promise((W)=>{function xe(){if(G.forEach(function(Ae){let Te=Ue.get(Ae).currentProgram;if(Te===void 0||Te.isReady())G.delete(Ae)}),G.size===0){W(w);return}setTimeout(xe,10)}if(Xe.get("KHR_parallel_shader_compile")!==null)xe();else setTimeout(xe,10)})};let vo=null;function cu(w){if(vo)vo(w)}function Qa(){xi.stop()}function $a(){xi.start()}let xi=new uh;if(xi.setAnimationLoop(cu),typeof self<"u")xi.setContext(self);this.setAnimationLoop=function(w){vo=w,Fe.setAnimationLoop(w),w===null?xi.stop():xi.start()},Fe.addEventListener("sessionstart",Qa),Fe.addEventListener("sessionend",$a),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(I!==null)I.renderStart(w,F);let V=Fe.enabled===!0&&Fe.isPresenting===!0,G=b!==null&&(z===null||V)&&b.begin(A,z);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(F.parent===null&&F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();if(Fe.enabled===!0&&Fe.isPresenting===!0&&(b===null||b.isCompositing()===!1)){if(Fe.cameraAutoUpdate===!0)Fe.updateCamera(F);F=Fe.getCamera()}if(w.isScene===!0)w.onBeforeRender(A,w,F,z);if(E=ue.get(w,y.length),E.init(F),E.state.textureUnits=Ge.getTextureUnits(),y.push(E),be.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera)ae.setFromArrayCamera(F);else te.setFromProjectionMatrix(be,2000,F.reversedDepth);if(Ee=this.localClippingEnabled,he=q.init(this.clippingPlanes,Ee),_=le.get(w,R.length),_.init(),R.push(_),this.info.render.frame++,Fe.enabled===!0&&Fe.isPresenting===!0){let Ae=A.xr.getDepthSensingMesh();if(Ae!==null)_o(Ae,F,-1/0,A.sortObjects)}if(_o(w,F,0,A.sortObjects),_.finish(),I!==null)I.updateLights(E.state.lightsArray);if(A.sortObjects===!0)_.sort(ge,Ze);if(je=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,je)pe.addToRenderList(_,w);if(this.info.autoReset===!0)this.info.reset();if(he===!0)q.beginShadows();let W=E.state.shadowsArray;if(K.render(W,w,F),he===!0)q.endShadows();if((G&&b.hasRenderPass())===!1){let Ae=_.opaque,me=_.transmissive;if(E.setupLights(),F.isArrayCamera){let Te=F.cameras;if(me.length>0)for(let Le=0,qe=Te.length;Le<qe;Le++){let lt=Te[Le];tl(Ae,me,w,lt)}if(je)pe.render(w);for(let Le=0,qe=Te.length;Le<qe;Le++){let lt=Te[Le];el(_,w,lt,lt.viewport)}}else{if(me.length>0)tl(Ae,me,w,F);if(je)pe.render(w);el(_,w,F)}}if(z!==null&&Y===0)Ge.updateMultisampleRenderTarget(z),Ge.updateRenderTargetMipmap(z);if(G)b.end(A);if(w.isScene===!0)w.onAfterRender(A,w,F);if(de.resetDefaultState(),ne=-1,X=null,y.pop(),y.length>0){if(E=y[y.length-1],Ge.setTextureUnits(E.state.textureUnits),he===!0)q.setGlobalState(A.clippingPlanes,E.state.camera)}else E=null;if(R.pop(),R.length>0)_=R[R.length-1];else _=null;if(I!==null)I.renderEnd()};function _o(w,F,V,G){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(F)}else if(w.isLight){if(E.pushLight(w),w.castShadow)E.pushShadow(w)}else if(w.isSprite){let Ae=F.isArrayCamera?ae:te;if(!w.frustumCulled||w.intersectsFrustum(Ae)){if(G)De.setFromMatrixPosition(w.matrixWorld).applyMatrix4(be);let me=k.update(w),Te=w.material;if(Te.visible)_.push(w,me,Te,V,De.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Ae=F.isArrayCamera?ae:te;if(!w.frustumCulled||w.intersectsFrustum(Ae)){let me=k.update(w),Te=w.material;if(G){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();De.copy(w.boundingSphere.center)}else{if(me.boundingSphere===null)me.computeBoundingSphere();De.copy(me.boundingSphere.center)}De.applyMatrix4(w.matrixWorld).applyMatrix4(be)}if(Array.isArray(Te)){let Le=me.groups;for(let qe=0,lt=Le.length;qe<lt;qe++){let Pe=Le[qe],ct=Te[Pe.materialIndex];if(ct&&ct.visible)_.push(w,me,ct,V,De.z,Pe,F)}}else if(Te.visible)_.push(w,me,Te,V,De.z,null,F)}}}let xe=w.children;for(let Ae=0,me=xe.length;Ae<me;Ae++)_o(xe[Ae],F,V,G)}function el(w,F,V,G){let{opaque:W,transmissive:xe,transparent:Ae}=w;if(E.setupLightsView(V),he===!0)q.setGlobalState(A.clippingPlanes,V);if(G)fe.viewport(J.copy(G));if(W.length>0)hr(W,F,V);if(xe.length>0)hr(xe,F,V);if(Ae.length>0)hr(Ae,F,V);fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function tl(w,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Pe=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new St(1,1,{generateMipmaps:!0,type:Pe?1016:1009,minFilter:1008,samples:Math.max(4,Mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let xe=E.state.transmissionRenderTarget[G.id],Ae=G.viewport||J;xe.setSize(Ae.z*A.transmissionResolutionScale,Ae.w*A.transmissionResolutionScale);let me=A.getRenderTarget(),Te=A.getActiveCubeFace(),Le=A.getActiveMipmapLevel();if(A.setRenderTarget(xe),A.getClearColor(j),oe=A.getClearAlpha(),oe<1)A.setClearColor(16777215,0.5);if(A.clear(),je)pe.render(V);let qe=A.toneMapping;A.toneMapping=0;let lt=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(E.setupLightsView(G),he===!0)q.setGlobalState(A.clippingPlanes,G);if(hr(w,V,G),Ge.updateMultisampleRenderTarget(xe),Ge.updateRenderTargetMipmap(xe),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let ct=0,It=F.length;ct<It;ct++){let yt=F[ct],{object:_t,geometry:Yt,material:Ie,group:$t}=yt;if(Ie.side===2&&_t.layers.test(G.layers)){let gt=Ie.side;Ie.side=1,Ie.needsUpdate=!0,nl(_t,V,G,Yt,Ie,$t),Ie.side=gt,Ie.needsUpdate=!0,Pe=!0}}if(Pe===!0)Ge.updateMultisampleRenderTarget(xe),Ge.updateRenderTargetMipmap(xe)}if(A.setRenderTarget(me,Te,Le),A.setClearColor(j,oe),lt!==void 0)G.viewport=lt;A.toneMapping=qe}function hr(w,F,V){let G=F.isScene===!0?F.overrideMaterial:null;for(let W=0,xe=w.length;W<xe;W++){let Ae=w[W],{object:me,geometry:Te,group:Le}=Ae,qe=Ae.material;if(qe.allowOverride===!0&&G!==null)qe=G;if(me.layers.test(V.layers))nl(me,F,V,Te,qe,Le)}}function nl(w,F,V,G,W,xe){if(I!==null&&W.isNodeMaterial)I.setObject(w,W);if(w.onBeforeRender(A,F,V,G,W,xe),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(A,F,V,G,w,xe),W.transparent===!0&&W.side===2&&W.forceSinglePass===!1)W.side=1,W.needsUpdate=!0,A.renderBufferDirect(V,F,G,W,w,xe),W.side=0,W.needsUpdate=!0,A.renderBufferDirect(V,F,G,W,w,xe),W.side=2;else A.renderBufferDirect(V,F,G,W,w,xe);w.onAfterRender(A,F,V,G,W,xe)}function il(w){let F=0;for(let V of w)if(V.texture!==null)F++;return F}function Ss(w,F,V){if(F.isScene!==!0)F=Ke;let G=Ue.get(w),W=E.state.lights,xe=E.state.shadowsArray,Ae=W.state.version,me=re.getParameters(w,W.state,xe,F,V,E.state.lightProbeGridArray),Te=re.getProgramCacheKey(me),Le=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let qe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(G.envMap=Ct.get(w.envMap||G.environment,qe),G.envMapRotation=G.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Le===void 0)w.addEventListener("dispose",Me),Le=new Map,G.programs=Le,G.programVariants=new Map;let lt=Le.get(Te);if(lt!==void 0){if(G.currentProgram===lt&&G.lightsStateVersion===Ae)return rl(w,me),lt}else{if(me.uniforms=re.getUniforms(w),I!==null&&w.isNodeMaterial)I.build(w,V,me);w.onBeforeCompile(me,A),lt=re.acquireProgram(me,Te),Le.set(Te,lt),G.uniforms=me.uniforms}let Pe=G.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Pe.clippingPlanes=q.uniform;if(rl(w,me),G.needsLights=fu(w),G.lightsStateVersion=Ae,G.needsLights)Pe.ambientLightColor.value=W.state.ambient,Pe.lightProbe.value=W.state.probe,Pe.sunLights.value=W.state.sun,Pe.sunLightShadows.value=W.state.sunShadow,Pe.directionalLights.value=W.state.directional,Pe.directionalLightShadows.value=W.state.directionalShadow,Pe.spotLights.value=W.state.spot,Pe.spotLightShadows.value=W.state.spotShadow,Pe.rectAreaLights.value=W.state.rectArea,Pe.ltc_1.value=W.state.rectAreaLTC1,Pe.ltc_2.value=W.state.rectAreaLTC2,Pe.pointLights.value=W.state.point,Pe.pointLightShadows.value=W.state.pointShadow,Pe.hemisphereLights.value=W.state.hemi,Pe.sunShadowMatrix.value=W.state.sunShadowMatrix,Pe.sunShadowCascade.value=W.state.sunShadowCascade,Pe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pe.spotLightMatrix.value=W.state.spotLightMatrix,Pe.spotLightMap.value=W.state.spotLightMap,Pe.pointShadowMatrix.value=W.state.pointShadowMatrix;return G.numLightProbeGrids=il(E.state.lightProbeGridArray),G.currentProgram=lt,G.uniformsList=null,lt}function hu(w,F,V,G,W){let xe=Ue.get(w),Ae=xe.currentProgram.id+","+G+","+W,me=xe.programVariants.get(Ae);if(me===void 0)me=Ss(w,F,V),xe.programVariants.set(Ae,me);else xe.currentProgram=me,xe.uniformsList=null,xe.outputColorSpace=G,xe.toneMapping=W;return me}function sl(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Fs.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function rl(w,F){let V=Ue.get(w);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function uu(w,F,V,G,W){if(F.isScene!==!0)F=Ke;Ge.resetTextureUnits();let xe=F.fog,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,me=z===null?A.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ot.workingColorSpace,Te=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Le=Ct.get(G.envMap||Ae,Te),qe=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,lt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pe=!!V.morphAttributes.position,ct=!!V.morphAttributes.normal,It=!!V.morphAttributes.color,yt=0;if(G.toneMapped){if(z===null||z.isXRRenderTarget===!0)yt=A.toneMapping}let _t=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Yt=_t!==void 0?_t.length:0,Ie=Ue.get(G),$t=E.state.lights;if(he===!0){if(Ee===!0||w!==X){let Et=w===X&&G.id===ne;q.setState(G,w,Et)}}let gt=!1,vi=!1;if(G.version===Ie.__version){if(Ie.needsLights&&Ie.lightsStateVersion!==$t.state.version)gt=!0;else if(W.isBatchedMesh&&Ie.batching===!1)gt=!0;else if(!W.isBatchedMesh&&Ie.batching===!0)gt=!0;else if(W.isBatchedMesh&&Ie.batchingColor===!0&&W._colorsTexture===null)gt=!0;else if(W.isBatchedMesh&&Ie.batchingColor===!1&&W._colorsTexture!==null)gt=!0;else if(W.isInstancedMesh&&Ie.instancing===!1)gt=!0;else if(!W.isInstancedMesh&&Ie.instancing===!0)gt=!0;else if(W.isSkinnedMesh&&Ie.skinning===!1)gt=!0;else if(!W.isSkinnedMesh&&Ie.skinning===!0)gt=!0;else if(W.isInstancedMesh&&Ie.instancingColor===!0&&W.instanceColor===null)gt=!0;else if(W.isInstancedMesh&&Ie.instancingColor===!1&&W.instanceColor!==null)gt=!0;else if(W.isInstancedMesh&&Ie.instancingMorph===!0&&W.morphTexture===null)gt=!0;else if(W.isInstancedMesh&&Ie.instancingMorph===!1&&W.morphTexture!==null)gt=!0;else if(Ie.envMap!==Le)gt=!0;else if(G.fog===!0&&Ie.fog!==xe)gt=!0;else if(Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==q.numPlanes||Ie.numIntersection!==q.numIntersection))gt=!0;else if(Ie.vertexAlphas!==qe)gt=!0;else if(Ie.vertexTangents!==lt)gt=!0;else if(Ie.morphTargets!==Pe)gt=!0;else if(Ie.morphNormals!==ct)gt=!0;else if(Ie.morphColors!==It)gt=!0;else if(Ie.morphTargetsCount!==Yt)gt=!0;else if(Ie.numLightProbeGrids!==il(E.state.lightProbeGridArray))gt=!0;else if(Ie.outputColorSpace!==me||Ie.toneMapping!==yt)vi=!0}else gt=!0,Ie.__version=G.version;let Zt=Ie.currentProgram;if(gt===!0||vi===!0){if(Zt=vi===!0?hu(G,F,W,me,yt):Ss(G,F,W),I&&G.isNodeMaterial)I.onUpdateProgram(G,Zt,Ie)}let ur=!1,oi=!1,_i=!1,ft=Zt.getUniforms(),Xt=Ie.uniforms;if(fe.useProgram(Zt.program))ur=!0,oi=!0,_i=!0;if(G.id!==ne)ne=G.id,oi=!0;if(ur||X!==w){if(fe.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();ft.setValue(O,"projectionMatrix",w.projectionMatrix),ft.setValue(O,"viewMatrix",w.matrixWorldInverse);let Bt=ft.map.cameraPosition;if(Bt!==void 0)Bt.setValue(O,Oe.setFromMatrixPosition(w.matrixWorld));if(Mt.logarithmicDepthBuffer)ft.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)ft.setValue(O,"isOrthographic",w.isOrthographicCamera===!0);if(X!==w)X=w,oi=!0,_i=!0}if(Ie.needsLights){if($t.state.sunShadowMap.length>0)ft.setValue(O,"sunShadowMap",$t.state.sunShadowMap,Ge);if($t.state.directionalShadowMap.length>0)ft.setValue(O,"directionalShadowMap",$t.state.directionalShadowMap,Ge);if($t.state.spotShadowMap.length>0)ft.setValue(O,"spotShadowMap",$t.state.spotShadowMap,Ge);if($t.state.pointShadowMap.length>0)ft.setValue(O,"pointShadowMap",$t.state.pointShadowMap,Ge)}if(W.isSkinnedMesh){ft.setOptional(O,W,"bindMatrix"),ft.setOptional(O,W,"bindMatrixInverse");let Et=W.skeleton;if(Et){if(Et.boneTexture===null)Et.computeBoneTexture();ft.setValue(O,"boneTexture",Et.boneTexture,Ge)}}if(W.isBatchedMesh){if(ft.setOptional(O,W,"batchingTexture"),ft.setValue(O,"batchingTexture",W._matricesTexture,Ge),ft.setOptional(O,W,"batchingIdTexture"),ft.setValue(O,"batchingIdTexture",W._indirectTexture,Ge),ft.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null)ft.setValue(O,"batchingColorTexture",W._colorsTexture,Ge)}let _n=V.morphAttributes;if(_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)N.update(W,V,Zt);if(oi||Ie.receiveShadow!==W.receiveShadow)Ie.receiveShadow=W.receiveShadow,ft.setValue(O,"receiveShadow",W.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null)Xt.envMapIntensity.value=F.environmentIntensity;if(Xt.dfgLUT!==void 0)Xt.dfgLUT.value=Ag();if(oi){if(ft.setValue(O,"toneMappingExposure",A.toneMappingExposure),Ie.needsLights)du(Xt,_i);if(xe&&G.fog===!0)ee.refreshFogUniforms(Xt,xe);if(ee.refreshMaterialUniforms(Xt,G,Ce,Re,E.state.transmissionRenderTarget[w.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Et=M,Bt=0;for(let Hn of E.state.lightProbeGridArray){if(Hn.texture===null)continue;Et.textures[Bt]=Hn.texture,Et.min[Bt]=Hn.boundingBox.min,Et.max[Bt]=Hn.boundingBox.max,Et.resolution[Bt]=Hn.resolution,Bt++}for(let Hn in Et)Et[Hn].length=Bt;Xt.probesSH.value=Et.textures,Xt.probesMin.value=Et.min,Xt.probesMax.value=Et.max,Xt.probesResolution.value=Et.resolution}Fs.upload(O,sl(Ie),Xt,Ge)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)Fs.upload(O,sl(Ie),Xt,Ge),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)ft.setValue(O,"center",W.center);if(ft.setValue(O,"modelViewMatrix",W.modelViewMatrix),ft.setValue(O,"normalMatrix",W.normalMatrix),ft.setValue(O,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Et=G.uniformsGroups;for(let Bt=0,Hn=Et.length;Bt<Hn;Bt++){let al=Et[Bt];ve.update(al,Zt),ve.bind(al,Zt)}}return Zt}function du(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function fu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(w,F,V){let G=Ue.get(w);if(G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;Ue.get(w.texture).__webglTexture=F,Ue.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let V=Ue.get(w);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,V=0){z=w,H=F,Y=V;let G=null,W=!1,xe=!1;if(w){let me=Ue.get(w);if(me.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(O.FRAMEBUFFER,me.__webglFramebuffer),J.copy(w.viewport),se.copy(w.scissor),Se=w.scissorTest,fe.viewport(J),fe.scissor(se),fe.setScissorTest(Se),ne=-1;return}else if(me.__webglFramebuffer===void 0)Ge.setupRenderTarget(w);else if(me.__hasExternalTextures)Ge.rebindTextures(w,Ue.get(w.texture).__webglTexture,Ue.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let qe=w.depthTexture;if(me.__boundDepthTexture!==qe){if(qe!==null&&Ue.has(qe)&&(w.width!==qe.image.width||w.height!==qe.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(w)}}let Te=w.texture;if(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)xe=!0;let Le=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(Le[F]))G=Le[F][V];else G=Le[F];W=!0}else if(w.samples>0&&Ge.useMultisampledRTT(w)===!1)G=Ue.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(Le))G=Le[V];else G=Le;J.copy(w.viewport),se.copy(w.scissor),Se=w.scissorTest}else J.copy(Je).multiplyScalar(Ce).floor(),se.copy(Be).multiplyScalar(Ce).floor(),Se=tt;if(V!==0)G=U;if(fe.bindFramebuffer(O.FRAMEBUFFER,G))fe.drawBuffers(w,G);if(fe.viewport(J),fe.scissor(se),fe.setScissorTest(Se),W){let me=Ue.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,me.__webglTexture,V)}else if(xe){let me=F;for(let Te=0;Te<w.textures.length;Te++){let Le=Ue.get(w.textures[Te]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Te,Le.__webglTexture,V,me)}}else if(w!==null&&V!==0){let me=Ue.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,me.__webglTexture,V)}ne=-1};function ol(w){let F=Ue.get(w);if(F.__readFormat!==w.format||F.__readType!==w.type)F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Mt.textureFormatReadable(w.format),F.__typeReadable=Mt.textureTypeReadable(w.type);return F}if(this.readRenderTargetPixels=function(w,F,V,G,W,xe,Ae,me=0){if(!(w&&w.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0){if(Te=Te[Ae],Array.isArray(Te))Te=Te[0]}if(Te){fe.bindFramebuffer(O.FRAMEBUFFER,Te);try{let Le=w.textures[me],{format:qe,type:lt}=Le;if(w.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+me);let Pe=ol(Le);if(Pe.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(F>=0&&F<=w.width-G&&(V>=0&&V<=w.height-W))O.readPixels(F,V,G,W,ce.convert(qe),ce.convert(lt),xe)}finally{let Le=z!==null?Ue.get(z).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(w,F,V,G,W,xe,Ae,me=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ue.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0){if(Te=Te[Ae],Array.isArray(Te))Te=Te[0]}if(Te)if(F>=0&&F<=w.width-G&&(V>=0&&V<=w.height-W)){fe.bindFramebuffer(O.FRAMEBUFFER,Te);let Le=w.textures[me],{format:qe,type:lt}=Le;if(w.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+me);let Pe=ol(Le);if(Pe.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ct),O.bufferData(O.PIXEL_PACK_BUFFER,xe.byteLength,O.STREAM_READ),O.readPixels(F,V,G,W,ce.convert(qe),ce.convert(lt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let It=z!==null?Ue.get(z).__webglFramebuffer:null;fe.bindFramebuffer(O.FRAMEBUFFER,It);let yt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await xu(O,yt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ct),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ct),O.deleteSync(yt),xe}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,V=0){let G=Math.pow(2,-V),W=Math.floor(w.image.width*G),xe=Math.floor(w.image.height*G),Ae=F!==null?F.x:0,me=F!==null?F.y:0;Ge.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,Ae,me,W,xe),fe.unbindTexture()},this.copyTextureToTexture=function(w,F,V=null,G=null,W=0,xe=0){let Ae,me,Te,Le,qe,lt,Pe,ct,It,yt=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(V!==null)Ae=V.max.x-V.min.x,me=V.max.y-V.min.y,Te=V.isBox3?V.max.z-V.min.z:1,Le=V.min.x,qe=V.min.y,lt=V.isBox3?V.min.z:0;else{let ft=Math.pow(2,-W);if(Ae=Math.floor(yt.width*ft),me=Math.floor(yt.height*ft),w.isDataArrayTexture)Te=yt.depth;else if(w.isData3DTexture)Te=Math.floor(yt.depth*ft);else Te=1;Le=0,qe=0,lt=0}if(G!==null)Pe=G.x,ct=G.y,It=G.z;else Pe=0,ct=0,It=0;let _t=ce.convert(F.format),Yt=ce.convert(F.type),Ie;if(F.isData3DTexture)Ge.setTexture3D(F,0),Ie=O.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)Ge.setTexture2DArray(F,0),Ie=O.TEXTURE_2D_ARRAY;else Ge.setTexture2D(F,0),Ie=O.TEXTURE_2D;fe.activeTexture(O.TEXTURE0),fe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),fe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),fe.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let $t=fe.getParameter(O.UNPACK_ROW_LENGTH),gt=fe.getParameter(O.UNPACK_IMAGE_HEIGHT),vi=fe.getParameter(O.UNPACK_SKIP_PIXELS),Zt=fe.getParameter(O.UNPACK_SKIP_ROWS),ur=fe.getParameter(O.UNPACK_SKIP_IMAGES);fe.pixelStorei(O.UNPACK_ROW_LENGTH,yt.width),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt.height),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,Le),fe.pixelStorei(O.UNPACK_SKIP_ROWS,qe),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,lt);let oi=w.isDataArrayTexture||w.isData3DTexture,_i=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let ft=Ue.get(w),Xt=Ue.get(F),_n=Ue.get(ft.__renderTarget),Et=Ue.get(Xt.__renderTarget);fe.bindFramebuffer(O.READ_FRAMEBUFFER,_n.__webglFramebuffer),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Bt=0;Bt<Te;Bt++){if(oi)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(w).__webglTexture,W,lt+Bt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(F).__webglTexture,xe,It+Bt);O.blitFramebuffer(Le,qe,Le+Ae,qe+me,Pe,ct,Pe+Ae,ct+me,O.DEPTH_BUFFER_BIT,O.NEAREST)}fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Ue.has(w)){let ft=Ue.get(w),Xt=Ue.get(F);fe.bindFramebuffer(O.READ_FRAMEBUFFER,B),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,D);for(let _n=0;_n<Te;_n++){if(oi)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ft.__webglTexture,W,lt+_n);else O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,W);if(_i)O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xt.__webglTexture,xe,It+_n);else O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xt.__webglTexture,xe);if(W!==0)O.blitFramebuffer(Le,qe,Le+Ae,qe+me,Pe,ct,Pe+Ae,ct+me,O.COLOR_BUFFER_BIT,O.NEAREST);else if(_i)O.copyTexSubImage3D(Ie,xe,Pe,ct,It+_n,Le,qe,Ae,me);else O.copyTexSubImage2D(Ie,xe,Pe,ct,Le,qe,Ae,me)}fe.bindFramebuffer(O.READ_FRAMEBUFFER,null),fe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(_i)if(w.isDataTexture||w.isData3DTexture)O.texSubImage3D(Ie,xe,Pe,ct,It,Ae,me,Te,_t,Yt,yt.data);else if(F.isCompressedArrayTexture)O.compressedTexSubImage3D(Ie,xe,Pe,ct,It,Ae,me,Te,_t,yt.data);else O.texSubImage3D(Ie,xe,Pe,ct,It,Ae,me,Te,_t,Yt,yt);else if(w.isDataTexture)O.texSubImage2D(O.TEXTURE_2D,xe,Pe,ct,Ae,me,_t,Yt,yt.data);else if(w.isCompressedTexture)O.compressedTexSubImage2D(O.TEXTURE_2D,xe,Pe,ct,yt.width,yt.height,_t,yt.data);else O.texSubImage2D(O.TEXTURE_2D,xe,Pe,ct,Ae,me,_t,Yt,yt);if(fe.pixelStorei(O.UNPACK_ROW_LENGTH,$t),fe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,gt),fe.pixelStorei(O.UNPACK_SKIP_PIXELS,vi),fe.pixelStorei(O.UNPACK_SKIP_ROWS,Zt),fe.pixelStorei(O.UNPACK_SKIP_IMAGES,ur),xe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0)O.generateMipmap(Ie);fe.unbindTexture()},this.initRenderTarget=function(w){if(Ue.get(w).__webglFramebuffer===void 0)Ge.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)Ge.setTextureCube(w,0);else if(w.isData3DTexture)Ge.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)Ge.setTexture2DArray(w,0);else Ge.setTexture2D(w,0);fe.unbindTexture()},this.resetState=function(){H=0,Y=0,z=null,fe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}class Pa extends Ws{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let e=new gn;e.deleteAttribute("uv");let t=new ti({side:Wr}),n=new ti,i=new qs(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new st(e,t);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new pi(e,n,6),o=new bt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new st(e,ds(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new st(e,ds(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new st(e,ds(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new st(e,ds(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let u=new st(e,ds(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,0.1),this.add(u);let d=new st(e,ds(100));d.position.set(0,20,0),d.scale.set(1,0.1,1),this.add(d)}dispose(){let e=new Set;this.traverse((t)=>{if(t.isMesh)e.add(t.geometry),e.add(t.material)});for(let t of e)t.dispose()}}function ds(e){return new ya({color:0,emissive:16777215,emissiveIntensity:e})}var Fn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class jt{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var Rg=new Ys(-1,1,1,-1,0,1);class Ch extends At{constructor(){super();this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}}var Cg=new Ch;class Pn{constructor(e){this._mesh=new st(Cg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Rg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ia extends jt{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof pt)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=Gt.clone(e.uniforms),this.material=new pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new Pn(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class lo extends jt{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;if(this.inverse)r=0,o=1;else r=1,o=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Da extends jt{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class La{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new St(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ia(Fn),this.copyPass.material.blending=En,this.timer=new wa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let o=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),a.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}if(lo!==void 0){if(r instanceof lo)n=!0;else if(r instanceof Da)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Na extends jt{constructor(e,t,n=null,i=null,s=null){super();this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ne}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,r;if(this.overrideMaterial!==null)r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha());if(this.clearAlpha!==null)s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)e.clearDepth();if(e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);if(e.render(this.scene,this.camera),this.clearColor!==null)e.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)e.setClearAlpha(s);if(this.overrideMaterial!==null)this.scene.overrideMaterial=r;e.autoClear=i}}var Js={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ie},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Qe},cameraProjectionMatrixInverse:{value:new Qe},cameraWorldMatrix:{value:new Qe},radius:{value:0.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new P(-1,-1,-1)},sceneBoxMax:{value:new P(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ks={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},co={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Ph(e=5){let t=Math.floor(e)%2===0?Math.floor(e)+1:Math.floor(e),n=Pg(t),i=n.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=n[o],l=2*Math.PI*a/i,c=new P(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*0.5+0.5)*255,s[o*4+1]=(c.y*0.5+0.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Ai(s,t,t);return r.wrapS=jn,r.wrapT=jn,r.needsUpdate=!0,r}function Pg(e){let t=Math.floor(e)%2===0?Math.floor(e)+1:Math.floor(e),n=t*t,i=Array(n).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=n;){if(s===-1&&r===t)r=t-2,s=0;else{if(r===t)r=0;if(s<0)s=t-1}if(i[s*t+r]!==0){r-=2,s++;continue}else i[s*t+r]=o++;r++,s--}return i}var js={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Ua(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ie},cameraProjectionMatrixInverse:{value:new Qe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Ua(e,t,n){let i=Ig(e,t,n),s="vec3[SAMPLES](";for(let r=0;r<e;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<e-1?",":")"}`}return s}function Ig(e,t,n){let i=[];for(let s=0;s<e;s++){let r=2*Math.PI*t*s/e,o=Math.pow(s/(e-1),n);i.push(new P(Math.cos(r),Math.sin(r),o))}return i}class Fa{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,i,s,r=0.5*(Math.sqrt(3)-1),o=(e+t)*r,a=Math.floor(e+o),l=Math.floor(t+o),c=(3-Math.sqrt(3))/6,h=(a+l)*c,u=a-h,d=l-h,p=e-u,m=t-d,v,g;if(p>m)v=1,g=0;else v=0,g=1;let x=p-v+c,S=m-g+c,M=p-1+2*c,_=m-1+2*c,E=a&255,R=l&255,y=this.perm[E+this.perm[R]]%12,b=this.perm[E+v+this.perm[R+g]]%12,A=this.perm[E+1+this.perm[R+1]]%12,L=0.5-p*p-m*m;if(L<0)n=0;else L*=L,n=L*L*this._dot(this.grad3[y],p,m);let I=0.5-x*x-S*S;if(I<0)i=0;else I*=I,i=I*I*this._dot(this.grad3[b],x,S);let U=0.5-M*M-_*_;if(U<0)s=0;else U*=U,s=U*U*this._dot(this.grad3[A],M,_);return 70*(n+i+s)}noise3d(e,t,n){let i,s,r,o,a=0.3333333333333333,l=(e+t+n)*0.3333333333333333,c=Math.floor(e+l),h=Math.floor(t+l),u=Math.floor(n+l),d=0.16666666666666666,p=(c+h+u)*0.16666666666666666,m=c-p,v=h-p,g=u-p,x=e-m,S=t-v,M=n-g,_,E,R,y,b,A;if(x>=S)if(S>=M)_=1,E=0,R=0,y=1,b=1,A=0;else if(x>=M)_=1,E=0,R=0,y=1,b=0,A=1;else _=0,E=0,R=1,y=1,b=0,A=1;else if(S<M)_=0,E=0,R=1,y=0,b=1,A=1;else if(x<M)_=0,E=1,R=0,y=0,b=1,A=1;else _=0,E=1,R=0,y=1,b=1,A=0;let L=x-_+0.16666666666666666,I=S-E+0.16666666666666666,U=M-R+0.16666666666666666,B=x-y+0.3333333333333333,D=S-b+0.3333333333333333,H=M-A+0.3333333333333333,Y=x-1+0.5,z=S-1+0.5,ne=M-1+0.5,X=c&255,J=h&255,se=u&255,Se=this.perm[X+this.perm[J+this.perm[se]]]%12,j=this.perm[X+_+this.perm[J+E+this.perm[se+R]]]%12,oe=this.perm[X+y+this.perm[J+b+this.perm[se+A]]]%12,we=this.perm[X+1+this.perm[J+1+this.perm[se+1]]]%12,Re=0.6-x*x-S*S-M*M;if(Re<0)i=0;else Re*=Re,i=Re*Re*this._dot3(this.grad3[Se],x,S,M);let Ce=0.6-L*L-I*I-U*U;if(Ce<0)s=0;else Ce*=Ce,s=Ce*Ce*this._dot3(this.grad3[j],L,I,U);let ge=0.6-B*B-D*D-H*H;if(ge<0)r=0;else ge*=ge,r=ge*ge*this._dot3(this.grad3[oe],B,D,H);let Ze=0.6-Y*Y-z*z-ne*ne;if(Ze<0)o=0;else Ze*=Ze,o=Ze*Ze*this._dot3(this.grad3[we],Y,z,ne);return 32*(i+s+r+o)}noise4d(e,t,n,i){let s=this.grad4,r=this.simplex,o=this.perm,a=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,c,h,u,d,p,m=(e+t+n+i)*a,v=Math.floor(e+m),g=Math.floor(t+m),x=Math.floor(n+m),S=Math.floor(i+m),M=(v+g+x+S)*l,_=v-M,E=g-M,R=x-M,y=S-M,b=e-_,A=t-E,L=n-R,I=i-y,U=b>A?32:0,B=b>L?16:0,D=A>L?8:0,H=b>I?4:0,Y=A>I?2:0,z=L>I?1:0,ne=U+B+D+H+Y+z,X=r[ne][0]>=3?1:0,J=r[ne][1]>=3?1:0,se=r[ne][2]>=3?1:0,Se=r[ne][3]>=3?1:0,j=r[ne][0]>=2?1:0,oe=r[ne][1]>=2?1:0,we=r[ne][2]>=2?1:0,Re=r[ne][3]>=2?1:0,Ce=r[ne][0]>=1?1:0,ge=r[ne][1]>=1?1:0,Ze=r[ne][2]>=1?1:0,Je=r[ne][3]>=1?1:0,Be=b-X+l,tt=A-J+l,te=L-se+l,ae=I-Se+l,he=b-j+2*l,Ee=A-oe+2*l,be=L-we+2*l,Oe=I-Re+2*l,De=b-Ce+3*l,Ke=A-ge+3*l,je=L-Ze+3*l,ht=I-Je+3*l,O=b-1+4*l,Tt=A-1+4*l,Xe=L-1+4*l,Mt=I-1+4*l,fe=v&255,ut=g&255,Ue=x&255,Ge=S&255,Ct=o[fe+o[ut+o[Ue+o[Ge]]]]%32,C=o[fe+X+o[ut+J+o[Ue+se+o[Ge+Se]]]]%32,T=o[fe+j+o[ut+oe+o[Ue+we+o[Ge+Re]]]]%32,k=o[fe+Ce+o[ut+ge+o[Ue+Ze+o[Ge+Je]]]]%32,re=o[fe+1+o[ut+1+o[Ue+1+o[Ge+1]]]]%32,ee=0.6-b*b-A*A-L*L-I*I;if(ee<0)c=0;else ee*=ee,c=ee*ee*this._dot4(s[Ct],b,A,L,I);let le=0.6-Be*Be-tt*tt-te*te-ae*ae;if(le<0)h=0;else le*=le,h=le*le*this._dot4(s[C],Be,tt,te,ae);let ue=0.6-he*he-Ee*Ee-be*be-Oe*Oe;if(ue<0)u=0;else ue*=ue,u=ue*ue*this._dot4(s[T],he,Ee,be,Oe);let q=0.6-De*De-Ke*Ke-je*je-ht*ht;if(q<0)d=0;else q*=q,d=q*q*this._dot4(s[k],De,Ke,je,ht);let K=0.6-O*O-Tt*Tt-Xe*Xe-Mt*Mt;if(K<0)p=0;else K*=K,p=K*K*this._dot4(s[re],O,Tt,Xe,Mt);return 27*(c+h+u+d+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}_dot4(e,t,n,i,s){return e[0]*t+e[1]*n+e[2]*i+e[3]*s}}class xn extends jt{constructor(e,t,n=512,i=512,s,r,o){super();if(this.width=n,this.height=i,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Ph(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new St(this.width,this.height,{type:an,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new pt({defines:Object.assign({},Js.defines),uniforms:Gt.clone(Js.uniforms),vertexShader:Js.vertexShader,fragmentShader:Js.fragmentShader,blending:En,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new _a,this.normalMaterial.blending=En,this.pdMaterial=new pt({defines:Object.assign({},js.defines),uniforms:Gt.clone(js.uniforms),vertexShader:js.vertexShader,fragmentShader:js.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new pt({defines:Object.assign({},Ks.defines),uniforms:Gt.clone(Ks.uniforms),vertexShader:Ks.vertexShader,fragmentShader:Ks.fragmentShader,blending:En}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new pt({uniforms:Gt.clone(Fn.uniforms),vertexShader:Fn.vertexShader,fragmentShader:Fn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Qo,blendDst:Hs,blendEquation:Gs,blendSrcAlpha:jo,blendDstAlpha:Hs,blendEquationAlpha:Gs}),this.blendMaterial=new pt({uniforms:Gt.clone(co.uniforms),vertexShader:co.vertexShader,fragmentShader:co.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:dc,blendSrc:Qo,blendDst:Hs,blendEquation:Gs,blendSrcAlpha:jo,blendDstAlpha:Hs,blendEquationAlpha:Gs}),this._fsQuad=new Pn(null),this._originalClearColor=new Ne,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),r!==void 0)this.updateGtaoMaterial(r);if(o!==void 0)this.updatePdMaterial(o)}setSize(e,t){if(this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget)this.normalRenderTarget.setSize(e,t);this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){if(this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget)this.normalRenderTarget.dispose();this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let i=new Kn;i.format=bc,i.type=Mc,this.normalRenderTarget=new St(this.width,this.height,{minFilter:rs,magFilter:rs,type:an,depthTexture:i})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){if(e)this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max);else this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0}updateGtaoMaterial(e){if(e.radius!==void 0)this.gtaoMaterial.uniforms.radius.value=e.radius;if(e.distanceExponent!==void 0)this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent;if(e.thickness!==void 0)this.gtaoMaterial.uniforms.thickness.value=e.thickness;if(e.distanceFallOff!==void 0)this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0;if(e.scale!==void 0)this.gtaoMaterial.uniforms.scale.value=e.scale;if(e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES)this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0;if(e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS)this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0}updatePdMaterial(e){let t=!1;if(e.lumaPhi!==void 0)this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi;if(e.depthPhi!==void 0)this.pdMaterial.uniforms.depthPhi.value=e.depthPhi;if(e.normalPhi!==void 0)this.pdMaterial.uniforms.normalPhi.value=e.normalPhi;if(e.radius!==void 0&&e.radius!==this.radius)this.pdMaterial.uniforms.radius.value=e.radius;if(e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent)this.pdRadiusExponent=e.radiusExponent,t=!0;if(e.rings!==void 0&&e.rings!==this.pdRings)this.pdRings=e.rings,t=!0;if(e.samples!==void 0&&e.samples!==this.pdSamples)this.pdSamples=e.samples,t=!0;if(t)this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Ua(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0}render(e,t,n){if(this._renderGBuffer)this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility();switch(this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case xn.OUTPUT.Off:break;case xn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=En,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case xn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=En,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case xn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=En,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case xn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case xn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=En,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case xn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=En,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,i,s){e.getClearColor(this._originalClearColor);let r=e.getClearAlpha(),o=e.autoClear;if(e.setRenderTarget(n),e.autoClear=!1,i!==void 0&&i!==null)e.setClearColor(i),e.setClearAlpha(s||0),e.clear();this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_renderOverride(e,t,n,i,s){e.getClearColor(this._originalClearColor);let r=e.getClearAlpha(),o=e.autoClear;if(e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,s=t.clearAlpha||s,i!==void 0&&i!==null)e.setClearColor(i),e.setClearAlpha(s||0),e.clear();this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){if((n.isPoints||n.isLine||n.isLine2)&&n.visible)n.visible=!1,t.push(n)})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Fa,n=e*e*4,i=new Uint8Array(n);for(let r=0;r<e;r++)for(let o=0;o<e;o++){let a=r,l=o;i[(r*e+o)*4]=(t.noise(a,l)*0.5+0.5)*255,i[(r*e+o)*4+1]=(t.noise(a+e,l)*0.5+0.5)*255,i[(r*e+o)*4+2]=(t.noise(a,l+e)*0.5+0.5)*255,i[(r*e+o)*4+3]=(t.noise(a+e,l+e)*0.5+0.5)*255}let s=new Ai(i,e,e,Sc,yc);return s.wrapS=jn,s.wrapT=jn,s.needsUpdate=!0,s}}xn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Ih={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ri extends jt{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new Ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new St(s,r,{type:an,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let h=new St(s,r,{type:an,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let u=new St(s,r,{type:an,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),r=Math.round(r/2)}let o=Ih;this.highPassUniforms=Gt.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new pt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ie(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gt.clone(Fn.uniforms),this.blendMaterial=new pt({uniforms:this.copyUniforms,vertexShader:Fn.vertexShader,fragmentShader:Fn.fragmentShader,premultipliedAlpha:!0,blending:Ei,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ne,this._oldClearAlpha=1,this._basic=new os,this._fsQuad=new Pn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ie(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[a].uniforms.direction.value=Ri.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[a]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=Ri.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[a]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[a];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let o=t[r],a=r+1<e?t[r+1]:0,l=o+a;i.push((r*o+(r+1)*a)/l),s.push(l)}return new pt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ie(0.5,0.5)},direction:{value:new ie(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new pt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Ri.BlurDirectionX=new ie(1,0);Ri.BlurDirectionY=new ie(0,1);var Qs={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Oa extends jt{constructor(){super();this.isOutputPass=!0,this.uniforms=Gt.clone(Qs.uniforms),this.material=new io({name:Qs.name,uniforms:this.uniforms,vertexShader:Qs.vertexShader,fragmentShader:Qs.fragmentShader}),this._fsQuad=new Pn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===wc)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===fc)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===pc)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===mc)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===Vr)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===xc)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===vc)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===gc)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var $s={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new ie(0.0009765625,0.001953125)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},er={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new ie(0.0009765625,0.001953125)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},ho={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new ie(0.0009765625,0.001953125)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};class Ba extends jt{constructor(){super();this._edgesRT=new St(1,1,{depthBuffer:!1,type:an}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new St(1,1,{depthBuffer:!1,type:an}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new Nt,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=Xr,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new Nt,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=rs,this._searchTexture.minFilter=rs,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Gt.clone($s.uniforms),this._materialEdges=new pt({defines:Object.assign({},$s.defines),uniforms:this._uniformsEdges,vertexShader:$s.vertexShader,fragmentShader:$s.fragmentShader}),this._uniformsWeights=Gt.clone(er.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new pt({defines:Object.assign({},er.defines),uniforms:this._uniformsWeights,vertexShader:er.vertexShader,fragmentShader:er.fragmentShader}),this._uniformsBlend=Gt.clone(ho.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new pt({uniforms:this._uniformsBlend,vertexShader:ho.vertexShader,fragmentShader:ho.fragmentShader}),this._fsQuad=new Pn(null)}render(e,t,n){if(this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear)e.clear();if(this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear)e.clear();if(this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear();this._fsQuad.render(e)}}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}var za=new P(0.72,0.52,0.42).normalize(),qt={uRevealS:{value:-1},uRevealActive:{value:0},uRevealOrigin:{value:new P(0,0,0)},uSunDir:{value:za},uTime:{value:0}};var Dg=`
varying vec3 vWPos;
varying vec3 vWNormal;
`,Lg=`
vec3 rv_n = objectNormal;
#ifdef USE_INSTANCING
  rv_n = mat3(instanceMatrix) * rv_n;
#endif
vWNormal = normalize(mat3(modelMatrix) * rv_n);
`,Ng=`
vec4 rv_wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  rv_wp = instanceMatrix * rv_wp;
#endif
vWPos = (modelMatrix * rv_wp).xyz;
`,Ug=`
uniform float uRevealS;
uniform float uRevealActive;
uniform vec3 uRevealOrigin;
uniform vec3 uSunDir;
varying vec3 vWPos;
varying vec3 vWNormal;
float revealAge(vec3 wp) {
  float d = length(wp - uRevealOrigin);
  return uRevealS - log(1.0 + d * 0.004);
}
`,Fg=`
if (uRevealActive > 0.5) {
  float rAge = revealAge(vWPos);
  if (rAge < 0.0) discard;
  if (rAge < 0.55) {
    vec3 gp = vWPos * 0.42;
    vec3 fw = fwidth(gp);
    vec3 gr = abs(fract(gp) - 0.5);
    vec3 l3 = 1.0 - smoothstep(vec3(0.0), vec3(0.055) + fw * 0.9, gr);
    float wl = max(l3.x, max(l3.y, l3.z));
    float far = max(fw.x, max(fw.y, fw.z));
    wl = mix(wl, 1.0, smoothstep(0.10, 0.22, far));
    if (wl < 0.18) discard;
    float frontGlow = 1.0 - clamp(rAge / 0.55, 0.0, 1.0);
    outgoingLight = mix(vec3(0.22, 0.82, 1.0), vec3(0.90, 0.99, 1.0), wl) * (0.72 + 0.75 * frontGlow);
  } else if (rAge < 1.0) {
    float ndl = clamp(dot(vWNormal, uSunDir), 0.0, 1.0);
    float fres = pow(1.0 - abs(dot(vWNormal, normalize(cameraPosition - vWPos))), 2.0);
    outgoingLight = vec3(0.72 + 0.15 * ndl + 0.12 * fres);
  } else if (rAge < 1.45) {
    float lum = dot(outgoingLight, vec3(0.299, 0.587, 0.114));
    outgoingLight = vec3(lum * 1.05 + 0.015);
  }
}
`;function Ci(e){if(e.userData&&e.userData.__reveal)return e;e.userData.__reveal=!0;let t=e.onBeforeCompile;return e.onBeforeCompile=(n)=>{if(t&&t!==Ci)t(n);n.uniforms.uRevealS=qt.uRevealS,n.uniforms.uRevealActive=qt.uRevealActive,n.uniforms.uRevealOrigin=qt.uRevealOrigin,n.uniforms.uSunDir=qt.uSunDir,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Dg).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+Lg).replace("#include <project_vertex>",`#include <project_vertex>
`+Ng),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Ug).replace("#include <opaque_fragment>",Fg+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"reveal-v1",e}function Pi(e){return Object.assign({uRevealS:qt.uRevealS,uRevealActive:qt.uRevealActive,uRevealOrigin:qt.uRevealOrigin,uSunDir:qt.uSunDir,uTime:qt.uTime},e||{})}function uo(e){if(e>=11.15){qt.uRevealActive.value=0,qt.uRevealS.value=99;return}qt.uRevealActive.value=1;let i=Math.min(1,Math.max(0,(e- -1.6)/12.6));qt.uRevealS.value=7.9*Math.pow(i,0.85),qt.uTime.value=e}function On(e){let t=e>>>0;return function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var Og=8;function Ii(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}function fs(e,{srgb:t=!0,repeat:n=!0}={}){let i=new ha(e);return i.wrapS=n?jn:$o,i.wrapT=n?jn:$o,i.anisotropy=Og,i.generateMipmaps=!0,i.minFilter=_c,i.magFilter=Xr,i.colorSpace=t?qr:Tc,i.needsUpdate=!0,i}function Dh(e="#d8ecef",t="#7e9aa2",n=11){let s=Ii(512,512),r=s.getContext("2d"),o=On(n);r.fillStyle=e,r.fillRect(0,0,512,512);for(let a=0;a<512;a+=64)for(let l=0;l<512;l+=128){let c=0.94+o()*0.08;r.fillStyle=`rgba(${Math.floor(216*c)},${Math.floor(236*c)},${Math.floor(240*c)},0.55)`,r.fillRect(l+2,a+2,124,60)}r.strokeStyle=t,r.lineWidth=2.2;for(let a=0;a<=512;a+=64)r.beginPath(),r.moveTo(0,a+0.5),r.lineTo(512,a+0.5),r.stroke();for(let a=0;a<512;a+=64){let l=a/64%2?64:0;for(let c=l;c<=512;c+=128)r.beginPath(),r.moveTo(c+0.5,a),r.lineTo(c+0.5,a+64),r.stroke()}r.fillStyle="#5d757d";for(let a=0;a<512;a+=64)for(let l=0;l<512;l+=32)r.beginPath(),r.arc(l+8,a+8,1.7,0,Math.PI*2),r.fill(),r.beginPath(),r.arc(l+8,a+56,1.7,0,Math.PI*2),r.fill();for(let a=0;a<60;a++){r.strokeStyle=`rgba(120,150,158,${0.05+o()*0.1})`,r.lineWidth=0.7;let l=o()*512,c=o()*512;r.beginPath(),r.moveTo(l,c),r.lineTo(l+o()*26-13,c+o()*26-13),r.stroke()}return fs(s)}function Lh(e="#2c3f45",t="#10181c",n=29){let s=Ii(512,512),r=s.getContext("2d"),o=On(n);r.fillStyle=e,r.fillRect(0,0,512,512);for(let a=0;a<512;a+=32)r.fillStyle=`rgba(${30+Math.floor(o()*16)},${54+Math.floor(o()*12)},${60+Math.floor(o()*12)},0.6)`,r.fillRect(0,a,512,30);r.strokeStyle=t,r.lineWidth=1.6;for(let a=0;a<=512;a+=32)r.beginPath(),r.moveTo(0,a+0.5),r.lineTo(512,a+0.5),r.stroke();for(let a=0;a<=512;a+=96)r.beginPath(),r.moveTo(a+0.5,0),r.lineTo(a+0.5,512),r.stroke();for(let a=0;a<90;a++)r.fillStyle=`rgba(${90+o()*50},${120+o()*30},${128+o()*20},${0.03+o()*0.08})`,r.fillRect(o()*512,o()*512,8+o()*40,2+o()*6);return fs(s)}function Nh(e=7,t=256){let n=t,i=Ii(n,n),s=i.getContext("2d"),r=On(e),o=s.createImageData(n,n);for(let c=0;c<n*n;c++){let h=128+(r()-0.5)*90;o.data[c*4]=h,o.data[c*4+1]=h,o.data[c*4+2]=h,o.data[c*4+3]=255}s.putImageData(o,0,0);let a=Ii(n,n),l=a.getContext("2d");return l.drawImage(i,0,0),l.globalAlpha=0.35,l.drawImage(i,-1,0),l.drawImage(i,1,0),l.drawImage(i,0,-1),l.drawImage(i,0,1),fs(a,{srgb:!1})}function ka(e,{fg:t="#8ef4ff",bg:n="#0b2430",accent:i="#ffb35c",W:s=512,H:r=192,sub:o="",vertical:a=!1}={}){let l=Ii(a?r:s,a?s:r),c=l.getContext("2d"),{width:h,height:u}=l;c.fillStyle=n,c.fillRect(0,0,h,u);let d=c.createLinearGradient(0,0,h,u);d.addColorStop(0,"rgba(10,36,48,1)"),d.addColorStop(1,"rgba(24,58,72,1)"),c.fillStyle=d,c.fillRect(0,0,h,u),c.fillStyle=i,c.fillRect(0,0,h,6),c.fillRect(0,u-6,h,6),c.strokeStyle=t,c.lineWidth=2,c.strokeRect(4,4,h-8,u-8);let p=Math.min(u*0.42,h*1.6/Math.max(4,e.length));if(c.font=`700 ${Math.floor(p)}px -apple-system, Helvetica Neue, Arial, sans-serif`,c.textAlign="center",c.textBaseline="middle",c.shadowColor=t,c.shadowBlur=14,c.fillStyle="#f2fbff",c.fillText(e,h/2,o?u*0.42:u*0.52),c.shadowBlur=0,o)c.font=`500 ${Math.floor(p*0.42)}px -apple-system, Helvetica Neue, Arial, sans-serif`,c.fillStyle=i,c.fillText(o,h/2,u*0.74);return fs(l,{repeat:!1})}function Uh(e=5){let i=Ii(512,256),s=i.getContext("2d"),r=On(e);s.fillStyle="#0f4a60",s.fillRect(0,0,512,256),s.fillStyle="#8ef6ff",s.fillRect(0,0,512,46),s.fillStyle="#0f4a60",s.fillRect(14,12,120,24),s.fillRect(150,12,84,24),s.fillRect(250,12,96,24),s.fillStyle="#ffb45e",s.fillRect(370,12,126,24);let o=62;for(let a=0;a<5;a++)s.fillStyle=a%2===0?"#ffc46e":"#e6feff",s.fillRect(14,o,62,22),s.fillStyle=a%2===0?"#a8f8ff":"#7de9f6",s.fillRect(90,o,150+r()*80,22),s.fillStyle=a%3===0?"#ff9a54":"#6be6f6",s.fillRect(330,o,110+r()*60,22),s.fillStyle="rgba(160,250,255,0.55)",s.fillRect(14,o+30,430+r()*50,5),o+=38;return fs(i,{repeat:!1})}function Fh(e=64){let t=Ii(e,e),n=t.getContext("2d"),i=n.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(0.35,"rgba(255,255,255,0.55)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,e),fs(t,{repeat:!1})}var mt={},f={},at=(e)=>new Ne(e);function Oh(){mt.armor=Dh("#d9edf0","#7d99a1",11),mt.armor.repeat.set(2,2),mt.hull=Lh("#2b3e44","#0d1519",29),mt.hull.repeat.set(3,3),mt.noise=Nh(7,256),mt.holo=Uh(5),mt.glow=ka("GATE 04",{fg:"#9af6ff",accent:"#ffb35c",sub:"ORBITAL SPACEPORT"});let e=(s)=>Ci(new ti(s)),t=(s)=>Ci(new va(s)),n=(s)=>Ci(new os(s));f.ceramic=t({color:at("#dceff2"),map:mt.armor,bumpMap:mt.noise,bumpScale:0.55,metalness:0.32,roughness:0.34,clearcoat:0.55,clearcoatRoughness:0.22,envMapIntensity:1.05}),f.ceramicDim=t({color:at("#a9c4c9"),map:mt.armor,bumpMap:mt.noise,bumpScale:0.45,metalness:0.38,roughness:0.4,clearcoat:0.35,clearcoatRoughness:0.3,envMapIntensity:0.9}),f.ceramicWarm=t({color:at("#e6e2d2"),map:mt.armor,bumpMap:mt.noise,bumpScale:0.4,metalness:0.28,roughness:0.38,clearcoat:0.45,clearcoatRoughness:0.28,envMapIntensity:0.95}),f.truss=e({color:at("#27393f"),map:mt.hull,bumpMap:mt.noise,bumpScale:0.7,metalness:0.88,roughness:0.44,envMapIntensity:0.9}),f.trussDark=e({color:at("#16262b"),map:mt.hull,metalness:0.92,roughness:0.5,envMapIntensity:0.7}),f.steel=e({color:at("#5c737a"),map:mt.hull,bumpMap:mt.noise,bumpScale:0.4,metalness:0.86,roughness:0.36,envMapIntensity:1}),f.neon=e({color:at("#0a2229"),emissive:at("#63efff"),emissiveIntensity:2.6,roughness:0.4,metalness:0.2}),f.neonSoft=e({color:at("#0a2229"),emissive:at("#3fd8ee"),emissiveIntensity:1.6,roughness:0.5,metalness:0.1}),f.neonDim=e({color:at("#0a2229"),emissive:at("#2ab2cc"),emissiveIntensity:1.5,roughness:0.6,metalness:0.1}),f.warm=e({color:at("#2a1d10"),emissive:at("#ffbe74"),emissiveIntensity:2.2,roughness:0.5,metalness:0.05}),f.warmSoft=e({color:at("#2a1d10"),emissive:at("#ffa757"),emissiveIntensity:1.5,roughness:0.6,metalness:0.05}),f.warmGlow=n({color:at("#ffc98a")}),f.warmGlow.toneMapped=!0,f.amber=e({color:at("#e29a2f"),map:mt.armor,metalness:0.42,roughness:0.38,envMapIntensity:1}),f.amberDim=e({color:at("#a86c1f"),map:mt.hull,metalness:0.55,roughness:0.45}),f.vermilion=e({color:at("#d3452c"),map:mt.armor,metalness:0.35,roughness:0.4,envMapIntensity:0.95}),f.yellow=e({color:at("#efc958"),map:mt.armor,metalness:0.3,roughness:0.42,envMapIntensity:0.9}),f.glass=t({color:at("#bfe7ee"),metalness:0,roughness:0.06,transmission:0.62,thickness:0.35,ior:1.45,transparent:!0,opacity:0.42,envMapIntensity:1.4,clearcoat:0.8,clearcoatRoughness:0.05,side:Un,depthWrite:!1}),f.glassThin=e({color:at("#b8e2ea"),metalness:0.15,roughness:0.08,transparent:!0,opacity:0.24,envMapIntensity:1.6,depthWrite:!1,side:Un}),f.windowWarm=e({color:at("#1d130a"),emissive:at("#ffbf78"),emissiveIntensity:3,roughness:0.3,metalness:0.1}),f.windowCool=e({color:at("#07181f"),emissive:at("#66e3f5"),emissiveIntensity:2.2,roughness:0.3,metalness:0.1}),f.hull=e({color:at("#93aab0"),map:mt.armor,bumpMap:mt.noise,bumpScale:0.5,metalness:0.62,roughness:0.42,envMapIntensity:0.95}),f.hullDark=e({color:at("#42565c"),map:mt.hull,metalness:0.75,roughness:0.5,envMapIntensity:0.8}),f.white=e({color:at("#f3f8f8"),bumpMap:mt.noise,bumpScale:0.25,metalness:0.18,roughness:0.35,envMapIntensity:1}),f.solar=e({color:at("#0e2b36"),metalness:0.72,roughness:0.2,envMapIntensity:1.1,emissive:at("#12485a"),emissiveIntensity:0.35}),f.deck=e({color:at("#8fa6ab"),map:mt.armor,bumpMap:mt.noise,bumpScale:0.35,metalness:0.45,roughness:0.5,envMapIntensity:0.85}),f.asphalt=e({color:at("#33444a"),bumpMap:mt.noise,bumpScale:0.5,metalness:0.35,roughness:0.62,envMapIntensity:0.6}),f.concrete=e({color:at("#6c7f85"),bumpMap:mt.noise,bumpScale:0.6,metalness:0.18,roughness:0.72,envMapIntensity:0.6}),f.grass=e({color:at("#3b6a52"),roughness:0.85,metalness:0.02}),f.rock=e({color:at("#5b6266"),roughness:0.85,metalness:0.05});let i=(s,r)=>{let o=ka(s,r);return n({map:o,toneMapped:!0})};return f.signGate=i("GATE 04",{fg:"#9af6ff",accent:"#ffb35c",sub:"TERMİNAL · DOĞU"}),f.signTerminal=i("TERMİNAL 1",{fg:"#a6f8ff",accent:"#e9a23b",sub:"CONCOURSE · JET BRIDGE"}),f.signSkynet=i("SKYNET",{fg:"#ffd27a",accent:"#ff8a3c",sub:"ELECTROMAGNETIC LAUNCH ARRAY"}),f.signCargo=i("CARGO ANCHORAGE",{fg:"#ffd88a",accent:"#d24a2f",sub:"DOCK B-12"}),f.signShipyard=i("TERSANE 2",{fg:"#a9f6ff",accent:"#efc958",sub:"HULL BAY"}),f.signRocket=i("LAUNCH COMPLEX",{fg:"#fff1d0",accent:"#d3452c",sub:"HEAVY LIFT · PAD 7"}),f.signMaglev=i("MAGLEV NORTH",{fg:"#9ff2ff",accent:"#ffc55e",sub:"PLATFORM 2"}),f.signResearch=i("ARAŞTIRMA KULESİ",{fg:"#b5f7ff",accent:"#e9a23b",sub:"SECTOR E"}),f.signFusion=i("FUSION",{fg:"#ffd89a",accent:"#efc958",sub:"POWER STATION"}),f.holo=n({map:mt.holo,transparent:!0,opacity:0.9,toneMapped:!0,depthWrite:!1,blending:Ei,side:Un}),f.signContainer=i("ORBITAL FREIGHT",{fg:"#ffd18a",accent:"#d24a2f",sub:"CX-7741",W:512,H:160}),f.signAwn=i("CAFÉ · LOUNGE",{fg:"#fff3dd",accent:"#d3452c",W:512,H:128}),f}var tr=new P;function vn(e,t,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;tr.copy(t),tr[i]=0,tr.normalize();let c=0.5*o/(o+a),h=1-tr.angleTo(e)/l;if(Math.sign(tr[n])===1)return h*c;else return a/(o+a)+c+c*(1-h)}class fo extends gn{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,l=new P,c=new P(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,m=new P,v=0.5/r;for(let g=0,x=0;g<h.length;g+=3,x+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*s,h[g+1]=c.y*Math.sign(a.y)+l.y*s,h[g+2]=c.z*Math.sign(a.z)+l.z*s,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/p)){case 0:m.set(1,0,0),d[x+0]=vn(m,l,"z","y",s,n),d[x+1]=1-vn(m,l,"y","z",s,t);break;case 1:m.set(-1,0,0),d[x+0]=1-vn(m,l,"z","y",s,n),d[x+1]=1-vn(m,l,"y","z",s,t);break;case 2:m.set(0,1,0),d[x+0]=1-vn(m,l,"x","z",s,e),d[x+1]=vn(m,l,"z","x",s,n);break;case 3:m.set(0,-1,0),d[x+0]=1-vn(m,l,"x","z",s,e),d[x+1]=1-vn(m,l,"z","x",s,n);break;case 4:m.set(0,0,1),d[x+0]=1-vn(m,l,"x","y",s,e),d[x+1]=1-vn(m,l,"y","x",s,t);break;case 5:m.set(0,0,-1),d[x+0]=vn(m,l,"x","y",s,e),d[x+1]=1-vn(m,l,"y","x",s,t);break}}static fromJSON(e){return new fo(e.width,e.height,e.depth,e.segments,e.radius)}}function zh(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},o={},a=e[0].morphTargetsRelative,l=new At;l.morphTargetsRelative=a;let c=0;for(let h=0;h<e.length;++h){let u=e[h],d=0,p=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;if(r[m]===void 0)r[m]=[];r[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==e[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;if(o[m]===void 0)o[m]=[];o[m].push(u.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(n)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(n){let h=0,u=[];for(let d=0;d<e.length;++d){let p=e[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=e[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Bh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)continue;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][d]);let m=Bh(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Bh(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0)t=h.array.constructor;if(t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=h.itemSize;if(n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=h.normalized;if(i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1)s=h.gpuType;if(s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let o=new t(r),a=new kt(o,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let u=l/n;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<n;m++){let v=h.getComponent(d,m);a.setComponent(d+u,m,v)}}else o.set(h.array,l);l+=h.count*n}if(s!==void 0)a.gpuType=s;return a}var kh=new Tn,Gh=new un,Lv=new P,po=new P(0,1,0);function In(e=[0,0,0],t=[0,0,0],n=1){kh.set(t[0],t[1],t[2],"XYZ"),Gh.setFromEuler(kh);let i=Array.isArray(n)?new P(n[0],n[1],n[2]):new P(n,n,n);return new Qe().compose(new P(e[0],e[1],e[2]),Gh.clone(),i)}function ni(e,t,n,i){return e.applyMatrix4(In(t,n,i)),e}function ps(e,t,n,i=0.18,s=2){return new fo(e,t,n,s,Math.min(i,Math.min(e,t,n)*0.45))}function ms(e,t,n){return new gn(e,t,n)}function Di(e,t,n,i=20,s=!1){return new tn(e,t,n,i,1,s)}function gs(e,t=24,n=16){return new An(e,t,n)}function nn(e,t,n=10,i=36){return new no(e,t,n,i)}function nr(e,t,n=16){return new jr(e,t,n)}function Ga(e,t=32){return new Kr(e,t)}function sn(e,t,n=1,i=1){return new as(e,t,n,i)}function Hh(e,t,n=0.4,i=null){let s=new P(e[0],e[1],e[2]),r=new P(t[0],t[1],t[2]),o=r.clone().sub(s),a=o.length();if(a<0.0001)return null;let l=new un().setFromUnitVectors(po,o.clone().normalize()),c=s.clone().add(r).multiplyScalar(0.5),h=new gn(i==null?n:i,a,n);return h.applyMatrix4(new Qe().compose(c,l,new P(1,1,1))),h}function Ha(e,t,n=0.3,i=10){let s=new P(e[0],e[1],e[2]),r=new P(t[0],t[1],t[2]),o=r.clone().sub(s),a=o.length();if(a<0.0001)return null;let l=new un().setFromUnitVectors(po,o.clone().normalize()),c=s.clone().add(r).multiplyScalar(0.5),h=new tn(n,n,a,i,1,!1);return h.applyMatrix4(new Qe().compose(c,l,new P(1,1,1))),h}class it{constructor(){this.map=new Map}add(e,t){if(!e)return this;let n=e.index?e.toNonIndexed():e,i=this.map.get(t);if(!i)i=[],this.map.set(t,i);return i.push(n),this}box(e,t,n,i,s=[0,0,0],r=[0,0,0],o=0){let a=o>0?ps(e,t,n,o):ms(e,t,n);return this.add(ni(a,s,r,1),i)}cyl(e,t,n,i,s=[0,0,0],r=[0,0,0],o=20){return this.add(ni(Di(e,t,n,o),s,r,1),i)}sphere(e,t,n=[0,0,0],i=1,s=20,r=12){return this.add(ni(gs(e,s,r),n,[0,0,0],i),t)}torus(e,t,n,i=[0,0,0],s=[0,0,0],r=10,o=36){return this.add(ni(nn(e,t,r,o),i,s,1),n)}cone(e,t,n,i=[0,0,0],s=[0,0,0],r=16){return this.add(ni(nr(e,t,r),i,s,1),n)}geo(e,t,n=[0,0,0],i=[0,0,0],s=1){return this.add(ni(e,n,i,s),t)}beam(e,t,n,i,s=null){return this.add(Hh(e,t,n,s),i)}rod(e,t,n,i,s=10){return this.add(Ha(e,t,n,s),i)}build(e,{shadow:t=!0,receive:n=!0,cast:i=!0}={}){let s=[];for(let[r,o]of this.map){if(!o.length)continue;let a=zh(o,!1);if(!a)continue;a.computeBoundingSphere();let l=new st(a,r);l.castShadow=i&&t,l.receiveShadow=n&&t,e.add(l),s.push(l)}return this.map.clear(),s}}function Lt(e,t,n,{shadow:i=!1,receive:s=!1}={}){let r=new pi(e,t,n.length),o=new Qe;for(let a=0;a<n.length;a++){let l=n[a];o.copy(In(l.p||[0,0,0],l.r||[0,0,0],l.s==null?1:l.s)),r.setMatrixAt(a,o)}return r.instanceMatrix.needsUpdate=!0,r.castShadow=i,r.receiveShadow=s,r.computeBoundingSphere(),r}function Ht(e,t,n,i,s=0.3,r=5,o=null){let a=new P(n[0],n[1],n[2]),l=new P(i[0],i[1],i[2]),c=l.clone().sub(a),h=c.length();if(h<0.0001)return;let u=c.clone().normalize(),d=new un().setFromUnitVectors(po,u);e.add(Ha(n,i,s,12),t);let p=Math.max(1,Math.floor(h/r));for(let m=0;m<=p;m++){let v=a.clone().lerp(l,m/p),g=new tn(s*1.55,s*1.55,s*0.75,12,1,!1);g.applyMatrix4(new Qe().compose(v,d,new P(1,1,1))),e.add(g,o||t)}}function rt(e,t,n,i,s=1.6,r=4,o=0.32,a=0.16,l=null){let c=new P(n[0],n[1],n[2]),u=new P(i[0],i[1],i[2]).clone().sub(c),d=u.length();if(d<0.0001)return;let p=u.clone().normalize(),m=Math.abs(p.y)>0.92?new P(1,0,0):po,v=new P().crossVectors(m,p).normalize(),g=new P().crossVectors(p,v).normalize(),x=(E,R,y)=>c.clone().addScaledVector(v,E*s).addScaledVector(g,R*s).addScaledVector(p,y*d),S=l||t;for(let E of[-1,1])for(let R of[-1,1])e.beam(x(E,R,0).toArray(),x(E,R,1).toArray(),o,t);let M=Math.max(1,Math.round(d/r)),_=1/M;for(let E=0;E<=M;E++){let R=E*_;for(let y of[-1,1])e.beam(x(-1,y,R).toArray(),x(1,y,R).toArray(),a,S);for(let y of[-1,1])e.beam(x(y,-1,R).toArray(),x(y,1,R).toArray(),a,S);if(E<M){let y=(E+1)*_;for(let b of[-1,1])e.beam(x(-1,b,R).toArray(),x(1,b,y).toArray(),a,S);for(let b of[-1,1])e.beam(x(b,-1,R).toArray(),x(b,1,y).toArray(),a,S)}}}function Qt(e,t,n,i,s,r,o=10,a=[0,0,0],l=[0,0,0],c=0.5){let h=new We,u=new it;u.box(i,0.16,r,t,[0,s/2,0]),u.box(i,0.16,r,t,[0,-s/2,0]),u.box(0.16,s,r,t,[-i/2,0,0]),u.box(0.16,s,r,t,[i/2,0,0]);for(let p=0;p<o;p++){let m=-s/2+(p+0.5)*(s/o);u.box(i-0.3,0.07,r*0.75,n,[0,m,0],[c,0,0])}let d=new bt;return u.build(d,{shadow:!1}),d.children.forEach((p)=>{p.geometry.applyMatrix4(In(a,l,1)),h.add(p)}),h}function Li(e,t,n,i,s,r=1.1,o=2.2,a=0.06){let l=new P(...i),c=new P(...s),h=l.distanceTo(c),u=Math.max(2,Math.round(h/o)+1),d=[];for(let v=0;v<u;v++){let g=l.clone().lerp(c,v/(u-1));d.push({p:[g.x,g.y+r/2,g.z]})}let p=Lt(new tn(a,a,r,6),t,d,{shadow:!1});e.add(p);let m=new it;for(let v of[0.5,1])m.beam([l.x,l.y+r*v,l.z],[c.x,c.y+r*v,c.z],0.07,n);m.build(e,{shadow:!1})}function xs(e,t,n,i,s,r=0,o=0){let a=new st(sn(n,i),t);return a.position.set(s[0],s[1],s[2]),a.rotation.set(o,r,0),e.add(a),a}var Ni=Math.PI*2;function ir(e,t,n=!0){return e.build(t,{shadow:n,receive:n,cast:n})}function sr(e,t,n){if(t.length)e.add(Lt(sn(1,1),f.windowWarm,t));if(n.length)e.add(Lt(sn(1,1),f.windowCool,n))}function rr(e,t,n=f.amber){if(t.length)e.add(Lt(new ei(1,0),n,t))}function or(e,t){if(t.length)e.add(Lt(Di(1,1,1,6),f.steel,t))}function mo(e,t,n,i,s,r){let o=[[e-n,-t],[e,-t+n],[e,t-n],[e-n,t],[-e+n,t],[-e,t-n],[-e,-t+n],[-e+n,-t]],a=new Vs;a.moveTo(o[0][0],-o[0][1]);for(let p=1;p<o.length;p++)a.lineTo(o[p][0],-o[p][1]);a.closePath();let l=new Xs(a,{depth:i,bevelEnabled:!0,bevelThickness:2.4,bevelSize:2,bevelSegments:2});l.rotateX(-Math.PI/2),l.translate(0,-i,0);let c=new We;c.add(new st(l,s));let h=1+1.6/Math.max(e,t),u=new Vs;u.moveTo(o[0][0]*h,-o[0][1]*h);for(let p=1;p<o.length;p++)u.lineTo(o[p][0]*h,-o[p][1]*h);u.closePath();let d=new Xs(u,{depth:i*0.62,bevelEnabled:!1});return d.rotateX(-Math.PI/2),d.translate(0,-i*0.62-1.4,0),c.add(new st(d,r)),c}function zg(){let e=new We;e.name="mainDeck";let t=new it,n=[],i=[],s=[],r=[],o=mo(280,240,46,26,f.deck,f.hullDark);e.add(o);let a=mo(268,228,46,16,f.hullDark,f.hullDark);a.position.y=-26,e.add(a);let l=mo(330,290,64,8,f.hullDark,f.trussDark);l.position.y=-80,e.add(l),t.box(560,1,2.2,f.neonSoft,[0,-79.4,-290]),t.box(560,1,2.2,f.neonSoft,[0,-79.4,290]),t.box(2.2,1,500,f.neonSoft,[-330,-79.4,0]),t.box(2.2,1,500,f.neonSoft,[330,-79.4,0]);for(let m=0;m<12;m++){let v=-240+m*44;t.box(40,0.5,440,f.ceramicDim,[v,0.25,0])}t.box(520,0.5,30,f.ceramicDim,[0,0.25,-200]),t.box(520,0.5,30,f.ceramicDim,[0,0.25,200]);let c=0.6;t.box(460,1.2,2.4,f.neon,[0,c,-238]),t.box(460,1.2,2.4,f.neon,[0,c,238]),t.box(2.4,1.2,380,f.neon,[278,c,0]),t.box(2.4,1.2,380,f.neon,[-278,c,0]);for(let m of[-1,1])for(let v of[-1,1])t.beam([m*234,c,v*238],[m*278,c,v*194],1.6,f.neon);Li(e,f.steel,f.neonSoft,[-278,0.6,-238],[278,0.6,-238],1.4,7,0.12),Li(e,f.steel,f.neonSoft,[-278,0.6,238],[278,0.6,238],1.4,7,0.12),Li(e,f.steel,f.neonSoft,[278,0.6,-194],[278,0.6,194],1.4,7,0.12),Li(e,f.steel,f.neonSoft,[-278,0.6,-194],[-278,0.6,194],1.4,7,0.12);let h=-34;rt(t,f.truss,[-250,h,-150],[250,h,-150],9,22,1.5,0.8,f.trussDark),rt(t,f.truss,[-250,h,150],[250,h,150],9,22,1.5,0.8,f.trussDark),rt(t,f.truss,[-250,h,0],[250,h,0],12,22,1.8,0.9,f.trussDark);for(let m=0;m<11;m++){let v=-240+m*48;rt(t,f.trussDark,[v,-26,-210],[v,h,-150],7,20,1.2,0.7,f.truss),rt(t,f.trussDark,[v,h,-150],[v,h,150],7,24,1.2,0.7,f.truss),rt(t,f.trussDark,[v,h,150],[v,-26,210],7,20,1.2,0.7,f.truss)}for(let m=0;m<6;m++){let v=-200+m*80;t.box(62,4,34,f.hullDark,[v,-68,0]),Qt(t,f.hullDark,f.steel,40,10,6,8,[v,-58,0],[0,0,0],0.6),Qt(t,f.hullDark,f.steel,40,10,6,8,[v,-58,0],[0,Math.PI,0],0.6),t.box(62,1.6,2.2,f.neonSoft,[v,-50,24]),t.box(62,1.6,2.2,f.neonSoft,[v,-50,-24])}Ht(t,f.steel,[-250,-52,-60],[250,-52,-60],1.5,12,f.hullDark),Ht(t,f.hullDark,[-250,-58,60],[250,-58,60],1.5,12,f.steel),Ht(t,f.amberDim,[-250,-44,0],[250,-44,0],1.1,14,f.hullDark);for(let m=0;m<16;m++){let v=-225+m*30;(m%3===0?n:i).push({p:[v,-46,26.2],r:[0,0,0],s:[10,5,1]}),(m%4===0?n:i).push({p:[v,-46,-26.2],r:[0,Math.PI,0],s:[10,5,1]})}for(let m of[-1,1])for(let v of[-1,1])t.box(16,26,16,f.ceramicDim,[m*200,-50,v*120],[0,0,0],3),s.push({p:[m*200,-72,v*120],r:[0,0,0],s:[4,4,4]});let u=new st(Ga(62,64),f.concrete);u.rotation.x=-Math.PI/2,u.position.set(0,0.08,0),u.receiveShadow=!0,e.add(u),t.geo(nn(62,0.9,8,64),f.neon,[0,0.35,0],[Math.PI/2,0,0]),t.geo(nn(40,0.6,6,48),f.neonSoft,[0,0.3,0],[Math.PI/2,0,0]);for(let m=0;m<12;m++){let v=m/12*Ni;if(t.box(20,0.25,5,f.ceramicDim,[Math.cos(v)*30,0.2,Math.sin(v)*30],[0,-v,0]),m%4===0)t.box(2.2,0.35,20,f.amberDim,[Math.cos(v)*52,0.3,Math.sin(v)*52],[0,-v,0])}for(let m=0;m<6;m++){let v=m/6*Ni+0.3,g=Math.cos(v)*50,x=Math.sin(v)*50;t.box(16,2.2,8,f.ceramicDim,[g,1.1,x],[0,-v,0],1.2),t.box(14,0.5,6,f.grass,[g,2.4,x],[0,-v,0]);for(let S of[-3.2,3.2]){let M=g+Math.cos(-v)*S,_=x+Math.sin(-v)*S;t.cyl(0.32,0.32,3.4,f.steel,[M,4.2,_],[0,0,0],6),t.cone(2,3.8,f.grass,[M,7.6,_],[0,0,0],10)}t.box(8,0.7,3,f.steel,[Math.cos(v)*40,0.9,Math.sin(v)*40],[0,-v,0],0.2),n.push({p:[Math.cos(v)*58,2.2,Math.sin(v)*58],r:[0,-v+Math.PI/2,0],s:[6,3,1]})}for(let m=0;m<4;m++){let v=m/4*Ni+Math.PI/4,g=Math.cos(v)*74,x=Math.sin(v)*74;t.box(20,0.6,10,f.ceramic,[g,4.6,x],[0,-v,0],1.2);for(let S of[-1,1])t.beam([g+Math.cos(v+Math.PI/2)*S*8,0.4,x+Math.sin(v+Math.PI/2)*S*8],[g+Math.cos(v+Math.PI/2)*S*8,4.4,x+Math.sin(v+Math.PI/2)*S*8],0.7,f.steel);t.box(18,0.35,2.6,f.amber,[g,4.9,x],[0,-v,0]),i.push({p:[g,4.2,x+0],r:[0,-v,0],s:[8,1.4,1]})}t.box(170,0.35,26,f.asphalt,[155,0.2,0]),t.box(168,0.3,1.2,f.neon,[155,0.42,13]),t.box(168,0.3,1.2,f.neon,[155,0.42,-13]);for(let m=0;m<14;m++)t.box(5,0.25,1.6,f.amber,[78+m*12,0.42,0]);for(let m=0;m<9;m++){let v=78+m*20;for(let g of[-1,1])t.beam([v,0.4,g*15],[v,3.2,g*15],0.45,f.steel),s.push({p:[v,3.4,g*15],r:[0,0,0],s:[1.6,1.6,1.6]})}let d=[-150,-60,60,150];for(let m=0;m<d.length;m++){let v=d[m];t.box(54,0.8,46,f.concrete,[v,0.5,178],[0,0,0],2),t.geo(nn(25,0.7,6,40),f.neonSoft,[v,1,178],[Math.PI/2,0,0]),t.box(30,0.2,2.4,f.amber,[v,1.05,184]),t.box(30,0.2,2.4,f.amber,[v,1.05,172]),t.box(2.4,0.2,14,f.amber,[v,1.05,178]);for(let x=0;x<8;x++){let S=x/8*Ni;s.push({p:[v+Math.cos(S)*27,1.4,178+Math.sin(S)*27],r:[0,0,0],s:[1.8,1.8,1.8]})}}for(let m of[-110,110]){t.box(64,1.4,24,f.ceramic,[m,7.6,216],[0,0,0],2),t.box(62,0.5,22,f.ceramicWarm,[m,8.4,216]),t.box(60,0.4,2,f.amber,[m,8.7,228]);for(let v of[-1,1])for(let g of[-1,1])t.beam([m+v*28,0.5,216+g*10],[m+v*28,7.4,216+g*10],0.9,f.steel);Qt(t,f.hullDark,f.steel,50,12,5,8,[m,6.6,216],[0,0,0],0.5);for(let v=0;v<6;v++)n.push({p:[m-24+v*9.6,7,216],r:[0,0,0],s:[6,1.6,1]});s.push({p:[m,10.4,216],r:[0,0,0],s:[2.2,2.2,2.2]})}let p=[-30,30,200];for(let m of p){t.box(26,1.2,14,f.ceramicDim,[m,0.8,150],[0,0,0],1),t.box(9,5.2,6,f.amber,[m-8,3,150],[0,0.2,0],0.6),t.box(9,5.2,6,f.vermilion,[m+6,3,152],[0,-0.1,0],0.6),t.box(6,3.6,5,f.ceramicWarm,[m+1,2.2,144],[0,0,0],0.5);for(let g=0;g<6;g++)t.cone(0.6,1.8,f.vermilion,[m-15+g*6,1.2,161],[0,0,0],10);t.beam([m+12,0.6,143],[m+12,5.2,143],0.35,f.steel),s.push({p:[m+12,5.4,143],r:[0,0,0],s:[1.5,1.5,1.5]})}for(let m=0;m<26;m++)r.push({p:[-250+m*20,0.2,232],r:[0,0,0],s:[0.55,0.55,0.55]}),r.push({p:[-250+m*20,0.2,-232],r:[0,0,0],s:[0.55,0.55,0.55]});return ir(t,e),sr(e,n,i),rr(e,s),or(e,r),e}function kg(){let e=new We;e.name="controlTower",e.position.set(0,0,-130);let t=new it,n=[],i=[],s=[],r=[];t.box(36,12,36,f.ceramicDim,[0,6,0],[0,0,0],4),t.box(40,2,40,f.hullDark,[0,1,0]),t.box(26,1.2,26,f.neonSoft,[0,12.4,0]),Qt(t,f.hullDark,f.steel,20,8,5,8,[0,5,18],[0,0,0],0.5),t.cyl(7.6,11.5,30,f.ceramic,[0,27,0],[0,0,0],8),t.cyl(6.2,8.4,34,f.ceramicDim,[0,59,0],[0,0,0],8),t.cyl(7,7.6,16,f.hullDark,[0,84,0],[0,0,0],8);for(let o of[16,30,44,58,76,90])t.torus(9.6,0.7,f.neonSoft,[0,o,0],[Math.PI/2,0,0],6,24);for(let o=0;o<4;o++){let a=o/4*Ni+Math.PI/4;t.beam([Math.cos(a)*8.6,14,Math.sin(a)*8.6],[Math.cos(a)*7.2,90,Math.sin(a)*7.2],0.5,f.neon)}for(let o=0;o<3;o++){let a=o/3*Ni+0.5;t.beam([Math.cos(a)*12,12,Math.sin(a)*12],[Math.cos(a)*8,40,Math.sin(a)*8],0.8,f.steel)}t.cyl(13,13,11,f.glassThin,[0,97.5,0],[0,0,0],16),t.cyl(13.8,13.8,1.4,f.hullDark,[0,91.4,0],[0,0,0],16),t.cyl(13.8,13.8,1.4,f.hullDark,[0,103.6,0],[0,0,0],16),t.cyl(12.4,12.4,6.4,f.warmGlow,[0,97.5,0],[0,0,0],16),t.cyl(9.5,12.5,5,f.ceramic,[0,107,0],[0,0,0],16),t.torus(12.6,0.8,f.neon,[0,104.6,0],[Math.PI/2,0,0],6,28);for(let o=0;o<16;o++){let a=o/16*Ni;if(n.push({p:[Math.cos(a)*12.9,96.4,Math.sin(a)*12.9],r:[0,-a+Math.PI/2,0],s:[3.6,2.2,1]}),o%2===0)i.push({p:[Math.cos(a)*12.9,99.2,Math.sin(a)*12.9],r:[0,-a+Math.PI/2,0],s:[3.2,1.6,1]})}t.beam([0,109,0],[0,132,0],0.9,f.steel),t.box(10,1.2,10,f.ceramic,[0,110.5,0]),t.cone(4.2,5.2,f.white,[0,124,0],[Math.PI/2,0,0],16),t.beam([0,122,0],[4.5,124.5,0],0.35,f.steel);for(let o of[-1,1])t.beam([o*5.6,108,0],[o*5.6,116,0],0.4,f.steel),s.push({p:[o*5.6,116.4,0],r:[0,0,0],s:[1.3,1.3,1.3]});s.push({p:[0,133,0],r:[0,0,0],s:[2.4,2.4,2.4]});for(let o=0;o<4;o++)r.push({p:[Math.cos(o*1.57)*14,12.2,Math.sin(o*1.57)*14],r:[0,0,0],s:[0.6,0.6,0.6]});return ir(t,e),sr(e,n,i),rr(e,s),or(e,r),e}function Gg(){let e=new We;e.name="terminal";let t=new it,n=[],i=[],s=[],r=[],o=190,a=140,l=240,c=86;t.box(100,1.4,172,f.concrete,[o,0.7,0]),t.box(100,2.2,172,f.ceramicDim,[o,21.2,0]),t.box(100,2.4,172,f.ceramicDim,[o,40.2,0]),t.box(104,1.6,176,f.hullDark,[o,41.6,0]),t.box(96,2,168,f.ceramic,[o,22.3,0]),t.box(96,0.9,1.6,f.neon,[o,43,c-2]),t.box(96,0.9,1.6,f.neon,[o,43,-c+2]),t.box(1.6,0.9,160,f.neon,[o+46,43,0]);for(let u=0;u<5;u++){let d=150+u*20;Qt(t,f.hullDark,f.steel,12,5,4,7,[d,42.8,0],[0,0,0],0.55),t.box(10,1.4,10,f.ceramicWarm,[d,43.6,30])}for(let u of[-1,1]){let d=u*50;t.box(3,20.6,72,f.ceramic,[a+1.5,10.9,d],[0,0,0],1.2),t.box(3,17.6,72,f.ceramicDim,[a+1.5,31.2,d],[0,0,0],1.2),xs(e,f.signTerminal,26,9,[a-0.6,30,d],-Math.PI/2,0),xs(e,f.signTerminal,20,6,[a-0.6,15,d],-Math.PI/2,0);for(let m=0;m<6;m++){let v=d-26+m*10.4;i.push({p:[a-0.3,12,v],r:[0,-Math.PI/2,0],s:[7.4,5.4,1]}),n.push({p:[a-0.3,31.5,v],r:[0,-Math.PI/2,0],s:[7.4,4.6,1]})}}for(let u of[-1,1]){let d=u*50;t.box(3,20.6,72,f.ceramic,[l-1.5,10.9,d],[0,0,0],1.2),t.box(3,17.6,72,f.ceramicDim,[l-1.5,31.2,d],[0,0,0],1.2),xs(e,f.signTerminal,22,7,[l+0.6,31,d],Math.PI/2,0);for(let m=0;m<6;m++){let v=d-26+m*10.4;i.push({p:[l+0.3,12,v],r:[0,Math.PI/2,0],s:[7.4,5.4,1]}),n.push({p:[l+0.3,31.5,v],r:[0,Math.PI/2,0],s:[7.4,4.6,1]})}}for(let u of[a,l]){for(let d of[-1,1])t.box(4,12,3,f.ceramicWarm,[u,6,d*14],[0,0,0],1),t.box(4,0.8,3,f.neon,[u,12.4,d*14]);t.box(4,3,30,f.ceramicDim,[u,13.6,0],[0,0,0],1),t.box(4,0.7,28,f.neon,[u,15.4,0])}for(let u of[-1,1]){let d=u*c;for(let p=0;p<10;p++){let m=a+6+p*9.6;i.push({p:[m,8.2,d+u*0.4],r:[0,u>0?0:Math.PI,0],s:[9,11.6,1]}),n.push({p:[m,31,d+u*0.4],r:[0,u>0?0:Math.PI,0],s:[9,12.4,1]})}for(let p=0;p<=10;p++){let m=a+p*10;t.beam([m,1.2,d],[m,40.4,d],0.7,f.steel)}t.box(100,1.4,1.6,f.hullDark,[o,21,d]),t.box(100,1.2,1.4,f.neon,[o,40.6,d]),t.box(100,1,1.4,f.neonSoft,[o,1.4,d])}for(let u of[-1,1])for(let d of[-1,1])t.box(6,40,6,f.ceramic,[o+u*47,20,d*84],[0,0,0],1.6),t.box(6.8,1.2,6.8,f.hullDark,[o+u*47,40.6,d*84]);let h=[[162,-34],[162,-8],[162,18],[186,-34],[186,-8],[186,18]];for(let u=0;u<h.length;u++){let[d,p]=h[u];t.box(12,2.4,6,f.ceramicDim,[d,2.2,p],[0,0,0],1.2),t.box(11,0.5,5,f.amber,[d,3.5,p]),t.box(2.6,4.4,0.4,f.holo,[d-4,4.8,p],[0,0,0]),t.box(2.6,4.4,0.4,f.holo,[d+4,4.8,p],[0,0,0]),n.push({p:[d,3.7,p+3.2],r:[0,0,0],s:[6,1.2,1]}),i.push({p:[d,3.7,p-3.2],r:[0,Math.PI,0],s:[6,1.2,1]})}for(let[u,d,p,m,v,g]of[[205,13.5,24,-Math.PI/2,0.8,0],[205,13.5,-24,-Math.PI/2,0.8,0],[170,13,44,0,0,-0.8],[170,13,-44,Math.PI,0,0.8]])t.box(14,8,0.4,f.holo,[u,d,p],[0,m,0]),t.box(15,9,0.8,f.hullDark,[u+v,d,p+g],[0,m,0]),t.beam([u,d+4.6,p],[u,20.2,p],0.35,f.steel);t.box(18,1.3,8,f.ceramicWarm,[216,1.4,-56],[0,0,0],1.2),t.box(17,0.5,7,f.amber,[216,2.1,-56]),t.box(18,3,8,f.warmSoft,[216,4.4,-56]);for(let u=0;u<5;u++){let d=207+u%3*7,p=-70-Math.floor(u/3)*7;t.cyl(2.2,2.2,0.5,f.ceramicWarm,[d,2.1,p],[0,0,0],16),t.cyl(0.5,0.5,1.8,f.steel,[d,1.2,p],[0,0,0],8),t.box(1.8,1.2,1.8,f.amberDim,[d+2.4,1.6,p],[0,0.4,0],0.3),t.box(1.8,1.2,1.8,f.amberDim,[d-2.4,1.6,p],[0,-0.4,0],0.3)}t.box(20,0.6,12,f.amber,[214,6.4,-62],[0,0,0],1);for(let u of[-1,1])t.beam([214+u*9,1.4,-68],[214+u*9,6.2,-68],0.5,f.steel);for(let u=0;u<8;u++)t.box(2.4,0.6,56,f.warmSoft,[152+u*12,19.4,0]);for(let u=0;u<10;u++)i.push({p:[150+u*9,19,62],r:[0,Math.PI,0],s:[6,1.2,1]}),i.push({p:[150+u*9,19,-62],r:[0,0,0],s:[6,1.2,1]});t.box(92,0.3,1,f.neonSoft,[o,1.45,14]),t.box(92,0.3,1,f.neonSoft,[o,1.45,-14]);for(let u=0;u<10;u++)r.push({p:[146+u*9.6,40.9,84],r:[0,0,0],s:[0.6,0.6,0.6]});Li(e,f.steel,f.neonSoft,[150,42.6,84],[230,42.6,84],1.2,8,0.12);for(let u=0;u<6;u++)n.push({p:[158+u*13,30.5,86.5],r:[0,0,0],s:[8,6,1]});return ir(t,e),sr(e,n,i),rr(e,s),or(e,r),e}function Hg(){let e=new We;e.name="jetBridges";let t=new it,n=[],i=[],s=[],r=[],o=[0,-30,30];for(let a=0;a<o.length;a++){let l=o[a],c=240,h=276,u=258,d=36;t.box(36,0.5,12,f.concrete,[258,1.5,l]),t.box(36,0.3,1.2,f.neon,[258,1.85,l+6.2]),t.box(36,0.3,1.2,f.neon,[258,1.85,l-6.2]),i.push({p:[258,5.6,l+6.1],r:[0,0,0],s:[36,7.6,1]}),i.push({p:[258,5.6,l-6.1],r:[0,Math.PI,0],s:[36,7.6,1]});let p=sn(36,12,1,1);p.applyMatrix4(In([258,9.5,l],[-Math.PI/2,0,0],1)),t.add(p,f.glassThin);for(let g=0;g<=6;g++){let x=240+g*6;for(let S of[-1,1])t.beam([x,1.6,l+S*6],[x,8.2,l+S*6],0.45,f.steel),t.beam([x,8.2,l+S*6],[x,9.6,l],0.4,f.steel);t.beam([x,9.6,l],[x,9.6,l],0,f.steel)}for(let g of[-1,1])t.beam([240,8.2,l+g*6],[276,8.2,l+g*6],0.5,f.steel);t.box(36,0.5,1,f.warmSoft,[258,9.1,l]);for(let g=0;g<6;g++)n.push({p:[243+g*5,2.4,l+5.4],r:[0,0,0],s:[1.6,1,1]});let m=322,v=4.6;t.box(44,8.6,10.6,f.ceramic,[m,v,l],[0,0,0],2.6),t.box(12,6.2,8.6,f.ceramic,[m-27,v-0.2,l],[0,0,0],2),t.cone(4.6,10,f.ceramic,[m-37,v-0.2,l],[0,0,Math.PI/2],16),t.box(2.4,5.6,7.4,f.hullDark,[m-34.6,v,l]),i.push({p:[m-23,v+1.4,l+4],r:[0,0,0.12],s:[8,3.2,1]}),i.push({p:[m-23,v+1.4,l-4],r:[0,Math.PI,-0.12],s:[8,3.2,1]});for(let g of[-1,1])t.box(26,1.4,7.6,f.ceramicDim,[m+2,v-2.4,l+g*8.2],[g*0.22,0,0],0.8),t.box(18,1,5.2,f.vermilion,[m+10,v-3.6,l+g*13],[g*0.3,0,0],0.5),t.box(12,10.4,1.6,f.vermilion,[m+16,v+5.2,l+g*4],[g*0.16,0,0],0.6),t.box(4,1.2,1.6,f.amber,[m+20,v+9.4,l+g*4.6],[g*0.16,0,0]);for(let g of[-1,1])t.cyl(2.4,3,5,f.hullDark,[m+24,v-1.4,l+g*2.6],[0,0,Math.PI/2],14),s.push({p:[m+27.4,v-1.4,l+g*2.6],r:[0,0,0],s:[1.6,1.6,1.6]});t.box(40,0.8,0.8,f.neon,[m,v+1.6,l+5.4]),t.box(40,0.8,0.8,f.neon,[m,v+1.6,l-5.4]);for(let g=0;g<10;g++){let x=m-17+g*3.8;(g%3===0?n:i).push({p:[x,v+0.6,l+5.34],r:[0,0,0],s:[2.6,1.8,1]}),(g%4===0?n:i).push({p:[x,v+0.6,l-5.34],r:[0,Math.PI,0],s:[2.6,1.8,1]})}t.box(4,3.8,4.2,f.ceramicWarm,[278,4.3,l]),t.box(4.2,0.5,4.4,f.neon,[278,6.4,l]);for(let g of[-1,1])for(let x of[-1,1])t.beam([m+g*12,v-4.2,l+x*3.2],[m+g*12,1.2,l+x*3.8],0.55,f.steel),t.cyl(1,1,1.2,f.hullDark,[m+g*12,1.2,l+x*3.8],[0,0,0],12);t.box(34,0.5,0.5,f.amber,[m,v+3.6,l]),r.push({p:[m-22,v+3.6,l],r:[0,0,0],s:[0.5,0.5,0.5]})}return ir(t,e),sr(e,n,i),rr(e,s),or(e,r),e}function Wg(){let e=new We;e.name="outlyingPlatforms";let t=new it,n=[],i=[],s=[],r=[],o=[[0,-400,260,90,24],[500,0,150,170,24],[-500,0,150,170,24],[0,470,260,110,24],[-400,320,150,120,24]];for(let l=0;l<o.length;l++){let[c,h,u,d,p]=o[l],m=mo(u,d,p,16,f.deck,f.hullDark);m.position.set(c,0,h),e.add(m),rt(t,f.truss,[c-u+20,-22,h],[c+u-20,-22,h],7,26,1.2,0.7,f.trussDark),rt(t,f.trussDark,[c,-14,h-d+14],[c,-22,h],6,24,1,0.6,f.truss),rt(t,f.trussDark,[c,-22,h],[c,-14,h+d-14],6,24,1,0.6,f.truss),t.box(u*2-40,0.9,2,f.neon,[c,0.5,h-d+2]),t.box(u*2-40,0.9,2,f.neon,[c,0.5,h+d-2]),t.box(2,0.9,d*2-30,f.neon,[c+u-2,0.5,h]),t.box(2,0.9,d*2-30,f.neon,[c-u+2,0.5,h]);for(let v=0;v<6;v++){let g=c-u+40+v*((u*2-80)/5);t.box(2,0.3,d*2-30,f.ceramicDim,[g,0.15,h])}for(let v of[-1,1])for(let g of[-1,1])n.push({p:[c+v*(u-8),1.4,h+g*(d-8)],r:[0,0,0],s:[2,2,2]}),r.push({p:[c+v*(u-4),0.2,h+g*(d-4)],r:[0,0,0],s:[0.6,0.6,0.6]})}let a=[[0,-238,0,-310,18],[278,-60,350,-60,18],[-278,50,-350,50,18],[0,238,0,360,20],[-218,196,-286,238,16]];for(let l=0;l<a.length;l++){let[c,h,u,d,p]=a[l],m=(c+u)/2,v=(h+d)/2,g=u-c,x=d-h,S=Math.hypot(g,x),M=Math.atan2(g,x),_=-Math.atan2(g,x)+Math.PI/2;t.box(p,1.6,S,f.deck,[m,2.2,v],[0,_,0],1.2);let E=g/S,R=x/S,y=-R,b=E;for(let A of[-1,1]){let L=m+y*A*(p/2+0.6),I=v+b*A*(p/2+0.6);if(rt(t,f.truss,[L-E*S/2,3.6,I-R*S/2],[L+E*S/2,3.6,I+R*S/2],2.8,8,0.45,0.25,f.trussDark),t.beam([L-E*S/2,6.3,I-R*S/2],[L+E*S/2,6.3,I+R*S/2],0.35,f.neon),l%2===0)t.beam([L-E*S/2,5.8,I-R*S/2],[L+E*S/2,5.8,I+R*S/2],0.3,f.amberDim)}for(let A of[-0.5,0,0.5]){let L=m+E*S*A,I=v+R*S*A;for(let U of[-1,1])t.beam([L+y*U*(p/2-1.2),1.6,I+b*U*(p/2-1.2)],[L+y*U*(p/2-1.2),-18,I+b*U*(p/2-1.2)],0.7,f.steel)}t.beam([c,3.1,h],[u,3.1,d],0.3,f.neonSoft)}return ir(t,e),sr(e,i,s),rr(e,n),or(e,r),e}function Wh(e){let t=new We;t.name="groundBase",e.add(t);let n=zg(),i=kg(),s=Gg(),r=Hg(),o=Wg();t.add(n,i,s,r,o);let a=[[150,12,0,16765600,260,55],[215,12,0,16761738,240,50],[270,5,0,16764822,120,34],[0,8,-130,10479871,140,38],[0,2,0,9430271,160,60]];for(let l=0;l<a.length;l++){let[c,h,u,d,p,m]=a[l],v=new qs(d,p,m,2);v.position.set(c,h,u),t.add(v)}return{group:t,update(){}}}var Wt=Math.PI*2;function dn(e,t,n=!0){return e.build(t,{shadow:n,receive:n,cast:n})}function vs(e,t,n){if(t.length)e.add(Lt(sn(1,1),f.windowWarm,t));if(n.length)e.add(Lt(sn(1,1),f.windowCool,n))}function _s(e,t,n=f.amber){if(t.length)e.add(Lt(new ei(1,0),n,t))}function Vh(e,t,n,i,s){let r=new We;r.position.set(i[0],i[1],i[2]);let o=new eo(e,1).toNonIndexed();r.add(new st(o,t));let a=o.attributes.position,l=new it,c=new Set,h=new P,u=new P;for(let d=0;d<a.count;d+=3){let p=[d,d+1,d+2];for(let m=0;m<3;m++){let v=p[m],g=p[(m+1)%3];h.fromBufferAttribute(a,v),u.fromBufferAttribute(a,g);let x=h.x.toFixed(1)+","+h.y.toFixed(1)+","+h.z.toFixed(1)+"|"+u.x.toFixed(1)+","+u.y.toFixed(1)+","+u.z.toFixed(1);if(c.has(x))continue;c.add(x),l.beam([h.x,h.y,h.z],[u.x,u.y,u.z],0.32,n)}}l.geo(nn(e*0.98,0.6,6,40),f.neonSoft,[0,0,0],[Math.PI/2,0,0]),dn(l,r,!1);for(let d=0;d<10;d++){let p=d/10*Wt;s.push({p:[i[0]+Math.cos(p)*e*0.82,i[1]+4,i[2]+Math.sin(p)*e*0.82],r:[0,0,0],s:[3.2,3.2,3.2]})}return r}function ar(e,t,n,i,s,r,o,a){let l=On(a),c=[[],[],[],[]],h=[f.amber,f.vermilion,f.yellow,f.trussDark];for(let d=0;d<r;d++)for(let p=0;p<s;p++)for(let m=0;m<o;m++){let v=Math.floor(l()*4);c[v].push({p:[t+(p-(s-1)/2)*8.6,n+2.3+d*4.8,i+(m-(o-1)/2)*3.8],r:[0,(l()-0.5)*0.08,0],s:1})}let u=ps(8,4.4,3.2,0.32);for(let d=0;d<4;d++)if(c[d].length)e.add(Lt(u,h[d],c[d],{shadow:!0,receive:!0}))}function Vg(){let e=new We;e.name="northSector";let t=new it,n=[],i=[],s=[],r=[],o=24,a=-340;t.box(860,3,10,f.ceramicDim,[0,o,a],[0,0,0],1),t.box(860,0.7,1.4,f.neon,[0,o+1.8,a+5]),t.box(860,0.7,1.4,f.neon,[0,o+1.8,a-5]),t.box(860,0.5,1,f.amberDim,[0,o-1.8,a]),t.box(860,1,3.2,f.steel,[0,o+2.4,a]);for(let h=0;h<=21;h++){let u=-420+h*40;for(let d of[-1,1])t.beam([u,1.2,a+d*4],[u,o-1.4,a+d*4],0.9,f.steel);rt(t,f.trussDark,[u,o-1.6,a-4.5],[u,o-1.6,a+4.5],1.6,4.5,0.3,0.18,f.truss),s.push({p:[u,o+3.2,a+5.6],r:[0,0,0],s:[1.2,1.2,1.2]})}let l=-395;for(let h of[-1,1]){let u=h*58;t.box(16,10,16,f.ceramicDim,[u,6,l],[0,0,0],2),t.box(12,46,12,f.ceramic,[u,34,l],[0,0,0],2),t.box(8,14,8,f.ceramicDim,[u,64,l],[0,0,0],1.5),t.torus(6.4,0.5,f.neonSoft,[u,46,l],[Math.PI/2,0,0],6,20),t.torus(5,0.5,f.neon,[u,62,l],[Math.PI/2,0,0],6,20),t.box(3,3,3,f.vermilion,[u,71.4,l]),s.push({p:[u,73.2,l],r:[0,0,0],s:[2.2,2.2,2.2]});for(let d=0;d<5;d++)n.push({p:[u-h*0.4,20+d*8,l+6.2],r:[0,0,0],s:[5,3.4,1]}),i.push({p:[u-h*0.4,20+d*8,l-6.2],r:[0,Math.PI,0],s:[5,3.4,1]});for(let d=1;d<=4;d++){let p=d/5;t.beam([u,60,l],[u-h*60*p,12+16*p*p,l],0.28,f.steel)}}let c=[];for(let h=0;h<=14;h++){let u=h/14,d=-58+u*116,p=62+14*Math.sin(Math.PI*u);c.push([d,p,l])}for(let h=0;h<14;h++)if(t.beam(c[h],c[h+1],2.2,f.ceramic),t.beam([c[h][0],c[h][1]-2.2,c[h][2]],[c[h+1][0],c[h+1][1]-2.2,c[h+1][2]],0.8,f.truss),h%2===0){let u=h/14;t.beam([c[h][0],c[h][1]-2.4,c[h][2]],[c[h][0]-5,16+4*Math.sin(Math.PI*u),l],0.26,f.steel),s.push({p:[c[h][0],c[h][1]+1.6,c[h][2]],r:[0,0,0],s:[1.3,1.3,1.3]})}t.box(150,1.6,16,f.deck,[0,12,l],[0,0,0],1.2),t.box(148,0.6,1.2,f.neon,[0,13.2,l+8]),t.box(148,0.6,1.2,f.neon,[0,13.2,l-8]);for(let h=0;h<8;h++)n.push({p:[-56+h*16,13.4,l+8.1],r:[0,0,0],s:[4,0.9,1]});for(let h of[-1,1]){let u=h*170;t.box(110,18,60,f.ceramicDim,[u,9,-455],[0,0,0],3),t.box(116,2.4,64,f.ceramic,[u,19.2,-455],[0,0,0],1.4),t.box(114,0.8,1.6,f.neon,[u,20.6,-423]),t.box(114,0.8,1.6,f.neon,[u,20.6,-487]);for(let p=0;p<8;p++){let m=u-45+p*13;n.push({p:[m,10.5,-424.8],r:[0,0,0],s:[11,7.4,1]}),i.push({p:[m,10.5,-485.2],r:[0,Math.PI,0],s:[11,7.4,1]})}xs(e,f.signMaglev,30,8,[u,23.4,-424],0,0),e.add(Qt(t,f.hullDark,f.steel,26,10,5,8,[u-30,16,-424.6],[0,0,0],0.5)),e.add(Qt(t,f.hullDark,f.steel,26,10,5,8,[u+30,16,-424.6],[0,0,0],0.5));for(let p of[-1,1])for(let m of[-1,1])t.beam([u+p*46,2,-455+m*24],[u+p*46,-14,-455+m*24],0.9,f.steel);t.box(30,2.2,2.2,f.amber,[u,18.4,-424.4])}return dn(t,e),vs(e,n,i),_s(e,s),e}function Xg(){let e=new We;e.name="eastSector";let t=new it,n=[],i=[],s=[],r=[],o=500,a=-40;t.box(56,24,56,f.ceramicDim,[o,12,a],[0,0,0],4),t.box(64,3,64,f.hullDark,[o,1.5,a]),t.box(48,1.2,48,f.neonSoft,[o,24.8,a]),e.add(Qt(t,f.hullDark,f.steel,30,12,6,10,[o,10,a+28.4],[0,0,0],0.55)),t.cyl(9.5,19,90,f.ceramic,[o,69,a],[0,0,0],24),t.cyl(7,10.5,76,f.ceramicDim,[o,152,a],[0,0,0],24),t.cyl(9,9.5,14,f.hullDark,[o,197,a],[0,0,0],24),t.cyl(36,38,3,f.deck,[o,100,a],[0,0,0],32),t.torus(36,1,f.neon,[o,102.4,a],[Math.PI/2,0,0],6,44);for(let d=0;d<16;d++){let p=d/16*Wt;if(t.beam([o+Math.cos(p)*36,102,a+Math.sin(p)*36],[o+Math.cos(p)*36,104.4,a+Math.sin(p)*36],0.35,f.steel),d%2===0)n.push({p:[o+Math.cos(p)*34,103,a+Math.sin(p)*34],r:[0,-p+Math.PI/2,0],s:[6,2.2,1]})}t.box(20,0.7,12,f.amber,[o+22,106.4,a+6],[0,0.5,0],0.8);for(let d of[-8,8])t.beam([o+22+d,101.6,a+6],[o+22+d,106,a+6],0.4,f.steel);for(let d=0;d<14;d++){let p=34+d*11,m=19-(p-24)/90*9.5+0.4;for(let v=0;v<10;v++){let g=v/10*Wt+d*0.31,x={p:[o+Math.cos(g)*m,p,a+Math.sin(g)*m],r:[0,-g+Math.PI/2,0],s:[4.4,2.6,1]};if((v+d)%3===0)n.push(x);else i.push(x)}if(d%3===0)t.torus(m+0.3,0.5,f.neonSoft,[o,p+4.6,a],[Math.PI/2,0,0],6,36)}for(let d=0;d<3;d++){let p=210+d*12;t.torus(7-d*1.4,0.55,f.neon,[o,p,a],[Math.PI/2,0,0],6,28)}t.beam([o,204,a],[o,244,a],1.1,f.steel),t.box(10,2.4,10,f.ceramic,[o,207,a]);for(let d=0;d<4;d++){let p=d/4*Wt;t.beam([o,205,a],[o+Math.cos(p)*10,214,a+Math.sin(p)*10],0.35,f.steel),s.push({p:[o+Math.cos(p)*10,214.6,a+Math.sin(p)*10],r:[0,0,0],s:[1.4,1.4,1.4]})}s.push({p:[o,246,a],r:[0,0,0],s:[2.6,2.6,2.6]}),e.add(Vh(26,f.glassThin,f.truss,[452,2,92],n)),e.add(Vh(18,f.glassThin,f.truss,[520,2,120],n)),t.cyl(30,30,4,f.ceramicDim,[452,0,92],[0,0,0],32),t.cyl(21,21,4,f.ceramicDim,[520,0,120],[0,0,0],32);let l=[[590,-110,78],[615,-40,64],[560,-155,70]];for(let d=0;d<l.length;d++){let[p,m,v]=l[d],g=4;for(let x=0;x<4;x++){let S=34-x*5.5,M=v/4*x,_=v/4;t.box(S,_-1.2,S*0.85,x%2?f.ceramicDim:f.ceramic,[p,M+_/2,m],[0,0,0],2),t.box(S+4,1,S*0.85+4,f.amber,[p,M+_-0.6,m],[0,0,0],0.8);for(let E=0;E<6;E++){let R=p-S/2+3+E*((S-6)/5);n.push({p:[R,M+_*0.55,m+S*0.425+0.3],r:[0,0,0],s:[3.8,2.4,1]}),i.push({p:[R,M+_*0.55,m-S*0.425-0.3],r:[0,Math.PI,0],s:[3.8,2.4,1]})}for(let E of[-1,1])t.beam([p+E*(S/2+2),M+_+0.8,m-S*0.425-2],[p+E*(S/2+2),M+_+0.8,m+S*0.425+2],0.3,f.steel)}t.box(18,0.6,16,f.grass,[p,v+0.4,m]);for(let x of[-5,5])t.cyl(0.35,0.35,3.2,f.steel,[p+x,v+2.2,m],[0,0,0],6),t.cone(1.8,3.4,f.grass,[p+x,v+4.6,m],[0,0,0],10);t.box(16,0.6,0.6,f.neonSoft,[p,v+1,m+8]),s.push({p:[p,v+5.6,m],r:[0,0,0],s:[1.6,1.6,1.6]})}let c=620,h=60;t.box(92,22,52,f.ceramicDim,[c,11,h],[0,0,0],3),t.box(98,2.6,58,f.ceramic,[c,22.6,h],[0,0,0],1.2),t.box(94,0.8,1.4,f.neon,[c,24.2,h+29]),t.box(94,0.8,1.4,f.neon,[c,24.2,h-29]);for(let d=0;d<5;d++){let p=c-36+d*18;e.add(Qt(t,f.hullDark,f.steel,12,8,5,7,[p,14,h+26.4],[0,0,0],0.55)),t.box(9,3.2,9,f.hullDark,[p,24.6,h],[0,0,0],0.8),t.box(7,0.5,0.5,f.neon,[p,26.4,h]),i.push({p:[p,16.4,h+26.4],r:[0,0,0],s:[8,2,1]})}Ht(t,f.hullDark,[c-44,8,h+26.6],[c+44,8,h+26.6],1.4,9,f.steel),Ht(t,f.steel,[c-44,4,h+26.6],[c+44,4,h+26.6],1.1,9,f.hullDark),t.box(20,1,2,f.amber,[c-28,6.4,h+26.8]);let u=[[455,130],[478,122],[470,150],[500,140],[450,160]];for(let d=0;d<u.length;d++){let p=u[d][0],m=u[d][1];t.cyl(5.4,6.6,9,f.ceramicDim,[p,4.5,m],[0,0,0],20),t.box(8,3.2,8,f.hullDark,[p,10.2,m],[0,0,0],1);let v=0.55+d*0.06,g=-0.4+d*0.22,x=new st(new An(9,20,10,0,Wt,0,Math.PI*0.42),f.white);x.rotation.set(Math.PI-v,g,0),x.position.set(p,12.4,m),e.add(x);for(let S=0;S<3;S++){let M=S/3*Wt;t.beam([p+Math.cos(M)*5.2,13.6,m+Math.sin(M)*5.2],[p+Math.cos(M)*0.9,22.4,m+Math.sin(M)*0.9],0.28,f.steel)}s.push({p:[p,22.8,m],r:[0,0,0],s:[0.9,0.9,0.9]})}return t.box(24,8,16,f.ceramic,[482,4,164],[0,0,0],1.6),n.push({p:[482,4.6,172.2],r:[0,0,0],s:[14,2.6,1]}),t.box(25,0.6,0.6,f.neon,[482,8.3,172.2]),dn(t,e),vs(e,n,i),_s(e,s),e}function qg(){let e=new We;e.name="westSector";let t=new it,n=[],i=[],s=[],r=[],o=[],a=-480;for(let h of[-1,1]){let u=h*62;t.box(26,16,18,f.ceramicDim,[a,8,u],[0,0,0],3),t.box(20,84,14,f.ceramic,[a,58,u],[0,0,0],3),t.box(24,5,18,f.hullDark,[a,100,u]),t.torus(10.5,0.7,f.neonSoft,[a,40,u],[Math.PI/2,0,0],6,24),t.torus(10.5,0.7,f.neon,[a,78,u],[Math.PI/2,0,0],6,24);for(let d=0;d<6;d++)n.push({p:[a+10.2,30+d*11,u],r:[0,Math.PI/2,0],s:[5.4,3,1]}),i.push({p:[a-10.2,30+d*11,u],r:[0,-Math.PI/2,0],s:[5.4,3,1]});s.push({p:[a,104.4,u],r:[0,0,0],s:[2.4,2.4,2.4]})}let l=[];for(let h=0;h<=18;h++){let u=h/18;l.push([a,92+12*Math.sin(Math.PI*u),-62+u*124])}for(let h=0;h<18;h++)if(t.beam(l[h],l[h+1],3,f.ceramic),t.beam([l[h][0],l[h][1]-3.4,l[h][2]],[l[h+1][0],l[h+1][1]-3.4,l[h+1][2]],1.1,f.truss),h%3===1)t.beam([l[h][0],l[h][1]-3.6,l[h][2]],[l[h][0],40+6*Math.sin(Math.PI*(h/18)),l[h][2]],0.3,f.steel);t.box(1.6,0.8,120,f.neon,[a+1.2,94,0]);let c=26;t.box(170,34,46,f.hull,[a,c,0],[0,0,0],6),t.box(50,24,34,f.hull,[a-98,c,0],[0,0,0],5),t.cone(10,22,f.hull,[a-130,c,0],[0,0,Math.PI/2],16),t.box(44,14,30,f.ceramic,[a+40,c+22,0],[0,0,0],3),t.box(30,10,22,f.ceramicDim,[a+60,c+30,0],[0,0,0],2);for(let h=0;h<3;h++)t.cyl(3.2,4.2,12,f.hullDark,[a+88,c+2-h*6,h*12-12],[0,0,Math.PI/2],14),s.push({p:[a+95,c+2-h*6,h*12-12],r:[0,0,0],s:[2,2,2]});for(let h=0;h<24;h++){let u=a-66+h*6.6;(h%3===0?n:i).push({p:[u,c+6,23.4],r:[0,0,0],s:[4.4,2.6,1]}),(h%4===0?n:i).push({p:[u,c+6,-23.4],r:[0,Math.PI,0],s:[4.4,2.6,1]})}t.box(150,1,1,f.neon,[a,c+15,23.4]),t.box(150,1,1,f.neon,[a,c+15,-23.4]),t.box(50,1.4,1.4,f.amber,[a,c-12,23.4]);for(let h of[-1,1])for(let u of[-1,1])t.box(12,6,8,f.ceramicDim,[a+h*40,3,u*14],[0,0,0],1.2);Ht(t,f.hullDark,[a-60,16,26],[a+60,16,26],1.2,12,f.steel),Ht(t,f.steel,[a-60,12,-26],[a+60,12,-26],1.2,12,f.hullDark);for(let h of[95,145]){let d=new tn(26,26,54,24,1,!1,0,Math.PI),p=new st(d,f.ceramic);p.rotation.set(0,0,Math.PI/2),p.position.set(-570,12,h),p.castShadow=!0,p.receiveShadow=!0,e.add(p),t.box(54,12,3,f.hullDark,[-570,6,h+24],[0,0,0],1.2);for(let m of[-1,1])t.box(3,12,40,f.ceramicDim,[-570+m*26,6,h],[0,0,0],1.2);n.push({p:[-570,7,h+26.6],r:[0,0,0],s:[44,9,1]}),t.box(48,1.2,1.2,f.neon,[-570,12.6,h+27]),t.box(40,0.9,1.2,f.amber,[-570,14.6,h+26.4]),s.push({p:[-570,19.6,h+24],r:[0,0,0],s:[1.6,1.6,1.6]}),e.add(Qt(t,f.hullDark,f.steel,16,6,4,6,[-554,9,h+25.4],[0,0,0],0.5))}for(let h=0;h<2;h++){let u=-430+h*44,d=110+h*22,p=58,m=54;for(let x of[-1,1])t.beam([u+x*58/2,2,d],[u+x*58/2,54,d],1.8,f.steel),t.beam([u+x*58/2,2,d+10],[u+x*58/2,54,d+10],1.2,f.steel),t.beam([u+x*58/2,2,d],[u+x*58/2,14,d+10],0.9,f.trussDark);rt(t,f.truss,[u-29,54,d+5],[u+29,54,d+5],3,9.5,0.5,0.28,f.trussDark),t.box(66,2.2,3,f.amber,[u,57.4,d+5]),t.box(58,0.8,0.8,f.neon,[u,52.6,d+5]);let v=new We,g=new it;g.box(8,5,8,f.ceramicWarm,[0,0,0],[0,0,0],1),g.box(9,1,9,f.neon,[0,2.6,0]),g.box(10,3,10,f.hullDark,[0,-4,0],[0,0,0],1),g.beam([0,-5,0],[0,-22,0],0.35,f.steel),g.box(3.4,3,3.4,f.vermilion,[0,-23.6,0],[0,0,0],0.6),dn(g,v),v.position.set(u,59.2,d+5),e.add(v),o.push({g:v,cx:u,base:59.2,cz:d+5,amp:19.720000000000002,speed:0.28+h*0.09,phase:h*1.9})}for(let h=0;h<3;h++){let u=-450+h*26,d=138-h*8,p=new st(new tn(11,11,30,20,1,!1,0,Math.PI*1.6),f.hull);p.rotation.set(Math.PI/2,0,0.4+h*0.3),p.position.set(u,12,d),p.castShadow=!0,p.receiveShadow=!0,e.add(p);for(let m=0;m<4;m++)t.torus(11.4,0.6,f.truss,[u,12,d-12+m*8],[Math.PI/2,0,0],6,24);for(let m of[-1,1])rt(t,f.trussDark,[u+m*14,0,d-14],[u+m*14,22,d-14],2.4,5.5,0.35,0.2,f.truss);rt(t,f.truss,[u-14,22,d-14],[u+14,22,d-14],2,5.5,0.32,0.18,f.trussDark),n.push({p:[u,15,d+12.6],r:[0,0,0],s:[6,2.4,1]}),s.push({p:[u+14,23.2,d-14],r:[0,0,0],s:[1.4,1.4,1.4]})}return ar(e,-392,1.4,148,4,3,2,77),dn(t,e),vs(e,n,i),_s(e,s),{group:e,trolleys:o}}function Yg(){let e=new We;e.name="southSector";let t=new it,n=[],i=[],s=[],r=[],o={rings:[],spire:null},a=70,l=500;t.box(70,4,70,f.concrete,[a,2,l],[0,0,0],2),t.box(26,2.4,26,f.hullDark,[a,4.6,l],[0,0,0],1),t.box(10,1,60,f.hullDark,[a,0.6,l]),t.box(60,0.6,1.4,f.neon,[a,4.4,l+34]),t.box(60,0.6,1.4,f.neon,[a,4.4,l-34]);for(let M of[-1,1])for(let _ of[-1,1])s.push({p:[a+M*33,5,l+_*33],r:[0,0,0],s:[1.8,1.8,1.8]});let c=4.8;t.cyl(c,c,88,f.ceramic,[a,50,l],[0,0,0],24),t.cyl(c*0.72,c,20,f.ceramicDim,[a,104,l],[0,0,0],24),t.cone(c*0.72,14,f.ceramic,[a,121,l],[0,0,0],24);for(let M of[-1,1]){let _=a+M*8.2;t.cyl(3,3,74,f.ceramicDim,[_,44,l],[0,0,0],20),t.cone(3,12,f.ceramic,[_,87,l],[0,0,0],20),t.box(4.4,6,1.4,f.vermilion,[_+M*2.8,12,l],[0,0,0],0.5),t.box(3.6,5,1.2,f.amber,[_+M*2.4,74,l],[0,0,0],0.4);for(let E of[24,48,70])t.beam([_-M*3,E,l],[a-M*c*0.6,E,l],0.6,f.steel)}t.box(2.2,60,0.6,f.neon,[a+c,48,l]),t.box(2.2,60,0.6,f.neon,[a-c,48,l]),t.box(1,6,1,f.vermilion,[a,96,l+c]),t.box(1,4,1,f.amber,[a,34,l+c]);for(let M=0;M<4;M++){let _=M/4*Wt+0.4;n.push({p:[a+Math.cos(_)*(c+0.4),100,l+Math.sin(_)*(c+0.4)],r:[0,-_+Math.PI/2,0],s:[2.2,1.6,1]}),i.push({p:[a+Math.cos(_)*(c+0.4),90,l+Math.sin(_)*(c+0.4)],r:[0,-_+Math.PI/2,0],s:[2,1.4,1]})}t.cyl(3.4,5.2,6,f.hullDark,[a,4.6,l],[0,0,0],20);for(let M of[-1,1])for(let _ of[-1,1])t.beam([a+M*7,6,l+_*7],[a+M*5.4,26,l+_*5.4],0.5,f.steel);let h=40,u=500,d=124;for(let M of[-1,1])for(let _ of[-1,1])rt(t,f.trussDark,[h+M*6,4,u+_*6],[h+M*6,d,u+_*6],2.4,8,0.4,0.22,f.truss);for(let M=0;M<8;M++){let _=14+M*14;if(rt(t,f.truss,[h-6,_,u-6],[h+6,_,u-6],1.4,4,0.25,0.14,f.trussDark),rt(t,f.truss,[h-6,_,u+6],[h+6,_,u+6],1.4,4,0.25,0.14,f.trussDark),rt(t,f.trussDark,[h-6,_,u-6],[h-6,_,u+6],1.4,4,0.25,0.14,f.truss),t.box(14,1.2,14,f.deck,[h,_+0.8,u]),M%2===0)s.push({p:[h+7.4,_+2,u],r:[0,0,0],s:[1.2,1.2,1.2]})}t.box(14,3,14,f.ceramic,[h,d+2,u],[0,0,0],1),t.beam([h,d+3,u],[h,d+26,u],0.7,f.steel),s.push({p:[h,d+27,u],r:[0,0,0],s:[2.2,2.2,2.2]}),t.torus(8,0.6,f.neon,[h,70,u],[Math.PI/2,0,0],6,24);let p=[];for(let M=0;M<3;M++){let _=46+M*30,E=new We,R=new it;R.box(24,1.8,3,f.ceramicDim,[12,0,0],[0,0,0],0.6),R.box(22,0.7,0.7,f.neon,[12,1.4,0]),R.box(6,3.4,4.2,f.amber,[22,0.4,0],[0,0,0],0.6),R.beam([0,0,0],[24,0,0],0.9,f.truss),dn(R,E),E.position.set(h+6,_,u),e.add(E),p.push({g:E,base:0.02+M*0.03,phase:M*2.1})}Ht(t,f.hullDark,[h+6,20,u+4],[h+6,110,u+4],0.9,9,f.steel);let m=-120,v=500,g=[42,68,94,120,146];for(let M=0;M<g.length;M++){let _=g[M],E=9+M*1.6;for(let A=0;A<5;A++){let L=A/5*Wt+M*0.4;t.beam([m+Math.cos(L)*_,0.8,v+Math.sin(L)*_],[m+Math.cos(L)*_,E,v+Math.sin(L)*_],1,f.steel),t.box(4.2,2,4.2,f.ceramicDim,[m+Math.cos(L)*_,0.8,v+Math.sin(L)*_],[0,0,0],0.6)}let R=new We;R.position.set(m,E,v);let y=new it;if(y.geo(nn(_,2.6,8,96),f.steel,[0,0,0],[Math.PI/2,0,0]),y.geo(nn(_,1.2,6,96),f.neonSoft,[0,0.2,0],[Math.PI/2,0,0]),M%2===0)y.geo(nn(_-1.4,0.9,6,96),f.neon,[0,-0.6,0],[Math.PI/2,0,0]);dn(y,R);let b=[];for(let A=0;A<24;A++){let L=A/24*Wt;b.push({p:[Math.cos(L)*_,0.8,Math.sin(L)*_],r:[0,0,0],s:[1.8,1.8,1.8]})}R.add(Lt(new ei(1,0),M%2===0?f.amber:f.neon,b));for(let A=0;A<12;A++){let L=A/12*Wt+0.26,I=new it;I.box(3.4,1.8,2.4,f.ceramicWarm,[Math.cos(L)*_,1.8,Math.sin(L)*_],[0,-L,0],0.4),dn(I,R)}e.add(R),o.rings.push({g:R,dir:M%2===0?1:-1,speed:0.1+M*0.022,R:_,y:E})}let x=new We;x.position.set(m,14,v);let S=new it;for(let M=0;M<g.length-1;M++){let _=g[M],E=g[M+1];for(let R=0;R<18;R++){let y=R/18*Wt+M*0.2,b=((R+(M%2===0?5:-5))%18+18)%18/18*Wt+M*0.2;S.beam([Math.cos(y)*_,9+M*1.6-14,Math.sin(y)*_],[Math.cos(b)*E,9+(M+1)*1.6-14,Math.sin(b)*E],0.55,f.steel)}}dn(S,x),e.add(x),o.mesh=x,t.cyl(5.2,9,40,f.ceramicDim,[m,22,v],[0,0,0],20),t.cyl(3.2,4.6,34,f.ceramic,[m,57,v],[0,0,0],20),t.cone(3.2,8,f.ceramic,[m,78,v],[0,0,0],20),t.box(18,3.2,18,f.hullDark,[m,2.4,v],[0,0,0],1);for(let M=0;M<5;M++)t.torus(7-M*0.6,0.6,f.neon,[m,22+M*10,v],[Math.PI/2,0,0],6,28);for(let M=0;M<3;M++){let _=M/3*Wt;t.beam([m,34,v],[m+Math.cos(_)*12,48,v+Math.sin(_)*12],0.5,f.steel),s.push({p:[m+Math.cos(_)*12,48.6,v+Math.sin(_)*12],r:[0,0,0],s:[1.4,1.4,1.4]})}s.push({p:[m,83,v],r:[0,0,0],s:[2.6,2.6,2.6]});for(let M=0;M<8;M++){let _=M/8*Wt;n.push({p:[m+Math.cos(_)*8.4,14,v+Math.sin(_)*8.4],r:[0,-_+Math.PI/2,0],s:[3,2,1]})}return o.spire={x:m,y:84,z:v},dn(t,e),vs(e,n,i),_s(e,s),{group:e,skynet:o,arms:p,update(M){for(let _=0;_<o.rings.length;_++){let E=o.rings[_];E.g.rotation.y=M*E.speed*E.dir}o.mesh.rotation.y=-M*0.055;for(let _=0;_<p.length;_++)p[_].g.rotation.y=p[_].base+0.06*Math.sin(M*0.35+p[_].phase)}}}function Zg(){let e=new We;e.name="swSector";let t=new it,n=[],i=[],s=[],r=[],o=[[-430,262,88],[-400,290,102],[-442,300,66],[-380,268,58]];for(let h=0;h<o.length;h++){let[u,d,p]=o[h];t.box(16,12,16,f.ceramicDim,[u,6,d],[0,0,0],2.4),t.cyl(5,8.6,p-24,f.ceramic,[u,12+(p-24)/2,d],[0,0,0],20),t.cyl(6.6,5,12,f.ceramicDim,[u,p-6,d],[0,0,0],20),t.cone(5,10,f.ceramic,[u,p+4,d],[0,0,0],20);for(let m=0;m<4;m++)t.torus(6.6,0.7,f.neon,[u,24+m*((p-40)/3),d],[Math.PI/2,0,0],6,28);t.torus(7.2,1,f.amber,[u,16,d],[Math.PI/2,0,0],6,28);for(let m=0;m<5;m++){let v=20+m*9;for(let g=0;g<6;g++){let x=g/6*Wt+m*0.4,S=8.6-(v-12)/(p-24)*3.6+0.3;(g%3===0?n:i).push({p:[u+Math.cos(x)*S,v,d+Math.sin(x)*S],r:[0,-x+Math.PI/2,0],s:[3,1.8,1]})}}t.beam([u,p+8,d],[u,p+22,d],0.6,f.steel),s.push({p:[u,p+23,d],r:[0,0,0],s:[2,2,2]})}let a=-470,l=380;t.box(50,4,50,f.concrete,[a,2,l],[0,0,0],2),t.geo(nn(28,11,20,48),f.ceramic,[a,17,l],[Math.PI/2,0,0]),t.geo(nn(28,12.4,16,48),f.hullDark,[a,14,l],[Math.PI/2,0,0]),t.geo(nn(19,2.2,8,40),f.neon,[a,17,l],[Math.PI/2,0,0]),t.cyl(7.6,7.6,30,f.ceramicDim,[a,15,l],[0,0,0],24),t.torus(7.8,0.8,f.neonSoft,[a,30,l],[Math.PI/2,0,0],6,24);for(let h=0;h<20;h++){let u=h/20*Wt,d=a+Math.cos(u)*28,p=l+Math.sin(u)*28;if(n.push({p:[d,22,p],r:[0,0,0],s:[2.8,1.6,1]}),h%3===0)s.push({p:[d,28.8,p],r:[0,0,0],s:[1.2,1.2,1.2]})}Ht(t,f.amberDim,[a-30,12,l+6],[a+30,12,l+6],1.4,10,f.hullDark),Ht(t,f.hullDark,[a,12,l-30],[a,12,l+30],1.2,10,f.steel);let c=[[-438,414,56],[-414,408,62],[-486,412,50]];for(let h=0;h<c.length;h++){let[u,d,p]=c[h];t.cyl(11,19,p,f.ceramicDim,[u,p/2,d],[0,0,0],28),t.torus(19.4,1,f.hullDark,[u,1.2,d],[Math.PI/2,0,0],6,36),t.torus(11.2,0.8,f.neonSoft,[u,p+0.6,d],[Math.PI/2,0,0],6,36),t.torus(15,0.6,f.amber,[u,p*0.55,d],[Math.PI/2,0,0],6,36),e.add(Qt(t,f.hullDark,f.steel,12,6,4,6,[u+12,p*0.35,d],[0,0,0],0.5)),e.add(Qt(t,f.hullDark,f.steel,12,6,4,6,[u-12,p*0.35,d],[0,Math.PI,0],0.5));let m=new We;m.position.set(u,p+1.4,d);let v=new it;v.cyl(1.6,1.6,2.4,f.steel,[0,0,0],[0,0,0],12);for(let g=0;g<4;g++){let x=g/4*Wt;v.box(9.4,0.4,2.2,f.truss,[Math.cos(x)*5.4,0,Math.sin(x)*5.4],[0.35,-x,0],0.3)}dn(v,m),e.add(m),r.push({g:m,speed:0.9+h*0.25});for(let g=0;g<4;g++){let x=g/4*Wt;n.push({p:[u+Math.cos(x)*17,6,d+Math.sin(x)*17],r:[0,0,0],s:[3,2,1]})}}return dn(t,e),vs(e,n,i),_s(e,s),{group:e,update(h){for(let u=0;u<r.length;u++)r[u].g.rotation.y=h*r[u].speed}}}function Jg(){let e=new We;e.name="perimeter";let t=new it,n=[],i=[],s=[],r=[[720,-30,200],[-720,-30,240],[640,-30,460],[-620,-30,470],[0,-30,760],[-760,-30,-180]];for(let l=0;l<r.length;l++){let[c,h,u]=r[l];t.cyl(8,8,16,f.ceramicDim,[c,h,u],[0,0,0],20),t.torus(9.6,1,f.hullDark,[c,h-6,u],[Math.PI/2,0,0],6,28),t.torus(8.4,0.6,f.neonSoft,[c,h+4,u],[Math.PI/2,0,0],6,28),t.box(22,1.4,4.4,f.amber,[c,h+9,u],[0,l*0.7,0],0.5),t.beam([c,h+8,u],[c,h+22,u],0.6,f.steel),s.push({p:[c,h+23,u],r:[0,0,0],s:[2.4,2.4,2.4]}),t.beam([c+10,h+2,u],[c+34,h+2,u],1.6,f.steel),t.box(10,4,6,f.ceramicWarm,[c+38,h+2,u],[0,0,0],1),n.push({p:[c,h+1,u+8.3],r:[0,0,0],s:[5,2.6,1]}),i.push({p:[c,h+1,u-8.3],r:[0,Math.PI,0],s:[5,2.6,1]})}let o=[[-700,-42,330,110,90],[660,-42,-350,120,80]];for(let l=0;l<o.length;l++){let[c,h,u,d,p]=o[l];t.box(d,10,p,f.ceramicDim,[c,h,u],[0,0,0],2.4),t.box(d+8,2.2,p+8,f.hullDark,[c,h-6,u],[0,0,0],1.4),t.box(d-16,0.9,1.6,f.neon,[c,h+5.6,u+p/2-2]),t.box(d-16,0.9,1.6,f.neon,[c,h+5.6,u-p/2+2]),t.box(1.6,0.9,p-14,f.neon,[c+d/2-2,h+5.6,u]),t.box(1.6,0.9,p-14,f.neon,[c-d/2+2,h+5.6,u]);for(let m of[-1,1])t.beam([c+m*34,h+5,u+22],[c+m*34,h+30,u+22],1.4,f.steel),t.beam([c+m*34,h+5,u-22],[c+m*34,h+30,u-22],1.4,f.steel);rt(t,f.truss,[c-34,h+30,u],[c+34,h+30,u],2,9,0.4,0.22,f.trussDark),t.box(36,2.4,3,f.amber,[c,h+33.6,u]),t.box(5,3,5,f.ceramicWarm,[c-6,h+29.6,u],[0,0,0],0.8),s.push({p:[c,h+35,u],r:[0,0,0],s:[1.8,1.8,1.8]}),ar(e,c-16,h+5.4,u,5,3,3,31+l*7),ar(e,c+24,h+5.4,u,3,2,2,57+l*5);for(let m=0;m<8;m++)(m%3===0?n:i).push({p:[c-42+m*12,h+1.4,u+p/2+0.3],r:[0,0,0],s:[6,2.2,1]})}let a=[[540,-40,440],[-610,-40,-430]];for(let l=0;l<a.length;l++){let[c,h,u]=a[l];t.box(88,7,66,f.ceramicDim,[c,h,u],[0,0,0],2.2),t.box(92,1.8,70,f.hullDark,[c,h-4.4,u],[0,0,0],1.2),t.box(80,0.8,1.4,f.neonSoft,[c,h+3.9,u+33]),ar(e,c-24,h+3.6,u,6,4,3,91+l*13),ar(e,c+22,h+3.6,u,3,2,2,113+l*9);for(let d of[-1,1])t.beam([c+d*38,h-4,u],[c+d*38,h+18,u],0.9,f.steel),s.push({p:[c+d*38,h+18.6,u],r:[0,0,0],s:[1.6,1.6,1.6]});for(let d=0;d<6;d++)n.push({p:[c-35+d*14,h+1.6,u+33.2],r:[0,0,0],s:[5,1.8,1]})}return dn(t,e),vs(e,n,i),_s(e,s),e}function Xh(e){let t=new We;t.name="sectors",e.add(t);let n=[],i=Vg(),s=Xg(),r=qg(),o=Yg(),a=Zg(),l=Jg();return t.add(i,s,r.group,o.group,a.group,l),n.push((c)=>{for(let h=0;h<r.trolleys.length;h++){let u=r.trolleys[h];u.g.position.x=u.cx+Math.sin(c*u.speed+u.phase)*u.amp}}),n.push(o.update),n.push(a.update),{group:t,skynet:o.skynet,update(c){for(let h=0;h<n.length;h++)n[h](c)}}}var qh=Math.PI/180,Pt=Math.PI*2,Kg=Ci(new ti({color:"#dfe9ec",metalness:0.68,roughness:0.14,envMapIntensity:1.4,emissive:"#12323c",emissiveIntensity:0.22,side:Un}));function ii(e,t,n){let i=t*qh,s=n*qh,r=e*Math.cos(s);return new P(Math.sin(i)*r,e*Math.sin(s),-Math.cos(i)*r)}function si(e,t,n=!1){let i=new We;if(i.name=e,i.position.copy(t),n)i.rotation.y=Math.atan2(-t.x,-t.z);else i.lookAt(0,0,0);return i}function Wa(e,t,n=0,i=0){let s=Math.cos(e),r=Math.sin(e);return[t*s-n*r,t*r+n*s,i]}function jg(e,t,n,i){let s=new Qe().makeBasis(t,n,i);return s.setPosition(new P(e[0],e[1],e[2])),s}function mi(e){let t=Math.sin(e*12.9898+78.233)*43758.5453;return t-Math.floor(t)}function Bn(e,t){return e.build(t,{shadow:!1,receive:!1,cast:!1})}function zn(e,t,n){if(t.length)e.add(Lt(sn(1,1),f.windowWarm,t));if(n.length)e.add(Lt(sn(1,1),f.windowCool,n))}function ys(e,t,n=f.steel){if(t.length)e.add(Lt(Di(1,1,1,4),n,t))}function Ui(e,t,n=f.amber){if(t.length)e.add(Lt(new ei(1,0),n,t))}function lr(e,t,n,i,s,r,o,a,l=[0,0,0],c=0.55){let h=Qt(new it,t,n,1,1,1,o,[0,0,0],[0,0,0],c);for(let u of h.children)u.geometry.applyMatrix4(In(a,l,[i,s,r])),e.add(u.geometry,u.material)}function Qg(e,t,n,i){let s=sn(e,t,n,n),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),l=r.getY(o),c=a/(e*0.5),h=l/(t*0.5);r.setZ(o,-i*0.5*(c*c+h*h))}return r.needsUpdate=!0,s.computeVertexNormals(),s}function $g(){let e=si("orbitalStation",ii(10500,22,27)),t=new it,n=[],i=[],s=[],r=[],o=650;rt(t,f.trussDark,[-650,0,0],[650,0,0],18,40,2.4,1.1,f.truss),Ht(t,f.steel,[-620,22,26],[620,22,26],2.2,70,f.hullDark),Ht(t,f.hullDark,[-600,-22,-26],[600,-22,-26],1.8,80,f.steel),t.box(1180,2.4,2.4,f.neonSoft,[0,24,30]),t.box(1180,2.4,2.4,f.neon,[0,-24,30]),[{x:-530,w:190,h:100,d:120,mat:f.ceramicDim},{x:-270,w:220,h:120,d:136,mat:f.ceramic},{x:0,w:270,h:140,d:150,mat:f.ceramic},{x:270,w:220,h:120,d:136,mat:f.ceramicWarm},{x:530,w:190,h:100,d:120,mat:f.ceramicDim}].forEach((u,d)=>{let{x:p,w:m,h:v,d:g,mat:x}=u,S=g/2;if(t.box(m,v,g,x,[p,0,0],[0,0,0],8),t.box(m*0.94,7,8,f.hullDark,[p,v/2-6,S+2]),t.box(m*0.94,7,8,f.hullDark,[p,-v/2+6,S+2]),t.box(m*0.16,v*0.66,7,f.ceramicDim,[p-m*0.37,0,S+2.5]),t.box(m*0.16,v*0.66,7,d%2?f.ceramicWarm:f.ceramic,[p+m*0.37,0,S+2.5]),d===2){t.box(92,64,88,f.hullDark,[p,v/2+32,0],[0,0,0],7),t.box(70,8,8,f.neonSoft,[p,v/2+44,44]),t.box(70,8,8,f.neonSoft,[p,v/2+20,44]);for(let A=0;A<5;A++){let L={p:[p-24+A*12,v/2+35,44.7],r:[0,0,0],s:[7,9,1]};if(A===1||A===4)i.push(L);else n.push(L)}}t.box(m*0.2,4,4,d===2?f.amber:f.vermilion,[p+m*0.32,v/2-15,S+4.2]),lr(t,f.hullDark,f.steel,m*0.13,v*0.32,6,7,[p-m*0.37,-v*0.13,S+6.4],[0,0,0],0.55);let M=m*0.5,_=v*0.6,E=Math.max(6,Math.floor(M/6.4)),R=Math.max(3,Math.floor(_/8.8)),y=M/E,b=_/R;for(let A=0;A<R;A++)for(let L=0;L<E;L++){let I=p-M/2+(L+0.5)*y,U=-_/2+(A+0.5)*b,B={p:[I,U,S+0.9],r:[0,0,0],s:[y*0.56,b*0.48,1]};if(mi(d*97+L*13+A*29+7)<0.16)i.push(B);else n.push(B)}for(let A of[-1,1])for(let L of[-1,1])s.push({p:[p+A*m*0.36,L*(v/2-6),S+6.5],r:[Math.PI/2,0,0],s:[1.5,1.4,1.4]})});let l=[-420,-140,140,420];for(let u of l){t.box(32,28,124,f.hullDark,[u,-8,80],[0,0,0],3),t.box(40,8,10,f.amber,[u,-8,133]),t.torus(24,6,f.ceramicDim,[u,-8,144],[0,0,0],8,22),t.torus(28,2.4,f.neon,[u,-8,146],[0,0,0],6,24);for(let p=0;p<3;p++){let m=p/3*Pt+0.35;t.box(9,8,28,f.steel,[u+26*Math.cos(m),-8+26*Math.sin(m),153],[0,0,m])}}for(let u of[-1,1]){let d=u*615;t.box(30,24,30,f.hullDark,[d,22,0],[0,0,0],2),t.rod([d,30,0],[d,270,0],4.5,f.steel,10),t.beam([d-24,24,0],[d,110,0],2.5,f.hullDark),t.beam([d+24,24,0],[d,110,0],2.5,f.hullDark),t.beam([d,24,24],[d,110,0],2.5,f.hullDark),t.beam([d,24,-24],[d,110,0],2.5,f.hullDark),t.sphere(24,f.ceramic,[d,282,0],[1,1,0.35],16,8),t.torus(16,3,f.neonSoft,[d,282,8],[0,0,0],6,20),t.rod([d,282,10],[d,330,10],2,f.steel,8),t.box(7,12,7,f.amber,[d,332,10])}let c=420,h=160;for(let u of[-420,420])for(let d of[-1,1]){let p=d*(80+c/2);t.box(h+10,c+10,4,f.hullDark,[u,p,0]),t.box(h+14,8,9,f.hullDark,[u,d*500,2]),t.box(h+14,8,9,f.hullDark,[u,d*80,2]),t.box(8,c+8,9,f.hullDark,[u-h/2-4,p,2]),t.box(8,c+8,9,f.hullDark,[u+h/2+4,p,2]);for(let m=0;m<5;m++)t.box(2.4,c-6,3.2,f.trussDark,[u-52+m*26,p,4.6]);for(let m=0;m<13;m++)t.box(h-4,2.4,3.2,f.trussDark,[u,d*(110+m*30),4.6]);rt(t,f.trussDark,[u,d*50,-12],[u,d*505,-12],5,60,0.85,0.45,f.truss),t.box(56,44,112,f.hullDark,[u,d*52,-4],[0,0,0],4),t.box(20,12,10,f.amber,[u,d*32,32]);for(let m=0;m<14;m++)for(let v=0;v<6;v++)r.push({p:[u+(v-2.5)*26,d*(290+(m-6.5)*30),3.2],r:[0,0,0],s:[24,27,1]});for(let m of[-1,1])for(let v of[-1,1])s.push({p:[u+m*(h/2+2),d*(290+v*220),6.8],r:[Math.PI/2,0,0],s:[1.4,1.4,1.4]})}if(Bn(t,e),zn(e,n,i),ys(e,s),r.length)e.add(Lt(sn(1,1),f.solar,r));return e}function ex(){let e=si("orbitalTelescope",ii(11000,5,34)),t=new We;t.name="telescopeScan",e.add(t);let n=new it,i=[],s=[],r=[],o=[],a=520,l=130,c=[12,90,170,250,330,405,470,520],h=[6,12,18,24,30,36,42];for(let v=0;v<7;v++){let g=c[v],x=c[v+1],S=(g+x)/2,M=h[v];for(let _=0;_<M;_++){let E=(_+0.5)/M*Pt,R=Math.cos(E),y=Math.sin(E),b=l*(S*S/(a*a)-1),A=2*l*S/(a*a),L=1/Math.sqrt(1+A*A),I=new P(R*L,y*L,A*L),U=new P(-y,R,0),B=new P(-A*R*L,-A*y*L,L),D=(x-g)*0.985,H=S*(Pt/M)*0.95,Y=ms(D,H,5);Y.applyMatrix4(jg([R*S,y*S,b],I,U,B)),n.add(Y,v%2===0?f.white:f.ceramic)}}for(let v=0;v<12;v++){let g=v/12*Pt+Math.PI/12,x=Math.cos(g),S=Math.sin(g),M=c.map((_)=>{let E=l*(_*_/(a*a)-1),R=2*l*_/(a*a),y=1/Math.sqrt(1+R*R),b=6.2;return[x*_-R*x*y*6.2,S*_-R*S*y*6.2,E+y*6.2]});for(let _=0;_<M.length-1;_++)n.beam(M[_],M[_+1],5.2,v%2===0?f.hullDark:f.ceramicDim)}let u=[40,48,56,64,72,80,88];for(let v=0;v<c.length-1;v++){let g=c[v+1],x=l*(g*g/(a*a)-1)+5.2;n.torus(g,3.4,v%2===0?f.hullDark:f.ceramicDim,[0,0,x],[0,0,0],5,u[v])}let d=24,p=526;for(let v=0;v<d;v++){let g=v/d*Pt,x=v%6===0?f.ceramicWarm:v%2===0?f.ceramic:f.ceramicDim;n.box(30,127,40,x,[p*Math.cos(g),p*Math.sin(g),0],[0,0,g],4);for(let S of[-1,1])r.push({p:Wa(g,p,S*42,20.5),r:[Math.PI/2,0,0],s:[1.6,1.5,1.5]});if(v%4===0)n.box(14,34,5,f.amber,Wa(g,p,0,22.4),[0,0,g])}n.torus(p,5,f.hullDark,[0,0,-16],[0,0,0],6,64),n.torus(550,2.6,f.neon,[0,0,6],[0,0,0],5,72);for(let v=0;v<8;v++){let g=v/8*Pt+Math.PI/8;o.push({p:Wa(g,556,0,15),r:[0,0,g],s:[4.4,4.4,4.4]})}n.cyl(76,88,150,f.hullDark,[0,0,-200],[Math.PI/2,0,0],28),n.cyl(64,74,90,f.ceramic,[0,0,-255],[Math.PI/2,0,0],24),n.torus(88,8,f.ceramicDim,[0,0,-128],[0,0,0],8,40),n.torus(90,6,f.hullDark,[0,0,-185],[0,0,0],8,40),n.torus(85,3,f.amber,[0,0,-160],[0,0,0],6,40),n.torus(78,4,f.neonSoft,[0,0,-292],[0,0,0],6,40);for(let v=0;v<8;v++){let g=v/8*Pt+Math.PI/8,x=Math.cos(g),S=Math.sin(g),M=[x*55,S*55,-270],_=[x*470,S*470,-38];rt(n,f.trussDark,M,_,8,55,1.2,0.6,f.truss)}for(let v=0;v<8;v++){let g=v/8*Pt+Math.PI/8,x=(v+1)/8*Pt+Math.PI/8;n.beam([Math.cos(g)*470,Math.sin(g)*470,-38],[Math.cos(x)*470,Math.sin(x)*470,-38],6,f.hullDark),n.beam([Math.cos(g)*270,Math.sin(g)*270,-158],[Math.cos(x)*270,Math.sin(x)*270,-158],4,f.hullDark)}let m=[Math.PI/2,Math.PI/2+Pt/3,Math.PI/2+2*Pt/3];for(let v of m){let g=Math.cos(v),x=Math.sin(v);rt(n,f.truss,[g*430,x*430,6],[g*22,x*22,360],6,70,1.1,0.55,f.steel)}n.torus(24,5,f.hullDark,[0,0,360],[0,0,0],8,24),n.torus(25,2,f.neonSoft,[0,0,362],[0,0,0],6,24),n.box(46,46,74,f.ceramicWarm,[0,0,398],[0,0,0],8),n.box(50,6,78,f.hullDark,[0,20,398]),n.box(50,6,78,f.hullDark,[0,-20,398]),n.cyl(14,42,64,f.hullDark,[0,0,330],[Math.PI/2,0,0],20),n.torus(40,3.4,f.neon,[0,0,298],[0,0,0],6,32),n.torus(38,5,f.amber,[0,0,436],[0,0,0],8,32),n.torus(30,2.6,f.neonSoft,[0,0,438],[0,0,0],6,24);for(let v=0;v<2;v++)for(let g=0;g<3;g++){let x={p:[(g-1)*12,(v-0.5)*16,435.6],r:[0,0,0],s:[7,7,1]};if(g===1&&v===1)s.push(x);else i.push(x)}return Bn(n,t),zn(t,i,s),ys(t,r),Ui(t,o),{root:e,update(v){t.rotation.x=0.035*Math.sin(v*0.07+0.3),t.rotation.y=0.052*Math.sin(v*0.045+1.2),t.rotation.z=0.018*Math.sin(v*0.03+0.5)}}}function tx(){let e=si("orbitalRingHabitat",ii(12000,-38,24)),t=new We;t.name="habitatSpin",e.add(t);let n=new it,i=[],s=[],r=[],o=[],a=650,l=52;n.torus(a,l,f.ceramic,[0,0,0],[0,0,0],14,96),n.torus(a,l+4,f.ceramicDim,[0,0,8],[0,0,0],12,96),n.torus(a,l*0.86,f.trussDark,[0,0,-40],[0,0,0],10,96),n.torus(a,5.5,f.neon,[0,0,l*0.62+6],[0,0,0],8,120),n.torus(a-l*0.55,3,f.neonSoft,[0,0,l*0.62+4],[0,0,0],6,120);for(let c=0;c<6;c++){let h=c/6*Pt;rt(n,f.truss,[Math.cos(h)*120,Math.sin(h)*120,0],[Math.cos(h)*(a-l+6),Math.sin(h)*(a-l+6),0],15,52,2,0.95,f.trussDark),n.box(44,30,34,f.ceramicWarm,[Math.cos(h)*380,Math.sin(h)*380,24],[0,0,h],4),i.push({p:[Math.cos(h)*380,Math.sin(h)*380,41.6],r:[0,0,0],s:[16,8,1]})}n.cyl(115,115,130,f.ceramic,[0,0,0],[Math.PI/2,0,0],32),n.torus(118,7,f.hullDark,[0,0,68],[0,0,0],8,40),n.torus(118,7,f.hullDark,[0,0,-68],[0,0,0],8,40),n.box(210,210,160,f.ceramicDim,[0,0,0],[0,0,0],10),n.box(230,8,8,f.neon,[0,100,84]),n.box(230,8,8,f.neon,[0,-100,84]),n.box(120,6,6,f.amber,[0,0,84]);for(let c of[-1,1])n.box(190,70,5,f.solar,[0,c*205,0]),n.box(190,3,8,f.steel,[0,c*205,3]),n.box(190,3,8,f.steel,[0,c*205,-3]),n.beam([0,c*150,0],[0,c*170,0],6,f.steel);for(let c=0;c<96;c++){let h=c/96*Pt;for(let u=-1;u<=1;u++){let d=a+u*20,p={p:[Math.cos(h)*d,Math.sin(h)*d,l*0.62+8.5],r:[0,0,0],s:[9,5.5,1]};if((c+u+3)%3===0)i.push(p);else s.push(p)}}for(let c=0;c<4;c++){let h=c/4*Pt+Math.PI/4,u=a+l+4,d=a+l+78;n.beam([Math.cos(h)*u,Math.sin(h)*u,0],[Math.cos(h)*d,Math.sin(h)*d,0],9,f.steel),n.box(38,26,30,f.ceramic,[Math.cos(h)*d,Math.sin(h)*d,0],[0,0,h],4),o.push({p:[Math.cos(h)*(d+22),Math.sin(h)*(d+22),0],r:[0,0,h],s:[10,10,10]})}for(let c=0;c<48;c++){let h=c/48*Pt;r.push({p:[Math.cos(h)*(a+l+1),Math.sin(h)*(a+l+1),10],r:[Math.PI/2,0,0],s:[1.2,1.2,1.2]})}return Bn(n,t),zn(t,i,s),ys(t,r),Ui(t,o),{root:e,update(c){t.rotation.z=c*0.045}}}function nx(){let e=ii(9000,62,18),t=si("orbitalElevator",e,!0),n=new it,i=[],s=[],r=[],o=[],a=6200;n.box(520,46,520,f.ceramicDim,[0,0,0],[0,0,0],10),n.box(560,12,560,f.hullDark,[0,-24,0]),n.box(430,7,430,f.deck,[0,25,0]),n.box(470,3,3,f.neon,[0,24,262]),n.box(470,3,3,f.neon,[0,24,-262]),n.box(3,3,470,f.neon,[262,24,0]),n.box(3,3,470,f.neon,[-262,24,0]);for(let u of[-1,1])for(let d of[-1,1])rt(n,f.truss,[u*230,-280,d*230],[u*230,20,d*230],10,42,1.5,0.8,f.trussDark),n.box(60,40,60,f.ceramic,[u*230,-300,d*230],[0,0,0],5);lr(n,f.hullDark,f.steel,70,34,12,8,[-180,8,262],[0,0,0],0.5),lr(n,f.hullDark,f.steel,70,34,12,8,[180,8,262],[0,0,0],0.5),n.box(120,6,4,f.amber,[-110,22,263]),n.box(120,6,4,f.vermilion,[110,22,263]);for(let u=0;u<9;u++){let d={p:[-160+u*40,10,263.2],r:[0,0,0],s:[22,10,1]};if(u%3===0)i.push(d);else s.push(d)}n.cyl(5.5,5.5,6200,f.steel,[0,3100,0],[0,0,0],12),n.cyl(2.4,2.4,8000,f.hullDark,[0,4000,0],[0,0,0],8);let l=[];for(let u=1;u<44;u++)l.push({p:[0,u*145,0],r:[Math.PI/2,0,0],s:1});t.add(Lt(nn(13,1.5,6,16),f.neonDim,l));let c=6440;n.box(840,420,660,f.ceramic,[0,c,0],[0,0,0],14),n.box(880,56,700,f.hullDark,[0,c-186,0]),n.box(880,56,700,f.hullDark,[0,c+186,0]),n.box(700,8,8,f.neon,[0,c+110,336]),n.box(700,8,8,f.neon,[0,c-110,336]),n.box(180,10,10,f.amber,[0,c,336]),rt(n,f.truss,[-420,c-150,330],[420,c-150,330],14,60,2,1,f.trussDark),rt(n,f.truss,[-420,c+150,330],[420,c+150,330],14,60,2,1,f.trussDark);for(let u of[-1,1])n.box(120,260,5,f.solar,[u*520,c,0],[0,0,0]),n.beam([u*420,c,0],[u*470,c,0],12,f.steel);for(let u=0;u<3;u++)for(let d=0;d<16;d++){let p={p:[-260+d*34,c-90+u*90,331.2],r:[0,0,0],s:[22,12,1]};if((d+u)%4===0)i.push(p);else s.push(p)}for(let u of[-1,1])for(let d of[-1,1])o.push({p:[u*430,c+d*210,330],r:[0,0,0],s:[18,18,18]});Bn(n,t),zn(t,i,s),ys(t,r),Ui(t,o);let h=[];for(let u=0;u<5;u++){let d=new We;d.name="climber"+u;let p=new it;p.box(66,60,66,f.ceramic,[0,0,0],[0,0,0],5),p.box(72,8,72,f.amber,[0,22,0]),p.box(42,3.5,3.5,f.neon,[0,12,34]),p.box(42,3.5,3.5,f.neon,[0,-12,34]),p.box(14,12,22,f.trussDark,[-40,0,0]),p.box(14,12,22,f.trussDark,[40,0,0]),Bn(p,d);let m=[],v=[];m.push({p:[-15,2,34.4],r:[0,0,0],s:[12,8,1]}),v.push({p:[15,2,34.4],r:[0,0,0],s:[12,8,1]}),zn(d,m,v),t.add(d),h.push(d)}return{root:t,update(u){for(let d=0;d<h.length;d++){let p=d%2===0?0.012:-0.009,m=d*0.213,v=((u*p+m)%1+1)%1;h[d].position.set(0,160+v*5880,0)}}}}function ix(){let e=si("orbitalDrydock",ii(13000,-110,20)),t=new it,n=[],i=[],s=[],r=[],o=2200;rt(t,f.truss,[-1100,190,0],[1100,190,0],26,62,2.6,1.25,f.trussDark),rt(t,f.trussDark,[-1100,-230,0],[1100,-230,0],20,62,2.2,1,f.truss),rt(t,f.truss,[-1100,0,260],[1100,0,260],16,62,2,1,f.trussDark),rt(t,f.truss,[-1100,0,-260],[1100,0,-260],16,62,2,1,f.trussDark);for(let l=0;l<7;l++){let c=-980+l*326.6666666666667;rt(t,f.truss,[c,-420,260],[c,190,260],12,56,1.8,0.9,f.trussDark),rt(t,f.truss,[c,-420,-260],[c,190,-260],12,56,1.8,0.9,f.trussDark),rt(t,f.trussDark,[c,190,-260],[c,190,260],12,56,1.8,0.9,f.truss),t.beam([c,-420,260],[c,-330,96],3.2,f.steel),t.beam([c,-420,-260],[c,-330,-96],3.2,f.steel),t.box(20,6,520,f.amberDim,[c,204,0]),t.box(4,4,430,f.neonSoft,[c,236,0]),t.box(34,26,34,f.ceramic,[c,200,0],[0,0,0],4),r.push({p:[c,268,0],r:[0,0,0],s:[14,14,14]})}Ht(t,f.steel,[-1020,120,262],[1020,120,262],3.4,95,f.hullDark),Ht(t,f.hullDark,[-1020,-140,-262],[1020,-140,-262],3,95,f.steel),Ht(t,f.hullDark,[-1020,60,-262],[1020,60,-262],2.4,110,f.steel);for(let l=0;l<5;l++){let c=-800+l*400;t.box(250,96,150,f.ceramicDim,[c,246,0],[0,0,0],9),t.box(270,8,8,f.neonSoft,[c,300,76]),t.box(130,6,6,l%2?f.amber:f.vermilion,[c,288,76]),lr(t,f.hullDark,f.steel,84,36,12,8,[c-70,246,76],[0,0,0],0.5),lr(t,f.hullDark,f.steel,84,36,12,8,[c+70,246,76],[0,0,0],0.5);for(let h=0;h<9;h++){let u={p:[c-80+h*20,268,75.6],r:[0,0,0],s:[10,8,1]};if((h+l)%3===0)n.push(u);else i.push(u)}}let a=-330;t.box(900,120,150,f.hull,[0,a,0],[0,0,0],12),t.box(250,74,112,f.hull,[565,a,0],[0,0,0],9),t.box(130,42,74,f.hullDark,[710,a,0],[0,0,0],7),t.box(150,62,72,f.ceramic,[190,a+86,0],[0,0,0],7),t.box(120,8,8,f.neon,[190,a+108,38]),t.box(60,5,5,f.amber,[190,a+96,38]);for(let l of[-1,1])t.box(170,14,84,f.vermilion,[-320,a+34,l*112],[l*0.36,0,0]),t.box(80,30,10,f.yellow,[-340,a+70,l*118],[l*0.3,0,0]);t.box(160,96,12,f.vermilion,[-320,a+30,0],[0,0,0]);for(let l=0;l<26;l++){let c=-380+l*30;for(let h of[-1,1]){let u={p:[c,a+12,h*76.2],r:[0,h>0?0:Math.PI,0],s:[12,5,1]};if(l%3===0)n.push(u);else i.push(u)}}t.box(820,4.5,4.5,f.neon,[0,a+42,76]),t.box(820,4.5,4.5,f.neon,[0,a+42,-76]);for(let l of[-1,0,1])t.cyl(30,40,66,f.hullDark,[-505,a+l*36,l*44],[0,0,Math.PI/2],18),t.torus(34,5,f.steel,[-505,a+l*36,l*44],[0,Math.PI/2,0],8,20),r.push({p:[-540,a+l*36,l*44],r:[0,0,Math.PI/2],s:[16,16,16]});for(let l=0;l<22;l++)s.push({p:[-1000+l*95,216,28],r:[Math.PI/2,0,0],s:[2.2,2.2,2.2]});return Bn(t,e),zn(e,n,i),ys(e,s),Ui(e,r),{root:e,update(l){e.rotation.z=0.006*Math.sin(l*0.055)}}}function sx(){let e=si("orbitalStargate",ii(12500,205,22)),t=new We;t.name="stargateTilt",t.rotation.set(0.62,0.18,0.34),e.add(t);let n=new We;n.name="stargateSpin",t.add(n);let i=new it,s=[],r=[],o=[],a=[],l=900;i.torus(l,62,f.ceramic,[0,0,0],[0,0,0],14,120),i.torus(l,78,f.trussDark,[0,0,-28],[0,0,0],12,120),i.torus(l+74,16,f.hullDark,[0,0,0],[0,0,0],8,120),i.torus(l-70,9,f.neon,[0,0,14],[0,0,0],8,150),i.torus(l-96,4.2,f.neonSoft,[0,0,30],[0,0,0],6,150),i.torus(l+18,4,f.neonSoft,[0,0,62],[0,0,0],6,130),i.torus(l-150,9,f.truss,[0,0,0],[0,0,0],8,96);for(let h=0;h<18;h++){let u=h/18*Pt;i.beam([Math.cos(u)*(l-150),Math.sin(u)*(l-150),0],[Math.cos(u)*(l-30),Math.sin(u)*(l-30),0],6.5,f.truss)}let c=[f.amber,f.vermilion,f.yellow,f.ceramicWarm];for(let h=0;h<14;h++){let u=h/14*Pt+0.11,d=Math.cos(u)*(l+46),p=Math.sin(u)*(l+46);i.box(150,118,170,c[h%4],[d,p,0],[0,0,u],8),i.box(96,34,64,f.hullDark,[d*1.03,p*1.03,0],[0,0,u]),i.box(80,8,8,f.neonSoft,[d,p+30,88],[0,0,u]),(h%2===0?s:r).push({p:[d,p,86.5],r:[0,0,0],s:[62,30,1]}),a.push({p:[Math.cos(u)*(l+140),Math.sin(u)*(l+140),0],r:[0,0,u],s:[16,16,16]})}for(let h=0;h<56;h++){let u=h/56*Pt;o.push({p:[Math.cos(u)*(l+88),Math.sin(u)*(l+88),6],r:[Math.PI/2,0,0],s:[2,2,2]})}return Bn(i,n),zn(n,s,r),ys(n,o),Ui(n,a),{root:e,update(h){n.rotation.z=h*0.06}}}function rx(){let e=ii(7500,100,38),t=si("orbitalSolarSail",e),n=new We;n.name="sailDrift",t.add(n);let i=new it,s=[],r=[],o=[],a=170,l=34;for(let c of[-1,1])for(let h of[-1,1]){let u=Qg(a,a,10,l);u.applyMatrix4(In([c*(a/2+5),h*(a/2+5),0],[0,0,0],1)),i.add(u,Kg)}for(let c of[-1,1])i.rod([0,0,5],[c*(a+32),0,5],3.2,f.trussDark,10),i.rod([0,0,5],[0,c*(a+32),5],3.2,f.trussDark,10),i.box(a*2+14,3.2,3.2,f.neonSoft,[0,c*(a+6),9]),i.box(3.2,a*2+14,3.2,f.neonSoft,[c*(a+6),0,9]);i.box(72,46,62,f.ceramic,[0,0,-42],[0,0,0],6),i.box(78,8,8,f.amber,[0,0,-72]),i.box(40,4,4,f.neon,[0,14,-11]),i.cone(42,32,f.white,[0,0,-96],[Math.PI/2,0,0],20),s.push({p:[-18,0,-10.6],r:[0,Math.PI,0],s:[14,8,1]}),r.push({p:[18,0,-10.6],r:[0,Math.PI,0],s:[14,8,1]});for(let c of[-1,1])for(let h of[-1,1])o.push({p:[c*(a+32),h*(a+32),6],r:[0,0,0],s:[9,9,9]});return Bn(i,n),zn(n,s,r),Ui(n,o),{root:t,update(c){n.rotation.z=0.05*Math.sin(c*0.05),n.rotation.x=0.06*Math.sin(c*0.04+0.7),t.position.y=e.y+32*Math.sin(c*0.02)}}}function ox(){let e=si("orbitalSatellites",ii(9000,-10,42)),t=[],n=[];for(let i=0;i<10;i++){let s=(mi(i+1)-0.5)*920,r=(mi(i+11)-0.5)*380,o=(mi(i+21)-0.5)*430,a=new We;a.name="satellite"+i;let l=new it,c=[],h=[];l.box(64,44,86,f.ceramic,[0,0,0],[0,0,0],5),l.box(22,22,22,f.hullDark,[0,34,0],[0,0,0],3),l.cone(26,34,f.white,[0,52,0],[0,0,0],16);for(let u of[-1,1]){let d=sn(110,58);d.applyMatrix4(In([u*86,0,0],[0,0,0],1)),l.add(d,f.solar),l.box(112,2.4,3.4,f.steel,[u*86,0,3]),l.box(112,2.4,3.4,f.steel,[u*86,0,-3]),l.beam([u*34,0,0],[u*40,0,0],6,f.steel)}l.box(40,3.2,3.2,f.neon,[0,8,44]),l.box(66,6,6,f.amber,[0,-18,43]),c.push({p:[-14,4,44.3],r:[0,0,0],s:[10,8,1]}),h.push({p:[14,4,44.3],r:[0,0,0],s:[10,8,1]}),Bn(l,a),zn(a,c,h),a.position.set(s,r,o),a.rotation.set(mi(i+31)*0.8,mi(i+41)*Pt,mi(i+51)*0.6),e.add(a),t.push(a),n.push([s,r,o])}return{root:e,update(i){for(let s=0;s<t.length;s++){let r=n[s];t[s].position.set(r[0]+14*Math.sin(i*0.05+s),r[1]+10*Math.cos(i*0.045+s*1.7),r[2]+9*Math.sin(i*0.06+s*2.3)),t[s].rotation.z=mi(s+61)*0.5+0.05*Math.sin(i*0.08+s)}}}}function Va(e,t,n,i){let s=si("beaconGate"+i,ii(n,e,t)),r=new We;s.add(r);let o=new it,a=[],l=[],c=[],h=60;o.torus(h,8,f.trussDark,[0,0,0],[0,0,0],10,48),o.torus(h+8,3.6,f.neon,[0,0,4],[0,0,0],8,60),o.torus(h-10,2.2,f.neonSoft,[0,0,-3],[0,0,0],6,50);for(let u=0;u<6;u++){let d=u/6*Pt;o.box(20,16,24,u%2?f.amber:f.vermilion,[Math.cos(d)*(h+18),Math.sin(d)*(h+18),0],[0,0,d],3)}for(let u=0;u<3;u++){let d=u/3*Pt;rt(o,f.truss,[Math.cos(d)*(h+4),Math.sin(d)*(h+4),0],[Math.cos(d)*(h+70),Math.sin(d)*(h+70),-60],5,30,1,0.5,f.trussDark)}for(let u of[-1,1])o.box(46,30,3,f.solar,[u*96,0,-40]);return a.push({p:[0,0,4.5],r:[0,0,0],s:[18,8,1]}),l.push({p:[-18,0,4.5],r:[0,0,0],s:[12,6,1]}),c.push({p:[0,0,-72],r:[0,0,0],s:[10,10,10]}),Bn(o,r),zn(r,a,l),Ui(r,c),{root:s,update(u){r.rotation.z=u*0.12+i*1.7,r.scale.setScalar(1+0.045*Math.sin(u*0.7+i*2.1))}}}function Yh(e){let t=new We;t.name="orbitalMegastructures",e.add(t);let n=[],i=(s)=>{let r=s&&s.root?s.root:s;if(t.add(r),s&&s.update)n.push(s.update);return s};return i($g()),i(ex()),i(tx()),i(nx()),i(ix()),i(sx()),i(rx()),i(ox()),i(Va(45,15,8000,0)),i(Va(140,18,8500,1)),i(Va(-110,16,8500,2)),{group:t,update(s){for(let r=0;r<n.length;r++)n[r](s)}}}var go=Math.PI*2;function ax(e=1,t=f.hull,n=f.vermilion){let i=new We,s=new it;s.box(44,7.2,9.4,t,[0,0,0],[0,0,0],2.4),s.box(14,5,7.2,t,[-24,0.2,0],[0,0,0],2),s.cone(3.8,12,t,[-34,0.2,0],[0,0,Math.PI/2],16),s.box(14,7.6,1.2,n,[12,4.4,0],[0,0,0],0.5);for(let r of[-1,1])s.box(20,1.2,5.4,f.ceramicDim,[4,-2.4,r*6],[r*0.25,0,0],0.6),s.box(46,0.6,0.6,f.neon,[0,1.6,r*4.8]);for(let r=0;r<9;r++){let o=-14+r*4.2;s.box(2.2,1.4,0.4,r%3===0?f.warmGlow:f.windowCool,[o,0.8,4.75],[0,0,0]),s.box(2.2,1.4,0.4,r%4===0?f.warmGlow:f.windowCool,[o,0.8,-4.75],[0,0,0])}for(let r of[-1,1])s.cyl(2,2.6,4.4,f.hullDark,[23,-1.4,r*2.4],[0,0,Math.PI/2],12),s.geo(gs(1.3,10),f.amber,[25.4,-1.4,r*2.4]);return s.build(i,{shadow:!1,receive:!1,cast:!1}),i.scale.setScalar(e),i}function lx(){let e=[],t=[[0.3,1500,520,0.045,1.5,f.hull,f.vermilion],[1.2,2100,760,-0.03,1.8,f.ceramicDim,f.amber],[2.1,1250,380,0.06,1.3,f.hull,f.amber],[2.9,2600,900,-0.022,2,f.hull,f.vermilion],[3.6,1750,620,0.036,1.6,f.ceramicDim,f.vermilion],[4.4,2300,480,-0.028,1.7,f.hull,f.amber],[5.2,1400,840,0.05,1.4,f.hull,f.vermilion],[5.9,2900,1100,0.02,2.2,f.ceramicDim,f.amber],[1.9,3200,1300,0.018,2.4,f.hull,f.neonSoft],[4.9,950,240,-0.07,1.1,f.hull,f.vermilion]];for(let n=0;n<t.length;n++){let i=t[n];e.push({a0:i[0],r:i[1],y:i[2],w:i[3],ship:ax(i[4],i[5],i[6])})}return e}function Zh(e,t,n){let i=new We,s=new it;for(let r=0;r<6;r++){let o=r*24,a=r===0?t:n;s.box(22,3.6,6.8,a,[o,1.8,0],[0,0,0],1.6),s.box(20,0.6,0.9,f.neon,[o,3.2,3.5]),s.box(20,0.6,0.9,f.neon,[o,3.2,-3.5]),s.box(3.4,3.6,6.8,f.hullDark,[o+11.8,1.8,0],[0,0,0],1.2);for(let l=0;l<5;l++){let c=o-8+l*4;s.box(2.6,1.6,0.4,l%2===0?f.warmGlow:f.windowCool,[c,1.9,3.45]),s.box(2.6,1.6,0.4,l%2===0?f.warmGlow:f.windowCool,[c,1.9,-3.45])}if(r===0)s.cone(3.4,8,t,[-10,1.8,0],[0,0,Math.PI/2],16),s.box(2.2,2.4,5.6,f.windowCool,[-7,2.6,0]);s.box(4.2,0.8,5,f.hullDark,[o,0.5,0],[0,0,0],0.6)}if(s.build(i,{shadow:!0,receive:!0,cast:!0}),e<0)i.rotation.y=Math.PI;return i}function cx(e,t=1){let n=new We,i=new it;i.box(8.4,2.4,4.2,e,[0,1.4,0],[0,0,0],0.8),i.box(3.2,2,3.8,f.ceramic,[-1.4,2.9,0],[0,0,0],0.7),i.box(2.4,1.4,0.3,f.windowCool,[-1.4,3,1.95],[0,0,0]),i.box(2.4,1.4,0.3,f.windowCool,[-1.4,3,-1.95],[0,Math.PI,0]),i.box(6,0.5,0.5,f.neon,[0,2.7,2.15]),i.box(6,0.5,0.5,f.neon,[0,2.7,-2.15]);for(let s of[-1,1])for(let r of[-1,1])i.cyl(0.95,0.95,0.7,f.hullDark,[s*2.8,0.95,r*1.9],[Math.PI/2,0,0],10);return i.build(n,{shadow:!0,receive:!0,cast:!0}),n.scale.setScalar(t),n}function Jh(e){let t=new We;t.name="traffic",e.add(t);let n=lx();for(let _=0;_<n.length;_++)t.add(n[_].ship);let i=Zh(1,f.ceramicWarm,f.ceramic),s=Zh(-1,f.vermilion,f.ceramicDim),r=25.6,o=-340;t.add(i,s);let a=[{kind:"ring",r:82,speed:0.11,phase:0.4,col:f.amber,sc:1},{kind:"ring",r:92,speed:-0.08,phase:2.2,col:f.vermilion,sc:1.1},{kind:"ring",r:78,speed:0.14,phase:4,col:f.ceramicWarm,sc:0.95},{kind:"ring",r:88,speed:-0.1,phase:1.1,col:f.yellow,sc:1.05},{kind:"ring",r:70,speed:0.09,phase:5.3,col:f.amber,sc:1},{kind:"south",speed:0.07,phase:0,col:f.vermilion,sc:1.2},{kind:"south",speed:-0.06,phase:1.7,col:f.amber,sc:1.1},{kind:"apron",speed:0.05,phase:0.6,col:f.yellow,sc:1},{kind:"apron",speed:-0.045,phase:3,col:f.amber,sc:1.15}],l=[];for(let _=0;_<a.length;_++){let E=cx(a[_].col,a[_].sc);t.add(E),l.push({g:E,spec:a[_]})}let c=On(2026),h=[];for(let _=0;_<48;_++){let E=_%4,R;if(E===0)R={mode:E,r:14+c()*46,w:(0.05+c()*0.07)*(c()>0.5?1:-1),ph:c()*go,y:0.1};else if(E===1)R={mode:E,x0:146+c()*86,z0:-66+c()*132,dx:(c()-0.5)*8,dz:(c()-0.5)*10,w:0.045+c()*0.05,ph:c()*go,y:1.45};else if(E===2){let y=[[0,-238,0,-310],[278,-60,350,-60],[-278,50,-350,50],[0,238,0,360],[-218,196,-286,238]][_%5];R={mode:E,x0:y[0],z0:y[1],x1:y[2],z1:y[3],u0:c(),w:0.05+c()*0.05,y:3,side:(c()-0.5)*8}}else R={mode:E,cx:[-110,110,-30,30][(_>>2)%4],cz:[216,216,150,150][(_>>2)%4],rx:18+c()*8,rz:7+c()*4,w:0.07+c()*0.06,ph:c()*go,y:0.9};h.push(R)}for(let _=0;_<18;_++)h.push({mode:1,x0:148+c()*84,z0:(_%2===0?1:-1)*(7+c()*10),dx:(c()-0.5)*6,dz:(c()-0.5)*6,w:0.05+c()*0.05,ph:c()*go,y:1.45});let u=new tn(0.32,0.42,1.25,8),d=new An(0.24,10,8),p=new pi(u,f.ceramicDim,h.length),m=new pi(d,f.ceramicWarm,h.length);p.castShadow=!0;let v=[15922936,14256700,13584940,6195856,15254106,10466493,12044495],g=new Ne;for(let _=0;_<h.length;_++)p.setColorAt(_,g.setHex(v[_%v.length])),m.setColorAt(_,g.setHex(15389368));p.instanceColor.needsUpdate=!0,m.instanceColor.needsUpdate=!0,t.add(p,m);let x=new bt;function S(_,E){if(_.mode===0){let A=_.ph+E*_.w;return[Math.cos(A)*_.r,_.y+0.66,Math.sin(A)*_.r,-A+(_.w>0?0:Math.PI)]}if(_.mode===1){let A=E*_.w+_.ph,L=E*_.w*0.7+_.ph*1.3,I=Math.sin(A),U=Math.cos(L),B=-_.dx*Math.cos(A),D=-_.dz*0.7*Math.sin(L);return[_.x0+_.dx*I,_.y+0.66,_.z0+_.dz*U,Math.atan2(B,D)]}if(_.mode===2){let A=((_.u0+E*_.w)%1+1)%1,L=_.x1-_.x0,I=_.z1-_.z0,U=Math.hypot(L,I),B=-I/U,D=L/U;return[_.x0+L*A+B*_.side,_.y+0.66,_.z0+I*A+D*_.side,Math.atan2(L,I)]}let R=_.ph+E*_.w,y=-Math.sin(R)*_.rx,b=Math.cos(R)*_.rz;return[_.cx+Math.cos(R)*_.rx,_.y+0.66,_.cz+Math.sin(R)*_.rz,Math.atan2(y,b)]}function M(_){for(let b=0;b<n.length;b++){let A=n[b],L=A.a0+_*A.w;A.ship.position.set(Math.cos(L)*A.r,A.y+60*Math.sin(L*2+A.a0),Math.sin(L)*A.r),A.ship.rotation.set(0.06*Math.sin(L*3),-L+(A.w>0?Math.PI/2:-Math.PI/2),0.05)}let E=860,R=_*26%E-430,y=E-(_*24+300)%E-430;i.position.set(R,r,o),s.position.set(y,r,o);for(let b=0;b<l.length;b++){let A=l[b],L=A.spec,I,U,B;if(L.kind==="ring"){let D=L.phase+_*L.speed;I=Math.cos(D)*L.r,U=Math.sin(D)*L.r,B=-D+(L.speed>0?0:Math.PI)}else if(L.kind==="south"){let H=((L.phase+_*L.speed)%1+1)%1*4,Y=-190,z=190,ne=152,X=208;if(H<1)I=-190+380*H,U=152,B=Math.PI/2;else if(H<2)I=190,U=152+56*(H-1),B=0;else if(H<3)I=190-380*(H-2),U=208,B=-Math.PI/2;else I=-190,U=208-56*(H-3),B=Math.PI}else{let H=((L.phase+_*L.speed)%1+1)%1*4,Y=128,z=312,ne=-74,X=74;if(H<1)I=128+184*H,U=-74,B=Math.PI/2;else if(H<2)I=312,U=-74+148*(H-1),B=0;else if(H<3)I=312-184*(H-2),U=74,B=-Math.PI/2;else I=128,U=74-148*(H-3),B=Math.PI}A.g.position.set(I,0.35,U),A.g.rotation.y=B}for(let b=0;b<h.length;b++){let[A,L,I,U]=S(h[b],_),B=Math.abs(Math.sin(_*5.5+h[b].ph))*0.06;x.position.set(A,L+B,I),x.rotation.set(0,U,0),x.scale.setScalar(0.98+b%3*0.1),x.updateMatrix(),p.setMatrixAt(b,x.matrix),x.position.y+=0.86,x.scale.setScalar(1),x.updateMatrix(),m.setMatrixAt(b,x.matrix)}p.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0}return M(0),{group:t,update:M}}var Kh=Math.PI*2;function jh(e,t){let n=new We;n.name="fx",e.add(n);let i=[],s=[[-438,56,414],[-414,62,408],[-486,50,412]];for(let b=0;b<s.length;b++){let[A,L,I]=s[b];for(let U=0;U<18;U++)i.push({kind:"steam",x:A+(Math.random()-0.5)*16,y:L+1.5,z:I+(Math.random()-0.5)*16,rise:46+Math.random()*16,spread:22+Math.random()*14,drift:(Math.random()-0.5)*10,ph:Math.random(),w:0.075+Math.random()*0.03,s0:8,s1:30,a0:0.55})}for(let b=0;b<32;b++){let A=Math.random()*Kh,L=22+Math.random()*56,I=5.4+Math.random()*2.2;i.push({kind:"vapor",x:70+Math.cos(A)*I,y:L,z:500+Math.sin(A)*I,vx:Math.cos(A)*(10+Math.random()*8),vy:2+Math.random()*4,vz:Math.sin(A)*(10+Math.random()*8),ph:Math.random(),w:0.16+Math.random()*0.1,s0:2.2,s1:15,a0:0.62})}for(let b=0;b<12;b++){let A=Math.random()*Kh;i.push({kind:"vapor",x:40+Math.cos(A)*5,y:4+Math.random()*6,z:500+Math.sin(A)*5,vx:Math.cos(A)*7,vy:1.6,vz:Math.sin(A)*7,ph:Math.random(),w:0.11+Math.random()*0.06,s0:3,s1:17,a0:0.42})}let r=i.length,o=new Float32Array(r*3),a=new Float32Array(r),l=new Float32Array(r),c=new At;c.setAttribute("position",new kt(o,3)),c.setAttribute("aSize",new kt(a,1)),c.setAttribute("aAlpha",new kt(l,1)),c.boundingSphere=new Qn(new P(-200,100,460),3000);let h=Fh(96),u=new pt({transparent:!0,depthWrite:!1,blending:Ei,uniforms:Pi({uMap:{value:h},uColor:{value:new Ne(0.8,0.9,0.95)},uPix:{value:1100}}),vertexShader:`
      attribute float aSize;
      attribute float aAlpha;
      uniform float uPix;
      uniform float uRevealS, uRevealActive;
      uniform vec3 uRevealOrigin;
      varying float vA;
      varying vec3 vWPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vec4 mv = viewMatrix * wp;
        gl_PointSize = clamp(aSize * uPix / max(4.0, -mv.z), 1.0, 900.0);
        vA = aAlpha;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      precision highp float;
      uniform sampler2D uMap;
      uniform vec3 uColor;
      uniform float uRevealS, uRevealActive;
      uniform vec3 uRevealOrigin;
      varying float vA;
      varying vec3 vWPos;
      float revealAge(vec3 wp) { return uRevealS - log(1.0 + length(wp - uRevealOrigin) * 0.004); }
      void main() {
        if (uRevealActive > 0.5) {
          float rAge = revealAge(vWPos);
          if (rAge < 0.2) discard;
          if (rAge < 1.45) discard;
        }
        float g = texture2D(uMap, gl_PointCoord).r;
        float a = g * vA;
        if (a < 0.004) discard;
        gl_FragColor = vec4(uColor * a, a);
      }`}),d=new Jr(c,u);d.frustumCulled=!1,d.renderOrder=6,n.add(d);let p=t?t.x:-120,m=t?t.z:500,v=980,g=84,x=new tn(2.4,40,v,28,12,!0),S=new pt({transparent:!0,depthWrite:!1,side:Un,blending:Ei,uniforms:Pi({}),vertexShader:`
      varying float vY;
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vWPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vY = position.y / ${v.toFixed(1)} + 0.5;
        vec4 mv = viewMatrix * wp;
        vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      precision highp float;
      uniform float uTime, uRevealS, uRevealActive;
      uniform vec3 uRevealOrigin;
      varying float vY;
      varying vec3 vN;
      varying vec3 vV;
      varying vec3 vWPos;
      float revealAge(vec3 wp) { return uRevealS - log(1.0 + length(wp - uRevealOrigin) * 0.004); }
      void main() {
        float facing = abs(dot(normalize(vN), normalize(vV)));
        float edge = pow(facing, 1.6);
        float fall = pow(1.0 - clamp(vY, 0.0, 1.0), 1.7);
        float pulse = 0.62 + 0.24 * sin(vY * 46.0 - uTime * 2.6) + 0.14 * sin(vY * 17.0 + uTime * 1.1);
        float a = edge * fall * pulse * 0.72;
        vec3 col = mix(vec3(0.50, 0.90, 1.0), vec3(0.78, 0.98, 1.0), fall) * (1.5 + 2.2 * fall);
        if (uRevealActive > 0.5) {
          float rAge = revealAge(vWPos);
          if (rAge < 1.45) discard;
          a *= smoothstep(1.45, 1.9, rAge);
        }
        gl_FragColor = vec4(col * a, a);
      }`}),M=new st(x,S);M.position.set(p,g+v/2,m),M.frustumCulled=!1,M.renderOrder=5,n.add(M);let _=new At;_.setAttribute("position",new kt(new Float32Array([p,g+1.5,m,p,g+40,m]),3)),_.setAttribute("aSize",new kt(new Float32Array([70,48]),1)),_.setAttribute("aAlpha",new kt(new Float32Array([0.85,0.5]),1));let E=u.clone();E.uniforms.uColor.value=new Ne(0.55,0.92,1),E.uniforms.uPix=u.uniforms.uPix;let R=new Jr(_,E);R.frustumCulled=!1,R.renderOrder=6,n.add(R);function y(b,A,L){let I=Math.tan(na.degToRad((A.fov||50)*0.5));u.uniforms.uPix.value=L/(2*I);for(let U=0;U<r;U++){let B=i[U],D=((B.ph+b*B.w)%1+1)%1,H,Y,z;if(B.kind==="steam"){let ne=Math.sin(Math.PI*D);H=B.x+Math.sin(D*3.1+B.ph*9)*B.spread*D*0.55+B.drift*D,Y=B.y+B.rise*D,z=B.z+Math.cos(D*2.7+B.ph*7)*B.spread*D*0.55+B.drift*D*0.4,a[U]=B.s0+(B.s1-B.s0)*D,l[U]=B.a0*ne*ne*0.9}else H=B.x+B.vx*D,Y=B.y+B.vy*D,z=B.z+B.vz*D,a[U]=B.s0+(B.s1-B.s0)*D,l[U]=B.a0*Math.sin(Math.PI*Math.pow(D,0.7));o[U*3]=H,o[U*3+1]=Y,o[U*3+2]=z}if(c.attributes.position.needsUpdate=!0,c.attributes.aSize.needsUpdate=!0,c.attributes.aAlpha.needsUpdate=!0,E.uniforms.uPix.value=u.uniforms.uPix.value,f.holo)f.holo.opacity=0.88+0.05*Math.sin(b*6.1)+0.03*Math.sin(b*17.3)}return{group:n,update:y}}var n1=Math.PI*2,Qh=`
float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float vnoise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i);
  float n100 = hash13(i + vec3(1, 0, 0));
  float n010 = hash13(i + vec3(0, 1, 0));
  float n110 = hash13(i + vec3(1, 1, 0));
  float n001 = hash13(i + vec3(0, 0, 1));
  float n101 = hash13(i + vec3(1, 0, 1));
  float n011 = hash13(i + vec3(0, 1, 1));
  float n111 = hash13(i + vec3(1, 1, 1));
  return mix(mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
             mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y), f.z);
}
float fbm(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec3(11.3, 4.7, 7.9); a *= 0.5; }
  return s;
}
`;function hx(){let e=new pt({side:Wr,depthWrite:!1,depthTest:!0,fog:!1,uniforms:Pi({}),vertexShader:`
      varying vec3 vDir;
      varying vec3 vWPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      precision highp float;
      uniform float uRevealS, uRevealActive, uTime;
      uniform vec3 uRevealOrigin, uSunDir;
      varying vec3 vDir;
      varying vec3 vWPos;
      float revealAge(vec3 wp) { return uRevealS - log(1.0 + length(wp - uRevealOrigin) * 0.004); }
      ${Qh}
      // Yıldız katmanı: yön hücrelerinde parlak noktalar.
      float stars(vec3 d, float scale, float thr, float sz) {
        vec3 p = d * scale;
        vec3 ip = floor(p), fp = fract(p);
        vec3 h = vec3(hash13(ip), hash13(ip + 17.3), hash13(ip + 41.9));
        if (h.x < thr) return 0.0;
        vec3 c = 0.15 + 0.7 * vec3(h.y, hash13(ip + 7.7), h.z);
        float dist = length(fp - c);
        return smoothstep(sz, 0.0, dist) * (0.35 + 0.65 * h.y);
      }
      void main() {
        vec3 d = normalize(vDir);
        float el = d.y;
        // Ufuk gradyanı: koyu teal gece → derin uzay laciverti.
        vec3 col = mix(vec3(0.012, 0.028, 0.045), vec3(0.004, 0.010, 0.024), clamp(el * 1.6 + 0.35, 0.0, 1.0));
        col += vec3(0.010, 0.030, 0.036) * exp(-abs(el) * 9.0) * 0.9;

        // Samanyolu kuşağı: büyük daire + toz şeridi + yıldız yoğunluğu.
        vec3 gN = normalize(vec3(-0.47, 0.75, 0.40));
        float bd = dot(d, gN);
        float band = exp(-bd * bd * 22.0);
        float bandWide = exp(-bd * bd * 5.5);
        vec3 e1 = normalize(cross(gN, vec3(0.0, 0.0, 1.0)));
        vec3 e2 = cross(gN, e1);
        float ga = atan(dot(d, e2), dot(d, e1));
        float core = exp(-pow((ga - 0.55) / 0.75, 2.0));
        float n1 = fbm(d * 7.0 + vec3(3.1, 1.7, 9.2));
        float n2 = fbm(d * 21.0 + vec3(7.7, 2.2, 4.1));
        float dust = smoothstep(0.42, 0.62, n2) * (1.0 - 0.5 * smoothstep(0.55, 0.8, n1));
        vec3 mwCol = mix(vec3(0.20, 0.29, 0.42), vec3(0.72, 0.56, 0.36), core * 0.9);
        mwCol = mix(mwCol, vec3(0.85, 0.80, 0.70), core * smoothstep(0.6, 0.9, n1));
        float mw = band * (0.35 + 0.9 * n1) * (1.0 - 0.75 * dust) + bandWide * 0.16 * (0.4 + 0.6 * n2);
        col += mwCol * mw * (0.72 + 1.05 * core);

        // Yıldız alanı: üç yoğunluk katmanı + kuşakta yoğunlaşma.
        float s1 = stars(d, 240.0, 0.72, 0.28);
        float s2 = stars(d, 520.0, 0.80, 0.24);
        float s3 = stars(d, 900.0, 0.86, 0.20);
        float sBand = stars(d, 1400.0, 0.60, 0.22) * (0.25 + 1.6 * band);
        vec3 sc = vec3(0.95, 0.97, 1.0) * (s1 * 1.5 + s2 * 0.8 + s3 * 0.45 + sBand * 0.55);
        // Sıcak/soğuk yıldız tonu: yön hücresine göre hafif renk kayması.
        float tint = hash13(floor(d * 120.0));
        sc *= mix(vec3(0.78, 0.88, 1.0), vec3(1.0, 0.92, 0.78), tint);
        col += sc;

        // Keşif dalgası geçişi: tel çerçeve → beyaz kil → gri → tam renk.
        if (uRevealActive > 0.5) {
          float rAge = revealAge(vWPos);
          if (rAge < 0.0) { gl_FragColor = vec4(col * 0.45 + vec3(0.014, 0.030, 0.046), 1.0); return; }
          float fade = smoothstep(0.0, 0.4, rAge);
          if (rAge < 0.55) {
            // Küresel koordinat tel çerçevesi (boylam + enlem çizgileri).
            vec3 sp = vec3(atan(d.z, d.x), asin(clamp(d.y, -1.0, 1.0)), 0.0);
            float lonL = abs(fract(sp.x / (3.14159 / 14.0)) - 0.5);
            float latL = abs(fract(sp.y / (3.14159 / 10.0)) - 0.5);
            float wire = max(smoothstep(0.44, 0.5, lonL), smoothstep(0.44, 0.5, latL));
            if (wire < 0.25) discard;
            float frontGlow = 1.0 - clamp(rAge / 0.55, 0.0, 1.0);
            col = mix(vec3(0.22, 0.82, 1.0), vec3(0.90, 0.99, 1.0), wire) * (1.1 + 1.6 * frontGlow);
          } else if (rAge < 1.0) {
            col = vec3(0.78 + 0.10 * clamp(d.y, 0.0, 1.0)) * fade;
          } else if (rAge < 1.45) {
            col = vec3(dot(col, vec3(0.299, 0.587, 0.114)) * 1.02 + 0.012) * fade;
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }`}),t=new st(new An(20000,64,40),e);return t.frustumCulled=!1,t.renderOrder=-10,t}function ux(){let e=new P(Math.sin(-0.32),0.13,-Math.cos(-0.32)).normalize(),t=15000,n=5200,i=e.clone().multiplyScalar(15000),s=new pt({uniforms:Pi({uPlanetRadius:{value:5200}}),vertexShader:`
      varying vec3 vN;
      varying vec3 vL;
      varying vec3 vWPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        vL = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      precision highp float;
      uniform float uRevealS, uRevealActive, uTime;
      uniform vec3 uRevealOrigin, uSunDir;
      varying vec3 vN;
      varying vec3 vL;
      varying vec3 vWPos;
      float revealAge(vec3 wp) { return uRevealS - log(1.0 + length(wp - uRevealOrigin) * 0.004); }
      ${Qh}

      // Bulut kuşakları + fırtına girdapları.
      vec3 giantSurface(vec3 l, float t) {
        float lat = asin(clamp(l.y, -1.0, 1.0));
        float lon = atan(l.z, l.x);
        // Zonal akış: zamanla boylam sürüklenmesi.
        float flow = t * 0.012;
        float turb = fbm(vec3(lon * 2.4 + flow * (1.0 + lat), lat * 7.0, 3.0 + t * 0.01));
        float turb2 = fbm(vec3(lon * 7.0 - flow * 2.2, lat * 16.0, 8.5));
        float turb3 = fbm(vec3(lon * 18.0 + flow * 3.0, lat * 30.0, 1.3));
        float warp = (turb - 0.5) * 0.10 + (turb2 - 0.5) * 0.035;
        float b = lat + warp;
        // Kuşak salınımı: geniş altın/kehribar/sütlü krem bantlar.
        float band1 = sin(b * 9.5 + 0.4);
        float band2 = sin(b * 21.0 - 1.1 + 2.0 * turb);
        float band3 = sin(b * 46.0 + 0.7 * turb2);
        float k = 0.5 + 0.5 * (0.55 * band1 + 0.30 * band2 + 0.15 * band3);
        vec3 cGold = vec3(0.95, 0.71, 0.30);
        vec3 cCream = vec3(0.99, 0.87, 0.58);
        vec3 cAmber = vec3(0.72, 0.42, 0.15);
        vec3 cRust = vec3(0.58, 0.32, 0.13);
        vec3 col = mix(cAmber, cGold, smoothstep(0.15, 0.6, k));
        col = mix(col, cCream, smoothstep(0.62, 0.95, k));
        col = mix(col, cRust, smoothstep(0.35, 0.85, turb3) * 0.42);
        // Kutuplar: hafif camgöbeği-gri soğuk pus.
        float pole = smoothstep(0.72, 1.05, abs(lat));
        col = mix(col, vec3(0.50, 0.60, 0.64), pole * 0.65);
        // Büyük fırtınalar: üç oval girdap (lat, lon, yarıçap, dönüş).
        vec3 storms[3];
        storms[0] = vec3(-0.34, 0.9, 0.17);
        storms[1] = vec3(0.22, -2.1, 0.13);
        storms[2] = vec3(0.48, 2.4, 0.11);
        for (int i = 0; i < 3; i++) {
          vec3 st = storms[i];
          float dLat = (lat - st.x) / st.z;
          float dLon = (atan(sin(lon - st.y), cos(lon - st.y))) / (st.z * 1.7);
          float r2 = dLat * dLat + dLon * dLon;
          float sw = atan(dLat, dLon);
          float spiral = sin(sw * 2.0 - r2 * 9.0 + t * 0.06 * (i == 0 ? 1.0 : -1.0));
          float storm = exp(-r2 * 1.2) * (0.6 + 0.4 * spiral);
          vec3 sc = i == 0 ? vec3(0.96, 0.78, 0.55) : vec3(0.90, 0.84, 0.74);
          col = mix(col, sc, clamp(storm * 0.9, 0.0, 0.85));
          col *= 1.0 - 0.18 * exp(-r2 * 2.6) * smoothstep(0.1, 0.6, 1.0 - storm);
        }
        return col;
      }

      void main() {
        vec3 N = normalize(vN);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWPos);
        vec3 l = normalize(vL);
        vec3 base = giantSurface(l, uTime);
        // Terminatör: yumuşak geçişli yarım küre aydınlatması.
        float ndl = dot(N, L);
        float lit = smoothstep(-0.16, 0.42, ndl);
        float diff = pow(max(ndl, 0.0), 0.9) * 1.35 + 0.08;
        // Gece tarafı: çok koyu kızıl-esmer, hafif sıcak şimşek bulutları.
        vec3 night = base * vec3(0.10, 0.07, 0.05);
        vec3 day = base * diff * vec3(1.02, 0.96, 0.88) + base * 0.05;
        vec3 col = mix(night, day, lit);
        // Limb darkening + atmosfer halesi.
        float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.2);
        col += vec3(0.55, 0.78, 0.86) * rim * (0.25 + 0.75 * lit) * 0.55;
        col *= 1.0 - 0.18 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.0);
        // Keşif dalgası geçişi.
        if (uRevealActive > 0.5) {
          float rAge = revealAge(vWPos);
          if (rAge < 0.0) discard;
          float fade = smoothstep(0.0, 0.35, rAge);
          if (rAge < 0.55) {
            vec3 gp = l * 26.0;
            vec3 fw = fwidth(gp);
            vec3 gr = abs(fract(gp) - 0.5);
            vec3 l3 = 1.0 - smoothstep(vec3(0.0), vec3(0.06) + fw * 0.9, gr);
            float wl = max(l3.x, max(l3.y, l3.z));
            float far = max(fw.x, max(fw.y, fw.z));
            wl = mix(wl, 1.0, smoothstep(0.10, 0.22, far));
            if (wl < 0.18) discard;
            float frontGlow = 1.0 - clamp(rAge / 0.55, 0.0, 1.0);
            col = mix(vec3(0.22, 0.82, 1.0), vec3(0.90, 0.99, 1.0), wl) * (1.15 + 1.5 * frontGlow);
          } else if (rAge < 1.0) {
            float fres = pow(1.0 - abs(dot(N, V)), 2.0);
            col = vec3(0.72 + 0.15 * clamp(ndl, 0.0, 1.0) + 0.12 * fres) * fade;
          } else if (rAge < 1.45) {
            col = vec3(dot(col, vec3(0.299, 0.587, 0.114)) * 1.05 + 0.015) * fade;
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }`}),r=new An(5200,96,64),o=new st(r,s);return o.position.copy(i),o.frustumCulled=!1,{mesh:o,center:i}}function dx(e){let i=new pt({transparent:!0,depthWrite:!1,side:Un,fog:!1,uniforms:Pi({uRin:{value:6300},uRout:{value:12100},uPlanetPos:{value:e.clone()},uPlanetR:{value:5200}}),vertexShader:`
      varying vec3 vWPos;
      varying float vR;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vR = length(position.xy);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      precision highp float;
      uniform float uRevealS, uRevealActive, uTime, uRin, uRout, uPlanetR;
      uniform vec3 uRevealOrigin, uSunDir, uPlanetPos;
      varying vec3 vWPos;
      varying float vR;
      float revealAge(vec3 wp) { return uRevealS - log(1.0 + length(wp - uRevealOrigin) * 0.004); }
      float band(float u, float c, float w) { return 1.0 - smoothstep(w, w * 2.0, abs(u - c)); }
      void main() {
        float u = clamp((vR - uRin) / (uRout - uRin), 0.0, 1.0);
        // Ana kuşaklar ve boşluklar.
        float dens = smoothstep(0.015, 0.08, u) * (1.0 - smoothstep(0.92, 1.0, u));
        dens *= 0.62 + 0.20 * sin(u * 172.0) + 0.12 * sin(u * 53.0 + 1.3) + 0.07 * sin(u * 311.0 + 0.4);
        dens *= 1.0 - 0.92 * band(u, 0.30, 0.018);
        dens *= 1.0 - 0.85 * band(u, 0.57, 0.013);
        dens *= 1.0 - 0.65 * band(u, 0.72, 0.008);
        dens *= 1.0 - 0.45 * band(u, 0.44, 0.010);
        // İnce ringlet dokusu (yüksek frekans çizgileri).
        float fine = 0.5 + 0.5 * sin(u * 640.0 + sin(u * 47.0) * 2.0);
        dens *= 0.72 + 0.42 * fine * fine;
        dens = clamp(dens, 0.0, 1.0);
        // Renk: içte kehribar-altın, ortada krem, dışta buzlu camgöbeği-gri toz.
        vec3 cInner = vec3(0.88, 0.70, 0.42);
        vec3 cMid = vec3(0.96, 0.88, 0.72);
        vec3 cOuter = vec3(0.62, 0.74, 0.80);
        vec3 col = mix(cInner, cMid, smoothstep(0.08, 0.42, u));
        col = mix(col, cOuter, smoothstep(0.55, 0.98, u) * 0.8);
        col *= 0.85 + 0.25 * sin(u * 97.0 + 0.6);
        // Gezegen gölgesi: güneş yönünde gezegen arkasında kalan halka karanlık.
        vec3 rel = vWPos - uPlanetPos;
        float along = dot(rel, normalize(uSunDir));
        float perp = length(rel - normalize(uSunDir) * along);
        float shadow = (along < 0.0) ? smoothstep(uPlanetR * 0.9, uPlanetR * 1.08, perp) : 1.0;
        shadow = mix(0.12, 1.0, shadow);
        float alpha = dens * 0.82 * shadow;
        float bright = mix(0.55, 1.35, shadow);
        col *= bright;
        if (uRevealActive > 0.5) {
          float rAge = revealAge(vWPos);
          if (rAge < 0.0) discard;
          alpha *= smoothstep(0.0, 0.3, rAge);
          if (rAge < 0.55) {
            float wire = abs(fract(u * 34.0) - 0.5);
            if (wire > 0.16) discard;
            col = vec3(0.30, 0.86, 1.0) * 1.25;
            alpha = 0.9;
          } else if (rAge < 1.0) {
            col = vec3(0.80, 0.80, 0.80) * 0.75;
          } else if (rAge < 1.45) {
            col = vec3(dot(col, vec3(0.299, 0.587, 0.114)) * 1.05 + 0.02);
          }
        }
        gl_FragColor = vec4(col, alpha);
      }`}),s=new st(new to(6300,12100,256,1),i);return s.position.copy(e),s.rotation.set(-Math.PI/2+0.5,0.22,0.16),s.frustumCulled=!1,s.renderOrder=2,s}function $h(e){let t=new We;t.name="sky",e.add(t);let n=hx(),{mesh:i,center:s}=ux(),r=dx(s);return t.add(n,i,r),{group:t,update(o){qt.uTime.value=o}}}var Xa=62;function nu(e){let t=e.length,n=[];for(let i=0;i<t;i++)if(i===0||i===t-1)n.push(new P(0,0,0));else{let s=e[i+1].t-e[i-1].t;n.push(e[i+1].p.clone().sub(e[i-1].p).multiplyScalar(1/s))}return{keys:e,tang:n,at(i){if(i<=e[0].t)return e[0].p.clone();if(i>=e[t-1].t)return e[t-1].p.clone();let s=0;while(s<t-2&&i>e[s+1].t)s++;let r=e[s],o=e[s+1],a=o.t-r.t,l=(i-r.t)/a,c=l*l,h=c*l,u=2*h-3*c+1,d=h-2*c+l,p=-2*h+3*c,m=h-c;return r.p.clone().multiplyScalar(u).add(n[s].clone().multiplyScalar(d*a)).add(o.p.clone().multiplyScalar(p)).add(n[s+1].clone().multiplyScalar(m*a))}}}var Za=[{t:0,p:new P(70,150,470),l:new P(-150,90,-400),f:50},{t:7,p:new P(52,108,320),l:new P(-110,60,-330),f:50},{t:13.4,p:new P(34,58,172),l:new P(-28,20,-40),f:53},{t:17.4,p:new P(4,12,48),l:new P(42,6,2),f:60},{t:21,p:new P(58,4.6,0),l:new P(132,4.6,0),f:64},{t:24.2,p:new P(118,4.4,0),l:new P(178,4.8,0),f:66},{t:26.2,p:new P(142,4.3,0),l:new P(196,4.6,0),f:66},{t:29.4,p:new P(168,4.3,-2),l:new P(212,6.2,-12),f:66},{t:32,p:new P(226,4.5,-2),l:new P(268,5.2,0),f:64},{t:33.6,p:new P(252,5,0),l:new P(296,6.4,0),f:62},{t:35.4,p:new P(270,5.4,0),l:new P(290,7,-2),f:62},{t:37,p:new P(268,8,-10),l:new P(220,24,-46),f:60},{t:40.4,p:new P(200,36,-60),l:new P(60,76,-112),f:58},{t:43.4,p:new P(120,82,-118),l:new P(0,98,-130),f:57},{t:46,p:new P(58,130,-148),l:new P(0,100,-130),f:56},{t:49.4,p:new P(26,190,-190),l:new P(-150,128,50),f:56},{t:53.4,p:new P(92,228,-160),l:new P(-330,235,390),f:56},{t:62,p:new P(100,240,-140),l:new P(-368,275,380),f:56}],fx=nu(Za.map((e)=>({t:e.t,p:e.p}))),px=nu(Za.map((e)=>({t:e.t,p:e.l})));function mx(e){let t=Za;if(e<=t[0].t)return t[0].f;if(e>=t[t.length-1].t)return t[t.length-1].f;let n=0;while(n<t.length-2&&e>t[n+1].t)n++;let i=t[n],s=t[n+1],r=(e-i.t)/(s.t-i.t);return r=r*r*(3-2*r),i.f+(s.f-i.f)*r}var ri=document.getElementById("stage"),pn=new Ca({canvas:ri,antialias:!1,powerPreference:"high-performance",stencil:!1});pn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));pn.setSize(window.innerWidth,window.innerHeight);pn.outputColorSpace=qr;pn.toneMapping=Vr;pn.toneMappingExposure=0.98;pn.shadowMap.enabled=!0;pn.shadowMap.type=uc;var rn=new Ws;rn.background=new Ne(330514);rn.fog=new Zr(1321018,0.000032);Oh();var iu=new ss(pn),gx=iu.fromScene(new Pa,0.04).texture;rn.environment=gx;rn.environmentIntensity=0.45;iu.dispose();var xx=za,ln=new Ea(16773596,2.9);ln.position.copy(xx).multiplyScalar(600);ln.castShadow=!0;ln.shadow.mapSize.set(4096,4096);ln.shadow.camera.near=50;ln.shadow.camera.far=1600;ln.shadow.camera.left=-520;ln.shadow.camera.right=520;ln.shadow.camera.top=520;ln.shadow.camera.bottom=-520;ln.shadow.bias=-0.0004;ln.shadow.normalBias=0.06;rn.add(ln,ln.target);ln.target.position.set(0,0,0);var vx=new Sa(8369352,1451052,0.72);rn.add(vx);var fn=new on(50,window.innerWidth/window.innerHeight,0.4,30000),y1=Wh(rn),Ja=Xh(rn),su=Yh(rn),ru=Jh(rn),ou=jh(rn,Ja.skynet),au=$h(rn),_x=new St(window.innerWidth,window.innerHeight,{type:an,samples:4,colorSpace:Ec}),kn=new La(pn,_x);kn.addPass(new Na(rn,fn));var cr=new xn(rn,fn,window.innerWidth,window.innerHeight);cr.output=xn.OUTPUT.Default;cr.blendIntensity=1;cr.updateGtaoMaterial({radius:3.2,distanceExponent:1.6,thickness:1.4,scale:1.15,samples:16,distanceFallOff:1,screenSpaceRadius:!1});cr.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,radiusExponent:1,rings:2,samples:16});kn.addPass(cr);var yx=new Ri(new ie(window.innerWidth,window.innerHeight),0.2,0.3,1.7);kn.addPass(yx);kn.addPass(new Oa);var Mx=new Ba;kn.addPass(Mx);var Vt=0,gi=!0,eu=performance.now(),Ms=0,Fi=0,qa=0,Ya=0,Ka=!1,xo=0,tu=document.getElementById("hud");function ja(e){let t=fx.at(e),n=px.at(e);if(fn.position.copy(t),fn.fov=mx(e),fn.lookAt(n),Ms!==0||Fi!==0)fn.rotateOnWorldAxis(new P(0,1,0),Ms),fn.rotateX(Fi);fn.updateProjectionMatrix()}function lu(e){requestAnimationFrame(lu);let t=Math.min(0.1,(e-eu)/1000);if(eu=e,gi)Vt+=t;if(Vt>Xa)Vt=Xa,gi=!1;if(ja(Vt),uo(Vt),au.update(Vt),Ja.update(Vt),su.update(Vt),ru.update(Vt),ou.update(Vt,fn,pn.domElement.height),kn.render(),tu)tu.style.opacity=Vt>3||!gi?"0":"0.85"}window.addEventListener("keydown",(e)=>{if(e.code==="Space")gi=!gi,e.preventDefault();else if(e.code==="KeyR")Vt=0,gi=!0,Ms=0,Fi=0;else if(e.code==="ArrowLeft")Vt=Math.max(0,Vt-2);else if(e.code==="ArrowRight")Vt=Math.min(Xa,Vt+2)});ri.addEventListener("pointerdown",(e)=>{if(Ka=!0,xo=0,qa=e.clientX,Ya=e.clientY,e.isTrusted)ri.setPointerCapture(e.pointerId)});ri.addEventListener("pointermove",(e)=>{if(!Ka)return;let t=e.clientX-qa,n=e.clientY-Ya;qa=e.clientX,Ya=e.clientY,xo+=Math.abs(t)+Math.abs(n),Ms-=t*0.0035,Fi=Math.max(-0.85,Math.min(0.85,Fi-n*0.0035))});ri.addEventListener("pointerup",(e)=>{if(Ka=!1,ri.hasPointerCapture&&ri.hasPointerCapture(e.pointerId))ri.releasePointerCapture(e.pointerId)});ri.addEventListener("click",()=>{if(xo>6){xo=0;return}Vt=0,gi=!0,Ms=0,Fi=0});window.addEventListener("resize",()=>{let{innerWidth:e,innerHeight:t}=window;pn.setSize(e,t),kn.setSize(e,t),fn.aspect=e/t,fn.updateProjectionMatrix()});ja(0);uo(0);kn.render();requestAnimationFrame(lu);window.__spaceport={camera:fn,scene:rn,composer:kn,renderer:pn,setTime(e){Vt=e,gi=!1,Ms=0,Fi=0,ja(e),uo(e),au.update(e),Ja.update(e),su.update(e),ru.update(e),ou.update(e,fn,pn.domElement.height),kn.render()}};})();
