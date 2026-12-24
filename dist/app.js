(()=>{var ic=2;var Ts=1,Hn=2,jn=0,sc=1,qt=2;var rc=5;var Xs=100;var qs=200;var Ko=206;var jo=208;var oc=1,ac=2,lc=3,qr=4,cc=5,hc=6,uc=7;var Si=1000,Qo=1001;var Rs=1003;var Yr=1006;var dc=1008;var fc=1009;var Cn=1016;var pc=1020;var mc=1023;var gc=1027;var xc="",Zr="srgb",vc="srgb-linear";var _c="srgb";var yc=35048;function uu(e){for(let n=e.length-1;n>=0;--n)if(e[n]>=65535)return!0;return!1}function du(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Wr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function fu(){let e=Wr("canvas");return e.style.display="block",e}var al={},bs=null;function ll(...e){let n="THREE."+e.shift();if(bs)bs("log",n,...e);else console.log(n,...e)}function Sc(e){let n=e[0];if(typeof n==="string"&&n.startsWith("TSL:")){let t=e[1];if(t&&t.isStackTrace)e[0]+=" "+t.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function We(...e){e=Sc(e);let n="THREE."+e.shift();if(bs)bs("warn",n,...e);else{let t=e[0];if(t&&t.isStackTrace)console.warn(t.getError(n));else console.warn(n,...e)}}function Je(...e){e=Sc(e);let n="THREE."+e.shift();if(bs)bs("error",n,...e);else{let t=e[0];if(t&&t.isStackTrace)console.error(t.getError(n));else console.error(n,...e)}}function ys(...e){let n=e.join(" ");if(n in al)return;al[n]=!0,We(...e)}function pu(e,n,t){return new Promise(function(s,i){function r(){switch(e.clientWaitSync(n,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:s()}}setTimeout(r,t)})}var mu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ui{addEventListener(e,n){if(this._listeners===void 0)this._listeners={};let t=this._listeners;if(t[e]===void 0)t[e]=[];if(t[e].indexOf(n)===-1)t[e].push(n)}hasEventListener(e,n){let t=this._listeners;if(t===void 0)return!1;return t[e]!==void 0&&t[e].indexOf(n)!==-1}removeEventListener(e,n){let t=this._listeners;if(t===void 0)return;let s=t[e];if(s!==void 0){let i=s.indexOf(n);if(i!==-1)s.splice(i,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let t=n[e.type];if(t!==void 0){e.target=this;let s=t.slice(0);for(let i=0,r=s.length;i<r;i++)s[i].call(this,e);e.target=null}}}var xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mo=Math.PI/180,Yo=180/Math.PI;function Ys(){let e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(xn[e&255]+xn[e>>8&255]+xn[e>>16&255]+xn[e>>24&255]+"-"+xn[n&255]+xn[n>>8&255]+"-"+xn[n>>16&15|64]+xn[n>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]).toLowerCase()}function st(e,n,t){return Math.max(n,Math.min(t,e))}function gu(e,n){return(e%n+n)%n}function wo(e,n,t){return(1-t)*e+t*n}function xu(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function $o(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vu(e,n){if(n.constructor===Float32Array)return e;let t=$o(n);if(t===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/t,-1)}function _u(e,n){if(n.constructor===Float32Array)return e;let t=$o(n);if(t===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*t)}class we{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,t=this.y,s=e.elements;return this.x=s[0]*n+s[3]*t+s[6],this.y=s[1]*n+s[4]*t+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this}clampLength(e,n){let t=this.length();return this.divideScalar(t||1).multiplyScalar(st(t,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let t=this.dot(e)/n;return Math.acos(st(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,t=this.y-e.y;return n*n+t*t}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,t){return this.x=e.x+(n.x-e.x)*t,this.y=e.y+(n.y-e.y)*t,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let t=Math.cos(n),s=Math.sin(n),i=this.x-e.x,r=this.y-e.y;return this.x=i*t-r*s+e.x,this.y=i*s+r*t+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fn{constructor(e=0,n=0,t=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=t,this._w=s}static slerpFlat(e,n,t,s,i,r,o){let a=t[s+0],l=t[s+1],c=t[s+2],u=t[s+3],f=i[r+0],d=i[r+1],v=i[r+2],m=i[r+3];if(u!==m||a!==f||l!==d||c!==v){let x=a*f+l*d+c*v+u*m;if(x<0)f=-f,d=-d,v=-v,m=-m,x=-x;let p=1-o;if(x<0.9995){let h=Math.acos(x),_=Math.sin(h);p=Math.sin(p*h)/_,o=Math.sin(o*h)/_,a=a*p+f*o,l=l*p+d*o,c=c*p+v*o,u=u*p+m*o}else{a=a*p+f*o,l=l*p+d*o,c=c*p+v*o,u=u*p+m*o;let h=1/Math.sqrt(a*a+l*l+c*c+u*u);a*=h,l*=h,c*=h,u*=h}}e[n]=a,e[n+1]=l,e[n+2]=c,e[n+3]=u}static multiplyQuaternionsFlat(e,n,t,s,i,r){let o=t[s],a=t[s+1],l=t[s+2],c=t[s+3],u=i[r],f=i[r+1],d=i[r+2],v=i[r+3];return e[n]=o*v+c*u+a*d-l*f,e[n+1]=a*v+c*f+l*u-o*d,e[n+2]=l*v+c*d+o*f-a*u,e[n+3]=c*v-o*u-a*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,t,s){return this._x=e,this._y=n,this._z=t,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let{_x:t,_y:s,_z:i,_order:r}=e,{cos:o,sin:a}=Math,l=o(t/2),c=o(s/2),u=o(i/2),f=a(t/2),d=a(s/2),v=a(i/2);switch(r){case"XYZ":this._x=f*c*u+l*d*v,this._y=l*d*u-f*c*v,this._z=l*c*v+f*d*u,this._w=l*c*u-f*d*v;break;case"YXZ":this._x=f*c*u+l*d*v,this._y=l*d*u-f*c*v,this._z=l*c*v-f*d*u,this._w=l*c*u+f*d*v;break;case"ZXY":this._x=f*c*u-l*d*v,this._y=l*d*u+f*c*v,this._z=l*c*v+f*d*u,this._w=l*c*u-f*d*v;break;case"ZYX":this._x=f*c*u-l*d*v,this._y=l*d*u+f*c*v,this._z=l*c*v-f*d*u,this._w=l*c*u+f*d*v;break;case"YZX":this._x=f*c*u+l*d*v,this._y=l*d*u+f*c*v,this._z=l*c*v-f*d*u,this._w=l*c*u-f*d*v;break;case"XZY":this._x=f*c*u-l*d*v,this._y=l*d*u-f*c*v,this._z=l*c*v+f*d*u,this._w=l*c*u+f*d*v;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(n===!0)this._onChangeCallback();return this}setFromAxisAngle(e,n){let t=n/2,s=Math.sin(t);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,t=n[0],s=n[4],i=n[8],r=n[1],o=n[5],a=n[9],l=n[2],c=n[6],u=n[10],f=t+o+u;if(f>0){let d=0.5/Math.sqrt(f+1);this._w=0.25/d,this._x=(c-a)*d,this._y=(i-l)*d,this._z=(r-s)*d}else if(t>o&&t>u){let d=2*Math.sqrt(1+t-o-u);this._w=(c-a)/d,this._x=0.25*d,this._y=(s+r)/d,this._z=(i+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-t-u);this._w=(i-l)/d,this._x=(s+r)/d,this._y=0.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+u-t-o);this._w=(r-s)/d,this._x=(i+l)/d,this._y=(a+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let t=e.dot(n)+1;if(t<0.00000001)if(t=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=t;else this._x=0,this._y=-e.z,this._z=e.y,this._w=t;else this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=t;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,n){let t=this.angleTo(e);if(t===0)return this;let s=Math.min(1,n/t);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let{_x:t,_y:s,_z:i,_w:r}=e,{_x:o,_y:a,_z:l,_w:c}=n;return this._x=t*c+r*o+s*l-i*a,this._y=s*c+r*a+i*o-t*l,this._z=i*c+r*l+t*a-s*o,this._w=r*c-t*o-s*a-i*l,this._onChangeCallback(),this}slerp(e,n){let{_x:t,_y:s,_z:i,_w:r}=e,o=this.dot(e);if(o<0)t=-t,s=-s,i=-i,r=-r,o=-o;let a=1-n;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,n=Math.sin(n*l)/c,this._x=this._x*a+t*n,this._y=this._y*a+s*n,this._z=this._z*a+i*n,this._w=this._w*a+r*n,this._onChangeCallback()}else this._x=this._x*a+t*n,this._y=this._y*a+s*n,this._z=this._z*a+i*n,this._w=this._w*a+r*n,this.normalize();return this}slerpQuaternions(e,n,t){return this.copy(e).slerp(n,t)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),t=Math.random(),s=Math.sqrt(1-t),i=Math.sqrt(t);return this.set(s*Math.sin(e),s*Math.cos(e),i*Math.sin(n),i*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,n=0,t=0){this.x=e,this.y=n,this.z=t}set(e,n,t){if(t===void 0)t=this.z;return this.x=e,this.y=n,this.z=t,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(cl.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(cl.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,t=this.y,s=this.z,i=e.elements;return this.x=i[0]*n+i[3]*t+i[6]*s,this.y=i[1]*n+i[4]*t+i[7]*s,this.z=i[2]*n+i[5]*t+i[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,t=this.y,s=this.z,i=e.elements,r=1/(i[3]*n+i[7]*t+i[11]*s+i[15]);return this.x=(i[0]*n+i[4]*t+i[8]*s+i[12])*r,this.y=(i[1]*n+i[5]*t+i[9]*s+i[13])*r,this.z=(i[2]*n+i[6]*t+i[10]*s+i[14])*r,this}applyQuaternion(e){let n=this.x,t=this.y,s=this.z,{x:i,y:r,z:o,w:a}=e,l=2*(r*s-o*t),c=2*(o*n-i*s),u=2*(i*t-r*n);return this.x=n+a*l+r*u-o*c,this.y=t+a*c+o*l-i*u,this.z=s+a*u+i*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,t=this.y,s=this.z,i=e.elements;return this.x=i[0]*n+i[4]*t+i[8]*s,this.y=i[1]*n+i[5]*t+i[9]*s,this.z=i[2]*n+i[6]*t+i[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this}clampLength(e,n){let t=this.length();return this.divideScalar(t||1).multiplyScalar(st(t,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,t){return this.x=e.x+(n.x-e.x)*t,this.y=e.y+(n.y-e.y)*t,this.z=e.z+(n.z-e.z)*t,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let{x:t,y:s,z:i}=e,{x:r,y:o,z:a}=n;return this.x=s*a-i*o,this.y=i*r-t*a,this.z=t*o-s*r,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let t=e.dot(this)/n;return this.copy(e).multiplyScalar(t)}projectOnPlane(e){return Eo.copy(this).projectOnVector(e),this.sub(Eo)}reflect(e){return this.sub(Eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let t=this.dot(e)/n;return Math.acos(st(t,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,t=this.y-e.y,s=this.z-e.z;return n*n+t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,t){let s=Math.sin(n)*e;return this.x=s*Math.sin(t),this.y=Math.cos(n)*e,this.z=s*Math.cos(t),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,t){return this.x=e*Math.sin(n),this.y=t,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),t=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=t,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,t=Math.sqrt(1-n*n);return this.x=t*Math.cos(e),this.y=n,this.z=t*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Eo=new z,cl=new fn;class Qe{static{this.prototype.isMatrix3=!0}constructor(e,n,t,s,i,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,n,t,s,i,r,o,a,l)}set(e,n,t,s,i,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=n,c[4]=i,c[5]=a,c[6]=t,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,t=e.elements;return n[0]=t[0],n[1]=t[1],n[2]=t[2],n[3]=t[3],n[4]=t[4],n[5]=t[5],n[6]=t[6],n[7]=t[7],n[8]=t[8],this}extractBasis(e,n,t){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let t=e.elements,s=n.elements,i=this.elements,r=t[0],o=t[3],a=t[6],l=t[1],c=t[4],u=t[7],f=t[2],d=t[5],v=t[8],m=s[0],x=s[3],p=s[6],h=s[1],_=s[4],w=s[7],E=s[2],R=s[5],T=s[8];return i[0]=r*m+o*h+a*E,i[3]=r*x+o*_+a*R,i[6]=r*p+o*w+a*T,i[1]=l*m+c*h+u*E,i[4]=l*x+c*_+u*R,i[7]=l*p+c*w+u*T,i[2]=f*m+d*h+v*E,i[5]=f*x+d*_+v*R,i[8]=f*p+d*w+v*T,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],t=e[1],s=e[2],i=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return n*r*c-n*o*l-t*i*c+t*o*a+s*i*l-s*r*a}invert(){let e=this.elements,n=e[0],t=e[1],s=e[2],i=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],u=c*r-o*l,f=o*a-c*i,d=l*i-r*a,v=n*u+t*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return e[0]=u*m,e[1]=(s*l-c*t)*m,e[2]=(o*t-s*r)*m,e[3]=f*m,e[4]=(c*n-s*a)*m,e[5]=(s*i-o*n)*m,e[6]=d*m,e[7]=(t*a-l*n)*m,e[8]=(r*n-t*i)*m,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,t,s,i,r,o){let a=Math.cos(i),l=Math.sin(i);return this.set(t*a,t*l,-t*(a*r+l*o)+r+e,-s*l,s*a,-s*(-l*r+a*o)+o+n,0,0,1),this}scale(e,n){return ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(To.makeScale(e,n)),this}rotate(e){return ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(To.makeRotation(-e)),this}translate(e,n){return ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(To.makeTranslation(e,n)),this}makeTranslation(e,n){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,n,0,0,1);return this}makeRotation(e){let n=Math.cos(e),t=Math.sin(e);return this.set(n,-t,0,t,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,t=e.elements;for(let s=0;s<9;s++)if(n[s]!==t[s])return!1;return!0}fromArray(e,n=0){for(let t=0;t<9;t++)this.elements[t]=e[t+n];return this}toArray(e=[],n=0){let t=this.elements;return e[n]=t[0],e[n+1]=t[1],e[n+2]=t[2],e[n+3]=t[3],e[n+4]=t[4],e[n+5]=t[5],e[n+6]=t[6],e[n+7]=t[7],e[n+8]=t[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var To=new Qe,hl=new Qe().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ul=new Qe().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function yu(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(i,r,o){if(this.enabled===!1||r===o||!r||!o)return i;if(this.spaces[r].transfer==="srgb")i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")i.r=Ss(i.r),i.g=Ss(i.g),i.b=Ss(i.b);return i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){if(i==="")return"linear";return this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},n=[0.64,0.33,0.3,0.6,0.15,0.06],t=[0.2126,0.7152,0.0722],s=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:n,whitePoint:s,transfer:"linear",toXYZ:hl,fromXYZ:ul,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:n,whitePoint:s,transfer:"srgb",toXYZ:hl,fromXYZ:ul,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var it=yu();function _i(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Ss(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var os;class bc{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{if(os===void 0)os=Wr("canvas");os.width=e.width,os.height=e.height;let s=os.getContext("2d");if(e instanceof ImageData)s.putImageData(e,0,0);else s.drawImage(e,0,0,e.width,e.height);t=os}return t.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Wr("canvas");n.width=e.width,n.height=e.height;let t=n.getContext("2d");t.drawImage(e,0,0,e.width,e.height);let s=t.getImageData(0,0,e.width,e.height),i=s.data;for(let r=0;r<i.length;r++)i[r]=_i(i[r]/255)*255;return t.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let t=0;t<n.length;t++)if(n instanceof Uint8Array||n instanceof Uint8ClampedArray)n[t]=Math.floor(_i(n[t]/255)*255);else n[t]=_i(n[t]);return{data:n,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Su=0;class Jr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;if(typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement)e.set(n.videoWidth,n.videoHeight,0);else if(typeof VideoFrame<"u"&&n instanceof VideoFrame)e.set(n.displayWidth,n.displayHeight,0);else if(n!==null)e.set(n.width||0,n.height||0,n.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let n=e===void 0||typeof e==="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let t={uuid:this.uuid,url:""},s=this.data;if(s!==null){let i;if(Array.isArray(s)){i=[];for(let r=0,o=s.length;r<o;r++)if(s[r].isDataTexture)i.push(Ro(s[r].image));else i.push(Ro(s[r]))}else i=Ro(s);t.url=i}if(!n)e.images[this.uuid]=t;return t}}function Ro(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return bc.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return We("Texture: Unable to serialize Texture."),{}}var bu=0,Ao=new z;class jt extends Ui{constructor(e=jt.DEFAULT_IMAGE,n=jt.DEFAULT_MAPPING,t=1001,s=1001,i=1006,r=1008,o=1023,a=1009,l=jt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Ys(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=t,this.wrapT=s,this.magFilter=i,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let t=e[n];if(t===void 0){We(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){We(`Texture.setValues(): property '${n}' does not exist.`);continue}if(s&&t&&(s.isVector2&&t.isVector2))s.copy(t);else if(s&&t&&(s.isVector3&&t.isVector3))s.copy(t);else if(s&&t&&(s.isMatrix3&&t.isMatrix3))s.copy(t);else this[n]=t}}toJSON(e){let n=e===void 0||typeof e==="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let t={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)t.userData=this.userData;if(!n)e.textures[this.uuid]=t;return t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=300;jt.DEFAULT_ANISOTROPY=1;class Gt{static{this.prototype.isVector4=!0}constructor(e=0,n=0,t=0,s=1){this.x=e,this.y=n,this.z=t,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,t,s){return this.x=e,this.y=n,this.z=t,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,t=this.y,s=this.z,i=this.w,r=e.elements;return this.x=r[0]*n+r[4]*t+r[8]*s+r[12]*i,this.y=r[1]*n+r[5]*t+r[9]*s+r[13]*i,this.z=r[2]*n+r[6]*t+r[10]*s+r[14]*i,this.w=r[3]*n+r[7]*t+r[11]*s+r[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let n,t,s,i,r=0.01,o=0.1,a=e.elements,l=a[0],c=a[4],u=a[8],f=a[1],d=a[5],v=a[9],m=a[2],x=a[6],p=a[10];if(Math.abs(c-f)<0.01&&Math.abs(u-m)<0.01&&Math.abs(v-x)<0.01){if(Math.abs(c+f)<0.1&&Math.abs(u+m)<0.1&&Math.abs(v+x)<0.1&&Math.abs(l+d+p-3)<0.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(l+1)/2,w=(d+1)/2,E=(p+1)/2,R=(c+f)/4,T=(u+m)/4,g=(v+x)/4;if(_>w&&_>E)if(_<0.01)t=0,s=0.707106781,i=0.707106781;else t=Math.sqrt(_),s=R/t,i=T/t;else if(w>E)if(w<0.01)t=0.707106781,s=0,i=0.707106781;else s=Math.sqrt(w),t=R/s,i=g/s;else if(E<0.01)t=0.707106781,s=0.707106781,i=0;else i=Math.sqrt(E),t=T/i,s=g/i;return this.set(t,s,i,n),this}let h=Math.sqrt((x-v)*(x-v)+(u-m)*(u-m)+(f-c)*(f-c));if(Math.abs(h)<0.001)h=1;return this.x=(x-v)/h,this.y=(u-m)/h,this.z=(f-c)/h,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this.w=st(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this.w=st(this.w,e,n),this}clampLength(e,n){let t=this.length();return this.divideScalar(t||1).multiplyScalar(st(t,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,t){return this.x=e.x+(n.x-e.x)*t,this.y=e.y+(n.y-e.y)*t,this.z=e.z+(n.z-e.z)*t,this.w=e.w+(n.w-e.w)*t,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mc extends Ui{constructor(e=1,n=1,t={}){super();t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},t),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=t.depth,this.scissor=new Gt(0,0,e,n),this.scissorTest=!1,this.viewport=new Gt(0,0,e,n),this.textures=[];let s=t.count;for(let i=0;i<s;i++)this.textures[i]=new jt({width:e,height:n,depth:t.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(t),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=t.depthTexture,this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)n.mapping=e.mapping;if(e.wrapS!==void 0)n.wrapS=e.wrapS;if(e.wrapT!==void 0)n.wrapT=e.wrapT;if(e.wrapR!==void 0)n.wrapR=e.wrapR;if(e.magFilter!==void 0)n.magFilter=e.magFilter;if(e.minFilter!==void 0)n.minFilter=e.minFilter;if(e.format!==void 0)n.format=e.format;if(e.type!==void 0)n.type=e.type;if(e.anisotropy!==void 0)n.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)n.colorSpace=e.colorSpace;if(e.flipY!==void 0)n.flipY=e.flipY;if(e.generateMipmaps!==void 0)n.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)n.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)n.internalFormat=e.internalFormat;for(let t=0;t<this.textures.length;t++)this.textures[t].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,t=1){if(this.width!==e||this.height!==n||this.depth!==t){this.width=e,this.height=n,this.depth=t;for(let s=0,i=this.textures.length;s<i;s++)if(this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=t,this.textures[s].isData3DTexture!==!0)this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,t=e.textures.length;n<t;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new Jr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pt extends Mc{constructor(e=1,n=1,t={}){super(e,n,t);this.isWebGLRenderTarget=!0}}class ea extends jt{constructor(e=null,n=1,t=1,s=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:n,height:t,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wc extends jt{constructor(e=null,n=1,t=1,s=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:n,height:t,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ke{static{this.prototype.isMatrix4=!0}constructor(e,n,t,s,i,r,o,a,l,c,u,f,d,v,m,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,n,t,s,i,r,o,a,l,c,u,f,d,v,m,x)}set(e,n,t,s,i,r,o,a,l,c,u,f,d,v,m,x){let p=this.elements;return p[0]=e,p[4]=n,p[8]=t,p[12]=s,p[1]=i,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=u,p[14]=f,p[3]=d,p[7]=v,p[11]=m,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ke().fromArray(this.elements)}copy(e){let n=this.elements,t=e.elements;return n[0]=t[0],n[1]=t[1],n[2]=t[2],n[3]=t[3],n[4]=t[4],n[5]=t[5],n[6]=t[6],n[7]=t[7],n[8]=t[8],n[9]=t[9],n[10]=t[10],n[11]=t[11],n[12]=t[12],n[13]=t[13],n[14]=t[14],n[15]=t[15],this}copyPosition(e){let n=this.elements,t=e.elements;return n[12]=t[12],n[13]=t[13],n[14]=t[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,t){if(this.determinantAffine()===0)return e.set(1,0,0),n.set(0,1,0),t.set(0,0,1),this;return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(e,n,t){return this.set(e.x,n.x,t.x,0,e.y,n.y,t.y,0,e.z,n.z,t.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,t=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),i=1/as.setFromMatrixColumn(e,1).length(),r=1/as.setFromMatrixColumn(e,2).length();return n[0]=t[0]*s,n[1]=t[1]*s,n[2]=t[2]*s,n[3]=0,n[4]=t[4]*i,n[5]=t[5]*i,n[6]=t[6]*i,n[7]=0,n[8]=t[8]*r,n[9]=t[9]*r,n[10]=t[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,{x:t,y:s,z:i}=e,r=Math.cos(t),o=Math.sin(t),a=Math.cos(s),l=Math.sin(s),c=Math.cos(i),u=Math.sin(i);if(e.order==="XYZ"){let f=r*c,d=r*u,v=o*c,m=o*u;n[0]=a*c,n[4]=-a*u,n[8]=l,n[1]=d+v*l,n[5]=f-m*l,n[9]=-o*a,n[2]=m-f*l,n[6]=v+d*l,n[10]=r*a}else if(e.order==="YXZ"){let f=a*c,d=a*u,v=l*c,m=l*u;n[0]=f+m*o,n[4]=v*o-d,n[8]=r*l,n[1]=r*u,n[5]=r*c,n[9]=-o,n[2]=d*o-v,n[6]=m+f*o,n[10]=r*a}else if(e.order==="ZXY"){let f=a*c,d=a*u,v=l*c,m=l*u;n[0]=f-m*o,n[4]=-r*u,n[8]=v+d*o,n[1]=d+v*o,n[5]=r*c,n[9]=m-f*o,n[2]=-r*l,n[6]=o,n[10]=r*a}else if(e.order==="ZYX"){let f=r*c,d=r*u,v=o*c,m=o*u;n[0]=a*c,n[4]=v*l-d,n[8]=f*l+m,n[1]=a*u,n[5]=m*l+f,n[9]=d*l-v,n[2]=-l,n[6]=o*a,n[10]=r*a}else if(e.order==="YZX"){let f=r*a,d=r*l,v=o*a,m=o*l;n[0]=a*c,n[4]=m-f*u,n[8]=v*u+d,n[1]=u,n[5]=r*c,n[9]=-o*c,n[2]=-l*c,n[6]=d*u+v,n[10]=f-m*u}else if(e.order==="XZY"){let f=r*a,d=r*l,v=o*a,m=o*l;n[0]=a*c,n[4]=-u,n[8]=l*c,n[1]=f*u+m,n[5]=r*c,n[9]=d*u-v,n[2]=v*u-d,n[6]=o*c,n[10]=m*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mu,e,wu)}lookAt(e,n,t){let s=this.elements;if(Nn.subVectors(e,n),Nn.lengthSq()===0)Nn.z=1;if(Nn.normalize(),Pi.crossVectors(t,Nn),Pi.lengthSq()===0){if(Math.abs(t.z)===1)Nn.x+=0.0001;else Nn.z+=0.0001;Nn.normalize(),Pi.crossVectors(t,Nn)}return Pi.normalize(),xr.crossVectors(Nn,Pi),s[0]=Pi.x,s[4]=xr.x,s[8]=Nn.x,s[1]=Pi.y,s[5]=xr.y,s[9]=Nn.y,s[2]=Pi.z,s[6]=xr.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let t=e.elements,s=n.elements,i=this.elements,r=t[0],o=t[4],a=t[8],l=t[12],c=t[1],u=t[5],f=t[9],d=t[13],v=t[2],m=t[6],x=t[10],p=t[14],h=t[3],_=t[7],w=t[11],E=t[15],R=s[0],T=s[4],g=s[8],y=s[12],b=s[1],U=s[5],S=s[9],D=s[13],P=s[2],C=s[6],M=s[10],L=s[14],N=s[3],O=s[7],G=s[11],H=s[15];return i[0]=r*R+o*b+a*P+l*N,i[4]=r*T+o*U+a*C+l*O,i[8]=r*g+o*S+a*M+l*G,i[12]=r*y+o*D+a*L+l*H,i[1]=c*R+u*b+f*P+d*N,i[5]=c*T+u*U+f*C+d*O,i[9]=c*g+u*S+f*M+d*G,i[13]=c*y+u*D+f*L+d*H,i[2]=v*R+m*b+x*P+p*N,i[6]=v*T+m*U+x*C+p*O,i[10]=v*g+m*S+x*M+p*G,i[14]=v*y+m*D+x*L+p*H,i[3]=h*R+_*b+w*P+E*N,i[7]=h*T+_*U+w*C+E*O,i[11]=h*g+_*S+w*M+E*G,i[15]=h*y+_*D+w*L+E*H,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],t=e[4],s=e[8],i=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],u=e[6],f=e[10],d=e[14],v=e[3],m=e[7],x=e[11],p=e[15],h=a*d-l*f,_=o*d-l*u,w=o*f-a*u,E=r*d-l*c,R=r*f-a*c,T=r*u-o*c;return n*(m*h-x*_+p*w)-t*(v*h-x*E+p*R)+s*(v*_-m*E+p*T)-i*(v*w-m*R+x*T)}determinantAffine(){let e=this.elements,n=e[0],t=e[4],s=e[8],i=e[1],r=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return n*(r*c-o*l)-t*(i*c-o*a)+s*(i*l-r*a)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,t){let s=this.elements;if(e.isVector3)s[12]=e.x,s[13]=e.y,s[14]=e.z;else s[12]=e,s[13]=n,s[14]=t;return this}invert(){let e=this.elements,n=e[0],t=e[1],s=e[2],i=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],u=e[9],f=e[10],d=e[11],v=e[12],m=e[13],x=e[14],p=e[15],h=n*o-t*r,_=n*a-s*r,w=n*l-i*r,E=t*a-s*o,R=t*l-i*o,T=s*l-i*a,g=c*m-u*v,y=c*x-f*v,b=c*p-d*v,U=u*x-f*m,S=u*p-d*m,D=f*p-d*x,P=h*D-_*S+w*U+E*b-R*y+T*g;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/P;return e[0]=(o*D-a*S+l*U)*C,e[1]=(s*S-t*D-i*U)*C,e[2]=(m*T-x*R+p*E)*C,e[3]=(f*R-u*T-d*E)*C,e[4]=(a*b-r*D-l*y)*C,e[5]=(n*D-s*b+i*y)*C,e[6]=(x*w-v*T-p*_)*C,e[7]=(c*T-f*w+d*_)*C,e[8]=(r*S-o*b+l*g)*C,e[9]=(t*b-n*S-i*g)*C,e[10]=(v*R-m*w+p*h)*C,e[11]=(u*w-c*R-d*h)*C,e[12]=(o*y-r*U-a*g)*C,e[13]=(n*U-t*y+s*g)*C,e[14]=(m*_-v*E-x*h)*C,e[15]=(c*E-u*_+f*h)*C,this}scale(e){let n=this.elements,{x:t,y:s,z:i}=e;return n[0]*=t,n[4]*=s,n[8]*=i,n[1]*=t,n[5]*=s,n[9]*=i,n[2]*=t,n[6]*=s,n[10]*=i,n[3]*=t,n[7]*=s,n[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],t=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,t,s))}makeTranslation(e,n,t){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,n,0,0,1,t,0,0,0,1);return this}makeRotationX(e){let n=Math.cos(e),t=Math.sin(e);return this.set(1,0,0,0,0,n,-t,0,0,t,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),t=Math.sin(e);return this.set(n,0,t,0,0,1,0,0,-t,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),t=Math.sin(e);return this.set(n,-t,0,0,t,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let t=Math.cos(n),s=Math.sin(n),i=1-t,{x:r,y:o,z:a}=e,l=i*r,c=i*o;return this.set(l*r+t,l*o-s*a,l*a+s*o,0,l*o+s*a,c*o+t,c*a-s*r,0,l*a-s*o,c*a+s*r,i*a*a+t,0,0,0,0,1),this}makeScale(e,n,t){return this.set(e,0,0,0,0,n,0,0,0,0,t,0,0,0,0,1),this}makeShear(e,n,t,s,i,r){return this.set(1,t,i,0,e,1,r,0,n,s,1,0,0,0,0,1),this}compose(e,n,t){let s=this.elements,{_x:i,_y:r,_z:o,_w:a}=n,l=i+i,c=r+r,u=o+o,f=i*l,d=i*c,v=i*u,m=r*c,x=r*u,p=o*u,h=a*l,_=a*c,w=a*u,{x:E,y:R,z:T}=t;return s[0]=(1-(m+p))*E,s[1]=(d+w)*E,s[2]=(v-_)*E,s[3]=0,s[4]=(d-w)*R,s[5]=(1-(f+p))*R,s[6]=(x+h)*R,s[7]=0,s[8]=(v+_)*T,s[9]=(x-h)*T,s[10]=(1-(f+m))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,t){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let i=this.determinantAffine();if(i===0)return t.set(1,1,1),n.identity(),this;let r=as.set(s[0],s[1],s[2]).length(),o=as.set(s[4],s[5],s[6]).length(),a=as.set(s[8],s[9],s[10]).length();if(i<0)r=-r;Yn.copy(this);let l=1/r,c=1/o,u=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=c,Yn.elements[5]*=c,Yn.elements[6]*=c,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,n.setFromRotationMatrix(Yn),t.x=r,t.y=o,t.z=a,this}makePerspective(e,n,t,s,i,r,o=2000,a=!1){let l=this.elements,c=2*i/(n-e),u=2*i/(t-s),f=(n+e)/(n-e),d=(t+s)/(t-s),v,m;if(a)v=i/(r-i),m=r*i/(r-i);else if(o===2000)v=-(r+i)/(r-i),m=-2*r*i/(r-i);else if(o===2001)v=-r/(r-i),m=-r*i/(r-i);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,t,s,i,r,o=2000,a=!1){let l=this.elements,c=2/(n-e),u=2/(t-s),f=-(n+e)/(n-e),d=-(t+s)/(t-s),v,m;if(a)v=1/(r-i),m=r/(r-i);else if(o===2000)v=-2/(r-i),m=-(r+i)/(r-i);else if(o===2001)v=-1/(r-i),m=-i/(r-i);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=v,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,t=e.elements;for(let s=0;s<16;s++)if(n[s]!==t[s])return!1;return!0}fromArray(e,n=0){for(let t=0;t<16;t++)this.elements[t]=e[t+n];return this}toArray(e=[],n=0){let t=this.elements;return e[n]=t[0],e[n+1]=t[1],e[n+2]=t[2],e[n+3]=t[3],e[n+4]=t[4],e[n+5]=t[5],e[n+6]=t[6],e[n+7]=t[7],e[n+8]=t[8],e[n+9]=t[9],e[n+10]=t[10],e[n+11]=t[11],e[n+12]=t[12],e[n+13]=t[13],e[n+14]=t[14],e[n+15]=t[15],e}}var as=new z,Yn=new Ke,Mu=new z(0,0,0),wu=new z(1,1,1),Pi=new z,xr=new z,Nn=new z,dl=new Ke,fl=new fn;class Fn{constructor(e=0,n=0,t=0,s=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=t,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,t,s=this._order){return this._x=e,this._y=n,this._z=t,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,t=!0){let s=e.elements,i=s[0],r=s[4],o=s[8],a=s[1],l=s[5],c=s[9],u=s[2],f=s[6],d=s[10];switch(n){case"XYZ":if(this._y=Math.asin(st(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,i);else this._x=Math.atan2(f,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-st(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-u,i),this._z=0;break;case"ZXY":if(this._x=Math.asin(st(f,-1,1)),Math.abs(f)<0.9999999)this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,i);break;case"ZYX":if(this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(f,d),this._z=Math.atan2(a,i);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(st(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,i);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-st(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(f,l),this._y=Math.atan2(o,i);else this._x=Math.atan2(-c,d),this._y=0;break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}if(this._order=n,t===!0)this._onChangeCallback();return this}setFromQuaternion(e,n,t){return dl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dl,n,t)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return fl.setFromEuler(this),this.setFromQuaternion(fl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class ta{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Eu=0,pl=new z,ls=new fn,fi=new Ke,vr=new z,Fs=new z,Tu=new z,Ru=new fn,ml=new z(1,0,0),gl=new z(0,1,0),xl=new z(0,0,1),vl={type:"added"},Au={type:"removed"},cs={type:"childadded",child:null},Co={type:"childremoved",child:null};class Ht extends Ui{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();let e=new z,n=new Fn,t=new fn,s=new z(1,1,1);function i(){t.setFromEuler(n,!1)}function r(){n.setFromQuaternion(t,void 0,!1)}n._onChange(i),t._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Qe}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ls.setFromAxisAngle(e,n),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,n){return ls.setFromAxisAngle(e,n),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(ml,e)}rotateY(e){return this.rotateOnAxis(gl,e)}rotateZ(e){return this.rotateOnAxis(xl,e)}translateOnAxis(e,n){return pl.copy(e).applyQuaternion(this.quaternion),this.position.add(pl.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(ml,e)}translateY(e){return this.translateOnAxis(gl,e)}translateZ(e){return this.translateOnAxis(xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,n,t){if(e.isVector3)vr.copy(e);else vr.set(e,n,t);let s=this.parent;if(this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)fi.lookAt(Fs,vr,this.up);else fi.lookAt(vr,Fs,this.up);if(this.quaternion.setFromRotationMatrix(fi),s)fi.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(fi),this.quaternion.premultiply(ls.invert())}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}if(e===this)return Je("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vl),cs.child=e,this.dispatchEvent(cs),cs.child=null;else Je("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let n=this.children.indexOf(e);if(n!==-1)e.parent=null,this.children.splice(n,1),e.dispatchEvent(Au),Co.child=e,this.dispatchEvent(Co),Co.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld);return e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vl),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let t=0,s=this.children.length;t<s;t++){let r=this.children[t].getObjectByProperty(e,n);if(r!==void 0)return r}return}getObjectsByProperty(e,n,t=[]){if(this[e]===n)t.push(this);let s=this.children;for(let i=0,r=s.length;i<r;i++)s[i].getObjectsByProperty(e,n,t);return t}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,Tu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Ru,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let t=0,s=n.length;t<s;t++)n[t].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let t=0,s=n.length;t<s;t++)n[t].traverseVisible(e)}traverseAncestors(e){let n=this.parent;if(n!==null)e(n),n.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:n,y:t,z:s}=e,i=this.matrix.elements;i[12]+=n-i[0]*n-i[4]*t-i[8]*s,i[13]+=t-i[1]*n-i[5]*t-i[9]*s,i[14]+=s-i[2]*n-i[6]*t-i[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let n=this.children;for(let t=0,s=n.length;t<s;t++)n[t].updateMatrixWorld(e)}updateWorldMatrix(e,n,t=!1){let s=this.parent;if(e===!0&&s!==null)s.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}if(n===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0,t)}}toJSON(e){let n=e===void 0||typeof e==="string",t={};if(n)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let s={};if(s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)s.userData=this.userData;if(s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null)s.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)s.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)s.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map((o)=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)s.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)s.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)s.boundingBox=this.boundingBox.toJSON()}function i(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)s.background=this.background.toJSON();else if(this.background.isTexture)s.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)s.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){s.geometry=i(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let u=a[l];i(e.shapes,u)}else i(e.shapes,a)}}if(this.isSkinnedMesh){if(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)i(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(i(e.materials,this.material[a]));s.material=o}else s.material=i(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];s.animations.push(i(e.animations,a))}}if(n){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),u=r(e.shapes),f=r(e.skeletons),d=r(e.animations),v=r(e.nodes);if(o.length>0)t.geometries=o;if(a.length>0)t.materials=a;if(l.length>0)t.textures=l;if(c.length>0)t.images=c;if(u.length>0)t.shapes=u;if(f.length>0)t.skeletons=f;if(d.length>0)t.animations=d;if(v.length>0)t.nodes=v}return t.object=s,t;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let t=0;t<e.children.length;t++){let s=e.children[t];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ht.DEFAULT_UP=new z(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ct extends Ht{constructor(){super();this.isGroup=!0,this.type="Group"}}var Cu={type:"move"};class kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let t of e.hand.values())this._getHandJoint(n,t)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,n,t){let s=null,i=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let m of e.hand.values()){let x=n.getJointPose(m,t),p=this._getHandJoint(l,m);if(x!==null)p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius;p.visible=x!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=0.02,v=0.005;if(l.inputState.pinching&&f>d+v)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&f<=d-v)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(i=n.getPose(e.gripSpace,t),i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(o!==null){if(s=n.getPose(e.targetRaySpace,t),s===null&&i!==null)s=i;if(s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Cu)}}}if(o!==null)o.visible=s!==null;if(a!==null)a.visible=i!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let t=new ct;t.matrixAutoUpdate=!1,t.visible=!1,e.joints[n.jointName]=t,e.add(t)}return e.joints[n.jointName]}}var Ec={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Po(e,n,t){if(t<0)t+=1;if(t>1)t-=1;if(t<0.16666666666666666)return e+(n-e)*6*t;if(t<0.5)return n;if(t<0.6666666666666666)return e+(n-e)*6*(0.6666666666666666-t);return e}class Ce{constructor(e,n,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,t)}set(e,n,t){if(n===void 0&&t===void 0){let s=e;if(s&&s.isColor)this.copy(s);else if(typeof s==="number")this.setHex(s);else if(typeof s==="string")this.setStyle(s)}else this.setRGB(e,n,t);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,n),this}setRGB(e,n,t,s=it.workingColorSpace){return this.r=e,this.g=n,this.b=t,it.colorSpaceToWorking(this,s),this}setHSL(e,n,t,s=it.workingColorSpace){if(e=gu(e,1),n=st(n,0,1),t=st(t,0,1),n===0)this.r=this.g=this.b=t;else{let i=t<=0.5?t*(1+n):t+n-t*n,r=2*t-i;this.r=Po(r,i,e+0.3333333333333333),this.g=Po(r,i,e),this.b=Po(r,i,e-0.3333333333333333)}return it.colorSpaceToWorking(this,s),this}setStyle(e,n="srgb"){function t(i){if(i===void 0)return;if(parseFloat(i)<1)We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return t(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,n);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return t(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,n);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return t(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,n);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=s[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,n);else if(r===6)return this.setHex(parseInt(i,16),n);else We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n="srgb"){let t=Ec[e.toLowerCase()];if(t!==void 0)this.setHex(t,n);else We("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return it.workingToColorSpace(vn.copy(this),e),Math.round(st(vn.r*255,0,255))*65536+Math.round(st(vn.g*255,0,255))*256+Math.round(st(vn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=it.workingColorSpace){it.workingToColorSpace(vn.copy(this),n);let{r:t,g:s,b:i}=vn,r=Math.max(t,s,i),o=Math.min(t,s,i),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let u=r-o;switch(l=c<=0.5?u/(r+o):u/(2-r-o),r){case t:a=(s-i)/u+(s<i?6:0);break;case s:a=(i-t)/u+2;break;case i:a=(t-s)/u+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,n=it.workingColorSpace){return it.workingToColorSpace(vn.copy(this),n),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e="srgb"){it.workingToColorSpace(vn.copy(this),e);let{r:n,g:t,b:s}=vn;if(e!=="srgb")return`color(${e} ${n.toFixed(3)} ${t.toFixed(3)} ${s.toFixed(3)})`;return`rgb(${Math.round(n*255)},${Math.round(t*255)},${Math.round(s*255)})`}offsetHSL(e,n,t){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+n,Ii.l+t)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,t){return this.r=e.r+(n.r-e.r)*t,this.g=e.g+(n.g-e.g)*t,this.b=e.b+(n.b-e.b)*t,this}lerpHSL(e,n){this.getHSL(Ii),e.getHSL(_r);let t=wo(Ii.h,_r.h,n),s=wo(Ii.s,_r.s,n),i=wo(Ii.l,_r.l,n);return this.setHSL(t,s,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,t=this.g,s=this.b,i=e.elements;return this.r=i[0]*n+i[3]*t+i[6]*s,this.g=i[1]*n+i[4]*t+i[7]*s,this.b=i[2]*n+i[5]*t+i[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var vn=new Ce;Ce.NAMES=Ec;class Kr{constructor(e,n=0.00025){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=n}clone(){return new Kr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zs extends Ht{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);if(this.fog!==null)n.object.fog=this.fog.toJSON();return n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}var Zn=new z,pi=new z,Io=new z,mi=new z,hs=new z,us=new z,_l=new z,Lo=new z,Do=new z,No=new z,Uo=new Gt,Fo=new Gt,Oo=new Gt;class Kn{constructor(e=new z,n=new z,t=new z){this.a=e,this.b=n,this.c=t}static getNormal(e,n,t,s){s.subVectors(t,n),Zn.subVectors(e,n),s.cross(Zn);let i=s.lengthSq();if(i>0)return s.multiplyScalar(1/Math.sqrt(i));return s.set(0,0,0)}static getBarycoord(e,n,t,s,i){Zn.subVectors(s,n),pi.subVectors(t,n),Io.subVectors(e,n);let r=Zn.dot(Zn),o=Zn.dot(pi),a=Zn.dot(Io),l=pi.dot(pi),c=pi.dot(Io),u=r*l-o*o;if(u===0)return i.set(0,0,0),null;let f=1/u,d=(l*a-o*c)*f,v=(r*c-o*a)*f;return i.set(1-d-v,v,d)}static containsPoint(e,n,t,s){if(this.getBarycoord(e,n,t,s,mi)===null)return!1;return mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,n,t,s,i,r,o,a){if(this.getBarycoord(e,n,t,s,mi)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(i,mi.x),a.addScaledVector(r,mi.y),a.addScaledVector(o,mi.z),a}static getInterpolatedAttribute(e,n,t,s,i,r){return Uo.setScalar(0),Fo.setScalar(0),Oo.setScalar(0),Uo.fromBufferAttribute(e,n),Fo.fromBufferAttribute(e,t),Oo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Uo,i.x),r.addScaledVector(Fo,i.y),r.addScaledVector(Oo,i.z),r}static isFrontFacing(e,n,t,s){return Zn.subVectors(t,n),pi.subVectors(e,n),Zn.cross(pi).dot(s)<0}set(e,n,t){return this.a.copy(e),this.b.copy(n),this.c.copy(t),this}setFromPointsAndIndices(e,n,t,s){return this.a.copy(e[n]),this.b.copy(e[t]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,t,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,t),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Zn.cross(pi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Kn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,t,s,i){return Kn.getInterpolation(e,this.a,this.b,this.c,n,t,s,i)}containsPoint(e){return Kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let t=this.a,s=this.b,i=this.c,r,o;hs.subVectors(s,t),us.subVectors(i,t),Lo.subVectors(e,t);let a=hs.dot(Lo),l=us.dot(Lo);if(a<=0&&l<=0)return n.copy(t);Do.subVectors(e,s);let c=hs.dot(Do),u=us.dot(Do);if(c>=0&&u<=c)return n.copy(s);let f=a*u-c*l;if(f<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),n.copy(t).addScaledVector(hs,r);No.subVectors(e,i);let d=hs.dot(No),v=us.dot(No);if(v>=0&&d<=v)return n.copy(i);let m=d*l-a*v;if(m<=0&&l>=0&&v<=0)return o=l/(l-v),n.copy(t).addScaledVector(us,o);let x=c*v-d*u;if(x<=0&&u-c>=0&&d-v>=0)return _l.subVectors(i,s),o=(u-c)/(u-c+(d-v)),n.copy(s).addScaledVector(_l,o);let p=1/(x+m+f);return r=m*p,o=f*p,n.copy(t).addScaledVector(hs,r).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Fi{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,t=e.length;n<t;n+=3)this.expandByPoint(Jn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,t=e.count;n<t;n++)this.expandByPoint(Jn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,t=e.length;n<t;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let t=Jn.copy(n).multiplyScalar(0.5);return this.min.copy(e).sub(t),this.max.copy(e).add(t),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let t=e.geometry;if(t!==void 0){let i=t.getAttribute("position");if(n===!0&&i!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=i.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,Jn);else Jn.fromBufferAttribute(i,r);Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();yr.copy(e.boundingBox)}else{if(t.boundingBox===null)t.computeBoundingBox();yr.copy(t.boundingBox)}yr.applyMatrix4(e.matrixWorld),this.union(yr)}}let s=e.children;for(let i=0,r=s.length;i<r;i++)this.expandByObject(s[i],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,t;if(e.normal.x>0)n=e.normal.x*this.min.x,t=e.normal.x*this.max.x;else n=e.normal.x*this.max.x,t=e.normal.x*this.min.x;if(e.normal.y>0)n+=e.normal.y*this.min.y,t+=e.normal.y*this.max.y;else n+=e.normal.y*this.max.y,t+=e.normal.y*this.min.y;if(e.normal.z>0)n+=e.normal.z*this.min.z,t+=e.normal.z*this.max.z;else n+=e.normal.z*this.max.z,t+=e.normal.z*this.min.z;return n<=-e.constant&&t>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Sr.subVectors(this.max,Os),ds.subVectors(e.a,Os),fs.subVectors(e.b,Os),ps.subVectors(e.c,Os),Li.subVectors(fs,ds),Di.subVectors(ps,fs),Zi.subVectors(ds,ps);let n=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Zi.z,Zi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Zi.z,0,-Zi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Zi.y,Zi.x,0];if(!Bo(n,ds,fs,ps,Sr))return!1;if(n=[1,0,0,0,1,0,0,0,1],!Bo(n,ds,fs,ps,Sr))return!1;return br.crossVectors(Li,Di),n=[br.x,br.y,br.z],Bo(n,ds,fs,ps,Sr)}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Jn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var gi=[new z,new z,new z,new z,new z,new z,new z,new z],Jn=new z,yr=new Fi,ds=new z,fs=new z,ps=new z,Li=new z,Di=new z,Zi=new z,Os=new z,Sr=new z,br=new z,Ji=new z;function Bo(e,n,t,s,i){for(let r=0,o=e.length-3;r<=o;r+=3){Ji.fromArray(e,r);let a=i.x*Math.abs(Ji.x)+i.y*Math.abs(Ji.y)+i.z*Math.abs(Ji.z),l=n.dot(Ji),c=t.dot(Ji),u=s.dot(Ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Xt=new z,Mr=new we,Pu=0;class Qt extends Ui{constructor(e,n,t=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pu++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=t,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?$o(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,t){e*=this.itemSize,t*=n.itemSize;for(let s=0,i=this.itemSize;s<i;s++)this.array[e+s]=n.array[t+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,t=this.count;n<t;n++)Mr.fromBufferAttribute(this,n),Mr.applyMatrix3(e),this.setXY(n,Mr.x,Mr.y);else if(this.itemSize===3)for(let n=0,t=this.count;n<t;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix3(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let n=0,t=this.count;n<t;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix4(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let n=0,t=this.count;n<t;n++)Xt.fromBufferAttribute(this,n),Xt.applyNormalMatrix(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let n=0,t=this.count;n<t;n++)Xt.fromBufferAttribute(this,n),Xt.transformDirection(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let t=this.array[e*this.itemSize+n];if(this.normalized)t=this._denormalize(t);return t}setComponent(e,n,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+n]=t,this}getX(e){let n=this.array[e*this.itemSize];if(this.normalized)n=this._denormalize(n);return n}setX(e,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];if(this.normalized)n=this._denormalize(n);return n}setY(e,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];if(this.normalized)n=this._denormalize(n);return n}setZ(e,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];if(this.normalized)n=this._denormalize(n);return n}setW(e,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+3]=n,this}setXY(e,n,t){if(e*=this.itemSize,this.normalized)n=this._normalize(n),t=this._normalize(t);return this.array[e+0]=n,this.array[e+1]=t,this}setXYZ(e,n,t,s){if(e*=this.itemSize,this.normalized)n=this._normalize(n),t=this._normalize(t),s=this._normalize(s);return this.array[e+0]=n,this.array[e+1]=t,this.array[e+2]=s,this}setXYZW(e,n,t,s,i){if(e*=this.itemSize,this.normalized)n=this._normalize(n),t=this._normalize(t),s=this._normalize(s),i=this._normalize(i);return this.array[e+0]=n,this.array[e+1]=t,this.array[e+2]=s,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):vu(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):_u(e,this.array)}}class na extends Qt{constructor(e,n,t){super(new Uint16Array(e),n,t)}}class ia extends Qt{constructor(e,n,t){super(new Uint32Array(e),n,t)}}class ze extends Qt{constructor(e,n,t){super(new Float32Array(e),n,t)}}var Iu=new Fi,Bs=new z,zo=new z;class Qi{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let t=this.center;if(n!==void 0)t.copy(n);else Iu.setFromPoints(e).getCenter(t);let s=0;for(let i=0,r=e.length;i<r;i++)s=Math.max(s,t.distanceToSquared(e[i]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let t=this.center.distanceToSquared(e);if(n.copy(e),t>this.radius*this.radius)n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center);return n}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let n=Bs.lengthSq();if(n>this.radius*this.radius){let t=Math.sqrt(n),s=(t-this.radius)*0.5;this.center.addScaledVector(Bs,s/t),this.radius+=s}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(zo)),this.expandByPoint(Bs.copy(e.center).sub(zo));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Lu=0,Gn=new Ke,Go=new Ht,ms=new z,Un=new Fi,zs=new Fi,ln=new z;class mt extends Ui{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((uu(e))?ia:na)(e,1);else this.index=e;return this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,t=0){this.groups.push({start:e,count:n,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;if(n!==void 0)n.applyMatrix4(e),n.needsUpdate=!0;let t=this.attributes.normal;if(t!==void 0){let i=new Qe().getNormalMatrix(e);t.applyNormalMatrix(i),t.needsUpdate=!0}let s=this.attributes.tangent;if(s!==void 0)s.transformDirection(e),s.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,n,t){return Gn.makeTranslation(e,n,t),this.applyMatrix4(Gn),this}scale(e,n,t){return Gn.makeScale(e,n,t),this.applyMatrix4(Gn),this}lookAt(e){return Go.lookAt(e),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let t=[];for(let s=0,i=e.length;s<i;s++){let r=e[s];t.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ze(t,3))}else{let t=Math.min(e.length,n.count);for(let s=0;s<t;s++){let i=e[s];n.setXYZ(s,i.x,i.y,i.z||0)}if(e.length>n.count)We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");n.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Fi;let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let t=0,s=n.length;t<s;t++){let i=n[t];if(Un.setFromBufferAttribute(i),this.morphTargetsRelative)ln.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(ln);else this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Qi;let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let t=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let o=n[i];if(zs.setFromBufferAttribute(o),this.morphTargetsRelative)ln.addVectors(Un.min,zs.min),Un.expandByPoint(ln),ln.addVectors(Un.max,zs.max),Un.expandByPoint(ln);else Un.expandByPoint(zs.min),Un.expandByPoint(zs.max)}Un.getCenter(t);let s=0;for(let i=0,r=e.count;i<r;i++)ln.fromBufferAttribute(e,i),s=Math.max(s,t.distanceToSquared(ln));if(n)for(let i=0,r=n.length;i<r;i++){let o=n[i],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(ln.fromBufferAttribute(o,l),a)ms.fromBufferAttribute(e,l),ln.add(ms);s=Math.max(s,t.distanceToSquared(ln))}}if(this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius))Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:t,normal:s,uv:i}=n,r=this.getAttribute("tangent");if(r===void 0||r.count!==t.count)r=new Qt(new Float32Array(4*t.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(t.count);for(let y=0;y<t.count;y++)o[y]=new z,a[y]=new z;let c=new z,u=new z,f=new z,d=new we,v=new we,m=new we,x=new z,p=new z;function h(y,b,U){l[y]=l[b]=l[U]=1,c.fromBufferAttribute(t,y),u.fromBufferAttribute(t,b),f.fromBufferAttribute(t,U),d.fromBufferAttribute(i,y),v.fromBufferAttribute(i,b),m.fromBufferAttribute(i,U),u.sub(c),f.sub(c),v.sub(d),m.sub(d);let S=1/(v.x*m.y-m.x*v.y);if(!isFinite(S))return;x.copy(u).multiplyScalar(m.y).addScaledVector(f,-v.y).multiplyScalar(S),p.copy(f).multiplyScalar(v.x).addScaledVector(u,-m.x).multiplyScalar(S),o[y].add(x),o[b].add(x),o[U].add(x),a[y].add(p),a[b].add(p),a[U].add(p)}let _=this.groups;if(_.length===0)_=[{start:0,count:e.count}];for(let y=0,b=_.length;y<b;++y){let U=_[y],{start:S,count:D}=U;for(let P=S,C=S+D;P<C;P+=3)h(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let w=new z,E=new z,R=new z,T=new z;function g(y){R.fromBufferAttribute(s,y),T.copy(R);let b=o[y];w.copy(b),w.sub(R.multiplyScalar(R.dot(b))).normalize(),E.crossVectors(T,b);let S=E.dot(a[y])<0?-1:1;r.setXYZW(y,w.x,w.y,w.z,S)}for(let y=0,b=t.count;y<b;++y)if(l[y])g(y);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let t=this.getAttribute("normal");if(t===void 0||t.count!==n.count)t=new Qt(new Float32Array(n.count*3),3),this.setAttribute("normal",t);else for(let f=0,d=t.count;f<d;f++)t.setXYZ(f,0,0,0);let s=new z,i=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),m=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(n,v),i.fromBufferAttribute(n,m),r.fromBufferAttribute(n,x),c.subVectors(r,i),u.subVectors(s,i),c.cross(u),o.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),l.fromBufferAttribute(t,x),o.add(c),a.add(c),l.add(c),t.setXYZ(v,o.x,o.y,o.z),t.setXYZ(m,a.x,a.y,a.z),t.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=n.count;f<d;f+=3)s.fromBufferAttribute(n,f+0),i.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),c.subVectors(r,i),u.subVectors(s,i),c.cross(u),t.setXYZ(f+0,c.x,c.y,c.z),t.setXYZ(f+1,c.x,c.y,c.z),t.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,t=e.count;n<t;n++)ln.fromBufferAttribute(e,n),ln.normalize(),e.setXYZ(n,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:u}=o,f=new l.constructor(a.length*c),d=0,v=0;for(let m=0,x=a.length;m<x;m++){if(o.isInterleavedBufferAttribute)d=a[m]*o.data.stride+o.offset;else d=a[m]*c;for(let p=0;p<c;p++)f[v++]=l[d++]}return new Qt(f,c,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new mt,t=this.index.array,s=this.attributes;for(let o in s){let a=s[o],l=e(a,t);n.setAttribute(o,l)}let i=this.morphAttributes;for(let o in i){let a=[],l=i[o];for(let c=0,u=l.length;c<u;c++){let f=l[c],d=e(f,t);a.push(d)}n.morphAttributes[o]=a}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let n=this.index;if(n!==null)e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)};let t=this.attributes;for(let a in t){let l=t[a];e.data.attributes[a]=l.toJSON(e.data)}let s={},i=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];c.push(d.toJSON(e.data))}if(c.length>0)s[a]=c,i=!0}if(i)e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let t=e.index;if(t!==null)this.setIndex(t.clone());let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(n))}let i=e.morphAttributes;for(let l in i){let c=[],u=i[l];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(n));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Ho=new z,Du=new z,Nu=new Qe;class vi{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,t,s){return this.normal.set(e,n,t),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,t){let s=Ho.subVectors(t,n).cross(Du.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,t=!0){let s=e.delta(Ho),i=this.normal.dot(s);if(i===0){if(this.distanceToPoint(e.start)===0)return n.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/i;if(t===!0&&(r<0||r>1))return null;return n.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),t=this.distanceToPoint(e.end);return n<0&&t>0||t<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let t=n||Nu.getNormalMatrix(e),s=this.coplanarPoint(Ho).applyMatrix4(e),i=this.normal.applyMatrix3(t).normalize();return this.constant=-s.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Uu=0;class bi extends Ui{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let n in e){let t=e[n];if(t===void 0){We(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){We(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}if(s&&s.isColor)s.set(t);else if(s&&s.isVector2&&(t&&t.isVector2)||s&&s.isEuler&&(t&&t.isEuler)||s&&s.isVector3&&(t&&t.isVector3))s.copy(t);else this[n]=t}}toJSON(e){let n=e===void 0||typeof e==="string";if(n)e={textures:{},images:{}};let t={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,t.blending=this.blending,t.side=this.side,t.shadowSide=this.shadowSide,t.vertexColors=this.vertexColors,t.opacity=this.opacity,t.transparent=this.transparent,t.blendSrc=this.blendSrc,t.blendDst=this.blendDst,t.blendEquation=this.blendEquation,t.blendSrcAlpha=this.blendSrcAlpha,t.blendDstAlpha=this.blendDstAlpha,t.blendEquationAlpha=this.blendEquationAlpha,t.blendColor=this.blendColor.getHex(),t.blendAlpha=this.blendAlpha,t.depthFunc=this.depthFunc,t.depthTest=this.depthTest,t.depthWrite=this.depthWrite,t.colorWrite=this.colorWrite,t.clipIntersection=this.clipIntersection,t.clipShadows=this.clipShadows,t.stencilWriteMask=this.stencilWriteMask,t.stencilFunc=this.stencilFunc,t.stencilRef=this.stencilRef,t.stencilFuncMask=this.stencilFuncMask,t.stencilFail=this.stencilFail,t.stencilZFail=this.stencilZFail,t.stencilZPass=this.stencilZPass,t.stencilWrite=this.stencilWrite,t.polygonOffset=this.polygonOffset,t.polygonOffsetFactor=this.polygonOffsetFactor,t.polygonOffsetUnits=this.polygonOffsetUnits,t.dithering=this.dithering,t.alphaTest=this.alphaTest,t.alphaHash=this.alphaHash,t.alphaToCoverage=this.alphaToCoverage,t.premultipliedAlpha=this.premultipliedAlpha,t.forceSinglePass=this.forceSinglePass,t.allowOverride=this.allowOverride,t.visible=this.visible,t.toneMapped=this.toneMapped,t.name=this.name,this.color&&this.color.isColor)t.color=this.color.getHex();if(this.roughness!==void 0)t.roughness=this.roughness;if(this.metalness!==void 0)t.metalness=this.metalness;if(this.sheen!==void 0)t.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)t.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)t.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)t.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)t.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)t.specular=this.specular.getHex();if(this.specularIntensity!==void 0)t.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)t.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)t.shininess=this.shininess;if(this.clearcoat!==void 0)t.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)t.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)t.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)t.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)t.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)t.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)t.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)t.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)t.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)t.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)t.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)t.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)t.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)t.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)t.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)t.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)t.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)t.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)t.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)t.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)t.lightMap=this.lightMap.toJSON(e).uuid,t.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)t.aoMap=this.aoMap.toJSON(e).uuid,t.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)t.bumpMap=this.bumpMap.toJSON(e).uuid,t.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)t.normalMap=this.normalMap.toJSON(e).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)t.displacementMap=this.displacementMap.toJSON(e).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)t.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)t.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)t.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)t.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)t.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)t.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(t.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)t.combine=this.combine}if(this.envMapRotation!==void 0)t.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)t.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)t.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)t.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)t.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)t.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)t.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)t.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)t.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)t.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)t.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)t.size=this.size;if(this.sizeAttenuation!==void 0)t.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)t.clippingPlanes=this.clippingPlanes.map((i)=>i.toJSON());if(this.rotation!==void 0)t.rotation=this.rotation;if(this.depthPacking!==void 0)t.depthPacking=this.depthPacking;if(this.linewidth!==void 0)t.linewidth=this.linewidth;if(this.linecap!==void 0)t.linecap=this.linecap;if(this.linejoin!==void 0)t.linejoin=this.linejoin;if(this.dashSize!==void 0)t.dashSize=this.dashSize;if(this.gapSize!==void 0)t.gapSize=this.gapSize;if(this.scale!==void 0)t.scale=this.scale;if(this.wireframe!==void 0)t.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)t.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)t.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)t.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)t.flatShading=this.flatShading;if(this.fog!==void 0)t.fog=this.fog;if(Object.keys(this.userData).length>0)t.userData=this.userData;function s(i){let r=[];for(let o in i){let a=i[o];delete a.metadata,r.push(a)}return r}if(n){let i=s(e.textures),r=s(e.images);if(i.length>0)t.textures=i;if(r.length>0)t.images=r}return t}fromJSON(e,n){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ce().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((t)=>new vi().fromJSON(t));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=n[e.map]||null;if(e.matcap!==void 0)this.matcap=n[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=n[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=n[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=n[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let t=e.normalScale;if(Array.isArray(t)===!1)t=[t,t];this.normalScale=new we().fromArray(t)}if(e.displacementMap!==void 0)this.displacementMap=n[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=n[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=n[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=n[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=n[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=n[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=n[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=n[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=n[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=n[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=n[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=n[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=n[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=n[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=n[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=n[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=n[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,t=null;if(n!==null){let s=n.length;t=Array(s);for(let i=0;i!==s;++i)t[i]=n[i].clone()}return this.clippingPlanes=t,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var xi=new z,ko=new z,wr=new z,Er=new z;class sa{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let t=n.dot(this.direction);if(t<0)return n.copy(this.origin);return n.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=xi.subVectors(e,this.origin).dot(this.direction);if(n<0)return this.origin.distanceToSquared(e);return xi.copy(this.origin).addScaledVector(this.direction,n),xi.distanceToSquared(e)}distanceSqToSegment(e,n,t,s){ko.copy(e).add(n).multiplyScalar(0.5),wr.copy(n).sub(e).normalize(),Er.copy(this.origin).sub(ko);let i=e.distanceTo(n)*0.5,r=-this.direction.dot(wr),o=Er.dot(this.direction),a=-Er.dot(wr),l=Er.lengthSq(),c=Math.abs(1-r*r),u,f,d,v;if(c>0)if(u=r*a-o,f=r*o-a,v=i*c,u>=0)if(f>=-v)if(f<=v){let m=1/c;u*=m,f*=m,d=u*(u+r*f+2*o)+f*(r*u+f+2*a)+l}else f=i,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*a)+l;else f=-i,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*a)+l;else if(f<=-v)u=Math.max(0,-(-r*i+o)),f=u>0?-i:Math.min(Math.max(-i,-a),i),d=-u*u+f*(f+2*a)+l;else if(f<=v)u=0,f=Math.min(Math.max(-i,-a),i),d=f*(f+2*a)+l;else u=Math.max(0,-(r*i+o)),f=u>0?i:Math.min(Math.max(-i,-a),i),d=-u*u+f*(f+2*a)+l;else f=r>0?-i:i,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*a)+l;if(t)t.copy(this.origin).addScaledVector(this.direction,u);if(s)s.copy(ko).addScaledVector(wr,f);return d}intersectSphere(e,n){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let t=xi.dot(this.direction),s=xi.dot(xi)-t*t,i=e.radius*e.radius;if(s>i)return null;let r=Math.sqrt(i-s),o=t-r,a=t+r;if(a<0)return null;if(o<0)return this.at(a,n);return this.at(o,n)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let t=-(this.origin.dot(e.normal)+e.constant)/n;return t>=0?t:null}intersectPlane(e,n){let t=this.distanceToPlane(e);if(t===null)return null;return this.at(t,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);if(n===0)return!0;if(e.normal.dot(this.direction)*n<0)return!0;return!1}intersectBox(e,n){let t,s,i,r,o,a,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;if(l>=0)t=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l;else t=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l;if(c>=0)i=(e.min.y-f.y)*c,r=(e.max.y-f.y)*c;else i=(e.max.y-f.y)*c,r=(e.min.y-f.y)*c;if(t>r||i>s)return null;if(i>t||isNaN(t))t=i;if(r<s||isNaN(s))s=r;if(u>=0)o=(e.min.z-f.z)*u,a=(e.max.z-f.z)*u;else o=(e.max.z-f.z)*u,a=(e.min.z-f.z)*u;if(t>a||o>s)return null;if(o>t||t!==t)t=o;if(a<s||s!==s)s=a;if(s<0)return null;return this.at(t>=0?t:s,n)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,n,t,s,i){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,u=e.x-r.x,f=e.y-r.y,d=e.z-r.z,v=n.x-r.x,m=n.y-r.y,x=n.z-r.z,p=t.x-r.x,h=t.y-r.y,_=t.z-r.z,w=Math.abs(a),E=Math.abs(l),R=Math.abs(c),T,g,y,b,U,S,D,P,C,M,L,N;if(w>=E&&w>=R)if(y=a,S=u,C=v,N=p,a>=0)T=l,g=c,b=f,U=d,D=m,P=x,M=h,L=_;else T=c,g=l,b=d,U=f,D=x,P=m,M=_,L=h;else if(E>=R)if(y=l,S=f,C=m,N=h,l>=0)T=c,g=a,b=d,U=u,D=x,P=v,M=_,L=p;else T=a,g=c,b=u,U=d,D=v,P=x,M=p,L=_;else if(y=c,S=d,C=x,N=_,c>=0)T=a,g=l,b=u,U=f,D=v,P=m,M=p,L=h;else T=l,g=a,b=f,U=u,D=m,P=v,M=h,L=p;if(y===0)return null;let O=T/y,G=g/y,H=1/y,Z=b-O*S,ie=U-G*S,V=D-O*C,J=P-G*C,ae=M-O*N,le=L-G*N,se=ae*J-le*V,oe=Z*le-ie*ae,Ee=V*ie-J*Z;if(s){if(se<0||oe<0||Ee<0)return null}else if((se<0||oe<0||Ee<0)&&(se>0||oe>0||Ee>0))return null;let Me=se+oe+Ee;if(Me===0)return null;let Pe=H*(se*S+oe*C+Ee*N);if(Me>0?Pe<0:Pe>0)return null;return this.at(Pe/Me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pn extends bi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var yl=new Ke,Ki=new sa,Tr=new Qi,Sl=new z,Rr=new z,Ar=new z,Cr=new z,Wo=new z,Pr=new z,bl=new z,Ir=new z;class He extends Ht{constructor(e=new mt,n=new Pn){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){if(super.copy(e,n),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,t=Object.keys(n);if(t.length>0){let s=n[t[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){let o=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(e,n){let t=this.geometry,s=t.attributes.position,i=t.morphAttributes.position,r=t.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(i&&o){Pr.set(0,0,0);for(let a=0,l=i.length;a<l;a++){let c=o[a],u=i[a];if(c===0)continue;if(Wo.fromBufferAttribute(u,e),r)Pr.addScaledVector(Wo,c);else Pr.addScaledVector(Wo.sub(n),c)}n.add(Pr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let t=this.geometry,s=this.material,i=this.matrixWorld;if(s===void 0)return;if(t.boundingSphere===null)t.computeBoundingSphere();if(Tr.copy(t.boundingSphere),Tr.applyMatrix4(i),Ki.copy(e.ray).recast(e.near),Tr.containsPoint(Ki.origin)===!1){if(Ki.intersectSphere(Tr,Sl)===null)return;if(Ki.origin.distanceToSquared(Sl)>(e.far-e.near)**2)return}if(yl.copy(i).invert(),Ki.copy(e.ray).applyMatrix4(yl),t.boundingBox!==null){if(Ki.intersectsBox(t.boundingBox)===!1)return}this._computeIntersections(e,n,Ki)}_computeIntersections(e,n,t){let s,i=this.geometry,r=this.material,o=i.index,a=i.attributes.position,l=i.attributes.uv,c=i.attributes.uv1,u=i.attributes.normal,{groups:f,drawRange:d}=i;if(o!==null)if(Array.isArray(r))for(let v=0,m=f.length;v<m;v++){let x=f[v],p=r[x.materialIndex],h=Math.max(x.start,d.start),_=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let w=h,E=_;w<E;w+=3){let R=o.getX(w),T=o.getX(w+1),g=o.getX(w+2);if(s=Lr(this,p,e,t,l,c,u,R,T,g),s)s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,n.push(s)}}else{let v=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let x=v,p=m;x<p;x+=3){let h=o.getX(x),_=o.getX(x+1),w=o.getX(x+2);if(s=Lr(this,r,e,t,l,c,u,h,_,w),s)s.faceIndex=Math.floor(x/3),n.push(s)}}else if(a!==void 0)if(Array.isArray(r))for(let v=0,m=f.length;v<m;v++){let x=f[v],p=r[x.materialIndex],h=Math.max(x.start,d.start),_=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let w=h,E=_;w<E;w+=3){let R=w,T=w+1,g=w+2;if(s=Lr(this,p,e,t,l,c,u,R,T,g),s)s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,n.push(s)}}else{let v=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let x=v,p=m;x<p;x+=3){let h=x,_=x+1,w=x+2;if(s=Lr(this,r,e,t,l,c,u,h,_,w),s)s.faceIndex=Math.floor(x/3),n.push(s)}}}}function Fu(e,n,t,s,i,r,o,a){let l;if(n.side===1)l=s.intersectTriangle(o,r,i,!0,a);else l=s.intersectTriangle(i,r,o,n.side===0,a);if(l===null)return null;Ir.copy(a),Ir.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ir);if(c<t.near||c>t.far)return null;return{distance:c,point:Ir.clone(),object:e}}function Lr(e,n,t,s,i,r,o,a,l,c){e.getVertexPosition(a,Rr),e.getVertexPosition(l,Ar),e.getVertexPosition(c,Cr);let u=Fu(e,n,t,s,Rr,Ar,Cr,bl);if(u){let f=new z;if(Kn.getBarycoord(bl,Rr,Ar,Cr,f),i)u.uv=Kn.getInterpolatedAttribute(i,a,l,c,f,new we);if(r)u.uv1=Kn.getInterpolatedAttribute(r,a,l,c,f,new we);if(o){if(u.normal=Kn.getInterpolatedAttribute(o,a,l,c,f,new z),u.normal.dot(s.direction)>0)u.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new z,materialIndex:0};Kn.getNormal(Rr,Ar,Cr,d.normal),u.face=d,u.barycoord=f}return u}class $i extends jt{constructor(e=null,n=1,t=1,s,i,r,o,a,l=1003,c=1003,u,f){super(null,r,o,a,l,c,s,i,u,f);this.isDataTexture=!0,this.image={data:e,width:n,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vr extends Qt{constructor(e,n,t,s=1){super(e,n,t);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var gs=new Ke,Ml=new Ke,Dr=[],wl=new Fi,Ou=new Ke,Gs=new He,Hs=new Qi;class On extends He{constructor(e,n,t){super(e,n);this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<t;s++)this.setMatrixAt(s,Ou)}computeBoundingBox(){let e=this.geometry,n=this.count;if(this.boundingBox===null)this.boundingBox=new Fi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let t=0;t<n;t++)this.getMatrixAt(t,gs),wl.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(wl)}computeBoundingSphere(){let e=this.geometry,n=this.count;if(this.boundingSphere===null)this.boundingSphere=new Qi;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let t=0;t<n;t++)this.getMatrixAt(t,gs),Hs.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Hs)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){if(this.instanceColor===null)return n.setRGB(1,1,1);else return n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let t=n.morphTargetInfluences,s=this.morphTexture.source.data.data,i=t.length+1,r=e*i+1;for(let o=0;o<t.length;o++)t[o]=s[r+o]}raycast(e,n){let t=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Hs.copy(this.boundingSphere),Hs.applyMatrix4(t),e.ray.intersectsSphere(Hs)===!1)return;for(let i=0;i<s;i++){this.getMatrixAt(i,gs),Ml.multiplyMatrices(t,gs),Gs.matrixWorld=Ml,Gs.raycast(e,Dr);for(let r=0,o=Dr.length;r<o;r++){let a=Dr[r];a.instanceId=i,a.object=this,n.push(a)}Dr.length=0}}setColorAt(e,n){if(this.instanceColor===null)this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){let t=n.morphTargetInfluences,s=t.length+1;if(this.morphTexture===null)this.morphTexture=new $i(new Float32Array(s*this.count),s,this.count,1028,1015);let i=this.morphTexture.source.data.data,r=0;for(let l=0;l<t.length;l++)r+=t[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=s*e;return i[a]=o,i.set(t,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var ji=new Qi,Bu=new we(0.5,0.5),Nr=new z;class Ms{constructor(e=new vi,n=new vi,t=new vi,s=new vi,i=new vi,r=new vi){this.planes=[e,n,t,s,i,r]}set(e,n,t,s,i,r){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(t),o[3].copy(s),o[4].copy(i),o[5].copy(r),this}copy(e){let n=this.planes;for(let t=0;t<6;t++)n[t].copy(e.planes[t]);return this}setFromProjectionMatrix(e,n=2000,t=!1){let s=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],f=i[6],d=i[7],v=i[8],m=i[9],x=i[10],p=i[11],h=i[12],_=i[13],w=i[14],E=i[15];if(s[0].setComponents(l-r,d-c,p-v,E-h).normalize(),s[1].setComponents(l+r,d+c,p+v,E+h).normalize(),s[2].setComponents(l+o,d+u,p+m,E+_).normalize(),s[3].setComponents(l-o,d-u,p-m,E-_).normalize(),t)s[4].setComponents(a,f,x,w).normalize(),s[5].setComponents(l-a,d-f,p-x,E-w).normalize();else if(s[4].setComponents(l-a,d-f,p-x,E-w).normalize(),n===2000)s[5].setComponents(l+a,d+f,p+x,E+w).normalize();else if(n===2001)s[5].setComponents(a,f,x,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let n=e.geometry;if(n.boundingSphere===null)n.computeBoundingSphere();ji.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let n=Bu.distanceTo(e.center);return ji.radius=0.7071067811865476+n,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let n=this.planes,t=e.center,s=-e.radius;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let t=0;t<6;t++){let s=n[t];if(Nr.x=s.normal.x>0?e.max.x:e.min.x,Nr.y=s.normal.y>0?e.max.y:e.min.y,Nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let t=0;t<6;t++)if(n[t].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var El=new Ke;class ra{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,t=this._frustums;for(let s=0;s<n.length;s++){let i=n[s];if(El.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),t[s]===void 0)t[s]=new Ms;t[s].setFromProjectionMatrix(El,i.coordinateSystem,i.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let t=0;t<this._count;t++)if(n[t].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let t=0;t<this._count;t++)if(n[t].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let t=0;t<this._count;t++)if(n[t].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let t=0;t<this._count;t++)if(n[t].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let t=0;t<this._count;t++)if(n[t].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,t=e._frustums;for(let s=0;s<e._count;s++){if(n[s]===void 0)n[s]=new Ms;n[s].copy(t[s])}return this._count=e._count,this}clone(){return new ra().copy(this)}}class Bn extends bi{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Tl=new Ke,Zo=new sa,Ur=new Qi,Fr=new z;class zn extends Ht{constructor(e=new mt,n=new Bn){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){if(super.copy(e,n),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let t=this.geometry,s=this.matrixWorld,i=e.params.Points.threshold,r=t.drawRange;if(t.boundingSphere===null)t.computeBoundingSphere();if(Ur.copy(t.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=i,e.ray.intersectsSphere(Ur)===!1)return;Tl.copy(s).invert(),Zo.copy(e.ray).applyMatrix4(Tl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,l=t.index,u=t.attributes.position;if(l!==null){let f=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let v=f,m=d;v<m;v++){let x=l.getX(v);Fr.fromBufferAttribute(u,x),Rl(Fr,x,a,s,e,n,this)}}else{let f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let v=f,m=d;v<m;v++)Fr.fromBufferAttribute(u,v),Rl(Fr,v,a,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,t=Object.keys(n);if(t.length>0){let s=n[t[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){let o=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}}function Rl(e,n,t,s,i,r,o){let a=Zo.distanceSqToPoint(e);if(a<t){let l=new z;Zo.closestPointToPoint(e,l),l.applyMatrix4(s);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:n,face:null,faceIndex:null,barycoord:null,object:o})}}class oa extends jt{constructor(e=[],n=301,t,s,i,r,o,a,l,c){super(e,n,t,s,i,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class aa extends jt{constructor(e,n,t,s,i,r,o,a,l){super(e,n,t,s,i,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class yi extends jt{constructor(e,n,t=1014,s,i,r,o=1003,a=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:n,depth:u};super(f,s,i,r,o,a,c,t,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class la extends yi{constructor(e,n=1014,t=301,s,i,r=1003,o=1003,a,l=1026){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,n,t,s,i,r,o,a,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ca extends jt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kn extends mt{constructor(e=1,n=1,t=1,s=1,i=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:n,depth:t,widthSegments:s,heightSegments:i,depthSegments:r};let o=this;s=Math.floor(s),i=Math.floor(i),r=Math.floor(r);let a=[],l=[],c=[],u=[],f=0,d=0;v("z","y","x",-1,-1,t,n,e,r,i,0),v("z","y","x",1,-1,t,n,-e,r,i,1),v("x","z","y",1,1,e,t,n,s,r,2),v("x","z","y",1,-1,e,t,-n,s,r,3),v("x","y","z",1,-1,e,n,t,s,i,4),v("x","y","z",-1,-1,e,n,-t,s,i,5),this.setIndex(a),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(u,2));function v(m,x,p,h,_,w,E,R,T,g,y){let b=w/T,U=E/g,S=w/2,D=E/2,P=R/2,C=T+1,M=g+1,L=0,N=0,O=new z;for(let G=0;G<M;G++){let H=G*U-D;for(let Z=0;Z<C;Z++){let ie=Z*b-S;O[m]=ie*h,O[x]=H*_,O[p]=P,l.push(O.x,O.y,O.z),O[m]=0,O[x]=0,O[p]=R>0?1:-1,c.push(O.x,O.y,O.z),u.push(Z/T),u.push(1-G/g),L+=1}}for(let G=0;G<g;G++)for(let H=0;H<T;H++){let Z=f+H+C*G,ie=f+H+C*(G+1),V=f+(H+1)+C*(G+1),J=f+(H+1)+C*G;a.push(Z,ie,J),a.push(ie,V,J),N+=6}o.addGroup(d,N,y),d+=N,f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Js extends mt{constructor(e=1,n=1,t=4,s=8,i=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:t,radialSegments:s,heightSegments:i},n=Math.max(0,n),t=Math.max(1,Math.floor(t)),s=Math.max(3,Math.floor(s)),i=Math.max(1,Math.floor(i));let r=[],o=[],a=[],l=[],c=n/2,u=Math.PI/2*e,f=n,d=2*u+f,v=t*2+i,m=s+1,x=new z,p=new z;for(let h=0;h<=v;h++){let _=0,w=0,E=0,R=0;if(h<=t){let y=h/t,b=y*Math.PI/2;w=-c-e*Math.cos(b),E=e*Math.sin(b),R=-e*Math.cos(b),_=y*u}else if(h<=t+i){let y=(h-t)/i;w=-c+y*n,E=e,R=0,_=u+y*f}else{let y=(h-t-i)/t,b=y*Math.PI/2;w=c+e*Math.sin(b),E=e*Math.cos(b),R=e*Math.sin(b),_=u+f+y*u}let T=Math.max(0,Math.min(1,_/d)),g=0;if(h===0)g=0.5/s;else if(h===v)g=-0.5/s;for(let y=0;y<=s;y++){let b=y/s,U=b*Math.PI*2,S=Math.sin(U),D=Math.cos(U);p.x=-E*D,p.y=w,p.z=E*S,o.push(p.x,p.y,p.z),x.set(-E*D,R,E*S),x.normalize(),a.push(x.x,x.y,x.z),l.push(b+g,T)}if(h>0){let y=(h-1)*m;for(let b=0;b<s;b++){let U=y+b,S=y+b+1,D=h*m+b,P=h*m+b+1;r.push(U,S,D),r.push(S,P,D)}}}this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Mi extends mt{constructor(e=1,n=32,t=0,s=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:t,thetaLength:s},n=Math.max(3,n);let i=[],r=[],o=[],a=[],l=new z,c=new we;r.push(0,0,0),o.push(0,0,1),a.push(0.5,0.5);for(let u=0,f=3;u<=n;u++,f+=3){let d=t+u/n*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(r[f]/e+1)/2,c.y=(r[f+1]/e+1)/2,a.push(c.x,c.y)}for(let u=1;u<=n;u++)i.push(u,u+1,0);this.setIndex(i),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(o,3)),this.setAttribute("uv",new ze(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Oi extends mt{constructor(e=1,n=1,t=1,s=32,i=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:t,radialSegments:s,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a};let l=this;s=Math.floor(s),i=Math.floor(i);let c=[],u=[],f=[],d=[],v=0,m=[],x=t/2,p=0;if(h(),r===!1){if(e>0)_(!0);if(n>0)_(!1)}this.setIndex(c),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(d,2));function h(){let w=new z,E=new z,R=0,T=(n-e)/t;for(let g=0;g<=i;g++){let y=[],b=g/i,U=b*(n-e)+e;for(let S=0;S<=s;S++){let D=S/s,P=D*a+o,C=Math.sin(P),M=Math.cos(P);E.x=U*C,E.y=-b*t+x,E.z=U*M,u.push(E.x,E.y,E.z),w.set(C,T,M).normalize(),f.push(w.x,w.y,w.z),d.push(D,1-b),y.push(v++)}m.push(y)}for(let g=0;g<s;g++)for(let y=0;y<i;y++){let b=m[y][g],U=m[y+1][g],S=m[y+1][g+1],D=m[y][g+1];if(e>0||y!==0)c.push(b,U,D),R+=3;if(n>0||y!==i-1)c.push(U,S,D),R+=3}l.addGroup(p,R,0),p+=R}function _(w){let E=v,R=new we,T=new z,g=0,y=w===!0?e:n,b=w===!0?1:-1;for(let S=1;S<=s;S++)u.push(0,x*b,0),f.push(0,b,0),d.push(0.5,0.5),v++;let U=v;for(let S=0;S<=s;S++){let P=S/s*a+o,C=Math.cos(P),M=Math.sin(P);T.x=y*M,T.y=x*b,T.z=y*C,u.push(T.x,T.y,T.z),f.push(0,b,0),R.x=C*0.5+0.5,R.y=M*0.5*b+0.5,d.push(R.x,R.y),v++}for(let S=0;S<s;S++){let D=E+S,P=U+S;if(w===!0)c.push(P,P+1,D);else c.push(P+1,P,D);g+=3}l.addGroup(p,g,w===!0?1:2),p+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class jr extends Oi{constructor(e=1,n=1,t=32,s=1,i=!1,r=0,o=Math.PI*2){super(0,e,n,t,s,i,r,o);this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:t,heightSegments:s,openEnded:i,thetaStart:r,thetaLength:o}}static fromJSON(e){return new jr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ha extends mt{constructor(e=[],n=[],t=1,s=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:t,detail:s};let i=[],r=[];if(o(s),l(t),c(),this.setAttribute("position",new ze(i,3)),this.setAttribute("normal",new ze(i.slice(),3)),this.setAttribute("uv",new ze(r,2)),s===0)this.computeVertexNormals();else this.normalizeNormals();function o(h){let _=new z,w=new z,E=new z;for(let R=0;R<n.length;R+=3)d(n[R+0],_),d(n[R+1],w),d(n[R+2],E),a(_,w,E,h)}function a(h,_,w,E){let R=E+1,T=[];for(let g=0;g<=R;g++){T[g]=[];let y=h.clone().lerp(w,g/R),b=_.clone().lerp(w,g/R),U=R-g;for(let S=0;S<=U;S++)if(S===0&&g===R)T[g][S]=y;else T[g][S]=y.clone().lerp(b,S/U)}for(let g=0;g<R;g++)for(let y=0;y<2*(R-g)-1;y++){let b=Math.floor(y/2);if(y%2===0)f(T[g][b+1]),f(T[g+1][b]),f(T[g][b]);else f(T[g][b+1]),f(T[g+1][b+1]),f(T[g+1][b])}}function l(h){let _=new z;for(let w=0;w<i.length;w+=3)_.x=i[w+0],_.y=i[w+1],_.z=i[w+2],_.normalize().multiplyScalar(h),i[w+0]=_.x,i[w+1]=_.y,i[w+2]=_.z}function c(){let h=new z;for(let _=0;_<i.length;_+=3){h.x=i[_+0],h.y=i[_+1],h.z=i[_+2];let w=x(h)/2/Math.PI+0.5,E=p(h)/Math.PI+0.5;r.push(w,1-E)}v(),u()}function u(){for(let h=0;h<r.length;h+=6){let _=r[h+0],w=r[h+2],E=r[h+4],R=Math.max(_,w,E),T=Math.min(_,w,E);if(R>0.9&&T<0.1){if(_<0.2)r[h+0]+=1;if(w<0.2)r[h+2]+=1;if(E<0.2)r[h+4]+=1}}}function f(h){i.push(h.x,h.y,h.z)}function d(h,_){let w=h*3;_.x=e[w+0],_.y=e[w+1],_.z=e[w+2]}function v(){let h=new z,_=new z,w=new z,E=new z,R=new we,T=new we,g=new we;for(let y=0,b=0;y<i.length;y+=9,b+=6){h.set(i[y+0],i[y+1],i[y+2]),_.set(i[y+3],i[y+4],i[y+5]),w.set(i[y+6],i[y+7],i[y+8]),R.set(r[b+0],r[b+1]),T.set(r[b+2],r[b+3]),g.set(r[b+4],r[b+5]),E.copy(h).add(_).add(w).divideScalar(3);let U=x(E);m(R,b+0,h,U),m(T,b+2,_,U),m(g,b+4,w,U)}}function m(h,_,w,E){if(E<0&&h.x===1)r[_]=h.x-1;if(w.x===0&&w.z===0)r[_]=E/2/Math.PI+0.5}function x(h){return Math.atan2(h.z,-h.x)}function p(h){return Math.atan2(-h.y,Math.sqrt(h.x*h.x+h.z*h.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ha(e.vertices,e.indices,e.radius,e.detail)}}class Qr extends ha{constructor(e=1,n=0){let t=(1+Math.sqrt(5))/2,s=[-1,t,0,1,t,0,-1,-t,0,1,-t,0,0,-1,t,0,1,t,0,-1,-t,0,1,-t,t,0,-1,t,0,1,-t,0,-1,-t,0,1],i=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,i,e,n);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Qr(e.radius,e.detail)}}class $r extends mt{constructor(e=[new we(0,-0.5),new we(0.5,0),new we(0,0.5)],n=12,t=0,s=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:t,phiLength:s},n=Math.floor(n),s=st(s,0,Math.PI*2);let i=[],r=[],o=[],a=[],l=[],c=1/n,u=new z,f=new we,d=new z,v=new z,m=new z,x=0,p=0;for(let h=0;h<=e.length-1;h++)switch(h){case 0:x=e[h+1].x-e[h].x,p=e[h+1].y-e[h].y,d.x=p*1,d.y=-x,d.z=p*0,m.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case e.length-1:m.normalize(),a.push(m.x,m.y,m.z);break;default:x=e[h+1].x-e[h].x,p=e[h+1].y-e[h].y,d.x=p*1,d.y=-x,d.z=p*0,v.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),a.push(d.x,d.y,d.z),m.copy(v)}for(let h=0;h<=n;h++){let _=t+h*c*s,w=Math.sin(_),E=Math.cos(_);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*w,u.y=e[R].y,u.z=e[R].x*E,r.push(u.x,u.y,u.z),f.x=h/n,f.y=R/(e.length-1),o.push(f.x,f.y);let T=a[3*R+0]*w,g=a[3*R+1],y=a[3*R+0]*E;l.push(T,g,y)}}for(let h=0;h<n;h++)for(let _=0;_<e.length-1;_++){let w=_+h*e.length,E=w,R=w+e.length,T=w+e.length+1,g=w+1;i.push(E,R,g),i.push(T,g,R)}this.setIndex(i),this.setAttribute("position",new ze(r,3)),this.setAttribute("uv",new ze(o,2)),this.setAttribute("normal",new ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.points,e.segments,e.phiStart,e.phiLength)}}class Ft extends mt{constructor(e=1,n=1,t=1,s=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:t,heightSegments:s};let i=e/2,r=n/2,o=Math.floor(t),a=Math.floor(s),l=o+1,c=a+1,u=e/o,f=n/a,d=[],v=[],m=[],x=[];for(let p=0;p<c;p++){let h=p*f-r;for(let _=0;_<l;_++){let w=_*u-i;v.push(w,-h,0),m.push(0,0,1),x.push(_/o),x.push(1-p/a)}}for(let p=0;p<a;p++)for(let h=0;h<o;h++){let _=h+l*p,w=h+l*(p+1),E=h+1+l*(p+1),R=h+1+l*p;d.push(_,w,R),d.push(w,E,R)}this.setIndex(d),this.setAttribute("position",new ze(v,3)),this.setAttribute("normal",new ze(m,3)),this.setAttribute("uv",new ze(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.width,e.height,e.widthSegments,e.heightSegments)}}class eo extends mt{constructor(e=0.5,n=1,t=32,s=1,i=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:t,phiSegments:s,thetaStart:i,thetaLength:r},t=Math.max(3,t),s=Math.max(1,s);let o=[],a=[],l=[],c=[],u=e,f=(n-e)/s,d=new z,v=new we;for(let m=0;m<=s;m++){for(let x=0;x<=t;x++){let p=i+x/t*r;d.x=u*Math.cos(p),d.y=u*Math.sin(p),a.push(d.x,d.y,d.z),l.push(0,0,1),v.x=(d.x/n+1)/2,v.y=(d.y/n+1)/2,c.push(v.x,v.y)}u+=f}for(let m=0;m<s;m++){let x=m*(t+1);for(let p=0;p<t;p++){let h=p+x,_=h,w=h+t+1,E=h+t+2,R=h+1;o.push(_,w,R),o.push(w,E,R)}}this.setIndex(o),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Mn extends mt{constructor(e=1,n=32,t=16,s=0,i=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:t,phiStart:s,phiLength:i,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),t=Math.max(2,Math.floor(t));let a=Math.min(r+o,Math.PI),l=0,c=[],u=new z,f=new z,d=[],v=[],m=[],x=[];for(let p=0;p<=t;p++){let h=[],_=p/t,w=r+_*o,E=e*Math.cos(w),R=Math.sqrt(e*e-E*E),T=0;if(p===0&&r===0)T=0.5/n;else if(p===t&&a===Math.PI)T=-0.5/n;for(let g=0;g<=n;g++){let y=g/n,b=s+y*i;u.x=-R*Math.cos(b),u.y=E,u.z=R*Math.sin(b),v.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),x.push(y+T,1-_),h.push(l++)}c.push(h)}for(let p=0;p<t;p++)for(let h=0;h<n;h++){let _=c[p][h+1],w=c[p][h],E=c[p+1][h],R=c[p+1][h+1];if(p!==0||r>0)d.push(_,w,R);if(p!==t-1||a<Math.PI)d.push(w,E,R)}this.setIndex(d),this.setAttribute("position",new ze(v,3)),this.setAttribute("normal",new ze(m,3)),this.setAttribute("uv",new ze(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class It extends mt{constructor(e=1,n=0.4,t=12,s=48,i=Math.PI*2,r=0,o=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:t,tubularSegments:s,arc:i,thetaStart:r,thetaLength:o},t=Math.floor(t),s=Math.floor(s);let a=[],l=[],c=[],u=[],f=new z,d=new z,v=new z;for(let m=0;m<=t;m++){let x=r+m/t*o;for(let p=0;p<=s;p++){let h=p/s*i;d.x=(e+n*Math.cos(x))*Math.cos(h),d.y=(e+n*Math.cos(x))*Math.sin(h),d.z=n*Math.sin(x),l.push(d.x,d.y,d.z),f.x=e*Math.cos(h),f.y=e*Math.sin(h),v.subVectors(d,f).normalize(),c.push(v.x,v.y,v.z),u.push(p/s),u.push(m/t)}}for(let m=1;m<=t;m++)for(let x=1;x<=s;x++){let p=(s+1)*m+x-1,h=(s+1)*(m-1)+x-1,_=(s+1)*(m-1)+x,w=(s+1)*m+x;a.push(p,h,w),a.push(h,_,w)}this.setIndex(a),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ws(e){let n={};for(let t in e){n[t]={};for(let s in e[t]){let i=e[t][s];if(Al(i))if(i.isRenderTargetTexture)We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[t][s]=null;else n[t][s]=i.clone();else if(Array.isArray(i))if(Al(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();n[t][s]=r}else n[t][s]=i.slice();else n[t][s]=i}}return n}function bn(e){let n={};for(let t=0;t<e.length;t++){let s=ws(e[t]);for(let i in s)n[i]=s[i]}return n}function Al(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function zu(e){let n=[];for(let t=0;t<e.length;t++)n.push(e[t].clone());return n}function Tc(e){let n=e.getRenderTarget();if(n===null)return e.outputColorSpace;if(n.isXRRenderTarget===!0)return n.texture.colorSpace;return it.workingColorSpace}var cn={clone:ws,merge:bn},Gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ft extends bi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gu,this.fragmentShader=Hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=zu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;if(r&&r.isTexture)n.uniforms[s]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)n.uniforms[s]={type:"c",value:r.getHex()};else if(r&&r.isVector2)n.uniforms[s]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)n.uniforms[s]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)n.uniforms[s]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)n.uniforms[s]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)n.uniforms[s]={type:"m4",value:r.toArray()};else n.uniforms[s]={value:r}}if(Object.keys(this.defines).length>0)n.defines=this.defines;n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let t={};for(let s in this.extensions)if(this.extensions[s]===!0)t[s]=!0;if(Object.keys(t).length>0)n.extensions=t;return n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let t in e.uniforms){let s=e.uniforms[t];switch(this.uniforms[t]={},s.type){case"t":this.uniforms[t].value=n[s.value]||null;break;case"c":this.uniforms[t].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[t].value=new we().fromArray(s.value);break;case"v3":this.uniforms[t].value=new z().fromArray(s.value);break;case"v4":this.uniforms[t].value=new Gt().fromArray(s.value);break;case"m3":this.uniforms[t].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[t].value=new Ke().fromArray(s.value);break;default:this.uniforms[t].value=s.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class to extends ft{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wi extends bi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ua extends wi{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+0.4*n)/(1-0.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return ys('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ys('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class da extends bi{constructor(e){super();this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class fa extends bi{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rc extends bi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ac extends bi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function xs(e,n){if(!e||e.constructor===n)return e;if(typeof n.BYTES_PER_ELEMENT==="number")return new n(e);return Array.prototype.slice.call(e)}function Or(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class As{constructor(e,n,t,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(t),this.sampleValues=n,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,t=this._cachedIndex,s=n[t],i=n[t-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=t+2;;){if(s===void 0){if(e<i)break i;return t=n.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===o)break;if(i=s,s=n[++t],e<s)break e}r=n.length;break t}if(!(e>=i)){let o=n[1];if(e<o)t=2,i=o;for(let a=t-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===a)break;if(s=i,i=n[--t-1],e>=i)break e}r=t,t=0;break t}break n}while(t<r){let o=t+r>>>1;if(e<n[o])r=o;else t=o+1}if(s=n[t],i=n[t-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return t=n.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,i,s)}return this.interpolate_(t,i,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,t=this.sampleValues,s=this.valueSize,i=e*s;for(let r=0;r!==s;++r)n[r]=t[i+r];return n}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Cc extends As{constructor(e,n,t,s){super(e,n,t,s);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,n,t){let s=this.parameterPositions,i=e-2,r=e+1,o=s[i],a=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,o=2*n-t;break;case 2402:i=s.length-2,o=n+s[i]-s[i+1];break;default:i=e,o=t}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*t-n;break;case 2402:r=1,a=t+s[1]-s[0];break;default:r=e-1,a=n}let l=(t-n)*0.5,c=this.valueSize;this._weightPrev=l/(n-o),this._weightNext=l/(a-t),this._offsetPrev=i*c,this._offsetNext=r*c}interpolate_(e,n,t,s){let i=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(t-n)/(s-n),m=v*v,x=m*v,p=-f*x+2*f*m-f*v,h=(1+f)*x+(-1.5-2*f)*m+(-0.5+f)*v+1,_=(-1-d)*x+(1.5+d)*m+0.5*v,w=d*x-d*m;for(let E=0;E!==o;++E)i[E]=p*r[c+E]+h*r[l+E]+_*r[a+E]+w*r[u+E];return i}}class Pc extends As{constructor(e,n,t,s){super(e,n,t,s)}interpolate_(e,n,t,s){let i=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(t-n)/(s-n),u=1-c;for(let f=0;f!==o;++f)i[f]=r[l+f]*u+r[a+f]*c;return i}}class Ic extends As{constructor(e,n,t,s){super(e,n,t,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Lc extends As{interpolate_(e,n,t,s){let i=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let v=(t-n)/(s-n),m=1-v;for(let x=0;x!==o;++x)i[x]=r[l+x]*m+r[a+x]*v;return i}let f=o*2,d=e-1;for(let v=0;v!==o;++v){let m=r[l+v],x=r[a+v],p=d*f+v*2,h=u[p],_=u[p+1],w=e*f+v*2,E=c[w],R=c[w+1],T=Wu(t,n,h,E,s);i[v]=Dc(T,m,_,R,x)}return i}}function Dc(e,n,t,s,i){let r=1-e;return r*r*r*n+3*r*r*e*t+3*r*e*e*s+e*e*e*i}function ku(e,n,t,s,i){let r=1-e;return 3*r*r*(t-n)+6*r*e*(s-t)+3*e*e*(i-s)}function Wu(e,n,t,s,i){let r=(e-n)/(i-n);for(let o=0;o<8;o++){let a=Dc(r,n,t,s,i)-e;if(Math.abs(a)<0.0000000001)break;let l=ku(r,n,t,s,i);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Qn{constructor(e,n,t,s){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xs(n,this.TimeBufferType),this.values=xs(t,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,t;if(n.toJSON!==this.toJSON)t=n.toJSON(e);else{t={name:e.name,times:xs(e.times,Array),values:xs(e.values,Array)};let s=e.getInterpolation();if(s!==e.DefaultInterpolation)t.interpolation=s;if(Or(e.settings))t.settings={inTangents:xs(e.settings.inTangents,Array),outTangents:xs(e.settings.outTangents,Array)}}return t.type=e.ValueTypeName,t}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new Lc(this.times,this.values,this.getValueSize(),e);if(this.settings)n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents;return n}setInterpolation(e){let n;switch(e){case 2300:n=this.InterpolantFactoryMethodDiscrete;break;case 2301:n=this.InterpolantFactoryMethodLinear;break;case 2302:n=this.InterpolantFactoryMethodSmooth;break;case 2303:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return We("KeyframeTrack:",t),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let t=0,s=n.length;t!==s;++t)n[t]+=e;if(Or(this.settings))Cl(this.settings.inTangents,e),Cl(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let n=this.times;for(let t=0,s=n.length;t!==s;++t)n[t]*=e;if(Or(this.settings))Pl(this.settings.inTangents,e),Pl(this.settings.outTangents,e)}return this}trim(e,n){let t=this.times,s=t.length,i=0,r=s-1;while(i!==s&&t[i]<e)++i;while(r!==-1&&t[r]>n)--r;if(++r,i!==0||r!==s){if(i>=r)r=Math.max(r,1),i=r-1;let o=this.getValueSize();this.times=t.slice(i,r),this.values=this.values.slice(i*o,r*o)}return this}validate(){let e=!0,n=this.getValueSize();if(n-Math.floor(n)!==0)Je("KeyframeTrack: Invalid value size in track.",this),e=!1;let t=this.times,s=this.values,i=t.length;if(i===0)Je("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==i;o++){let a=t[o];if(typeof a==="number"&&isNaN(a)){Je("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){Je("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(s!==void 0){if(du(s))for(let o=0,a=s.length;o!==a;++o){let l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),t=this.getValueSize(),s=this.getInterpolation()===2302,i=e.length-1,r=1;for(let o=1;o<i;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!s){let u=o*t,f=u-t,d=u+t;for(let v=0;v!==t;++v){let m=n[u+v];if(m!==n[f+v]||m!==n[d+v]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let u=o*t,f=r*t;for(let d=0;d!==t;++d)n[f+d]=n[u+d]}++r}}if(i>0){e[r]=e[i];for(let o=i*t,a=r*t,l=0;l!==t;++l)n[a+l]=n[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=n.slice(0,r*t);else this.times=e,this.values=n;return this}clone(){let e=this.times.slice(),n=this.values.slice(),s=new this.constructor(this.name,e,n);if(s.createInterpolant=this.createInterpolant,Or(this.settings))s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return s}}function Cl(e,n){for(let t=0,s=e.length;t!==s;t+=2)e[t]+=n}function Pl(e,n){for(let t=0,s=e.length;t!==s;t+=2)e[t]*=n}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=2301;class Cs extends Qn{constructor(e,n,t){super(e,n,t)}}Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=2300;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;class Nc extends Qn{constructor(e,n,t,s){super(e,n,t,s)}}Nc.prototype.ValueTypeName="color";class Uc extends Qn{constructor(e,n,t,s){super(e,n,t,s)}}Uc.prototype.ValueTypeName="number";class Fc extends As{constructor(e,n,t,s){super(e,n,t,s)}interpolate_(e,n,t,s){let i=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(t-n)/(s-n),l=e*o;for(let c=l+o;l!==c;l+=4)fn.slerpFlat(i,0,r,l-o,r,l,a);return i}}class pa extends Qn{constructor(e,n,t,s){super(e,n,t,s)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}}pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;class Ps extends Qn{constructor(e,n,t){super(e,n,t)}}Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=2300;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;class Oc extends Qn{constructor(e,n,t,s){super(e,n,t,s)}}Oc.prototype.ValueTypeName="vector";class Bc{constructor(e,n,t){let s=this,i=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=t,this._abortController=null,this.itemStart=function(c){if(o++,i===!1){if(s.onStart!==void 0)s.onStart(c,r,o)}i=!0},this.itemEnd=function(c){if(r++,s.onProgress!==void 0)s.onProgress(c,r,o);if(r===o){if(i=!1,s.onLoad!==void 0)s.onLoad()}},this.itemError=function(c){if(s.onError!==void 0)s.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],v=l[u+1];if(d.global)d.lastIndex=0;if(d.test(c))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Vu=new Bc;class zc{constructor(e){if(this.manager=e!==void 0?e:Vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let t=this;return new Promise(function(s,i){t.load(e,s,n,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}zc.DEFAULT_MATERIAL_NAME="__DEFAULT";class no extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super();this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class ma extends no{constructor(e,n,t){super(e,t);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){let n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}var Vo=new Ke,Il=new z,Ll=new z;class ga{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera;Il.setFromMatrixPosition(e.matrixWorld),n.position.copy(Il),Ll.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Ll),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,t,s){Vo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),t.setFromProjectionMatrix(Vo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,r=s?s.z/i.x:1,o=s?s.w/i.y:1,a=s?s.x/i.x:0,l=s?s.y/i.y:0;if(e.coordinateSystem===2001||e.reversedDepth)n.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else n.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);n.multiply(Vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Br=new z,zr=new fn,si=new z;class xa extends Ht{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Br,zr,si),si.x===1&&si.y===1&&si.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Br,zr,si.set(1,1,1)).invert()}updateWorldMatrix(e,n,t=!1){if(super.updateWorldMatrix(e,n,t),this.matrixWorld.decompose(Br,zr,si),si.x===1&&si.y===1&&si.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Br,zr,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var Ni=new z,Dl=new we,Nl=new we;class An extends xa{constructor(e=50,n=1,t=0.1,s=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=t,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=0.5*this.getFilmHeight()/e;this.fov=Yo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Yo*2*Math.atan(Math.tan(Mo*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,t){Ni.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,n){return this.getViewBounds(e,Dl,Nl),n.subVectors(Nl,Dl)}setViewOffset(e,n,t,s,i,r){if(this.aspect=e/n,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=t,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Mo*0.5*this.fov)/this.zoom,t=2*n,s=this.aspect*t,i=-0.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;i+=r.offsetX*s/a,n-=r.offsetY*t/l,s*=r.width/a,t*=r.height/l}let o=this.filmOffset;if(o!==0)i+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(i,i+s,n,n-t,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);if(n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null)n.object.view=Object.assign({},this.view);return n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Gc extends ga{constructor(){super(new An(90,1,0.5,500));this.isPointLightShadow=!0}}class Ot extends no{constructor(e,n,t=0,s=2){super(e,n);this.isPointLight=!0,this.type="PointLight",this.distance=t,this.decay=s,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Ks extends xa{constructor(e=-1,n=1,t=1,s=-1,i=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=t,this.bottom=s,this.near=i,this.far=r,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,t,s,i,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=t,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,s=(this.top+this.bottom)/2,i=t-e,r=t+e,o=s+n,a=s-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=l*this.view.offsetX,r=i+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(i,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);if(n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null)n.object.view=Object.assign({},this.view);return n}}class Hc extends ga{constructor(){super(new Ks(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class js extends no{constructor(e,n){super(e,n);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Hc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}var vs=-90,_s=1;class Xr extends Ht{constructor(e,n,t){super();this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(vs,_s,e,n);s.layers=this.layers,this.add(s);let i=new An(vs,_s,e,n);i.layers=this.layers,this.add(i);let r=new An(vs,_s,e,n);r.layers=this.layers,this.add(r);let o=new An(vs,_s,e,n);o.layers=this.layers,this.add(o);let a=new An(vs,_s,e,n);a.layers=this.layers,this.add(a);let l=new An(vs,_s,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[t,s,i,r,o,a]=n;for(let l of n)this.remove(l);if(e===2000)t.up.set(0,1,0),t.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)t.up.set(0,-1,0),t.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of n)this.add(l),l.updateMatrixWorld()}update(e,n){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:s}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[i,r,o,a,l,c]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let m=t.texture.mipmapsAutoUpdate;t.texture.mipmapsAutoUpdate=!1;let x=!1;if(e.isWebGLRenderer===!0)x=e.state.buffers.depth.getReversed();else x=e.reversedDepthBuffer;if(e.setRenderTarget(t,0,s),x&&e.autoClear===!1)e.clearDepth();if(e.render(n,i),e.setRenderTarget(t,1,s),x&&e.autoClear===!1)e.clearDepth();if(e.render(n,r),e.setRenderTarget(t,2,s),x&&e.autoClear===!1)e.clearDepth();if(e.render(n,o),e.setRenderTarget(t,3,s),x&&e.autoClear===!1)e.clearDepth();if(e.render(n,a),e.setRenderTarget(t,4,s),x&&e.autoClear===!1)e.clearDepth();if(e.render(n,l),t.texture.mipmapsAutoUpdate=m,e.setRenderTarget(t,5,s),x&&e.autoClear===!1)e.clearDepth();e.render(n,c),e.setRenderTarget(u,f,d),e.xr.enabled=v,t.texture.needsPMREMUpdate=!0}}class kc extends An{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class va{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=Xu.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function Xu(){if(this._document.hidden===!1)this.reset()}var _a="\\[\\]\\.:\\/",qu=new RegExp("["+_a+"]","g"),ya="[^"+_a+"]",Yu="[^"+_a.replace("\\.","")+"]",Zu=/((?:WC+[\/:])*)/.source.replace("WC",ya),Ju=/(WCOD+)?/.source.replace("WCOD",Yu),Ku=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ya),ju=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ya),Qu=new RegExp("^"+Zu+Ju+Ku+ju+"$"),$u=["material","materials","bones","map"];class Wc{constructor(e,n,t){let s=t||bt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let t=this._targetGroup.nCachedObjects_,s=this._bindings[t];if(s!==void 0)s.getValue(e,n)}setValue(e,n){let t=this._bindings;for(let s=this._targetGroup.nCachedObjects_,i=t.length;s!==i;++s)t[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,t=e.length;n!==t;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,t=e.length;n!==t;++n)e[n].unbind()}}class bt{constructor(e,n,t){this.path=n,this.parsedPath=t||bt.parseTrackName(n),this.node=bt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,t){if(!(e&&e.isAnimationObjectGroup))return new bt(e,n,t);else return new bt.Composite(e,n,t)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qu,"")}static parseTrackName(e){let n=Qu.exec(e);if(n===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let t={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=t.nodeName&&t.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let i=t.nodeName.substring(s+1);if($u.indexOf(i)!==-1)t.nodeName=t.nodeName.substring(0,s),t.objectName=i}if(t.propertyName===null||t.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return t}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let t=e.skeleton.getBoneByName(n);if(t!==void 0)return t}if(e.children){let t=function(i){for(let r=0;r<i.length;r++){let o=i[r];if(o.name===n||o.uuid===n)return o;let a=t(o.children);if(a)return a}return null},s=t(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let t=this.resolvedProperty;for(let s=0,i=t.length;s!==i;++s)e[n++]=t[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let t=this.resolvedProperty;for(let s=0,i=t.length;s!==i;++s)t[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let t=this.resolvedProperty;for(let s=0,i=t.length;s!==i;++s)t[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let t=this.resolvedProperty;for(let s=0,i=t.length;s!==i;++s)t[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,{objectName:t,propertyName:s,propertyIndex:i}=n;if(!e)e=bt.findNode(this.rootNode,n.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let l=n.objectIndex;switch(t){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[t]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[t]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=n.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(i!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[i]!==void 0)i=e.morphTargetDictionary[i]}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=i}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}bt.Composite=Wc;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kg=new Float32Array(1);class ed{static{this.prototype.isMatrix2=!0}constructor(e,n,t,s){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,n,t,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let t=0;t<4;t++)this.elements[t]=e[t+n];return this}set(e,n,t,s){let i=this.elements;return i[0]=e,i[2]=n,i[1]=t,i[3]=s,this}}function Ul(e,n,t,s){let i=td(s);switch(t){case 1021:return e*n;case 1028:return e*n/i.components*i.byteLength;case 1029:return e*n/i.components*i.byteLength;case 1030:return e*n*2/i.components*i.byteLength;case 1031:return e*n*2/i.components*i.byteLength;case 1022:return e*n*3/i.components*i.byteLength;case 1023:return e*n*4/i.components*i.byteLength;case 1033:return e*n*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((n+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((n+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(n,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(n,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((n+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((n+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((n+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((n+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((n+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((n+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((n+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((n+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((n+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((n+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((n+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((n+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((n+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((n+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((n+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((n+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(n/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(n/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(n/4)*16}throw Error(`Unable to determine texture byte length for ${t} format.`)}function td(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)We("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function Vc(){let e=null,n=!1,t=null,s=null;function i(r,o){s=e.requestAnimationFrame(i),t(r,o)}return{start:function(){if(n===!0)return;if(t===null)return;if(e===null)return;s=e.requestAnimationFrame(i),n=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(s);n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function nd(e){let n=new WeakMap;function t(a,l){let{array:c,usage:u}=a,f=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,u),a.onUploadCallback();let v;if(c instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)v=e.HALF_FLOAT;else if(c instanceof Uint16Array)if(a.isFloat16BufferAttribute)v=e.HALF_FLOAT;else v=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=e.SHORT;else if(c instanceof Uint32Array)v=e.UNSIGNED_INT;else if(c instanceof Int32Array)v=e.INT;else if(c instanceof Int8Array)v=e.BYTE;else if(c instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function s(a,l,c){let{array:u,updateRanges:f}=l;if(e.bindBuffer(c,a),f.length===0)e.bufferSubData(c,0,u);else{f.sort((v,m)=>v.start-m.start);let d=0;for(let v=1;v<f.length;v++){let m=f[d],x=f[v];if(x.start<=m.start+m.count+1)m.count=Math.max(m.count,x.start+x.count-m.start);else++d,f[d]=x}f.length=d+1;for(let v=0,m=f.length;v<m;v++){let x=f[v];e.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){if(a.isInterleavedBufferAttribute)a=a.data;return n.get(a)}function r(a){if(a.isInterleavedBufferAttribute)a=a.data;let l=n.get(a);if(l)e.deleteBuffer(l.buffer),n.delete(a)}function o(a,l){if(a.isInterleavedBufferAttribute)a=a.data;if(a.isGLBufferAttribute){let u=n.get(a);if(!u||u.version<a.version)n.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=n.get(a);if(c===void 0)n.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cd=`#ifdef USE_AOMAP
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
#endif`,hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gd=`#ifdef USE_IRIDESCENCE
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
#endif`,xd=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Td=`#define PI 3.141592653589793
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
} // validated`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Vd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$d=`PhysicalMaterial material;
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
#endif`,ef=`uniform sampler2D dfgLUT;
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
}`,tf=`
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ff=`#if defined( USE_POINTS_UV )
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
#endif`,pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xf=`#if defined( USE_MORPHCOLORS )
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
#endif`,vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`#ifdef USE_MORPHTARGETS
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
#endif`,yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ef=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tf=`#ifdef USE_NORMALMAP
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
#endif`,Rf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,If=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Df=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ff=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kf=`float getShadowMask() {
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
}`,Wf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vf=`#ifdef USE_SKINNING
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
#endif`,Xf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,Yf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#ifdef USE_TRANSMISSION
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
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
}`;var r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform float backgroundBlurriness;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,h0=`#if DEPTH_PACKING == 3200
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
}`,u0=`#define DISTANCE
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
}`,d0=`#define DISTANCE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`uniform float scale;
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
}`,g0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,v0=`uniform vec3 diffuse;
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
}`,_0=`#define LAMBERT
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
}`,y0=`#define LAMBERT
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
}`,S0=`#define MATCAP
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
}`,b0=`#define MATCAP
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
}`,M0=`#define NORMAL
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
}`,w0=`#define NORMAL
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
}`,E0=`#define PHONG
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
}`,T0=`#define PHONG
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
}`,R0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,C0=`#define TOON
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
}`,P0=`#define TOON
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
}`,I0=`uniform float size;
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,N0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,F0=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:id,alphahash_pars_fragment:sd,alphamap_fragment:rd,alphamap_pars_fragment:od,alphatest_fragment:ad,alphatest_pars_fragment:ld,aomap_fragment:cd,aomap_pars_fragment:hd,batching_pars_vertex:ud,batching_vertex:dd,begin_vertex:fd,beginnormal_vertex:pd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:xd,clipping_planes_fragment:vd,clipping_planes_pars_fragment:_d,clipping_planes_pars_vertex:yd,clipping_planes_vertex:Sd,color_fragment:bd,color_pars_fragment:Md,color_pars_vertex:wd,color_vertex:Ed,common:Td,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Ad,displacementmap_vertex:Cd,emissivemap_fragment:Pd,emissivemap_pars_fragment:Id,colorspace_fragment:Ld,colorspace_pars_fragment:Dd,envmap_fragment:Nd,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Fd,envmap_pars_vertex:Od,envmap_physical_pars_fragment:Zd,envmap_vertex:Bd,fog_vertex:zd,fog_pars_vertex:Gd,fog_fragment:Hd,fog_pars_fragment:kd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:Vd,lights_lambert_fragment:Xd,lights_lambert_pars_fragment:qd,lights_pars_begin:Yd,lights_toon_fragment:Jd,lights_toon_pars_fragment:Kd,lights_phong_fragment:jd,lights_phong_pars_fragment:Qd,lights_physical_fragment:$d,lights_physical_pars_fragment:ef,lights_fragment_begin:tf,lights_fragment_maps:nf,lights_fragment_end:sf,lightprobes_pars_fragment:rf,logdepthbuf_fragment:of,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:lf,logdepthbuf_vertex:cf,map_fragment:hf,map_pars_fragment:uf,map_particle_fragment:df,map_particle_pars_fragment:ff,metalnessmap_fragment:pf,metalnessmap_pars_fragment:mf,morphinstance_vertex:gf,morphcolor_vertex:xf,morphnormal_vertex:vf,morphtarget_pars_vertex:_f,morphtarget_vertex:yf,normal_fragment_begin:Sf,normal_fragment_maps:bf,normal_pars_fragment:Mf,normal_pars_vertex:wf,normal_vertex:Ef,normalmap_pars_fragment:Tf,clearcoat_normal_fragment_begin:Rf,clearcoat_normal_fragment_maps:Af,clearcoat_pars_fragment:Cf,iridescence_pars_fragment:Pf,opaque_fragment:If,packing:Lf,premultiplied_alpha_fragment:Df,project_vertex:Nf,dithering_fragment:Uf,dithering_pars_fragment:Ff,roughnessmap_fragment:Of,roughnessmap_pars_fragment:Bf,shadowmap_pars_fragment:zf,shadowmap_pars_vertex:Gf,shadowmap_vertex:Hf,shadowmask_pars_fragment:kf,skinbase_vertex:Wf,skinning_pars_vertex:Vf,skinning_vertex:Xf,skinnormal_vertex:qf,specularmap_fragment:Yf,specularmap_pars_fragment:Zf,tonemapping_fragment:Jf,tonemapping_pars_fragment:Kf,transmission_fragment:jf,transmission_pars_fragment:Qf,uv_pars_fragment:$f,uv_pars_vertex:e0,uv_vertex:t0,worldpos_vertex:n0,background_vert:i0,background_frag:s0,backgroundCube_vert:r0,backgroundCube_frag:o0,cube_vert:a0,cube_frag:l0,depth_vert:c0,depth_frag:h0,distance_vert:u0,distance_frag:d0,equirect_vert:f0,equirect_frag:p0,linedashed_vert:m0,linedashed_frag:g0,meshbasic_vert:x0,meshbasic_frag:v0,meshlambert_vert:_0,meshlambert_frag:y0,meshmatcap_vert:S0,meshmatcap_frag:b0,meshnormal_vert:M0,meshnormal_frag:w0,meshphong_vert:E0,meshphong_frag:T0,meshphysical_vert:R0,meshphysical_frag:A0,meshtoon_vert:C0,meshtoon_frag:P0,points_vert:I0,points_frag:L0,shadow_vert:D0,shadow_frag:N0,sprite_vert:U0,sprite_frag:F0},_e={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new we(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},oi={basic:{uniforms:bn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:bn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:bn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:bn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:bn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:bn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:bn([_e.points,_e.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:bn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:bn([_e.common,_e.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:bn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:bn([_e.sprite,_e.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:bn([_e.common,_e.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:bn([_e.lights,_e.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};oi.physical={uniforms:bn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Gr={r:0,b:0,g:0},O0=new Ke,Xc=new Qe;Xc.set(-1,0,0,0,1,0,0,0,1);function B0(e,n,t,s,i,r){let o=new Ce(0),a=i===!0?0:1,l,c,u=null,f=0,d=null;function v(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let E=_.backgroundBlurriness>0;w=n.get(w,E)}return w}function m(_){let w=!1,E=v(_);if(E===null)p(o,a);else if(E&&E.isColor)p(E,1),w=!0;let R=e.xr.getEnvironmentBlendMode();if(R==="additive")t.buffers.color.setClear(0,0,0,1,r);else if(R==="alpha-blend")t.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||w)t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function x(_,w){let E=v(w);if(E&&E.isCubeTexture){if(c===void 0)c=new He(new kn(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:ws(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c);if(c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O0.makeRotationFromEuler(w.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Xc);if(c.material.toneMapped=it.getTransfer(E.colorSpace)!=="srgb",u!==E||f!==E.version||d!==e.toneMapping)c.material.needsUpdate=!0,u=E,f=E.version,d=e.toneMapping;c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)}else if(E&&E.isTexture){if(l===void 0)l=new He(new Ft(2,2),new ft({name:"BackgroundMaterial",uniforms:ws(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l);if(l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=it.getTransfer(E.colorSpace)!=="srgb",E.matrixAutoUpdate===!0)E.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(E.matrix),u!==E||f!==E.version||d!==e.toneMapping)l.material.needsUpdate=!0,u=E,f=E.version,d=e.toneMapping;l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)}}function p(_,w){_.getRGB(Gr,Tc(e)),t.buffers.color.setClear(Gr.r,Gr.g,Gr.b,w,r)}function h(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),a=w,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:m,addToRenderList:x,dispose:h}}function z0(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),s={},i=d(null),r=i,o=!1;function a(S,D,P,C,M){let L=!1,N=f(S,C,P,D);if(r!==N)r=N,c(r.object);if(L=v(S,C,P,M),L)m(S,C,P,M);if(M!==null)n.update(M,e.ELEMENT_ARRAY_BUFFER);if(L||o){if(o=!1,E(S,D,P,C),M!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(M).buffer)}}function l(){return e.createVertexArray()}function c(S){return e.bindVertexArray(S)}function u(S){return e.deleteVertexArray(S)}function f(S,D,P,C){let M=C.wireframe===!0,L=s[D.id];if(L===void 0)L={},s[D.id]=L;let N=S.isInstancedMesh===!0?S.id:0,O=L[N];if(O===void 0)O={},L[N]=O;let G=O[P.id];if(G===void 0)G={},O[P.id]=G;let H=G[M];if(H===void 0)H=d(l()),G[M]=H;return H}function d(S){let D=[],P=[],C=[];for(let M=0;M<t;M++)D[M]=0,P[M]=0,C[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:C,object:S,attributes:{},index:null}}function v(S,D,P,C){let M=r.attributes,L=D.attributes,N=0,O=P.getAttributes();for(let G in O)if(O[G].location>=0){let Z=M[G],ie=L[G];if(ie===void 0){if(G==="instanceMatrix"&&S.instanceMatrix)ie=S.instanceMatrix;if(G==="instanceColor"&&S.instanceColor)ie=S.instanceColor}if(Z===void 0)return!0;if(Z.attribute!==ie)return!0;if(ie&&Z.data!==ie.data)return!0;N++}if(r.attributesNum!==N)return!0;if(r.index!==C)return!0;return!1}function m(S,D,P,C){let M={},L=D.attributes,N=0,O=P.getAttributes();for(let G in O)if(O[G].location>=0){let Z=L[G];if(Z===void 0){if(G==="instanceMatrix"&&S.instanceMatrix)Z=S.instanceMatrix;if(G==="instanceColor"&&S.instanceColor)Z=S.instanceColor}let ie={};if(ie.attribute=Z,Z&&Z.data)ie.data=Z.data;M[G]=ie,N++}r.attributes=M,r.attributesNum=N,r.index=C}function x(){let S=r.newAttributes;for(let D=0,P=S.length;D<P;D++)S[D]=0}function p(S){h(S,0)}function h(S,D){let P=r.newAttributes,C=r.enabledAttributes,M=r.attributeDivisors;if(P[S]=1,C[S]===0)e.enableVertexAttribArray(S),C[S]=1;if(M[S]!==D)e.vertexAttribDivisor(S,D),M[S]=D}function _(){let S=r.newAttributes,D=r.enabledAttributes;for(let P=0,C=D.length;P<C;P++)if(D[P]!==S[P])e.disableVertexAttribArray(P),D[P]=0}function w(S,D,P,C,M,L,N){if(N===!0)e.vertexAttribIPointer(S,D,P,M,L);else e.vertexAttribPointer(S,D,P,C,M,L)}function E(S,D,P,C){x();let M=C.attributes,L=P.getAttributes(),N=D.defaultAttributeValues;for(let O in L){let G=L[O];if(G.location>=0){let H=M[O];if(H===void 0){if(O==="instanceMatrix"&&S.instanceMatrix)H=S.instanceMatrix;if(O==="instanceColor"&&S.instanceColor)H=S.instanceColor}if(H!==void 0){let Z=H.normalized,ie=H.itemSize,V=n.get(H);if(V===void 0)continue;let{buffer:J,type:ae,bytesPerElement:le}=V,se=ae===e.INT||ae===e.UNSIGNED_INT||H.gpuType===1013;if(H.isInterleavedBufferAttribute){let oe=H.data,Ee=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Me=H.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Pe=0;Pe<G.locationSize;Pe++)h(G.location+Pe,oe.meshPerAttribute);if(S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0)C._maxInstanceCount=oe.meshPerAttribute*oe.count}else for(let Pe=0;Pe<G.locationSize;Pe++)p(G.location+Pe);e.bindBuffer(e.ARRAY_BUFFER,J);for(let Pe=0;Pe<G.locationSize;Pe++)w(G.location+Pe,ie/G.locationSize,ae,Z,Ee*le,(Me+ie/G.locationSize*Pe)*le,se)}else{if(H.isInstancedBufferAttribute){for(let oe=0;oe<G.locationSize;oe++)h(G.location+oe,H.meshPerAttribute);if(S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0)C._maxInstanceCount=H.meshPerAttribute*H.count}else for(let oe=0;oe<G.locationSize;oe++)p(G.location+oe);e.bindBuffer(e.ARRAY_BUFFER,J);for(let oe=0;oe<G.locationSize;oe++)w(G.location+oe,ie/G.locationSize,ae,Z,ie*le,ie/G.locationSize*oe*le,se)}}else if(N!==void 0){let Z=N[O];if(Z!==void 0)switch(Z.length){case 2:e.vertexAttrib2fv(G.location,Z);break;case 3:e.vertexAttrib3fv(G.location,Z);break;case 4:e.vertexAttrib4fv(G.location,Z);break;default:e.vertexAttrib1fv(G.location,Z)}}}}_()}function R(){b();for(let S in s){let D=s[S];for(let P in D){let C=D[P];for(let M in C){let L=C[M];for(let N in L)u(L[N].object),delete L[N];delete C[M]}}delete s[S]}}function T(S){if(s[S.id]===void 0)return;let D=s[S.id];for(let P in D){let C=D[P];for(let M in C){let L=C[M];for(let N in L)u(L[N].object),delete L[N];delete C[M]}}delete s[S.id]}function g(S){for(let D in s){let P=s[D];for(let C in P){let M=P[C];if(M[S.id]===void 0)continue;let L=M[S.id];for(let N in L)u(L[N].object),delete L[N];delete M[S.id]}}}function y(S){for(let D in s){let P=s[D],C=S.isInstancedMesh===!0?S.id:0,M=P[C];if(M===void 0)continue;for(let L in M){let N=M[L];for(let O in N)u(N[O].object),delete N[O];delete M[L]}if(delete P[C],Object.keys(P).length===0)delete s[D]}}function b(){if(U(),o=!0,r===i)return;r=i,c(r.object)}function U(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:b,resetDefaultState:U,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function G0(e,n,t){let s;function i(l){s=l}function r(l,c){e.drawArrays(s,l,c),t.update(c,s,1)}function o(l,c,u){if(u===0)return;e.drawArraysInstanced(s,l,c,u),t.update(c,s,u)}function a(l,c,u){if(u===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,l,0,c,0,u);let d=0;for(let v=0;v<u;v++)d+=c[v];t.update(d,s,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function H0(e,n,t,s){let i;function r(){if(i!==void 0)return i;if(n.has("EXT_texture_filter_anisotropic")===!0){let g=n.get("EXT_texture_filter_anisotropic");i=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(g){if(g!==1023&&s.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(g){let y=g===1016&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));if(g!==1009&&g!==1015&&!y&&s.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);if(u!==c)We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let f=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;if(t.reversedDepthBuffer===!0&&f===!1)We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(t.logarithmicDepthBuffer===!0&&f===!0)We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:v,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:E,maxSamples:R,samples:T}}function k0(e){let n=this,t=null,s=0,i=!1,r=!1,o=new vi,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let v=f.length!==0||d||s!==0||i;return i=d,s=f.length,v},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,v){let{clippingPlanes:m,clipIntersection:x,clipShadows:p}=f,h=e.get(f);if(!i||m===null||m.length===0||r&&!p)if(r)u(null);else c();else{let _=r?0:s,w=_*4,E=h.clippingState||null;l.value=E,E=u(m,d,w,v);for(let R=0;R!==w;++R)E[R]=t[R];h.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){if(l.value!==t)l.value=t,l.needsUpdate=s>0;n.numPlanes=s,n.numIntersection=0}function u(f,d,v,m){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let h=v+x*4,_=d.matrixWorldInverse;if(a.getNormalMatrix(_),p===null||p.length<h)p=new Float32Array(h);for(let w=0,E=v;w!==x;++w,E+=4)o.copy(f[w]).applyMatrix4(_,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return n.numPlanes=x,n.numIntersection=0,p}}class io extends Pt{constructor(e=1,n={}){super(e,e,n);this.isWebGLCubeRenderTarget=!0;let t={width:e,height:e,depth:1},s=[t,t,t,t,t,t];this.texture=new oa(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),i=new ft({name:"CubemapFromEquirect",uniforms:ws(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=n;let r=new He(s,i),o=n.minFilter;if(n.minFilter===1008)n.minFilter=1006;return new Xr(1,10,this).update(e,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,n=!0,t=!0,s=!0){let i=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(n,t,s);e.setRenderTarget(i)}}var Fl=256,W0=3,V0=20,qc=256,Yc=16,X0=3,q0=new z,Y0=new Ce;class Es{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new He(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,t=0.1,s=100,i={}){let{size:r=256,position:o=q0}=i,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(n>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:f,autoClearDepth:d,autoClearStencil:v}=a,m=e.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,m===null)e.background=a.getClearColor(Y0);let x=new Xr(t,s,c);if(x.position.copy(o),x.update(a,e),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=d,a.autoClearStencil=v,e.background=m,n>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,n);return this._applyPMREM(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=zl(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Fl,xu(e))}_fromTexture(e,n){if(e.mapping===301||e.mapping===302)this._setSize(e.image.length===0?Fl:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let t=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(t),t}_allocateTarget(){let e=this._cubeSize,n=Ol(e,!1,!1),t=Math.log2(e)-W0;for(let s=0;s<=t;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,t=this._sourceTarget;if(t===null||t.width!==n||e&&t.depthBuffer===!1){if(t!==null)t.dispose();this._sourceTarget=Ol(n,!0,e)}return this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,t){let s=this._boxMesh,i=this._cubeCamera;s.material=t,i.renderTarget=e,i.activeMipmapLevel=n;let r=e.width>>n;e.viewport.set(0,0,r,r),i.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;if(e.mapping===301||e.mapping===302){if(this._cubemapMaterial===null)this._cubemapMaterial=zl();n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Bl();n=this._equirectMaterial}n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Z0(),this._integrationMaterial=J0();let n=this._cubeSize,t=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let i=this._integrationMaterial.uniforms;i.envMap.value=this._sourceTarget.texture,i.sourceLod.value=Math.log2(n/Yc);for(let r=0;r<=t;r++){let o=Es.lodToRoughness(r,t);if(r>t-X0)i.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let a=o>0?Math.log2(n)+0.5*Math.log2(6/(qc*Math.pow(o,4)))+0.5:0;s.roughness.value=o,s.lodBias.value=a,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,n){if(this._blurMaterial===null)this._blurMaterial=K0();let t=this._blurMaterial,s=t.uniforms,i=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=i.texture,this._renderCube(e,0,t),s.envMap.value=e.texture,this._renderCube(i,0,t)}}function Ol(e,n,t){return new io(e,{minFilter:1008,generateMipmaps:n,type:1016,colorSpace:"srgb-linear",depthBuffer:t})}function Qs(e,n,t){return new ft({name:e,uniforms:n,vertexShader:et.cube_vert,fragmentShader:t,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Z0(){return Qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qc}u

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
	`)}function J0(){return Qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yc}},`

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
	`)}function K0(){return Qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V0}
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
	`)}function Bl(){return Qs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zl(){return Qs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function j0(e){let n=new WeakMap,t=new WeakMap,s=null;function i(d,v=!1){if(d===null||d===void 0)return null;if(v)return o(d);return r(d)}function r(d){if(d&&d.isTexture){let v=d.mapping;if(v===303||v===304)if(n.has(d)){let m=n.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new io(m.height);return x.fromEquirectangularTexture(e,d),n.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let v=d.mapping,m=v===303||v===304,x=v===301||v===302;if(m||x){let p=t.get(d),h=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h){if(s===null)s=new Es(e);return p=m?s.fromEquirectangular(d,p):s.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture}else if(p!==void 0)return p.texture;else{let _=d.image;if(m&&_&&_.height>0||x&&_&&l(_)){if(s===null)s=new Es(e);return p=m?s.fromEquirectangular(d):s.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture}else return null}}}return d}function a(d,v){if(v===303)d.mapping=301;else if(v===304)d.mapping=302;return d}function l(d){let v=0,m=6;for(let x=0;x<m;x++)if(d[x]!==void 0)v++;return v===m}function c(d){let v=d.target;v.removeEventListener("dispose",c);let m=n.get(v);if(m!==void 0)n.delete(v),m.dispose()}function u(d){let v=d.target;v.removeEventListener("dispose",u);let m=t.get(v);if(m!==void 0)t.delete(v),m.dispose()}function f(){if(n=new WeakMap,t=new WeakMap,s!==null)s.dispose(),s=null}return{get:i,dispose:f}}function Q0(e){let n={};function t(s){if(n[s]!==void 0)return n[s];let i=e.getExtension(s);return n[s]=i,i}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){let i=t(s);if(i===null)ys("WebGLRenderer: "+s+" extension not supported.");return i}}}function $0(e,n,t,s){let i={},r=new WeakMap,o=new FinalizationRegistry((m)=>delete i[m]);function a(m){l(m.target)}function l(m){if(m.index!==null)n.remove(m.index);for(let p in m.attributes)n.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let x=r.get(m);if(x)n.remove(x),r.delete(m);if(s.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0)delete m._maxInstanceCount;t.memory.geometries--}function c(m,x){if(i[x.id]!==void 0)return x;return x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++,x}function u(m){let x=m.attributes;for(let p in x)n.update(x[p],e.ARRAY_BUFFER)}function f(m){let x=m.index,p=m.attributes.position,h=0;if(p===void 0)return;let _=x!==null?x.array.length:p.array.length/3-1,E=new(p.count>=65535?ia:na)(Math.ceil(_/3)*6,1),R=E.array;if(x!==null){let g=x.array;h=x.version;for(let y=0,b=0;y<_;y+=3){let U=g[y+0],S=g[y+1],D=g[y+2];R[b++]=U,R[b++]=S,R[b++]=S,R[b++]=D,R[b++]=D,R[b++]=U}}else{h=p.version;for(let g=0,y=0;g<_;g+=3){let b=g+0,U=g+1,S=g+2;R[y++]=b,R[y++]=U,R[y++]=U,R[y++]=S,R[y++]=S,R[y++]=b}}E.version=h;let T=r.get(m);if(T)n.remove(T);r.set(m,E)}function d(m){let x=r.get(m);if(x){let p=m.index;if(p!==null){if(x.version<p.version)f(m)}}else f(m);return r.get(m)}function v(){for(let m in i){let x=i[m].deref();if(x!==void 0)l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:v}}function ep(e,n,t){let s;function i(f){s=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){e.drawElements(s,d,r,f*o),t.update(d,s,1)}function c(f,d,v){if(v===0)return;e.drawElementsInstanced(s,d,r,f*o,v),t.update(d,s,v)}function u(f,d,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,d,0,r,f,0,v);let x=0;for(let p=0;p<v;p++)x+=d[p];t.update(x,s,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function tp(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(r,o,a){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=a*(r/3);break;case e.LINES:t.lines+=a*(r/2);break;case e.LINE_STRIP:t.lines+=a*(r-1);break;case e.LINE_LOOP:t.lines+=a*r;break;case e.POINTS:t.points+=a*r;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:i,update:s}}function np(e,n,t){let s=new WeakMap,i=new Gt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=s.get(a);if(d===void 0||d.count!==f){let b=function(){g.dispose(),s.delete(a),a.removeEventListener("dispose",b)};if(d!==void 0)d.texture.dispose();let v=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;if(v===!0)w=1;if(m===!0)w=2;if(x===!0)w=3;let E=a.attributes.position.count*w,R=1;if(E>n.maxTextureSize)R=Math.ceil(E/n.maxTextureSize),E=n.maxTextureSize;let T=new Float32Array(E*R*4*f),g=new ea(T,E,R,f);g.type=1015,g.needsUpdate=!0;let y=w*4;for(let U=0;U<f;U++){let S=p[U],D=h[U],P=_[U],C=E*R*4*U;for(let M=0;M<S.count;M++){let L=M*y;if(v===!0)i.fromBufferAttribute(S,M),T[C+L+0]=i.x,T[C+L+1]=i.y,T[C+L+2]=i.z,T[C+L+3]=0;if(m===!0)i.fromBufferAttribute(D,M),T[C+L+4]=i.x,T[C+L+5]=i.y,T[C+L+6]=i.z,T[C+L+7]=0;if(x===!0)i.fromBufferAttribute(P,M),T[C+L+8]=i.x,T[C+L+9]=i.y,T[C+L+10]=i.z,T[C+L+11]=P.itemSize===4?i.w:1}}d={count:f,texture:g,size:new we(E,R)},s.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let v=0;for(let x=0;x<c.length;x++)v+=c[x];let m=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function ip(e,n,t,s,i){let r=new WeakMap;function o(c){let u=i.render.frame,f=c.geometry,d=n.get(c,f);if(r.get(d)!==u)n.update(d),r.set(d,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(t.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)t.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let v=c.skeleton;if(r.get(v)!==u)v.update(),r.set(v,u)}return d}function a(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),s.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null)t.remove(u.instanceColor)}return{update:o,dispose:a}}var sp={[1]:"LINEAR_TONE_MAPPING",[2]:"REINHARD_TONE_MAPPING",[3]:"CINEON_TONE_MAPPING",[4]:"ACES_FILMIC_TONE_MAPPING",[6]:"AGX_TONE_MAPPING",[7]:"NEUTRAL_TONE_MAPPING",[5]:"CUSTOM_TONE_MAPPING"};function rp(e,n,t,s,i,r){let o=new Pt(n,t,{type:e,depthBuffer:i,stencilBuffer:r,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new mt;u.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ze([0,2,0,0,2,0],2));let f=new to({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new He(u,f),v=new Ks(-1,1,1,-1,0,1),m=null,x=null,p=!1,h,_=null,w=[],E=!1;this.setSize=function(R,T){if(o.setSize(R,T),a!==null)a.setSize(R,T);if(l!==null)l.setSize(R,T);for(let g=0;g<w.length;g++){let y=w[g];if(y.setSize)y.setSize(R,T)}},this.setEffects=function(R){w=R,E=w.length>0&&w[0].isRenderPass===!0;let{width:T,height:g}=o;if(w.length>0&&a===null)a=new Pt(T,g,{type:1016,depthBuffer:!1,stencilBuffer:!1}),l=new Pt(T,g,{type:1016,depthBuffer:!1,stencilBuffer:!1});let y=i===!0&&w.some((b)=>b.needsDepthTexture===!0);if(y!==(o.depthTexture!==null)){if(y===!0&&c===null){if(c=new yi(T,g),r===!0)c.format=1027,c.type=1020}o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y}for(let b=0;b<w.length;b++){let U=w[b];if(U.setSize)U.setSize(T,g);if(y&&U.needsDepthTexture===!0&&U.setDepthTexture)U.setDepthTexture(c)}},this.begin=function(R,T){if(p)return!1;if(R.toneMapping===0&&w.length===0)return!1;if(_=T,T!==null){let{width:g,height:y}=T;if(o.width!==g||o.height!==y)this.setSize(g,y)}if(E===!1)R.setRenderTarget(o);return h=R.toneMapping,R.toneMapping=0,!0},this.hasRenderPass=function(){return E},this.end=function(R,T){R.toneMapping=h,p=!0;let g=o,y=a;for(let b=0;b<w.length;b++){let U=w[b];if(U.enabled===!1)continue;if(U.render(R,y,g,T),U.needsSwap!==!1)g=y,y=y===a?l:a}if(m!==R.outputColorSpace||x!==R.toneMapping){if(m=R.outputColorSpace,x=R.toneMapping,f.defines={},it.getTransfer(m)==="srgb")f.defines.SRGB_TRANSFER="";let b=sp[x];if(b)f.defines[b]="";f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,R.setRenderTarget(_),R.render(d,v),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();u.dispose(),f.dispose()}}var Zc=new jt,Jc=new yi(1,1),Kc=new la(1),jc=new ea,Qc=new wc,$c=new oa,Gl=[],Hl=[],kl=new Float32Array(16),Wl=new Float32Array(9),Vl=new Float32Array(4);function Is(e,n,t){let s=e[0];if(s<=0||s>0)return e;let i=n*t,r=Gl[i];if(r===void 0)r=new Float32Array(i),Gl[i]=r;if(n!==0){s.toArray(r,0);for(let o=1,a=0;o!==n;++o)a+=t,e[o].toArray(r,a)}return r}function $t(e,n){if(e.length!==n.length)return!1;for(let t=0,s=e.length;t<s;t++)if(e[t]!==n[t])return!1;return!0}function en(e,n){for(let t=0,s=n.length;t<s;t++)e[t]=n[t]}function so(e,n){let t=Hl[n];if(t===void 0)t=new Int32Array(n),Hl[n]=t;for(let s=0;s!==n;++s)t[s]=e.allocateTextureUnit();return t}function op(e,n){let t=this.cache;if(t[0]===n)return;e.uniform1f(this.addr,n),t[0]=n}function ap(e,n){let t=this.cache;if(n.x!==void 0){if(t[0]!==n.x||t[1]!==n.y)e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y}else{if($t(t,n))return;e.uniform2fv(this.addr,n),en(t,n)}}function lp(e,n){let t=this.cache;if(n.x!==void 0){if(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z}else if(n.r!==void 0){if(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b}else{if($t(t,n))return;e.uniform3fv(this.addr,n),en(t,n)}}function cp(e,n){let t=this.cache;if(n.x!==void 0){if(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w}else{if($t(t,n))return;e.uniform4fv(this.addr,n),en(t,n)}}function hp(e,n){let t=this.cache,s=n.elements;if(s===void 0){if($t(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),en(t,n)}else{if($t(t,s))return;Vl.set(s),e.uniformMatrix2fv(this.addr,!1,Vl),en(t,s)}}function up(e,n){let t=this.cache,s=n.elements;if(s===void 0){if($t(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),en(t,n)}else{if($t(t,s))return;Wl.set(s),e.uniformMatrix3fv(this.addr,!1,Wl),en(t,s)}}function dp(e,n){let t=this.cache,s=n.elements;if(s===void 0){if($t(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),en(t,n)}else{if($t(t,s))return;kl.set(s),e.uniformMatrix4fv(this.addr,!1,kl),en(t,s)}}function fp(e,n){let t=this.cache;if(t[0]===n)return;e.uniform1i(this.addr,n),t[0]=n}function pp(e,n){let t=this.cache;if(n.x!==void 0){if(t[0]!==n.x||t[1]!==n.y)e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y}else{if($t(t,n))return;e.uniform2iv(this.addr,n),en(t,n)}}function mp(e,n){let t=this.cache;if(n.x!==void 0){if(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z}else{if($t(t,n))return;e.uniform3iv(this.addr,n),en(t,n)}}function gp(e,n){let t=this.cache;if(n.x!==void 0){if(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w}else{if($t(t,n))return;e.uniform4iv(this.addr,n),en(t,n)}}function xp(e,n){let t=this.cache;if(t[0]===n)return;e.uniform1ui(this.addr,n),t[0]=n}function vp(e,n){let t=this.cache;if(n.x!==void 0){if(t[0]!==n.x||t[1]!==n.y)e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y}else{if($t(t,n))return;e.uniform2uiv(this.addr,n),en(t,n)}}function _p(e,n){let t=this.cache;if(n.x!==void 0){if(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z}else{if($t(t,n))return;e.uniform3uiv(this.addr,n),en(t,n)}}function yp(e,n){let t=this.cache;if(n.x!==void 0){if(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w}else{if($t(t,n))return;e.uniform4uiv(this.addr,n),en(t,n)}}function ro(e){if(e.version===0)e.compareFunction=519,e.needsUpdate=!0;return e}function Sp(e,n,t){let s=this.cache,i=t.allocateTextureUnit();if(s[0]!==i)e.uniform1i(this.addr,i),s[0]=i;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=ro(Jc);else r=Zc;t.setTexture2D(n||r,i)}function bp(e,n,t){let s=this.cache,i=t.allocateTextureUnit();if(s[0]!==i)e.uniform1i(this.addr,i),s[0]=i;t.setTexture3D(n||Qc,i)}function Mp(e,n,t){let s=this.cache,i=t.allocateTextureUnit();if(s[0]!==i)e.uniform1i(this.addr,i),s[0]=i;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=ro(Kc);else r=$c;t.setTextureCube(n||r,i)}function wp(e,n,t){let s=this.cache,i=t.allocateTextureUnit();if(s[0]!==i)e.uniform1i(this.addr,i),s[0]=i;t.setTexture2DArray(n||jc,i)}function Ep(e){switch(e){case 5126:return op;case 35664:return ap;case 35665:return lp;case 35666:return cp;case 35674:return hp;case 35675:return up;case 35676:return dp;case 5124:case 35670:return fp;case 35667:case 35671:return pp;case 35668:case 35672:return mp;case 35669:case 35673:return gp;case 5125:return xp;case 36294:return vp;case 36295:return _p;case 36296:return yp;case 35678:case 36198:case 36298:case 36306:case 35682:return Sp;case 35679:case 36299:case 36307:return bp;case 35680:case 36300:case 36308:case 36293:return Mp;case 36289:case 36303:case 36311:case 36292:return wp}}function Tp(e,n){e.uniform1fv(this.addr,n)}function Rp(e,n){let t=Is(n,this.size,2);e.uniform2fv(this.addr,t)}function Ap(e,n){let t=Is(n,this.size,3);e.uniform3fv(this.addr,t)}function Cp(e,n){let t=Is(n,this.size,4);e.uniform4fv(this.addr,t)}function Pp(e,n){let t=Is(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Ip(e,n){let t=Is(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Lp(e,n){let t=Is(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Dp(e,n){e.uniform1iv(this.addr,n)}function Np(e,n){e.uniform2iv(this.addr,n)}function Up(e,n){e.uniform3iv(this.addr,n)}function Fp(e,n){e.uniform4iv(this.addr,n)}function Op(e,n){e.uniform1uiv(this.addr,n)}function Bp(e,n){e.uniform2uiv(this.addr,n)}function zp(e,n){e.uniform3uiv(this.addr,n)}function Gp(e,n){e.uniform4uiv(this.addr,n)}function Hp(e,n,t){let s=this.cache,i=n.length,r=so(t,i);if(!$t(s,r))e.uniform1iv(this.addr,r),en(s,r);let o;if(this.type===e.SAMPLER_2D_SHADOW)o=ro(Jc);else o=Zc;for(let a=0;a!==i;++a)t.setTexture2D(n[a]||o,r[a])}function kp(e,n,t){let s=this.cache,i=n.length,r=so(t,i);if(!$t(s,r))e.uniform1iv(this.addr,r),en(s,r);for(let o=0;o!==i;++o)t.setTexture3D(n[o]||Qc,r[o])}function Wp(e,n,t){let s=this.cache,i=n.length,r=so(t,i);if(!$t(s,r))e.uniform1iv(this.addr,r),en(s,r);let o;if(this.type===e.SAMPLER_CUBE_SHADOW)o=ro(Kc);else o=$c;for(let a=0;a!==i;++a)t.setTextureCube(n[a]||o,r[a])}function Vp(e,n,t){let s=this.cache,i=n.length,r=so(t,i);if(!$t(s,r))e.uniform1iv(this.addr,r),en(s,r);for(let o=0;o!==i;++o)t.setTexture2DArray(n[o]||jc,r[o])}function Xp(e){switch(e){case 5126:return Tp;case 35664:return Rp;case 35665:return Ap;case 35666:return Cp;case 35674:return Pp;case 35675:return Ip;case 35676:return Lp;case 5124:case 35670:return Dp;case 35667:case 35671:return Np;case 35668:case 35672:return Up;case 35669:case 35673:return Fp;case 5125:return Op;case 36294:return Bp;case 36295:return zp;case 36296:return Gp;case 35678:case 36198:case 36298:case 36306:case 35682:return Hp;case 35679:case 36299:case 36307:return kp;case 35680:case 36300:case 36308:case 36293:return Wp;case 36289:case 36303:case 36311:case 36292:return Vp}}class eh{constructor(e,n,t){this.id=e,this.addr=t,this.cache=[],this.type=n.type,this.setValue=Ep(n.type)}}class th{constructor(e,n,t){this.id=e,this.addr=t,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Xp(n.type)}}class nh{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,t){let s=this.seq;for(let i=0,r=s.length;i!==r;++i){let o=s[i];o.setValue(e,n[o.id],t)}}}var Xo=/(\w+)(\])?(\[|\.)?/g;function Xl(e,n){e.seq.push(n),e.map[n.id]=n}function qp(e,n,t){let s=e.name,i=s.length;Xo.lastIndex=0;while(!0){let r=Xo.exec(s),o=Xo.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===i){Xl(t,c===void 0?new eh(a,e,n):new th(a,e,n));break}else{let f=t.map[a];if(f===void 0)f=new nh(a),Xl(t,f);t=f}}}class Vs{constructor(e,n){this.seq=[],this.map={};let t=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<t;++r){let o=e.getActiveUniform(n,r),a=e.getUniformLocation(n,o.name);qp(o,a,this)}let s=[],i=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)s.push(r);else i.push(r);if(s.length>0)this.seq=s.concat(i)}setValue(e,n,t,s){let i=this.map[n];if(i!==void 0)i.setValue(e,t,s)}setOptional(e,n,t){let s=n[t];if(s!==void 0)this.setValue(e,t,s)}static upload(e,n,t,s){for(let i=0,r=n.length;i!==r;++i){let o=n[i],a=t[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,s)}}static seqWithValue(e,n){let t=[];for(let s=0,i=e.length;s!==i;++s){let r=e[s];if(r.id in n)t.push(r)}return t}}function ql(e,n,t){let s=e.createShader(n);return e.shaderSource(s,t),e.compileShader(s),s}var Yp=37297,Zp=0;function Jp(e,n){let t=e.split(`
`),s=[],i=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let o=i;o<r;o++){let a=o+1;s.push(`${a===n?">":" "} ${a}: ${t[o]}`)}return s.join(`
`)}var Yl=new Qe;function Kp(e){it._getMatrix(Yl,it.workingColorSpace,e);let n=`mat3( ${Yl.elements.map((t)=>t.toFixed(4))} )`;switch(it.getTransfer(e)){case"linear":return[n,"LinearTransferOETF"];case"srgb":return[n,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Zl(e,n,t){let s=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(s&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Jp(e.getShaderSource(n),a)}else return r}function jp(e,n){let t=Kp(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qp={[1]:"Linear",[2]:"Reinhard",[3]:"Cineon",[4]:"ACESFilmic",[6]:"AgX",[7]:"Neutral",[5]:"Custom"};function $p(e,n){let t=Qp[n];if(t===void 0)return We("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hr=new z;function em(){it.getLuminanceCoefficients(Hr);let e=Hr.x.toFixed(4),n=Hr.y.toFixed(4),t=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function tm(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function nm(e){let n=[];for(let t in e){let s=e[t];if(s===!1)continue;n.push("#define "+t+" "+s)}return n.join(`
`)}function im(e,n){let t={},s=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let i=0;i<s;i++){let r=e.getActiveAttrib(n,i),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;t[o]={type:r.type,location:e.getAttribLocation(n,o),locationSize:a}}return t}function Ws(e){return e!==""}function Jl(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Kl(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jo(e){return e.replace(sm,rm)}function rm(e,n){let t=et[n];if(t===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Jo(t)}var om=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jl(e){return e.replace(om,am)}function am(e,n,t,s){let i="";for(let r=parseInt(n);r<parseInt(t);r++)i+=s.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ql(e){let n=`precision ${e.precision} float;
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
	`;if(e.precision==="highp")n+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")n+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")n+=`
#define LOW_PRECISION`;return n}var lm={[1]:"SHADOWMAP_TYPE_PCF",[3]:"SHADOWMAP_TYPE_VSM"};function cm(e){return lm[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hm={[302]:"ENVMAP_MODE_REFRACTION"};function um(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return hm[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dm={[0]:"ENVMAP_BLENDING_MULTIPLY",[1]:"ENVMAP_BLENDING_MIX",[2]:"ENVMAP_BLENDING_ADD"};function fm(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return dm[e.combine]||"ENVMAP_BLENDING_NONE"}function pm(e,n,t,s){let i=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=t,l=cm(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=um(t),f=fm(t),d=tm(t),v=nm(r),m=i.createProgram(),x,p,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";if(t.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ws).join(`
`),x.length>0)x+=`
`;if(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ws).join(`
`),p.length>0)p+=`
`}else x=[Ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[Ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?et.tonemapping_pars_fragment:"",t.toneMapping!==0?$p("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,jp("linearToOutputTexel",t.outputColorSpace),em(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`);if(o=Jo(o),o=Jl(o,t),o=Kl(o,t),a=Jo(a),a=Jl(a,t),a=Kl(a,t),o=jl(o),a=jl(a),t.isRawShaderMaterial!==!0)h=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let _=h+x+o,w=h+p+a,E=ql(i,i.VERTEX_SHADER,_),R=ql(i,i.FRAGMENT_SHADER,w);if(i.attachShader(m,E),i.attachShader(m,R),t.index0AttributeName!==void 0)i.bindAttribLocation(m,0,t.index0AttributeName);else if(t.hasPositionAttribute===!0)i.bindAttribLocation(m,0,"position");i.linkProgram(m);function T(U){if(e.debug.checkShaderErrors){let S=i.getProgramInfoLog(m)||"",D=i.getShaderInfoLog(E)||"",P=i.getShaderInfoLog(R)||"",C=S.trim(),M=D.trim(),L=P.trim(),N=!0,O=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(N=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(i,m,E,R);else{let G=Zl(i,E,"vertex"),H=Zl(i,R,"fragment");Je("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+C+`
`+G+`
`+H)}else if(C!=="")We("WebGLProgram: Program Info Log:",C);else if(M===""||L==="")O=!1;if(O)U.diagnostics={runnable:N,programLog:C,vertexShader:{log:M,prefix:x},fragmentShader:{log:L,prefix:p}}}i.deleteShader(E),i.deleteShader(R),g=new Vs(i,m),y=im(i,m)}let g;this.getUniforms=function(){if(g===void 0)T(this);return g};let y;this.getAttributes=function(){if(y===void 0)T(this);return y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(b===!1)b=i.getProgramParameter(m,Yp);return b},this.destroy=function(){s.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zp++,this.cacheKey=n,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=R,this}var mm=0;class ih{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,t){let s=this._getShaderCacheForMaterial(e);if(s.has(n)===!1)s.add(n),n.usedTimes++;if(s.has(t)===!1)s.add(t),t.usedTimes++;return this}remove(e){let n=this.materialCache.get(e);for(let t of n)if(t.usedTimes--,t.usedTimes===0)this.shaderCache.delete(t.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,t=n.get(e);if(t===void 0)t=new Set,n.set(e,t);return t}_getShaderStage(e){let n=this.shaderCache,t=n.get(e);if(t===void 0)t=new sh(e),n.set(e,t);return t}}class sh{constructor(e){this.id=mm++,this.code=e,this.usedTimes=0}}function gm(e){return e===1030||e===37490||e===36285}function xm(e,n,t,s,i,r){let o=new ta,a=new ih,l=new Set,c=[],u=new Map,f=s.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function m(g,y,b,U,S,D){let P=U.fog,C=S.geometry,M=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?U.environment:null,L=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=n.get(g.envMap||M,L),O=d[g.type],G=s.precision;if(g.precision!==null){if(G=s.getMaxPrecision(g.precision),G!==g.precision)We("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead.")}let H=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Z=H!==void 0?H.length:0,ie=0;if(C.morphAttributes.position!==void 0)ie=1;if(C.morphAttributes.normal!==void 0)ie=2;if(C.morphAttributes.color!==void 0)ie=3;let V,J,ae,le;if(O){let Se=oi[O];V=Se.vertexShader,J=Se.fragmentShader}else{V=g.vertexShader,J=g.fragmentShader;let Se=a.getVertexShaderStage(g),St=a.getFragmentShaderStage(g);a.update(g,Se,St),ae=Se.id,le=St.id}let se=e.getRenderTarget(),oe=e.state.buffers.depth.getReversed(),Ee=S.isInstancedMesh===!0,Me=S.isBatchedMesh===!0,Pe=!!g.map,rt=!!g.matcap,re=!!N,Ue=re&&N.isPMREMTexture===!0,Ie=!!g.aoMap,qe=!!g.lightMap,ut=!!g.bumpMap&&g.wireframe===!1,Ze=!!g.normalMap,tt=!!g.displacementMap,xt=!!g.emissiveMap,Ct=!!g.metalnessMap,zt=!!g.roughnessMap,B=g.anisotropy>0,ke=g.clearcoat>0,Le=g.diffuseRoughness>0,ot=g.dispersion>0,pe=g.retroreflectivity>0,pt=g.iridescence>0,Fe=g.sheen>0,Ge=g.transmission>0,rn=B&&!!g.anisotropyMap,F=ke&&!!g.clearcoatMap,A=ke&&!!g.clearcoatNormalMap,X=ke&&!!g.clearcoatRoughnessMap,ce=Le&&!!g.diffuseRoughnessMap,ne=pt&&!!g.iridescenceMap,he=pt&&!!g.iridescenceThicknessMap,de=Fe&&!!g.sheenColorMap,j=Fe&&!!g.sheenRoughnessMap,ee=!!g.specularMap,me=!!g.specularColorMap,k=!!g.specularIntensityMap,te=Ge&&!!g.transmissionMap,Q=Ge&&!!g.thicknessMap,ue=!!g.gradientMap,fe=!!g.alphaMap,ve=g.alphaTest>0,Oe=!!g.alphaHash,Ne=!!g.extensions,ye=0;if(g.toneMapped){if(se===null||se.isXRRenderTarget===!0)ye=e.toneMapping}let Be=Ue?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,$e={shaderID:O,shaderType:g.type,shaderName:g.name,vertexShader:V,fragmentShader:J,defines:g.defines,customVertexShaderID:ae,customFragmentShaderID:le,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:Me,batchingColor:Me&&S._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&S.instanceColor!==null,instancingMorph:Ee&&S.morphTexture!==null,outputColorSpace:se===null?e.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Pe,matcap:rt,envMap:re,envMapMode:re&&N.mapping,envMapPMREM:Ue,envMapMaxLod:Ue?Be.length-1:null,envMapSize:Ue?Be[0].width:null,aoMap:Ie,lightMap:qe,bumpMap:ut,normalMap:Ze,displacementMap:tt,emissiveMap:xt,normalMapObjectSpace:Ze&&g.normalMapType===1,normalMapTangentSpace:Ze&&g.normalMapType===0,packedNormalMap:Ze&&g.normalMapType===0&&gm(g.normalMap.format),metalnessMap:Ct,roughnessMap:zt,anisotropy:B,anisotropyMap:rn,clearcoat:ke,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:Le,diffuseRoughnessMap:ce,dispersion:ot,retroreflection:pe,iridescence:pt,iridescenceMap:ne,iridescenceThicknessMap:he,sheen:Fe,sheenColorMap:de,sheenRoughnessMap:j,specularMap:ee,specularColorMap:me,specularIntensityMap:k,transmission:Ge,transmissionMap:te,thicknessMap:Q,gradientMap:ue,opaque:g.transparent===!1&&g.blending===1&&g.alphaToCoverage===!1,alphaMap:fe,alphaTest:ve,alphaHash:Oe,combine:g.combine,mapUv:Pe&&v(g.map.channel),aoMapUv:Ie&&v(g.aoMap.channel),lightMapUv:qe&&v(g.lightMap.channel),bumpMapUv:ut&&v(g.bumpMap.channel),normalMapUv:Ze&&v(g.normalMap.channel),displacementMapUv:tt&&v(g.displacementMap.channel),emissiveMapUv:xt&&v(g.emissiveMap.channel),metalnessMapUv:Ct&&v(g.metalnessMap.channel),roughnessMapUv:zt&&v(g.roughnessMap.channel),anisotropyMapUv:rn&&v(g.anisotropyMap.channel),clearcoatMapUv:F&&v(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&v(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&v(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&v(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&v(g.iridescenceMap.channel),iridescenceThicknessMapUv:he&&v(g.iridescenceThicknessMap.channel),sheenColorMapUv:de&&v(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&v(g.sheenRoughnessMap.channel),specularMapUv:ee&&v(g.specularMap.channel),specularColorMapUv:me&&v(g.specularColorMap.channel),specularIntensityMapUv:k&&v(g.specularIntensityMap.channel),transmissionMapUv:te&&v(g.transmissionMap.channel),thicknessMapUv:Q&&v(g.thicknessMap.channel),alphaMapUv:fe&&v(g.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ze||B),vertexNormals:!!C.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!C.attributes.uv&&(Pe||fe),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||C.attributes.normal===void 0&&Ze===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ie,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:D.filter((Se)=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&b.length>0,shadowMapType:e.shadowMap.type,toneMapping:ye,decodeVideoTexture:Pe&&g.map.isVideoTexture===!0&&it.getTransfer(g.map.colorSpace)==="srgb",decodeVideoTextureEmissive:xt&&g.emissiveMap.isVideoTexture===!0&&it.getTransfer(g.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===2,flipSided:g.side===1,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ne&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&g.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function x(g){let y=[];if(g.shaderID)y.push(g.shaderID);else y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let b in g.defines)y.push(b),y.push(g.defines[b]);if(g.isRawShaderMaterial===!1)p(y,g),h(y,g),y.push(e.outputColorSpace);return y.push(g.customProgramCacheKey),y.join()}function p(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function h(g,y){if(o.disableAll(),y.instancing)o.enable(0);if(y.instancingColor)o.enable(1);if(y.instancingMorph)o.enable(2);if(y.matcap)o.enable(3);if(y.envMap)o.enable(4);if(y.normalMapObjectSpace)o.enable(5);if(y.normalMapTangentSpace)o.enable(6);if(y.clearcoat)o.enable(7);if(y.iridescence)o.enable(8);if(y.alphaTest)o.enable(9);if(y.vertexColors)o.enable(10);if(y.vertexAlphas)o.enable(11);if(y.vertexUv1s)o.enable(12);if(y.vertexUv2s)o.enable(13);if(y.vertexUv3s)o.enable(14);if(y.vertexTangents)o.enable(15);if(y.anisotropy)o.enable(16);if(y.alphaHash)o.enable(17);if(y.batching)o.enable(18);if(y.dispersion)o.enable(19);if(y.retroreflection)o.enable(24);if(y.diffuseRoughness)o.enable(25);if(y.batchingColor)o.enable(20);if(y.gradientMap)o.enable(21);if(y.packedNormalMap)o.enable(22);if(y.vertexNormals)o.enable(23);if(g.push(o.mask),o.disableAll(),y.fog)o.enable(0);if(y.useFog)o.enable(1);if(y.flatShading)o.enable(2);if(y.logarithmicDepthBuffer)o.enable(3);if(y.reversedDepthBuffer)o.enable(4);if(y.skinning)o.enable(5);if(y.morphTargets)o.enable(6);if(y.morphNormals)o.enable(7);if(y.morphColors)o.enable(8);if(y.premultipliedAlpha)o.enable(9);if(y.shadowMapEnabled)o.enable(10);if(y.doubleSided)o.enable(11);if(y.flipSided)o.enable(12);if(y.useDepthPacking)o.enable(13);if(y.dithering)o.enable(14);if(y.transmission)o.enable(15);if(y.sheen)o.enable(16);if(y.opaque)o.enable(17);if(y.pointsUvs)o.enable(18);if(y.decodeVideoTexture)o.enable(19);if(y.decodeVideoTextureEmissive)o.enable(20);if(y.alphaToCoverage)o.enable(21);if(y.numLightProbeGrids>0)o.enable(22);if(y.hasPositionAttribute)o.enable(23);g.push(o.mask)}function _(g){let y=d[g.type],b;if(y){let U=oi[y];b=cn.clone(U.uniforms)}else b=g.uniforms;return b}function w(g,y){let b=u.get(y);if(b!==void 0)++b.usedTimes;else b=new pm(e,y,g,i),c.push(b),u.set(y,b);return b}function E(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function R(g){a.remove(g)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:T}}function vm(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function s(o){e.delete(o)}function i(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:n,get:t,remove:s,update:i,dispose:r}}function _m(e,n){if(e.groupOrder!==n.groupOrder)return e.groupOrder-n.groupOrder;else if(e.renderOrder!==n.renderOrder)return e.renderOrder-n.renderOrder;else if(e.material.id!==n.material.id)return e.material.id-n.material.id;else if(e.materialVariant!==n.materialVariant)return e.materialVariant-n.materialVariant;else if(e.z!==n.z)return e.z-n.z;else return e.id-n.id}function $l(e,n){if(e.groupOrder!==n.groupOrder)return e.groupOrder-n.groupOrder;else if(e.renderOrder!==n.renderOrder)return e.renderOrder-n.renderOrder;else if(e.z!==n.z)return n.z-e.z;else return e.id-n.id}function ec(){let e=[],n=0,t=[],s=[],i=[];function r(){n=0,t.length=0,s.length=0,i.length=0}function o(d){let v=0;if(d.isInstancedMesh)v+=2;if(d.isSkinnedMesh)v+=1;return v}function a(d,v,m,x,p,h){let _=e[n];if(_===void 0)_={id:d.id,object:d,geometry:v,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:h},e[n]=_;else _.id=d.id,_.object=d,_.geometry=v,_.material=m,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=p,_.group=h;return n++,_}function l(d,v,m,x,p,h,_){if(_.reversedDepth===!0)p=-p;let w=a(d,v,m,x,p,h);if(m.transmission>0)s.push(w);else if(m.transparent===!0)i.push(w);else t.push(w)}function c(d,v,m,x,p,h){let _=a(d,v,m,x,p,h);if(m.transmission>0)s.unshift(_);else if(m.transparent===!0)i.unshift(_);else t.unshift(_)}function u(d,v){if(t.length>1)t.sort(d||_m);if(s.length>1)s.sort(v||$l);if(i.length>1)i.sort(v||$l)}function f(){for(let d=n,v=e.length;d<v;d++){let m=e[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:s,transparent:i,init:r,push:l,unshift:c,finish:f,sort:u}}function ym(){let e=new WeakMap;function n(s,i){let r=e.get(s),o;if(r===void 0)o=new ec,e.set(s,[o]);else if(i>=r.length)o=new ec,r.push(o);else o=r[i];return o}function t(){e=new WeakMap}return{get:n,dispose:t}}function Sm(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ce};break;case"SpotLight":t={position:new z,direction:new z,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new z,halfWidth:new z,halfHeight:new z};break}return e[n.id]=t,t}}}function bm(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1000};break}return e[n.id]=t,t}}}var Mm=0;function wm(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Em(e){let n=new Sm,t=bm(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new z);let i=new z,r=new Ke,o=new Ke;function a(c){let u=0,f=0,d=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let v=0,m=0,x=0,p=0,h=0,_=0,w=0,E=0,R=0,T=0,g=0,y=0,b=0,U=0;c.sort(wm);for(let D=0,P=c.length;D<P;D++){let C=c[D],{color:M,intensity:L,distance:N}=C,O=null;if(C.shadow&&C.shadow.map)if(C.shadow.map.texture.format===1030)O=C.shadow.map.texture;else O=C.shadow.map.depthTexture||C.shadow.map.texture;if(C.isAmbientLight)u+=M.r*L,f+=M.g*L,d+=M.b*L;else if(C.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(C.sh.coefficients[G],L);U++}else if(C.isSunLight){let G=n.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,Z=t.get(C);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),s.sunShadow[m]=Z,s.sunShadowMap[m]=O;let ie=H.getViewportCount();for(let V=0;V<ie;V++)s.sunShadowMatrix[x+V]=H.getMatrix(V),s.sunShadowCascade[x+V]=H._cascadeData[V];x+=ie,m++}s.sun[v]=G,v++}else if(C.isDirectionalLight){let G=n.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,Z=t.get(C);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,s.directionalShadow[p]=Z,s.directionalShadowMap[p]=O,s.directionalShadowMatrix[p]=C.shadow.matrix,R++}s.directional[p]=G,p++}else if(C.isSpotLight){let G=n.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(M).multiplyScalar(L),G.distance=N,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,s.spot[_]=G;let H=C.shadow;if(C.map){if(s.spotLightMap[y]=C.map,y++,H.updateMatrices(C),C.castShadow)b++}if(s.spotLightMatrix[_]=H.matrix,C.castShadow){let Z=t.get(C);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,s.spotShadow[_]=Z,s.spotShadowMap[_]=O,g++}_++}else if(C.isRectAreaLight){let G=n.get(C);G.color.copy(M).multiplyScalar(L),G.halfWidth.set(C.width*0.5,0,0),G.halfHeight.set(0,C.height*0.5,0),s.rectArea[w]=G,w++}else if(C.isPointLight){let G=n.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let H=C.shadow,Z=t.get(C);Z.shadowIntensity=H.intensity,Z.shadowBias=H.bias,Z.shadowNormalBias=H.normalBias,Z.shadowRadius=H.radius,Z.shadowMapSize=H.mapSize,Z.shadowCameraNear=H.camera.near,Z.shadowCameraFar=H.camera.far,s.pointShadow[h]=Z,s.pointShadowMap[h]=O,s.pointShadowMatrix[h]=C.shadow.matrix,T++}s.point[h]=G,h++}else if(C.isHemisphereLight){let G=n.get(C);G.skyColor.copy(C.color).multiplyScalar(L),G.groundColor.copy(C.groundColor).multiplyScalar(L),s.hemi[E]=G,E++}}if(w>0)if(e.has("OES_texture_float_linear")===!0)s.rectAreaLTC1=_e.LTC_FLOAT_1,s.rectAreaLTC2=_e.LTC_FLOAT_2;else s.rectAreaLTC1=_e.LTC_HALF_1,s.rectAreaLTC2=_e.LTC_HALF_2;s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=d;let S=s.hash;if(S.sunLength!==v||S.directionalLength!==p||S.pointLength!==h||S.spotLength!==_||S.rectAreaLength!==w||S.hemiLength!==E||S.numSunShadows!==m||S.numDirectionalShadows!==R||S.numPointShadows!==T||S.numSpotShadows!==g||S.numSpotMaps!==y||S.numLightProbes!==U)s.sun.length=v,s.directional.length=p,s.spot.length=_,s.rectArea.length=w,s.point.length=h,s.hemi.length=E,s.sunShadow.length=m,s.sunShadowMap.length=m,s.sunShadowMatrix.length=x,s.sunShadowCascade.length=x,s.directionalShadow.length=R,s.directionalShadowMap.length=R,s.directionalShadowMatrix.length=R,s.pointShadow.length=T,s.pointShadowMap.length=T,s.pointShadowMatrix.length=T,s.spotShadow.length=g,s.spotShadowMap.length=g,s.spotLightMatrix.length=g+y-b,s.spotLightMap.length=y,s.numSpotLightShadowsWithMaps=b,s.numLightProbes=U,S.sunLength=v,S.directionalLength=p,S.pointLength=h,S.spotLength=_,S.rectAreaLength=w,S.hemiLength=E,S.numSunShadows=m,S.numDirectionalShadows=R,S.numPointShadows=T,S.numSpotShadows=g,S.numSpotMaps=y,S.numLightProbes=U,s.version=Mm++}function l(c,u){let f=0,d=0,v=0,m=0,x=0,p=0,h=u.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let E=c[_];if(E.isSunLight){let R=s.sun[f];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(h),f++}else if(E.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(h),d++}else if(E.isSpotLight){let R=s.spot[m];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(h),R.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(h),m++}else if(E.isRectAreaLight){let R=s.rectArea[x];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(h),o.identity(),r.copy(E.matrixWorld),r.premultiply(h),o.extractRotation(r),R.halfWidth.set(E.width*0.5,0,0),R.halfHeight.set(0,E.height*0.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let R=s.point[v];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(h),v++}else if(E.isHemisphereLight){let R=s.hemi[p];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(h),p++}}}return{setup:a,setupView:l,state:s}}function tc(e){let n=new Em(e),t=[],s=[],i=[];function r(f){u.camera=f,t.length=0,s.length=0,i.length=0}function o(f){if(f.isLightProbeGrid)i.push(f);else t.push(f)}function a(f){s.push(f)}function l(){n.setup(t),i.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){n.setupView(t,f)}let u={lightsArray:t,shadowsArray:s,lightProbeGridArray:i,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Tm(e){let n=new WeakMap;function t(i,r=0){let o=n.get(i),a;if(o===void 0)a=new tc(e),n.set(i,[a]);else if(r>=o.length)a=new tc(e),o.push(a);else a=o[r];return a}function s(){n=new WeakMap}return{get:t,dispose:s}}var Rm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Am=`uniform sampler2D shadow_pass;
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
}`,Cm=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Pm=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],nc=new Ke,ks=new z,qo=new z;function Im(e,n,t){let s=new Ms,i=new we,r=new we,o=new Gt,a=new Rc,l=new Ac,c={},u=t.maxTextureSize,f={[0]:1,[1]:0,[2]:2},d=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Rm,fragmentShader:Am}),v=d.clone();v.defines.HORIZONTAL_PASS=1;let m=new mt;m.setAttribute("position",new Qt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let x=new He(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let h=this.type;this.render=function(T,g,y){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(T.length===0)return;if(this.type===2)We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1;let b=e.getRenderTarget(),U=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),D=e.state;if(D.setBlending(0),D.buffers.depth.getReversed()===!0)D.buffers.color.setClear(0,0,0,0);else D.buffers.color.setClear(1,1,1,1);D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=h!==this.type;if(P)g.traverse(function(C){if(C.material)if(Array.isArray(C.material))C.material.forEach((M)=>M.needsUpdate=!0);else C.material.needsUpdate=!0});for(let C=0,M=T.length;C<M;C++){let L=T[C],N=L.shadow;if(N===void 0){We("WebGLShadowMap:",L,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let O=N.getFrameExtents();if(i.multiply(O),r.copy(N.mapSize),i.x>u||i.y>u){if(i.x>u)r.x=Math.floor(u/O.x),i.x=r.x*O.x,N.mapSize.x=r.x;if(i.y>u)r.y=Math.floor(u/O.y),i.y=r.y*O.y,N.mapSize.y=r.y}let G=e.state.buffers.depth.getReversed();if(N.camera._reversedDepth=G,N.map===null||P===!0){if(N.map!==null){if(N.map.depthTexture!==null)N.map.depthTexture.dispose(),N.map.depthTexture=null;N.map.dispose()}if(this.type===3){if(L.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Pt(i.x,i.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),N.map.texture.name=L.name+".shadowMap",N.map.depthTexture=new yi(i.x,i.y,1015),N.map.depthTexture.name=L.name+".shadowMapDepth",N.map.depthTexture.format=1026,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=1003,N.map.depthTexture.magFilter=1003}else{if(L.isPointLight)N.map=new io(i.x),N.map.depthTexture=new la(i.x,1014);else N.map=new Pt(i.x,i.y),N.map.depthTexture=new yi(i.x,i.y,1014);if(N.map.depthTexture.name=L.name+".shadowMap",N.map.depthTexture.format=1026,this.type===1)N.map.depthTexture.compareFunction=G?518:515,N.map.depthTexture.minFilter=1006,N.map.depthTexture.magFilter=1006;else N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=1003,N.map.depthTexture.magFilter=1003}N.camera.updateProjectionMatrix()}if(N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==i.x||N.map.height!==i.y))N.map.setSize(i.x,i.y);let H=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();if(L.isPointLight!==!0)N.updateMatrices(L,y);let Z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:y.layers;for(let ie=0;ie<H;ie++){let V=N.getCamera(ie);if(L.isPointLight){let{camera:J,matrix:ae}=N,le=L.distance||J.far;if(le!==J.far)J.far=le,J.updateProjectionMatrix();ks.setFromMatrixPosition(L.matrixWorld),J.position.copy(ks),qo.copy(J.position),qo.add(Cm[ie]),J.up.copy(Pm[ie]),J.lookAt(qo),J.updateMatrixWorld(),ae.makeTranslation(-ks.x,-ks.y,-ks.z),nc.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),N._frustum.setFromProjectionMatrix(nc,J.coordinateSystem,J.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)e.setRenderTarget(N.map,ie),e.clear();else{if(ie===0)e.setRenderTarget(N.map),e.clear();let J=N.getViewport(ie);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(o)}s=N.getFrustum(ie),E(g,y,V,L,Z,this.type)}if(N.isPointLightShadow!==!0&&this.type===3)_(N,y);N.needsUpdate=!1}h=this.type,p.needsUpdate=!1,e.setRenderTarget(b,U,S)};function _(T,g){let y=n.update(x);if(d.defines.VSM_SAMPLES!==T.blurSamples)d.defines.VSM_SAMPLES=T.blurSamples,v.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,v.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new Pt(i.x,i.y,{format:1030,type:1016});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(g,null,y,d,x,null),v.uniforms.shadow_pass.value=T.mapPass.texture,v.uniforms.resolution.value.set(T.map.width,T.map.height),v.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(g,null,y,v,x,null)}function w(T,g,y,b){let U=null,S=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)U=S;else if(U=y.isPointLight===!0?l:a,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=U.uuid,P=g.uuid,C=c[D];if(C===void 0)C={},c[D]=C;let M=C[P];if(M===void 0)M=U.clone(),C[P]=M,g.addEventListener("dispose",R);U=M}if(U.visible=g.visible,U.wireframe=g.wireframe,b===3)U.side=g.shadowSide!==null?g.shadowSide:g.side;else U.side=g.shadowSide!==null?g.shadowSide:f[g.side];if(U.alphaMap=g.alphaMap,U.alphaTest=g.alphaToCoverage===!0?0.5:g.alphaTest,U.map=g.map,U.clipShadows=g.clipShadows,U.clippingPlanes=g.clippingPlanes,U.clipIntersection=g.clipIntersection,U.displacementMap=g.displacementMap,U.displacementScale=g.displacementScale,U.displacementBias=g.displacementBias,U.wireframeLinewidth=g.wireframeLinewidth,U.linewidth=g.linewidth,y.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let D=e.properties.get(U);D.light=y}return U}function E(T,g,y,b,U,S){if(T.visible===!1)return;if(T.layers.test(U)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&S===3)&&(!T.frustumCulled||T.intersectsFrustum(s))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let C=n.update(T),M=T.material;if(Array.isArray(M)){let L=C.groups;for(let N=0,O=L.length;N<O;N++){let G=L[N],H=M[G.materialIndex];if(H&&H.visible){let Z=w(T,H,b,S);T.onBeforeShadow(e,T,g,y,C,Z,G),e.renderBufferDirect(y,null,C,Z,T,G),T.onAfterShadow(e,T,g,y,C,Z,G)}}}else if(M.visible){let L=w(T,M,b,S);T.onBeforeShadow(e,T,g,y,C,L,null),e.renderBufferDirect(y,null,C,L,T,null),T.onAfterShadow(e,T,g,y,C,L,null)}}}let P=T.children;for(let C=0,M=P.length;C<M;C++)E(P[C],g,y,b,U,S)}function R(T){T.target.removeEventListener("dispose",R);for(let y in c){let b=c[y],U=T.target.uuid;if(U in b)b[U].dispose(),delete b[U]}}}function Lm(e,n){function t(){let k=!1,te=new Gt,Q=null,ue=new Gt(0,0,0,0);return{setMask:function(fe){if(Q!==fe&&!k)e.colorMask(fe,fe,fe,fe),Q=fe},setLocked:function(fe){k=fe},setClear:function(fe,ve,Oe,Ne,ye){if(ye===!0)fe*=Ne,ve*=Ne,Oe*=Ne;if(te.set(fe,ve,Oe,Ne),ue.equals(te)===!1)e.clearColor(fe,ve,Oe,Ne),ue.copy(te)},reset:function(){k=!1,Q=null,ue.set(-1,0,0,0)}}}function s(){let k=!1,te=!1,Q=null,ue=null,fe=null;return{setReversed:function(ve){if(te!==ve){let Oe=n.get("EXT_clip_control");if(ve)Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT);else Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);te=ve;let Ne=fe;fe=null,this.setClear(Ne)}},getReversed:function(){return te},setTest:function(ve){if(ve)oe(e.DEPTH_TEST);else Ee(e.DEPTH_TEST)},setMask:function(ve){if(Q!==ve&&!k)e.depthMask(ve),Q=ve},setFunc:function(ve){if(te)ve=mu[ve];if(ue!==ve){switch(ve){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=ve}},setLocked:function(ve){k=ve},setClear:function(ve){if(fe!==ve){if(fe=ve,te)ve=1-ve;e.clearDepth(ve)}},reset:function(){k=!1,Q=null,ue=null,fe=null,te=!1}}}function i(){let k=!1,te=null,Q=null,ue=null,fe=null,ve=null,Oe=null,Ne=null,ye=null;return{setTest:function(Be){if(!k)if(Be)oe(e.STENCIL_TEST);else Ee(e.STENCIL_TEST)},setMask:function(Be){if(te!==Be&&!k)e.stencilMask(Be),te=Be},setFunc:function(Be,$e,Se){if(Q!==Be||ue!==$e||fe!==Se)e.stencilFunc(Be,$e,Se),Q=Be,ue=$e,fe=Se},setOp:function(Be,$e,Se){if(ve!==Be||Oe!==$e||Ne!==Se)e.stencilOp(Be,$e,Se),ve=Be,Oe=$e,Ne=Se},setLocked:function(Be){k=Be},setClear:function(Be){if(ye!==Be)e.clearStencil(Be),ye=Be},reset:function(){k=!1,te=null,Q=null,ue=null,fe=null,ve=null,Oe=null,Ne=null,ye=null}}}let r=new t,o=new s,a=new i,l={},c=new WeakMap,u={},f={},d={},v=new WeakMap,m=[],x=null,p=!1,h=null,_=null,w=null,E=null,R=null,T=null,g=null,y=new Ce(0,0,0),b=0,U=!1,S=null,D=null,P=null,C=null,M=null,L=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,G=e.getParameter(e.VERSION);if(G.indexOf("WebGL")!==-1)O=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=O>=1;else if(G.indexOf("OpenGL ES")!==-1)O=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=O>=2;let H=null,Z={},ie=e.getParameter(e.SCISSOR_BOX),V=e.getParameter(e.VIEWPORT),J=new Gt().fromArray(ie),ae=new Gt().fromArray(V);function le(k,te,Q,ue){let fe=new Uint8Array(4),ve=e.createTexture();e.bindTexture(k,ve),e.texParameteri(k,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(k,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Oe=0;Oe<Q;Oe++)if(k===e.TEXTURE_3D||k===e.TEXTURE_2D_ARRAY)e.texImage3D(te,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,fe);else e.texImage2D(te+Oe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,fe);return ve}let se={};se[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(e.DEPTH_TEST),o.setFunc(3),ut(!1),Ze(1),oe(e.CULL_FACE),Ie(0);function oe(k){if(u[k]!==!0)e.enable(k),u[k]=!0}function Ee(k){if(u[k]!==!1)e.disable(k),u[k]=!1}function Me(k,te){if(d[k]!==te){if(e.bindFramebuffer(k,te),d[k]=te,k===e.DRAW_FRAMEBUFFER)d[e.FRAMEBUFFER]=te;if(k===e.FRAMEBUFFER)d[e.DRAW_FRAMEBUFFER]=te;return!0}return!1}function Pe(k,te){let Q=m,ue=!1;if(k){if(Q=v.get(te),Q===void 0)Q=[],v.set(te,Q);let fe=k.textures;if(Q.length!==fe.length||Q[0]!==e.COLOR_ATTACHMENT0){for(let ve=0,Oe=fe.length;ve<Oe;ve++)Q[ve]=e.COLOR_ATTACHMENT0+ve;Q.length=fe.length,ue=!0}}else if(Q[0]!==e.BACK)Q[0]=e.BACK,ue=!0;if(ue)e.drawBuffers(Q)}function rt(k){if(x!==k)return e.useProgram(k),x=k,!0;return!1}let re={[100]:e.FUNC_ADD,[101]:e.FUNC_SUBTRACT,[102]:e.FUNC_REVERSE_SUBTRACT};re[103]=e.MIN,re[104]=e.MAX;let Ue={[200]:e.ZERO,[201]:e.ONE,[202]:e.SRC_COLOR,[204]:e.SRC_ALPHA,[210]:e.SRC_ALPHA_SATURATE,[208]:e.DST_COLOR,[206]:e.DST_ALPHA,[203]:e.ONE_MINUS_SRC_COLOR,[205]:e.ONE_MINUS_SRC_ALPHA,[209]:e.ONE_MINUS_DST_COLOR,[207]:e.ONE_MINUS_DST_ALPHA,[211]:e.CONSTANT_COLOR,[212]:e.ONE_MINUS_CONSTANT_COLOR,[213]:e.CONSTANT_ALPHA,[214]:e.ONE_MINUS_CONSTANT_ALPHA};function Ie(k,te,Q,ue,fe,ve,Oe,Ne,ye,Be){if(k===0){if(p===!0)Ee(e.BLEND),p=!1;return}if(p===!1)oe(e.BLEND),p=!0;if(k!==5){if(k!==h||Be!==U){if(_!==100||R!==100)e.blendEquation(e.FUNC_ADD),_=100,R=100;if(Be)switch(k){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Je("WebGLState: Invalid blending: ",k);break}else switch(k){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",k);break}w=null,E=null,T=null,g=null,y.set(0,0,0),b=0,h=k,U=Be}return}if(fe=fe||te,ve=ve||Q,Oe=Oe||ue,te!==_||fe!==R)e.blendEquationSeparate(re[te],re[fe]),_=te,R=fe;if(Q!==w||ue!==E||ve!==T||Oe!==g)e.blendFuncSeparate(Ue[Q],Ue[ue],Ue[ve],Ue[Oe]),w=Q,E=ue,T=ve,g=Oe;if(Ne.equals(y)===!1||ye!==b)e.blendColor(Ne.r,Ne.g,Ne.b,ye),y.copy(Ne),b=ye;h=k,U=!1}function qe(k,te){k.side===2?Ee(e.CULL_FACE):oe(e.CULL_FACE);let Q=k.side===1;if(te)Q=!Q;ut(Q),k.blending===1&&k.transparent===!1?Ie(0):Ie(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ue=k.stencilWrite;if(a.setTest(ue),ue)a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass);xt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):Ee(e.SAMPLE_ALPHA_TO_COVERAGE)}function ut(k){if(S!==k){if(k)e.frontFace(e.CW);else e.frontFace(e.CCW);S=k}}function Ze(k){if(k!==0){if(oe(e.CULL_FACE),k!==D)if(k===1)e.cullFace(e.BACK);else if(k===2)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ee(e.CULL_FACE);D=k}function tt(k){if(k!==P){if(N)e.lineWidth(k);P=k}}function xt(k,te,Q){if(k){if(oe(e.POLYGON_OFFSET_FILL),C!==te||M!==Q){if(C=te,M=Q,o.getReversed())te=-te,Q=-Q;e.polygonOffset(te,Q)}}else Ee(e.POLYGON_OFFSET_FILL)}function Ct(k){if(k)oe(e.SCISSOR_TEST);else Ee(e.SCISSOR_TEST)}function zt(k){if(k===void 0)k=e.TEXTURE0+L-1;if(H!==k)e.activeTexture(k),H=k}function B(k,te,Q){if(Q===void 0)if(H===null)Q=e.TEXTURE0+L-1;else Q=H;let ue=Z[Q];if(ue===void 0)ue={type:void 0,texture:void 0},Z[Q]=ue;if(ue.type!==k||ue.texture!==te){if(H!==Q)e.activeTexture(Q),H=Q;e.bindTexture(k,te||se[k]),ue.type=k,ue.texture=te}}function ke(){let k=Z[H];if(k!==void 0&&k.type!==void 0)e.bindTexture(k.type,null),k.type=void 0,k.texture=void 0}function Le(){try{e.compressedTexImage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function ot(){try{e.compressedTexImage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function pe(){try{e.texSubImage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function pt(){try{e.texSubImage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function Fe(){try{e.compressedTexSubImage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function Ge(){try{e.compressedTexSubImage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function rn(){try{e.texStorage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function F(){try{e.texStorage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function A(){try{e.texImage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function X(){try{e.texImage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function ce(k){if(f[k]!==void 0)return f[k];else return e.getParameter(k)}function ne(k,te){if(f[k]!==te)e.pixelStorei(k,te),f[k]=te}function he(k){if(J.equals(k)===!1)e.scissor(k.x,k.y,k.z,k.w),J.copy(k)}function de(k){if(ae.equals(k)===!1)e.viewport(k.x,k.y,k.z,k.w),ae.copy(k)}function j(k,te){let Q=c.get(te);if(Q===void 0)Q=new WeakMap,c.set(te,Q);let ue=Q.get(k);if(ue===void 0)ue=e.getUniformBlockIndex(te,k.name),e.uniformBlockBinding(te,ue,ue),Q.set(k,ue)}function ee(k,te,Q){let fe=c.get(te).get(k);if(l[fe]!==Q)e.bindBufferBase(e.UNIFORM_BUFFER,fe,Q),l[fe]=Q}function me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},f={},H=null,Z={},d={},l={},v=new WeakMap,m=[],x=null,p=!1,h=null,_=null,w=null,E=null,R=null,T=null,g=null,y=new Ce(0,0,0),b=0,U=!1,S=null,D=null,P=null,C=null,M=null,J.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Ee,bindFramebuffer:Me,drawBuffers:Pe,useProgram:rt,setBlending:Ie,setMaterial:qe,setFlipSided:ut,setCullFace:Ze,setLineWidth:tt,setPolygonOffset:xt,setScissorTest:Ct,activeTexture:zt,bindTexture:B,unbindTexture:ke,compressedTexImage2D:Le,compressedTexImage3D:ot,texImage2D:A,texImage3D:X,pixelStorei:ne,getParameter:ce,updateUBOMapping:j,uniformBlockBinding:ee,texStorage2D:rn,texStorage3D:F,texSubImage2D:pe,texSubImage3D:pt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ge,scissor:he,viewport:de,reset:me}}function Dm(e,n,t,s,i,r,o){let a=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,u=new WeakMap,f=new Set,d,v=new WeakMap,m=new Set,x=new FinalizationRegistry((F)=>m.delete(F)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(F){}function h(F,A){return p?new OffscreenCanvas(F,A):Wr("canvas")}function _(F,A,X){let ce=1,ne=rn(F);if(ne.width>X||ne.height>X)ce=X/Math.max(ne.width,ne.height);if(ce<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let he=Math.floor(ce*ne.width),de=Math.floor(ce*ne.height);if(d===void 0)d=h(he,de);let j=A?h(he,de):d;return j.width=he,j.height=de,j.getContext("2d").drawImage(F,0,0,he,de),We("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+he+"x"+de+")."),j}else{if("data"in F)We("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+").");return F}return F}function w(F){return F.generateMipmaps}function E(F){e.generateMipmap(F)}function R(F){if(F.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(F.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function T(F,A,X,ce,ne,he=!1){if(F!==null){if(e[F]!==void 0)return e[F];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let de;if(ce){if(de=n.get("EXT_texture_norm16"),!de)We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let j=A;if(A===e.RED){if(X===e.FLOAT)j=e.R32F;if(X===e.HALF_FLOAT)j=e.R16F;if(X===e.UNSIGNED_BYTE)j=e.R8;if(X===e.UNSIGNED_SHORT&&de)j=de.R16_EXT;if(X===e.SHORT&&de)j=de.R16_SNORM_EXT}if(A===e.RED_INTEGER){if(X===e.UNSIGNED_BYTE)j=e.R8UI;if(X===e.UNSIGNED_SHORT)j=e.R16UI;if(X===e.UNSIGNED_INT)j=e.R32UI;if(X===e.BYTE)j=e.R8I;if(X===e.SHORT)j=e.R16I;if(X===e.INT)j=e.R32I}if(A===e.RG){if(X===e.FLOAT)j=e.RG32F;if(X===e.HALF_FLOAT)j=e.RG16F;if(X===e.UNSIGNED_BYTE)j=e.RG8;if(X===e.UNSIGNED_SHORT&&de)j=de.RG16_EXT;if(X===e.SHORT&&de)j=de.RG16_SNORM_EXT}if(A===e.RG_INTEGER){if(X===e.UNSIGNED_BYTE)j=e.RG8UI;if(X===e.UNSIGNED_SHORT)j=e.RG16UI;if(X===e.UNSIGNED_INT)j=e.RG32UI;if(X===e.BYTE)j=e.RG8I;if(X===e.SHORT)j=e.RG16I;if(X===e.INT)j=e.RG32I}if(A===e.RGB_INTEGER){if(X===e.UNSIGNED_BYTE)j=e.RGB8UI;if(X===e.UNSIGNED_SHORT)j=e.RGB16UI;if(X===e.UNSIGNED_INT)j=e.RGB32UI;if(X===e.BYTE)j=e.RGB8I;if(X===e.SHORT)j=e.RGB16I;if(X===e.INT)j=e.RGB32I}if(A===e.RGBA_INTEGER){if(X===e.UNSIGNED_BYTE)j=e.RGBA8UI;if(X===e.UNSIGNED_SHORT)j=e.RGBA16UI;if(X===e.UNSIGNED_INT)j=e.RGBA32UI;if(X===e.BYTE)j=e.RGBA8I;if(X===e.SHORT)j=e.RGBA16I;if(X===e.INT)j=e.RGBA32I}if(A===e.RGB){if(X===e.UNSIGNED_SHORT&&de)j=de.RGB16_EXT;if(X===e.SHORT&&de)j=de.RGB16_SNORM_EXT;if(X===e.UNSIGNED_INT_5_9_9_9_REV)j=e.RGB9_E5;if(X===e.UNSIGNED_INT_10F_11F_11F_REV)j=e.R11F_G11F_B10F}if(A===e.RGBA){let ee=he?"linear":it.getTransfer(ne);if(X===e.FLOAT)j=e.RGBA32F;if(X===e.HALF_FLOAT)j=e.RGBA16F;if(X===e.UNSIGNED_BYTE)j=ee==="srgb"?e.SRGB8_ALPHA8:e.RGBA8;if(X===e.UNSIGNED_SHORT&&de)j=de.RGBA16_EXT;if(X===e.SHORT&&de)j=de.RGBA16_SNORM_EXT;if(X===e.UNSIGNED_SHORT_4_4_4_4)j=e.RGBA4;if(X===e.UNSIGNED_SHORT_5_5_5_1)j=e.RGB5_A1}if(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)n.get("EXT_color_buffer_float");return j}function g(F,A){let X;if(F){if(A===null||A===1014||A===1020)X=e.DEPTH24_STENCIL8;else if(A===1015)X=e.DEPTH32F_STENCIL8;else if(A===1012)X=e.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(A===null||A===1014||A===1020)X=e.DEPTH_COMPONENT24;else if(A===1015)X=e.DEPTH_COMPONENT32F;else if(A===1012)X=e.DEPTH_COMPONENT16;return X}function y(F,A){if(w(F)===!0||F.isFramebufferTexture&&F.minFilter!==1003&&F.minFilter!==1006)return Math.log2(Math.max(A.width,A.height))+1;else if(F.mipmaps.length>0)return F.mipmaps.length;else if(F.isCompressedTexture&&Array.isArray(F.image))return A.mipmaps.length;else return 1}function b(F){let A=new WeakRef(F);s.get(F).__ref=A,m.add(A),x.register(F,A,A)}function U(F){let A=s.get(F).__ref;if(A===void 0)return;m.delete(A),x.unregister(A)}function S(F){P(F.target)}function D(F){C(F.target)}function P(F){if(F.removeEventListener("dispose",S),U(F),L(F),F.isVideoTexture)u.delete(F);if(F.isHTMLTexture)f.delete(F)}function C(F){F.removeEventListener("dispose",D),U(F),O(F)}function M(){for(let F of m){let A=F.deref();if(A===void 0)continue;if(A.isRenderTarget===!0)C(A);else P(A)}m.clear(),f.clear()}function L(F){let A=s.get(F);if(A.__webglInit===void 0)return;let X=F.source,ce=v.get(X);if(ce){let ne=ce[A.__cacheKey];if(ne.usedTimes--,ne.usedTimes===0)N(F);if(Object.keys(ce).length===0)v.delete(X)}s.remove(F)}function N(F){let A=s.get(F);e.deleteTexture(A.__webglTexture);let X=F.source,ce=v.get(X);delete ce[A.__cacheKey],o.memory.textures--}function O(F){let A=s.get(F);if(A.__depthDisposeCallback)A.__depthDisposeCallback();let X=F.depthTexture;if(X&&X.renderTarget===F)P(X);if(F.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(A.__webglFramebuffer[ne]))for(let he=0;he<A.__webglFramebuffer[ne].length;he++)e.deleteFramebuffer(A.__webglFramebuffer[ne][he]);else e.deleteFramebuffer(A.__webglFramebuffer[ne]);if(A.__webglDepthbuffer)e.deleteRenderbuffer(A.__webglDepthbuffer[ne])}else{if(Array.isArray(A.__webglFramebuffer))for(let ne=0;ne<A.__webglFramebuffer.length;ne++)e.deleteFramebuffer(A.__webglFramebuffer[ne]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer)e.deleteRenderbuffer(A.__webglDepthbuffer);if(A.__webglMultisampledFramebuffer)e.deleteFramebuffer(A.__webglMultisampledFramebuffer);if(A.__webglColorRenderbuffer){for(let ne=0;ne<A.__webglColorRenderbuffer.length;ne++)if(A.__webglColorRenderbuffer[ne])e.deleteRenderbuffer(A.__webglColorRenderbuffer[ne])}if(A.__webglDepthRenderbuffer)e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ce=F.textures;for(let ne=0,he=ce.length;ne<he;ne++){let de=s.get(ce[ne]);if(de.__webglTexture)e.deleteTexture(de.__webglTexture),o.memory.textures--;s.remove(ce[ne])}s.remove(F)}let G=0;function H(){G=0}function Z(){return G}function ie(F){G=F}function V(){let F=G;if(F>=i.maxTextures)We("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+i.maxTextures);return G+=1,F}function J(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function ae(F,A){let X=s.get(F);if(F.isVideoTexture)Fe(F);if(F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&X.__version!==F.version){let ce=F.image;if(ce===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{qe(X,F,A);return}}else if(F.isExternalTexture)X.__webglTexture=F.sourceTexture?F.sourceTexture:null;t.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+A)}function le(F,A){let X=s.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){qe(X,F,A);return}else if(F.isExternalTexture)X.__webglTexture=F.sourceTexture?F.sourceTexture:null;t.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+A)}function se(F,A){let X=s.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){qe(X,F,A);return}t.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+A)}function oe(F,A){let X=s.get(F);if(F.version>0&&X.__version!==F.version){ut(X,F,A);return}t.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+A)}let Ee={[1000]:e.REPEAT,[1001]:e.CLAMP_TO_EDGE,[1002]:e.MIRRORED_REPEAT},Me={[1003]:e.NEAREST,[1004]:e.NEAREST_MIPMAP_NEAREST,[1005]:e.NEAREST_MIPMAP_LINEAR,[1006]:e.LINEAR,[1007]:e.LINEAR_MIPMAP_NEAREST,[1008]:e.LINEAR_MIPMAP_LINEAR},Pe={[512]:e.NEVER,[519]:e.ALWAYS,[513]:e.LESS,[515]:e.LEQUAL,[514]:e.EQUAL,[518]:e.GEQUAL,[516]:e.GREATER,[517]:e.NOTEQUAL};function rt(F,A){if(A.type===1015&&n.has("OES_texture_float_linear")===!1&&(A.magFilter===1006||A.magFilter===1007||A.magFilter===1005||A.magFilter===1008||A.minFilter===1006||A.minFilter===1007||A.minFilter===1005||A.minFilter===1008))We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(F,e.TEXTURE_WRAP_S,Ee[A.wrapS]),e.texParameteri(F,e.TEXTURE_WRAP_T,Ee[A.wrapT]),F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY)e.texParameteri(F,e.TEXTURE_WRAP_R,Ee[A.wrapR]);if(e.texParameteri(F,e.TEXTURE_MAG_FILTER,Me[A.magFilter]),e.texParameteri(F,e.TEXTURE_MIN_FILTER,Me[A.minFilter]),A.compareFunction)e.texParameteri(F,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(F,e.TEXTURE_COMPARE_FUNC,Pe[A.compareFunction]);if(n.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===1003)return;if(A.minFilter!==1005&&A.minFilter!==1008)return;if(A.type===1015&&n.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){let X=n.get("EXT_texture_filter_anisotropic");e.texParameterf(F,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function re(F,A){let X=!1;if(F.__webglInit===void 0)F.__webglInit=!0,A.addEventListener("dispose",S),b(A);let ce=A.source,ne=v.get(ce);if(ne===void 0)ne={},v.set(ce,ne);let he=J(A);if(he!==F.__cacheKey){if(ne[he]===void 0)ne[he]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,X=!0;ne[he].usedTimes++;let de=ne[F.__cacheKey];if(de!==void 0){if(ne[F.__cacheKey].usedTimes--,de.usedTimes===0)N(A)}F.__cacheKey=he,F.__webglTexture=ne[he].texture}return X}function Ue(F,A,X){return Math.floor(Math.floor(F/X)/A)}function Ie(F,A,X,ce){let he=F.updateRanges;if(he.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,A.width,A.height,X,ce,A.data);else{he.sort((k,te)=>k.start-te.start);let de=0;for(let k=1;k<he.length;k++){let te=he[de],Q=he[k],ue=te.start+te.count,fe=Ue(Q.start,A.width,4),ve=Ue(te.start,A.width,4);if(Q.start<=ue+1&&fe===ve&&Ue(Q.start+Q.count-1,A.width,4)===fe)te.count=Math.max(te.count,Q.start+Q.count-te.start);else++de,he[de]=Q}he.length=de+1;let j=t.getParameter(e.UNPACK_ROW_LENGTH),ee=t.getParameter(e.UNPACK_SKIP_PIXELS),me=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,A.width);for(let k=0,te=he.length;k<te;k++){let Q=he[k],ue=Math.floor(Q.start/4),fe=Math.ceil(Q.count/4),ve=ue%A.width,Oe=Math.floor(ue/A.width),Ne=fe,ye=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(e.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(e.TEXTURE_2D,0,ve,Oe,Ne,1,X,ce,A.data)}F.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,j),t.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(e.UNPACK_SKIP_ROWS,me)}}function qe(F,A,X){let ce=e.TEXTURE_2D;if(A.isDataArrayTexture||A.isCompressedArrayTexture)ce=e.TEXTURE_2D_ARRAY;if(A.isData3DTexture)ce=e.TEXTURE_3D;let ne=re(F,A),he=A.source;t.bindTexture(ce,F.__webglTexture,e.TEXTURE0+X);let de=s.get(he);if(he.version!==de.__version||ne===!0){if(t.activeTexture(e.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ye=it.getPrimaries(it.workingColorSpace),Be=A.colorSpace===""?null:it.getPrimaries(A.colorSpace),$e=A.colorSpace===""||ye===Be?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment);let ee=_(A.image,!1,i.maxTextureSize);ee=Ge(A,ee);let me=r.convert(A.format,A.colorSpace),k=r.convert(A.type),te=T(A.internalFormat,me,k,A.normalized,A.colorSpace,A.isVideoTexture);rt(ce,A);let Q,ue=A.mipmaps,fe=A.isVideoTexture!==!0,ve=de.__version===void 0||ne===!0,Oe=he.dataReady,Ne=y(A,ee);if(A.isDepthTexture){if(te=g(A.format===1027,A.type),ve)if(fe)t.texStorage2D(e.TEXTURE_2D,1,te,ee.width,ee.height);else t.texImage2D(e.TEXTURE_2D,0,te,ee.width,ee.height,0,me,k,null)}else if(A.isDataTexture)if(ue.length>0){if(fe&&ve)t.texStorage2D(e.TEXTURE_2D,Ne,te,ue[0].width,ue[0].height);for(let ye=0,Be=ue.length;ye<Be;ye++)if(Q=ue[ye],fe){if(Oe)t.texSubImage2D(e.TEXTURE_2D,ye,0,0,Q.width,Q.height,me,k,Q.data)}else t.texImage2D(e.TEXTURE_2D,ye,te,Q.width,Q.height,0,me,k,Q.data);A.generateMipmaps=!1}else if(fe){if(ve)t.texStorage2D(e.TEXTURE_2D,Ne,te,ee.width,ee.height);if(Oe)Ie(A,ee,me,k)}else t.texImage2D(e.TEXTURE_2D,0,te,ee.width,ee.height,0,me,k,ee.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){if(fe&&ve)t.texStorage3D(e.TEXTURE_2D_ARRAY,Ne,te,ue[0].width,ue[0].height,ee.depth);for(let ye=0,Be=ue.length;ye<Be;ye++)if(Q=ue[ye],A.format!==1023)if(me!==null)if(fe){if(Oe)if(A.layerUpdates.size>0){let $e=Ul(Q.width,Q.height,A.format,A.type);for(let Se of A.layerUpdates){let St=Q.data.subarray(Se*$e/Q.data.BYTES_PER_ELEMENT,(Se+1)*$e/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,Se,Q.width,Q.height,1,me,St)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,0,Q.width,Q.height,ee.depth,me,Q.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ye,te,Q.width,Q.height,ee.depth,0,Q.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(fe){if(Oe)t.texSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,0,Q.width,Q.height,ee.depth,me,k,Q.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,ye,te,Q.width,Q.height,ee.depth,0,me,k,Q.data);if(A.layerUpdates.size>0)A.clearLayerUpdates()}else{if(fe&&ve)t.texStorage2D(e.TEXTURE_2D,Ne,te,ue[0].width,ue[0].height);for(let ye=0,Be=ue.length;ye<Be;ye++)if(Q=ue[ye],A.format!==1023)if(me!==null)if(fe){if(Oe)t.compressedTexSubImage2D(e.TEXTURE_2D,ye,0,0,Q.width,Q.height,me,Q.data)}else t.compressedTexImage2D(e.TEXTURE_2D,ye,te,Q.width,Q.height,0,Q.data);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(fe){if(Oe)t.texSubImage2D(e.TEXTURE_2D,ye,0,0,Q.width,Q.height,me,k,Q.data)}else t.texImage2D(e.TEXTURE_2D,ye,te,Q.width,Q.height,0,me,k,Q.data)}else if(A.isDataArrayTexture)if(fe){if(ve)t.texStorage3D(e.TEXTURE_2D_ARRAY,Ne,te,ee.width,ee.height,ee.depth);if(Oe)if(A.layerUpdates.size>0){let ye=Ul(ee.width,ee.height,A.format,A.type);for(let Be of A.layerUpdates){let $e=ee.data.subarray(Be*ye/ee.data.BYTES_PER_ELEMENT,(Be+1)*ye/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Be,ee.width,ee.height,1,me,k,$e)}A.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,k,ee.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,me,k,ee.data);else if(A.isData3DTexture)if(fe){if(ve)t.texStorage3D(e.TEXTURE_3D,Ne,te,ee.width,ee.height,ee.depth);if(Oe)t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,k,ee.data)}else t.texImage3D(e.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,me,k,ee.data);else if(A.isFramebufferTexture){if(ve)if(fe)t.texStorage2D(e.TEXTURE_2D,Ne,te,ee.width,ee.height);else{let ye=ee.width,Be=ee.height;for(let $e=0;$e<Ne;$e++)t.texImage2D(e.TEXTURE_2D,$e,te,ye,Be,0,me,k,null),ye>>=1,Be>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in e){let ye=e.canvas;if(!ye.hasAttribute("layoutsubtree"))ye.setAttribute("layoutsubtree","true");if(ee.parentNode!==ye){ye.appendChild(ee),f.add(A),ye.onpaint=(Be)=>{let $e=Be.changedElements;for(let Se of f)if($e.includes(Se.image))Se.needsUpdate=!0},ye.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,ee);else{let{RGBA:$e,RGBA:Se,UNSIGNED_BYTE:St}=e;e.texElementImage2D(e.TEXTURE_2D,0,$e,Se,St,ee)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ue.length>0){if(fe&&ve){let ye=rn(ue[0]);t.texStorage2D(e.TEXTURE_2D,Ne,te,ye.width,ye.height)}for(let ye=0,Be=ue.length;ye<Be;ye++)if(Q=ue[ye],fe){if(Oe)t.texSubImage2D(e.TEXTURE_2D,ye,0,0,me,k,Q)}else t.texImage2D(e.TEXTURE_2D,ye,te,me,k,Q);A.generateMipmaps=!1}else if(fe){if(ve){let ye=rn(ee);t.texStorage2D(e.TEXTURE_2D,Ne,te,ye.width,ye.height)}if(Oe)t.texSubImage2D(e.TEXTURE_2D,0,0,0,me,k,ee)}else t.texImage2D(e.TEXTURE_2D,0,te,me,k,ee);if(w(A)&&A.mipmapsAutoUpdate===!0)E(ce);if(de.__version=he.version,A.onUpdate)A.onUpdate(A)}F.__version=A.version}function ut(F,A,X){if(A.image.length!==6)return;let ce=re(F,A),ne=A.source;t.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+X);let he=s.get(ne);if(ne.version!==he.__version||ce===!0){t.activeTexture(e.TEXTURE0+X);let de=it.getPrimaries(it.workingColorSpace),j=A.colorSpace===""?null:it.getPrimaries(A.colorSpace),ee=A.colorSpace===""||de===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let me=A.isCompressedTexture||A.image[0].isCompressedTexture,k=A.image[0]&&A.image[0].isDataTexture,te=[];for(let Se=0;Se<6;Se++){if(!me&&!k)te[Se]=_(A.image[Se],!0,i.maxCubemapSize);else te[Se]=k?A.image[Se].image:A.image[Se];te[Se]=Ge(A,te[Se])}let Q=te[0],ue=r.convert(A.format,A.colorSpace),fe=r.convert(A.type),ve=T(A.internalFormat,ue,fe,A.normalized,A.colorSpace),Oe=A.isVideoTexture!==!0,Ne=he.__version===void 0||ce===!0,ye=ne.dataReady,Be=y(A,Q);rt(e.TEXTURE_CUBE_MAP,A);let $e;if(A.isDepthTexture){if(ve=g(A.format===1027,A.type),Ne)if(Oe)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ve,Q.width,Q.height);else for(let Se=0;Se<6;Se++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,Q.width,Q.height,0,ue,fe,null)}else if(me){if(Oe&&Ne)t.texStorage2D(e.TEXTURE_CUBE_MAP,Be,ve,Q.width,Q.height);for(let Se=0;Se<6;Se++){$e=te[Se].mipmaps;for(let St=0;St<$e.length;St++){let on=$e[St];if(A.format!==1023)if(ue!==null)if(Oe){if(ye)t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,0,0,on.width,on.height,ue,on.data)}else t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,ve,on.width,on.height,0,on.data);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Oe){if(ye)t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,0,0,on.width,on.height,ue,fe,on.data)}else t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,ve,on.width,on.height,0,ue,fe,on.data)}}}else{if($e=A.mipmaps,Oe&&Ne){if($e.length>0)Be++;let Se=rn(te[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Be,ve,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(k){if(Oe){if(ye)t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,te[Se].width,te[Se].height,ue,fe,te[Se].data)}else t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,te[Se].width,te[Se].height,0,ue,fe,te[Se].data);for(let St=0;St<$e.length;St++){let ui=$e[St].image[Se].image;if(Oe){if(ye)t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,0,0,ui.width,ui.height,ue,fe,ui.data)}else t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,ve,ui.width,ui.height,0,ue,fe,ui.data)}}else{if(Oe){if(ye)t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ue,fe,te[Se])}else t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ve,ue,fe,te[Se]);for(let St=0;St<$e.length;St++){let on=$e[St];if(Oe){if(ye)t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,0,0,ue,fe,on.image[Se])}else t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,ve,ue,fe,on.image[Se])}}}if(w(A)&&A.mipmapsAutoUpdate===!0)E(e.TEXTURE_CUBE_MAP);if(he.__version=ne.version,A.onUpdate)A.onUpdate(A)}F.__version=A.version}function Ze(F,A,X,ce,ne,he){let de=r.convert(X.format,X.colorSpace),j=r.convert(X.type),ee=T(X.internalFormat,de,j,X.normalized,X.colorSpace),me=s.get(A),k=s.get(X);if(k.__renderTarget=A,!me.__hasExternalTextures){let te=Math.max(1,A.width>>he),Q=Math.max(1,A.height>>he);if(ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY)t.texImage3D(ne,he,ee,te,Q,A.depth,0,de,j,null);else t.texImage2D(ne,he,ee,te,Q,0,de,j,null)}if(t.bindFramebuffer(e.FRAMEBUFFER,F),pt(A))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,ne,k.__webglTexture,0,pe(A));else if(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ce,ne,k.__webglTexture,he);t.bindFramebuffer(e.FRAMEBUFFER,null)}function tt(F,A,X){if(e.bindRenderbuffer(e.RENDERBUFFER,F),A.depthBuffer){let ce=A.depthTexture,ne=ce&&ce.isDepthTexture?ce.type:null,he=g(A.stencilBuffer,ne),de=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(pt(A))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(A),he,A.width,A.height);else if(X)e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(A),he,A.width,A.height);else e.renderbufferStorage(e.RENDERBUFFER,he,A.width,A.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,F)}else{let ce=A.textures;for(let ne=0;ne<ce.length;ne++){let he=ce[ne],de=r.convert(he.format,he.colorSpace),j=r.convert(he.type),ee=T(he.internalFormat,de,j,he.normalized,he.colorSpace);if(pt(A))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(A),ee,A.width,A.height);else if(X)e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(A),ee,A.width,A.height);else e.renderbufferStorage(e.RENDERBUFFER,ee,A.width,A.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xt(F,A,X){let ce=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=s.get(A.depthTexture);ne.__renderTarget=A;let he=ce?A.depthTexture.image[0]:A.depthTexture.image;if(!ne.__webglTexture||he.width!==A.width||he.height!==A.height)he.width=A.width,he.height=A.height,A.depthTexture.needsUpdate=!0;if(ce)oe(A.depthTexture,0);else ae(A.depthTexture,0);let de=ne.__webglTexture,j=pe(A),ee=ce?e.TEXTURE_CUBE_MAP_POSITIVE_X+X:e.TEXTURE_2D,me=A.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(A.depthTexture.format===1026)if(pt(A))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,me,ee,de,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,me,ee,de,0);else if(A.depthTexture.format===1027)if(pt(A))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,me,ee,de,0,j);else e.framebufferTexture2D(e.FRAMEBUFFER,me,ee,de,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(F){let A=s.get(F),X=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let ce=F.depthTexture;if(A.__depthDisposeCallback)A.__depthDisposeCallback();if(ce){let ne=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ce.removeEventListener("dispose",ne)};ce.addEventListener("dispose",ne),A.__depthDisposeCallback=ne}A.__boundDepthTexture=ce}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let ce=0;ce<6;ce++)xt(A.__webglFramebuffer[ce],F,ce);else if(F.texture.mipmaps.length>0)xt(A.__webglFramebuffer[0],F,0);else xt(A.__webglFramebuffer,F,0);else if(X){A.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[ce]),A.__webglDepthbuffer[ce]===void 0)A.__webglDepthbuffer[ce]=e.createRenderbuffer(),tt(A.__webglDepthbuffer[ce],F,!1);else{let ne=F.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer[ce];e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,he)}}else{if(F.texture.mipmaps.length>0)t.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[0]);else t.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer);if(A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=e.createRenderbuffer(),tt(A.__webglDepthbuffer,F,!1);else{let ne=F.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,he),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,he)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function zt(F,A,X){let ce=s.get(F);if(A!==void 0)Ze(ce.__webglFramebuffer,F,F.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(X!==void 0)Ct(F)}function B(F){let A=F.texture,X=s.get(F),ce=s.get(A);F.addEventListener("dispose",D),b(F);let ne=F.textures,he=F.isWebGLCubeRenderTarget===!0,de=ne.length>1;if(!de){if(ce.__webglTexture===void 0)ce.__webglTexture=e.createTexture();ce.__version=A.version,o.memory.textures++}if(he){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(A.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let ee=0;ee<A.mipmaps.length;ee++)X.__webglFramebuffer[j][ee]=e.createFramebuffer()}else X.__webglFramebuffer[j]=e.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<A.mipmaps.length;j++)X.__webglFramebuffer[j]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(de)for(let j=0,ee=ne.length;j<ee;j++){let me=s.get(ne[j]);if(me.__webglTexture===void 0)me.__webglTexture=e.createTexture(),o.memory.textures++}if(F.samples>0&&pt(F)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){let ee=ne[j];X.__webglColorRenderbuffer[j]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let me=r.convert(ee.format,ee.colorSpace),k=r.convert(ee.type),te=T(ee.internalFormat,me,k,ee.normalized,ee.colorSpace,F.isXRRenderTarget===!0),Q=pe(F);e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,te,F.width,F.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,X.__webglColorRenderbuffer[j])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),F.depthBuffer)X.__webglDepthRenderbuffer=e.createRenderbuffer(),tt(X.__webglDepthRenderbuffer,F,!0);t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(he){t.bindTexture(e.TEXTURE_CUBE_MAP,ce.__webglTexture),rt(e.TEXTURE_CUBE_MAP,A);for(let j=0;j<6;j++)if(A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)Ze(X.__webglFramebuffer[j][ee],F,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else Ze(X.__webglFramebuffer[j],F,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);if(w(A))E(e.TEXTURE_CUBE_MAP);else if(A.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,A.mipmaps.length-1);t.unbindTexture()}else if(de){for(let j=0,ee=ne.length;j<ee;j++){let me=ne[j],k=s.get(me),te=e.TEXTURE_2D;if(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)te=F.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(t.bindTexture(te,k.__webglTexture),rt(te,me),Ze(X.__webglFramebuffer,F,me,e.COLOR_ATTACHMENT0+j,te,0),w(me))E(te)}t.unbindTexture()}else{let j=e.TEXTURE_2D;if(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)j=F.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(t.bindTexture(j,ce.__webglTexture),rt(j,A),A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)Ze(X.__webglFramebuffer[ee],F,A,e.COLOR_ATTACHMENT0,j,ee);else Ze(X.__webglFramebuffer,F,A,e.COLOR_ATTACHMENT0,j,0);if(w(A))E(j);else if(A.mipmaps.length>0)e.texParameteri(j,e.TEXTURE_MAX_LEVEL,A.mipmaps.length-1);t.unbindTexture()}if(F.depthBuffer)Ct(F)}function ke(F){let A=F.textures;for(let X=0,ce=A.length;X<ce;X++){let ne=A[X];if(w(ne)&&ne.mipmapsAutoUpdate===!0){let he=R(F),de=s.get(ne).__webglTexture;t.bindTexture(he,de),E(he),t.unbindTexture()}}}let Le=[];function ot(F){if(F.samples>0){if(pt(F)===!1){let{textures:A,width:X,height:ce}=F,ne=e.COLOR_BUFFER_BIT,he=F.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=s.get(F),j=A.length>1;if(j)for(let me=0;me<A.length;me++)t.bindFramebuffer(e.FRAMEBUFFER,de.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,de.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,null,0);if(t.bindFramebuffer(e.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0)t.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]);else t.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let me=0;me<A.length;me++){if(F.resolveDepthBuffer){if(F.depthBuffer)ne|=e.DEPTH_BUFFER_BIT;if(F.stencilBuffer&&F.resolveStencilBuffer)ne|=e.STENCIL_BUFFER_BIT}if(j){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,de.__webglColorRenderbuffer[me]);let k=s.get(A[me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,k,0)}if(e.blitFramebuffer(0,0,X,ce,0,0,X,ce,ne,e.NEAREST),l===!0){if(Le.length=0,Le.push(e.COLOR_ATTACHMENT0+me),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1)Le.push(he);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Le)}}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),j)for(let me=0;me<A.length;me++){t.bindFramebuffer(e.FRAMEBUFFER,de.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,de.__webglColorRenderbuffer[me]);let k=s.get(A[me]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,de.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,k,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let A=F.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[A])}}}function pe(F){return Math.min(i.maxSamples,F.samples)}function pt(F){let A=s.get(F);return F.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Fe(F){let A=o.render.frame;if(u.get(F)!==A)u.set(F,A),F.update()}function Ge(F,A){let{colorSpace:X,format:ce,type:ne}=F;if(F.isCompressedTexture===!0||F.isVideoTexture===!0)return A;if(X!=="srgb-linear"&&X!=="")if(it.getTransfer(X)==="srgb"){if(ce!==1023||ne!==1009)We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Je("WebGLTextures: Unsupported texture color space:",X);return A}function rn(F){if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement)c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height;else if(typeof VideoFrame<"u"&&F instanceof VideoFrame)c.width=F.displayWidth,c.height=F.displayHeight;else c.width=F.width,c.height=F.height;return c}this.allocateTextureUnit=V,this.resetTextureUnits=H,this.getTextureUnits=Z,this.setTextureUnits=ie,this.setTexture2D=ae,this.setTexture2DArray=le,this.setTexture3D=se,this.setTextureCube=oe,this.rebindTextures=zt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=pt,this.dispose=M}function Nm(e,n){function t(s,i=""){let r,o=it.getTransfer(i);if(s===1009)return e.UNSIGNED_BYTE;if(s===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(s===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(s===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(s===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(s===1010)return e.BYTE;if(s===1011)return e.SHORT;if(s===1012)return e.UNSIGNED_SHORT;if(s===1013)return e.INT;if(s===1014)return e.UNSIGNED_INT;if(s===1015)return e.FLOAT;if(s===1016)return e.HALF_FLOAT;if(s===1021)return e.ALPHA;if(s===1022)return e.RGB;if(s===1023)return e.RGBA;if(s===1026)return e.DEPTH_COMPONENT;if(s===1027)return e.DEPTH_STENCIL;if(s===1028)return e.RED;if(s===1029)return e.RED_INTEGER;if(s===1030)return e.RG;if(s===1031)return e.RG_INTEGER;if(s===1033)return e.RGBA_INTEGER;if(s===33776||s===33777||s===33778||s===33779)if(o==="srgb")if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(s===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(s===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===35840||s===35841||s===35842||s===35843)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(s===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===36196||s===37492||s===37496||s===37488||s===37489||s===37490||s===37491)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(s===36196||s===37492)return o==="srgb"?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(s===37496)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(s===37488)return r.COMPRESSED_R11_EAC;if(s===37489)return r.COMPRESSED_SIGNED_R11_EAC;if(s===37490)return r.COMPRESSED_RG11_EAC;if(s===37491)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===37808||s===37809||s===37810||s===37811||s===37812||s===37813||s===37814||s===37815||s===37816||s===37817||s===37818||s===37819||s===37820||s===37821)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(s===37808)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===37809)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===37810)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===37811)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===37812)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===37813)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===37814)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===37815)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===37816)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===37817)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===37818)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===37819)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===37820)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===37821)return o==="srgb"?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===36492||s===36494||s===36495)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(s===36492)return o==="srgb"?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===36283||s===36284||s===36285||s===36286)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(s===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(s===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(s===1020)return e.UNSIGNED_INT_24_8;return e[s]!==void 0?e[s]:null}return{convert:t}}var Um=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fm=`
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

}`;class rh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let t=new ca(e.texture);if(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=t}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,t=new ft({vertexShader:Um,fragmentShader:Fm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new He(new Ft(20,20),t)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class oh extends Ui{constructor(e,n){super();let t=this,s=null,i=1,r=null,o="local-floor",a=1,l=null,c=null,u=null,f=null,d=null,v=null,m=typeof XRWebGLBinding<"u",x=new rh,p={},h=n.getContextAttributes(),_=null,w=null,E=[],R=[],T=new we,g=null,y=null,b=new An;b.viewport=new Gt;let U=new An;U.viewport=new Gt;let S=[b,U],D=new kc,P=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let J=E[V];if(J===void 0)J=new kr,E[V]=J;return J.getTargetRaySpace()},this.getControllerGrip=function(V){let J=E[V];if(J===void 0)J=new kr,E[V]=J;return J.getGripSpace()},this.getHand=function(V){let J=E[V];if(J===void 0)J=new kr,E[V]=J;return J.getHandSpace()};function M(V){let J=R.indexOf(V.inputSource);if(J===-1)return;let ae=E[J];if(ae!==void 0)ae.update(V.inputSource,V.frame,l||r),ae.dispatchEvent({type:V.type,data:V.inputSource})}function L(){s.removeEventListener("select",M),s.removeEventListener("selectstart",M),s.removeEventListener("selectend",M),s.removeEventListener("squeeze",M),s.removeEventListener("squeezestart",M),s.removeEventListener("squeezeend",M),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",N);for(let V=0;V<E.length;V++){let J=R[V];if(J===null)continue;R[V]=null,E[V].disconnect(J)}P=null,C=null,x.reset();for(let V in p)delete p[V];if(e.setRenderTarget(_),d=null,f=null,u=null,s=null,w=null,ie.stop(),t.isPresenting=!1,e.setPixelRatio(g),e.setSize(T.width,T.height,!1),y!==null){let V=y.camera;V.fov=y.fov,V.zoom=y.zoom,V.updateProjectionMatrix(),y=null}t.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){if(i=V,t.isPresenting===!0)We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){if(o=V,t.isPresenting===!0)We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){if(u===null&&m)u=new XRWebGLBinding(s,n);return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",M),s.addEventListener("selectstart",M),s.addEventListener("selectend",M),s.addEventListener("squeeze",M),s.addEventListener("squeezestart",M),s.addEventListener("squeezeend",M),s.addEventListener("end",L),s.addEventListener("inputsourceschange",N),h.xrCompatible!==!0)await n.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(T),!(m&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ae={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:i};d=new XRWebGLLayer(s,n,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Pt(d.framebufferWidth,d.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ae=null,le=null,se=null;if(h.depth)se=h.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ae=h.stencil?1027:1026,le=h.stencil?1020:1014;let oe={colorFormat:n.RGBA8,depthFormat:se,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Pt(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new yi(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),t.isPresenting=!0,t.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function N(V){for(let J=0;J<V.removed.length;J++){let ae=V.removed[J],le=R.indexOf(ae);if(le>=0)R[le]=null,E[le].disconnect(ae)}for(let J=0;J<V.added.length;J++){let ae=V.added[J],le=R.indexOf(ae);if(le===-1){for(let oe=0;oe<E.length;oe++)if(oe>=R.length){R.push(ae),le=oe;break}else if(R[oe]===null){R[oe]=ae,le=oe;break}if(le===-1)break}let se=E[le];if(se)se.connect(ae)}}function O(V,J){if(J===null)V.matrixWorld.copy(V.matrix);else V.matrixWorld.multiplyMatrices(J.matrixWorld,V.matrix);V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let{near:J,far:ae}=V;if(x.texture!==null){if(x.depthNear>0)J=x.depthNear;if(x.depthFar>0)ae=x.depthFar}if(D.near=U.near=b.near=J,D.far=U.far=b.far=ae,P!==D.near||C!==D.far)s.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,C=D.far;D.layers.mask=V.layers.mask|6,b.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let le=V.parent,se=D.cameras;O(D,le);for(let oe=0;oe<se.length;oe++)O(se[oe],le);if(D.projectionMatrix.copy(b.projectionMatrix),D.projectionMatrixInverse.copy(b.projectionMatrixInverse),y===null&&V.isPerspectiveCamera)y={camera:V,fov:V.fov,zoom:V.zoom};G(V,D,le)};function G(V,J,ae){if(ae===null)V.matrix.copy(J.matrixWorld);else V.matrix.copy(ae.matrixWorld),V.matrix.invert(),V.matrix.multiply(J.matrixWorld);if(V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse),V.isPerspectiveCamera)V.fov=Yo*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1}this.getCamera=function(){return D},this.getFoveation=function(){if(f===null&&d===null)return;return a},this.setFoveation=function(V){if(a=V,f!==null)f.fixedFoveation=V;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=V},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(D)},this.getCameraTexture=function(V){return p[V]};let H=null;function Z(V,J){if(c=J.getViewerPose(l||r),v=J,c!==null){let ae=c.views;if(d!==null)e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w);let le=!1;if(ae.length!==D.cameras.length)D.cameras.length=0,le=!0;for(let Me=0;Me<ae.length;Me++){let Pe=ae[Me],rt=null;if(d!==null)rt=d.getViewport(Pe);else{let Ue=u.getViewSubImage(f,Pe);if(rt=Ue.viewport,Me===0)e.setRenderTargetTextures(w,Ue.colorTexture,Ue.depthStencilTexture),e.setRenderTarget(w)}let re=S[Me];if(re===void 0)re=new An,re.layers.enable(Me),re.viewport=new Gt,S[Me]=re;if(re.matrix.fromArray(Pe.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Pe.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(rt.x,rt.y,rt.width,rt.height),Me===0)D.matrix.copy(re.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale);if(le===!0)D.cameras.push(re)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=t.getBinding();let Me=u.getDepthInformation(ae[0]);if(Me&&Me.isValid&&Me.texture)x.init(Me,s.renderState)}if(se&&se.includes("camera-access")&&m){e.state.unbindTexture(),u=t.getBinding();for(let Me=0;Me<ae.length;Me++){let Pe=ae[Me].camera;if(Pe){let rt=p[Pe];if(!rt)rt=new ca,p[Pe]=rt;let re=u.getCameraImage(Pe);rt.sourceTexture=re}}}}for(let ae=0;ae<E.length;ae++){let le=R[ae],se=E[ae];if(le!==null&&se!==void 0)se.update(le,J,l||r)}if(H)H(V,J);if(J.detectedPlanes)t.dispatchEvent({type:"planesdetected",data:J});v=null}let ie=new Vc;ie.setAnimationLoop(Z),this.setAnimationLoop=function(V){H=V},this.dispose=function(){}}}var Om=new Ke,ah=new Qe;ah.set(-1,0,0,0,1,0,0,0,1);function Bm(e,n){function t(p,h){if(p.matrixAutoUpdate===!0)p.updateMatrix();h.value.copy(p.matrix)}function s(p,h){if(h.color.getRGB(p.fogColor.value,Tc(e)),h.isFog)p.fogNear.value=h.near,p.fogFar.value=h.far;else if(h.isFogExp2)p.fogDensity.value=h.density}function i(p,h,_,w,E){if(h.isNodeMaterial)h.uniformsNeedUpdate=!1;else if(h.isMeshBasicMaterial)r(p,h);else if(h.isMeshLambertMaterial){if(r(p,h),h.envMap)p.envMapIntensity.value=h.envMapIntensity}else if(h.isMeshToonMaterial)r(p,h),f(p,h);else if(h.isMeshPhongMaterial){if(r(p,h),u(p,h),h.envMap)p.envMapIntensity.value=h.envMapIntensity}else if(h.isMeshStandardMaterial){if(r(p,h),d(p,h),h.isMeshPhysicalMaterial)v(p,h,E)}else if(h.isMeshMatcapMaterial)r(p,h),m(p,h);else if(h.isMeshDepthMaterial)r(p,h);else if(h.isMeshDistanceMaterial)r(p,h),x(p,h);else if(h.isMeshNormalMaterial)r(p,h);else if(h.isLineBasicMaterial){if(o(p,h),h.isLineDashedMaterial)a(p,h)}else if(h.isPointsMaterial)l(p,h,_,w);else if(h.isSpriteMaterial)c(p,h);else if(h.isShadowMaterial)p.color.value.copy(h.color),p.opacity.value=h.opacity;else if(h.isShaderMaterial)h.uniformsNeedUpdate=!1}function r(p,h){if(p.opacity.value=h.opacity,h.color)p.diffuse.value.copy(h.color);if(h.emissive)p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity);if(h.map)p.map.value=h.map,t(h.map,p.mapTransform);if(h.alphaMap)p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform);if(h.bumpMap){if(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===1)p.bumpScale.value*=-1}if(h.normalMap){if(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===1)p.normalScale.value.negate()}if(h.displacementMap)p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias;if(h.emissiveMap)p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform);if(h.specularMap)p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform);if(h.alphaTest>0)p.alphaTest.value=h.alphaTest;let _=n.get(h),{envMap:w,envMapRotation:E}=_;if(w){if(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Om.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(ah);p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio}if(h.lightMap)p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform);if(h.aoMap)p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform)}function o(p,h){if(p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map)p.map.value=h.map,t(h.map,p.mapTransform)}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,_,w){if(p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*_,p.scale.value=w*0.5,h.map)p.map.value=h.map,t(h.map,p.uvTransform);if(h.alphaMap)p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform);if(h.alphaTest>0)p.alphaTest.value=h.alphaTest}function c(p,h){if(p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map)p.map.value=h.map,t(h.map,p.mapTransform);if(h.alphaMap)p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform);if(h.alphaTest>0)p.alphaTest.value=h.alphaTest}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,0.0001)}function f(p,h){if(h.gradientMap)p.gradientMap.value=h.gradientMap}function d(p,h){if(p.metalness.value=h.metalness,h.metalnessMap)p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=h.roughness,h.roughnessMap)p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform);if(h.envMap)p.envMapIntensity.value=h.envMapIntensity}function v(p,h,_){if(p.ior.value=h.ior,h.diffuseRoughness>0){if(p.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap)p.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(h.sheen>0){if(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap)p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform);if(h.sheenRoughnessMap)p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(h.clearcoat>0){if(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap)p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform);if(h.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(h.clearcoatNormalMap){if(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1)p.clearcoatNormalScale.value.negate()}}if(h.dispersion>0)p.dispersion.value=h.dispersion;if(h.retroreflectivity>0)p.retroreflectivity.value=h.retroreflectivity;if(h.iridescence>0){if(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap)p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform);if(h.iridescenceThicknessMap)p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(h.transmission>0){if(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap)p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=h.thickness,h.thicknessMap)p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)}if(h.anisotropy>0){if(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap)p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap)p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform);if(h.specularIntensityMap)p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform)}function m(p,h){if(h.matcap)p.matcap.value=h.matcap}function x(p,h){let _=n.get(h).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:i}}function zm(e,n,t,s){let i={},r={};function o(_,w){let E=w.program;s.uniformBlockBinding(_,E,i[_.id])}function a(_,w){let E=i[_.id];if(E===void 0)m(_),E=l(_),i[_.id]=E,_.addEventListener("dispose",p);let R=w.program;s.updateUBOMapping(_,R);let T=n.render.frame;if(r[_.id]!==T)c(_),r[_.id]=T}function l(_){let w=e.createBuffer(),{__size:E,usage:R}=_;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,E,R),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function c(_){let w=i[_.id],{uniforms:E,__cache:R}=_;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let T=0,g=E.length;T<g;T++){let y=E[T];if(Array.isArray(y))for(let b=0,U=y.length;b<U;b++)u(y[b],T,b,R);else u(y,T,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(_,w,E,R){if(d(_,w,E,R)===!0){let{__offset:T,value:g}=_;if(Array.isArray(g)){let y=0;for(let b=0;b<g.length;b++){let U=g[b],S=x(U,!0);f(U,_.__data,y),y+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,_.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,_.__data)}}function f(_,w,E){if(typeof _==="number"||typeof _==="boolean")w[E]=_;else if(_.isMatrix3)w[E]=_.elements[0],w[E+1]=_.elements[1],w[E+2]=_.elements[2],w[E+3]=0,w[E+4]=_.elements[3],w[E+5]=_.elements[4],w[E+6]=_.elements[5],w[E+7]=0,w[E+8]=_.elements[6],w[E+9]=_.elements[7],w[E+10]=_.elements[8],w[E+11]=0;else if(ArrayBuffer.isView(_))w.set(_.subarray(0,w.length-E),E);else _.toArray(w,E)}function d(_,w,E,R){let T=_.value,g=w+"_"+E;if(Array.isArray(T)){if(R[g]===void 0)R[g]=[];let y=R[g],b=!1;for(let U=0;U<T.length;U++)if(v(T[U],y,U)===!0)b=!0;return b}return v(T,R,g)}function v(_,w,E){if(w[E]===void 0){if(typeof _==="number"||typeof _==="boolean")w[E]=_;else if(ArrayBuffer.isView(_))w[E]=_.slice();else w[E]=_.clone();return!0}else{let R=w[E];if(typeof _==="number"||typeof _==="boolean"){if(R!==_)return w[E]=_,!0}else if(ArrayBuffer.isView(_))return!0;else if(R.equals(_)===!1)return R.copy(_),!0}return!1}function m(_){let w=_.uniforms,E=0,R=16;for(let g=0,y=w.length;g<y;g++){let b=Array.isArray(w[g])?w[g]:[w[g]];for(let U=0,S=b.length;U<S;U++){let D=b[U],P=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(w[g])||Array.isArray(D.value),M=E;for(let N=0,O=P.length;N<O;N++){let G=P[N],H=x(G,C),Z=E%R,ie=Z%H.boundary,V=Z+ie;if(E+=ie,V!==0&&R-V<H.storage)E+=R-V;if(N===0)M=E;E+=H.storage}let L=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new L((E-M)/Float32Array.BYTES_PER_ELEMENT),D.__offset=M}}let T=E%R;if(T>0)E+=R-T;return _.__size=E,_.__cache={},this}function x(_,w){let E={boundary:0,storage:0};if(typeof _==="number"||typeof _==="boolean")E.boundary=4,E.storage=4;else if(_.isVector2)E.boundary=8,E.storage=8;else if(_.isVector3||_.isColor)E.boundary=16,E.storage=12;else if(_.isVector4)E.boundary=16,E.storage=16;else if(_.isMatrix3)E.boundary=16,E.storage=48;else if(_.isMatrix4)E.boundary=16,E.storage=64;else if(_.isTexture)We("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(_))E.boundary=16,E.storage=_.byteLength;else We("WebGLRenderer: Unsupported uniform value type.",_);if(w===!0)E.boundary=16,E.storage=Math.ceil(E.storage/16)*16;return E}function p(_){let w=_.target;w.removeEventListener("dispose",p),e.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function h(){for(let _ in i)e.deleteBuffer(i[_]);i={},r={}}return{bind:o,update:a,dispose:h}}var Gm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function Hm(){if(ri===null)ri=new $i(Gm,16,16,1030,1016),ri.name="DFG_LUT",ri.minFilter=1006,ri.magFilter=1006,ri.wrapS=1001,ri.wrapT=1001,ri.generateMipmaps=!1,ri.needsUpdate=!0;return ri}class Sa{constructor(e={}){let{canvas:n=fu(),context:t=null,depth:s=!0,stencil:i=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=1009}=e;this.isWebGLRenderer=!0;let v;if(t!==null){if(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=t.getContextAttributes().alpha}else v=r;let m=d,x=new Set([1033,1031,1029]),p=new Set([1009,1014,1012,1020,1017,1018]),h=new Uint32Array(4),_=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},E=null,R=null,T=[],g=[],y=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,U=!1,S=null,D=null,P=null,C=null;this._outputColorSpace="srgb";let M=0,L=0,N=null,O=-1,G=null,H=new Gt,Z=new Gt,ie=null,V=new Ce(0),J=0,{width:ae,height:le}=n,se=1,oe=null,Ee=null,Me=new Gt(0,0,ae,le),Pe=new Gt(0,0,ae,le),rt=!1,re=new Ms,Ue=new ra,Ie=!1,qe=!1,ut=new Ke,Ze=new z,tt=new Gt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function zt(){return N===null?se:1}let B=t;function ke(I,W){return n.getContext(I,W)}let Le,ot,pe,pt,Fe,Ge,rn,F,A,X,ce,ne,he,de,j,ee,me,k,te,Q,ue,fe,ve;try{let I={alpha:!0,depth:s,stencil:i,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in n)n.setAttribute("data-engine","three.js r187");if(n.addEventListener("webglcontextlost",ye,!1),n.addEventListener("webglcontextrestored",Be,!1),n.addEventListener("webglcontextcreationerror",$e,!1),B===null){if(B=ke("webgl2",I),B===null)if(ke("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(I){throw n.removeEventListener("webglcontextlost",ye,!1),n.removeEventListener("webglcontextrestored",Be,!1),n.removeEventListener("webglcontextcreationerror",$e,!1),Je("WebGLRenderer: "+I.message),I}function Oe(){if(Le=new Q0(B),Le.init(),ue=new Nm(B,Le),ot=new H0(B,Le,e,ue),pe=new Lm(B,Le),ot.reversedDepthBuffer&&f)pe.buffers.depth.setReversed(!0);D=B.createFramebuffer(),P=B.createFramebuffer(),C=B.createFramebuffer(),pt=new tp(B),Fe=new vm,Ge=new Dm(B,Le,pe,Fe,ot,ue,pt),rn=new j0(b),F=new nd(B),fe=new z0(B,F),A=new $0(B,F,pt,fe),X=new ip(B,A,F,fe,pt),k=new np(B,ot,Ge),j=new k0(Fe),ce=new xm(b,rn,Le,ot,fe,j),ne=new Bm(b,Fe),he=new ym,de=new Tm(Le),me=new B0(b,rn,pe,X,v,a),ee=new Im(b,X,ot),ve=new zm(B,pt,ot,pe),te=new G0(B,Le,pt),Q=new ep(B,Le,pt),pt.programs=ce.programs,b.capabilities=ot,b.extensions=Le,b.properties=Fe,b.renderLists=he,b.shadowMap=ee,b.state=pe,b.info=pt}if(m!==1009)y=new rp(m,n.width,n.height,o,s,i);let Ne=new oh(b,B);this.xr=Ne,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let I=Le.get("WEBGL_lose_context");if(I)I.loseContext()},this.forceContextRestore=function(){let I=Le.get("WEBGL_lose_context");if(I)I.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(I){if(I===void 0)return;se=I,this.setSize(ae,le,!1)},this.getSize=function(I){return I.set(ae,le)},this.setSize=function(I,W,K=!0){if(Ne.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ae=I,le=W,n.width=Math.floor(I*se),n.height=Math.floor(W*se),K===!0)n.style.width=I+"px",n.style.height=W+"px";if(y!==null)y.setSize(n.width,n.height);this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(ae*se,le*se).floor()},this.setDrawingBufferSize=function(I,W,K){ae=I,le=W,se=K,n.width=Math.floor(I*K),n.height=Math.floor(W*K),this.setViewport(0,0,I,W)},this.setEffects=function(I){if(m===1009){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let W=0;W<I.length;W++)if(I[W].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(H)},this.getViewport=function(I){return I.copy(Me)},this.setViewport=function(I,W,K,q){if(I.isVector4)Me.set(I.x,I.y,I.z,I.w);else Me.set(I,W,K,q);pe.viewport(H.copy(Me).multiplyScalar(zt()).round())},this.getScissor=function(I){return I.copy(Pe)},this.setScissor=function(I,W,K,q){if(I.isVector4)Pe.set(I.x,I.y,I.z,I.w);else Pe.set(I,W,K,q);pe.scissor(Z.copy(Pe).multiplyScalar(zt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(I){pe.setScissorTest(rt=I)},this.setOpaqueSort=function(I){oe=I},this.setTransparentSort=function(I){Ee=I},this.getClearColor=function(I){return I.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,K=!0){let q=0;if(I){let Y=!1;if(N!==null){let xe=N.texture.format;Y=x.has(xe)}if(Y){let xe=N.texture.type,Te=p.has(xe),ge=me.getClearColor(),be=me.getClearAlpha(),{r:De,g:je,b:at}=ge;if(Te)h[0]=De,h[1]=je,h[2]=at,h[3]=be,B.clearBufferuiv(B.COLOR,0,h);else _[0]=De,_[1]=je,_[2]=at,_[3]=be,B.clearBufferiv(B.COLOR,0,_)}else q|=B.COLOR_BUFFER_BIT}if(W)q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(K)q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(q!==0)B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),S=I},this.dispose=function(){n.removeEventListener("webglcontextlost",ye,!1),n.removeEventListener("webglcontextrestored",Be,!1),n.removeEventListener("webglcontextcreationerror",$e,!1),me.dispose(),he.dispose(),de.dispose(),Ge.dispose(),Fe.dispose(),rn.dispose(),X.dispose(),A.dispose(),fe.dispose(),ve.dispose(),ce.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",ja),Ne.removeEventListener("sessionend",Qa),Xi.stop()};function ye(I){I.preventDefault(),ll("WebGLRenderer: Context Lost."),U=!0}function Be(){ll("WebGLRenderer: Context Restored."),U=!1;let I=pt.autoReset,W=ee.enabled,K=ee.autoUpdate,q=ee.needsUpdate,Y=ee.type;Oe(),pt.autoReset=I,ee.enabled=W,ee.autoUpdate=K,ee.needsUpdate=q,ee.type=Y}function $e(I){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Se(I){let W=I.target;W.removeEventListener("dispose",Se),St(W)}function St(I){on(I),Fe.remove(I)}function on(I){let W=Fe.get(I).programs;if(W!==void 0){if(W.forEach(function(K){ce.releaseProgram(K)}),I.isShaderMaterial)ce.releaseShaderCache(I)}}this.renderBufferDirect=function(I,W,K,q,Y,xe){if(W===null)W=xt;let Te=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ge=lu(I,W,K,q,Y);pe.setMaterial(q,Te);let be=K.index,De=1;if(q.wireframe===!0){if(be=A.getWireframeAttribute(K),be===void 0)return;De=2}let je=K.drawRange,at=K.attributes.position,Re=je.start*De,lt=(je.start+je.count)*De;if(xe!==null)Re=Math.max(Re,xe.start*De),lt=Math.min(lt,(xe.start+xe.count)*De);if(be!==null)Re=Math.max(Re,0),lt=Math.min(lt,be.count);else if(at!==void 0&&at!==null)Re=Math.max(Re,0),lt=Math.min(lt,at.count);let Vt=lt-Re;if(Vt<0||Vt===1/0)return;fe.setup(Y,q,ge,K,be);let Tt,wt=te;if(be!==null)Tt=F.get(be),wt=Q,wt.setIndex(Tt);if(Y.isMesh)if(q.wireframe===!0)pe.setLineWidth(q.wireframeLinewidth*zt()),wt.setMode(B.LINES);else wt.setMode(B.TRIANGLES);else if(Y.isLine){let mn=q.linewidth;if(mn===void 0)mn=1;if(pe.setLineWidth(mn*zt()),Y.isLineSegments)wt.setMode(B.LINES);else if(Y.isLineLoop)wt.setMode(B.LINE_LOOP);else wt.setMode(B.LINE_STRIP)}else if(Y.isPoints)wt.setMode(B.POINTS);else if(Y.isSprite)wt.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(!Le.get("WEBGL_multi_draw")){let{_multiDrawStarts:mn,_multiDrawCounts:Ae,_multiDrawCount:Sn}=Y,gt=be?F.get(be).bytesPerElement:1,qi=Fe.get(q).currentProgram.getUniforms();for(let gn=0;gn<Sn;gn++)qi.setValue(B,"_gl_DrawID",gn),wt.render(mn[gn]/gt,Ae[gn])}else wt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)wt.renderInstances(Re,Vt,Y.count);else if(K.isInstancedBufferGeometry){let mn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ae=Math.min(K.instanceCount,mn);wt.renderInstances(Re,Vt,Ae)}else wt.render(Re,Vt)};function ui(I,W,K,q){if(S!==null&&I.isNodeMaterial)S.setObject(q,I);if(Ie===!0)j.setState(I,K,!1);if(I.transparent===!0&&I.side===2&&I.forceSinglePass===!1)I.side=1,I.needsUpdate=!0,Us(I,W,q),I.side=0,I.needsUpdate=!0,Us(I,W,q),I.side=2;else Us(I,W,q)}this.compile=function(I,W,K=null){if(K===null)K=I;if(S!==null)S.renderStart(I,W,K);if(R=de.get(K),R.init(W),g.push(R),K.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(W.layers)){if(R.pushLight(Y),Y.castShadow)R.pushShadow(Y)}}),I!==K)I.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(W.layers)){if(R.pushLight(Y),Y.castShadow)R.pushShadow(Y)}});if(R.setupLights(),S!==null)S.updateLights(R.state.lightsArray);if(qe=this.localClippingEnabled,Ie=j.init(this.clippingPlanes,qe),Ie===!0)j.setGlobalState(this.clippingPlanes,W);if(S!==null)ee.render(R.state.shadowsArray,K,W);let q=new Set;if(I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xe=Y.material;if(xe)if(Array.isArray(xe))for(let Te=0;Te<xe.length;Te++){let ge=xe[Te];ui(ge,K,W,Y),q.add(ge)}else ui(xe,K,W,Y),q.add(xe)}),R=g.pop(),S!==null)S.renderEnd();return q},this.compileAsync=function(I,W,K=null){let q=this.compile(I,W,K);return new Promise((Y)=>{function xe(){if(q.forEach(function(Te){let be=Fe.get(Te).currentProgram;if(be===void 0||be.isReady())q.delete(Te)}),q.size===0){Y(I);return}setTimeout(xe,10)}if(Le.get("KHR_parallel_shader_compile")!==null)xe();else setTimeout(xe,10)})};let So=null;function ou(I){if(So)So(I)}function ja(){Xi.stop()}function Qa(){Xi.start()}let Xi=new Vc;if(Xi.setAnimationLoop(ou),typeof self<"u")Xi.setContext(self);this.setAnimationLoop=function(I){So=I,Ne.setAnimationLoop(I),I===null?Xi.stop():Xi.start()},Ne.addEventListener("sessionstart",ja),Ne.addEventListener("sessionend",Qa),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(S!==null)S.renderStart(I,W);let K=Ne.enabled===!0&&Ne.isPresenting===!0,q=y!==null&&(N===null||K)&&y.begin(b,N);if(I.matrixWorldAutoUpdate===!0)I.updateMatrixWorld();if(W.parent===null&&W.matrixWorldAutoUpdate===!0)W.updateMatrixWorld();if(Ne.enabled===!0&&Ne.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(Ne.cameraAutoUpdate===!0)Ne.updateCamera(W);W=Ne.getCamera()}if(I.isScene===!0)I.onBeforeRender(b,I,W,N);if(R=de.get(I,g.length),R.init(W),R.state.textureUnits=Ge.getTextureUnits(),g.push(R),ut.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera)Ue.setFromArrayCamera(W);else re.setFromProjectionMatrix(ut,2000,W.reversedDepth);if(qe=this.localClippingEnabled,Ie=j.init(this.clippingPlanes,qe),E=he.get(I,T.length),E.init(),T.push(E),this.info.render.frame++,Ne.enabled===!0&&Ne.isPresenting===!0){let Te=b.xr.getDepthSensingMesh();if(Te!==null)bo(Te,W,-1/0,b.sortObjects)}if(bo(I,W,0,b.sortObjects),E.finish(),S!==null)S.updateLights(R.state.lightsArray);if(b.sortObjects===!0)E.sort(oe,Ee);if(Ct=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,Ct)me.addToRenderList(E,I);if(this.info.autoReset===!0)this.info.reset();if(Ie===!0)j.beginShadows();let Y=R.state.shadowsArray;if(ee.render(Y,I,W),Ie===!0)j.endShadows();if((q&&y.hasRenderPass())===!1){let Te=E.opaque,ge=E.transmissive;if(R.setupLights(),W.isArrayCamera){let be=W.cameras;if(ge.length>0)for(let De=0,je=be.length;De<je;De++){let at=be[De];el(Te,ge,I,at)}if(Ct)me.render(I);for(let De=0,je=be.length;De<je;De++){let at=be[De];$a(E,I,at,at.viewport)}}else{if(ge.length>0)el(Te,ge,I,W);if(Ct)me.render(I);$a(E,I,W)}}if(N!==null&&L===0)Ge.updateMultisampleRenderTarget(N),Ge.updateRenderTargetMipmap(N);if(q)y.end(b);if(I.isScene===!0)I.onAfterRender(b,I,W);if(fe.resetDefaultState(),O=-1,G=null,g.pop(),g.length>0){if(R=g[g.length-1],Ge.setTextureUnits(R.state.textureUnits),Ie===!0)j.setGlobalState(b.clippingPlanes,R.state.camera)}else R=null;if(T.pop(),T.length>0)E=T[T.length-1];else E=null;if(S!==null)S.renderEnd()};function bo(I,W,K,q){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)K=I.renderOrder;else if(I.isLOD){if(I.autoUpdate===!0)I.update(W)}else if(I.isLight){if(R.pushLight(I),I.castShadow)R.pushShadow(I)}else if(I.isSprite){let Te=W.isArrayCamera?Ue:re;if(!I.frustumCulled||I.intersectsFrustum(Te)){if(q)tt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ut);let ge=X.update(I),be=I.material;if(be.visible)E.push(I,ge,be,K,tt.z,null,W)}}else if(I.isMesh||I.isLine||I.isPoints){let Te=W.isArrayCamera?Ue:re;if(!I.frustumCulled||I.intersectsFrustum(Te)){let ge=X.update(I),be=I.material;if(q){if(I.boundingSphere!==void 0){if(I.boundingSphere===null)I.computeBoundingSphere();tt.copy(I.boundingSphere.center)}else{if(ge.boundingSphere===null)ge.computeBoundingSphere();tt.copy(ge.boundingSphere.center)}tt.applyMatrix4(I.matrixWorld).applyMatrix4(ut)}if(Array.isArray(be)){let De=ge.groups;for(let je=0,at=De.length;je<at;je++){let Re=De[je],lt=be[Re.materialIndex];if(lt&&lt.visible)E.push(I,ge,lt,K,tt.z,Re,W)}}else if(be.visible)E.push(I,ge,be,K,tt.z,null,W)}}}let xe=I.children;for(let Te=0,ge=xe.length;Te<ge;Te++)bo(xe[Te],W,K,q)}function $a(I,W,K,q){let{opaque:Y,transmissive:xe,transparent:Te}=I;if(R.setupLightsView(K),Ie===!0)j.setGlobalState(b.clippingPlanes,K);if(q)pe.viewport(H.copy(q));if(Y.length>0)mr(Y,W,K);if(xe.length>0)mr(xe,W,K);if(Te.length>0)mr(Te,W,K);pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function el(I,W,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[q.id]===void 0){let Re=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[q.id]=new Pt(1,1,{generateMipmaps:!0,type:Re?1016:1009,minFilter:1008,samples:Math.max(4,ot.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let xe=R.state.transmissionRenderTarget[q.id],Te=q.viewport||H;xe.setSize(Te.z*b.transmissionResolutionScale,Te.w*b.transmissionResolutionScale);let ge=b.getRenderTarget(),be=b.getActiveCubeFace(),De=b.getActiveMipmapLevel();if(b.setRenderTarget(xe),b.getClearColor(V),J=b.getClearAlpha(),J<1)b.setClearColor(16777215,0.5);if(b.clear(),Ct)me.render(K);let je=b.toneMapping;b.toneMapping=0;let at=q.viewport;if(q.viewport!==void 0)q.viewport=void 0;if(R.setupLightsView(q),Ie===!0)j.setGlobalState(b.clippingPlanes,q);if(mr(I,K,q),Ge.updateMultisampleRenderTarget(xe),Ge.updateRenderTargetMipmap(xe),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let lt=0,Vt=W.length;lt<Vt;lt++){let Tt=W[lt],{object:wt,geometry:mn,material:Ae,group:Sn}=Tt;if(Ae.side===2&&wt.layers.test(q.layers)){let gt=Ae.side;Ae.side=1,Ae.needsUpdate=!0,tl(wt,K,q,mn,Ae,Sn),Ae.side=gt,Ae.needsUpdate=!0,Re=!0}}if(Re===!0)Ge.updateMultisampleRenderTarget(xe),Ge.updateRenderTargetMipmap(xe)}if(b.setRenderTarget(ge,be,De),b.setClearColor(V,J),at!==void 0)q.viewport=at;b.toneMapping=je}function mr(I,W,K){let q=W.isScene===!0?W.overrideMaterial:null;for(let Y=0,xe=I.length;Y<xe;Y++){let Te=I[Y],{object:ge,geometry:be,group:De}=Te,je=Te.material;if(je.allowOverride===!0&&q!==null)je=q;if(ge.layers.test(K.layers))tl(ge,W,K,be,je,De)}}function tl(I,W,K,q,Y,xe){if(S!==null&&Y.isNodeMaterial)S.setObject(I,Y);if(I.onBeforeRender(b,W,K,q,Y,xe),I.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(b,W,K,q,I,xe),Y.transparent===!0&&Y.side===2&&Y.forceSinglePass===!1)Y.side=1,Y.needsUpdate=!0,b.renderBufferDirect(K,W,q,Y,I,xe),Y.side=0,Y.needsUpdate=!0,b.renderBufferDirect(K,W,q,Y,I,xe),Y.side=2;else b.renderBufferDirect(K,W,q,Y,I,xe);I.onAfterRender(b,W,K,q,Y,xe)}function nl(I){let W=0;for(let K of I)if(K.texture!==null)W++;return W}function Us(I,W,K){if(W.isScene!==!0)W=xt;let q=Fe.get(I),Y=R.state.lights,xe=R.state.shadowsArray,Te=Y.state.version,ge=ce.getParameters(I,Y.state,xe,W,K,R.state.lightProbeGridArray),be=ce.getProgramCacheKey(ge),De=q.programs;q.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?W.environment:null,q.fog=W.fog;let je=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;if(q.envMap=rn.get(I.envMap||q.environment,je),q.envMapRotation=q.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,De===void 0)I.addEventListener("dispose",Se),De=new Map,q.programs=De,q.programVariants=new Map;let at=De.get(be);if(at!==void 0){if(q.currentProgram===at&&q.lightsStateVersion===Te)return sl(I,ge),at}else{if(ge.uniforms=ce.getUniforms(I),S!==null&&I.isNodeMaterial)S.build(I,K,ge);I.onBeforeCompile(ge,b),at=ce.acquireProgram(ge,be),De.set(be,at),q.uniforms=ge.uniforms}let Re=q.uniforms;if(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)Re.clippingPlanes=j.uniform;if(sl(I,ge),q.needsLights=hu(I),q.lightsStateVersion=Te,q.needsLights)Re.ambientLightColor.value=Y.state.ambient,Re.lightProbe.value=Y.state.probe,Re.sunLights.value=Y.state.sun,Re.sunLightShadows.value=Y.state.sunShadow,Re.directionalLights.value=Y.state.directional,Re.directionalLightShadows.value=Y.state.directionalShadow,Re.spotLights.value=Y.state.spot,Re.spotLightShadows.value=Y.state.spotShadow,Re.rectAreaLights.value=Y.state.rectArea,Re.ltc_1.value=Y.state.rectAreaLTC1,Re.ltc_2.value=Y.state.rectAreaLTC2,Re.pointLights.value=Y.state.point,Re.pointLightShadows.value=Y.state.pointShadow,Re.hemisphereLights.value=Y.state.hemi,Re.sunShadowMatrix.value=Y.state.sunShadowMatrix,Re.sunShadowCascade.value=Y.state.sunShadowCascade,Re.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Re.spotLightMatrix.value=Y.state.spotLightMatrix,Re.spotLightMap.value=Y.state.spotLightMap,Re.pointShadowMatrix.value=Y.state.pointShadowMatrix;return q.numLightProbeGrids=nl(R.state.lightProbeGridArray),q.currentProgram=at,q.uniformsList=null,at}function au(I,W,K,q,Y){let xe=Fe.get(I),Te=xe.currentProgram.id+","+q+","+Y,ge=xe.programVariants.get(Te);if(ge===void 0)ge=Us(I,W,K),xe.programVariants.set(Te,ge);else xe.currentProgram=ge,xe.uniformsList=null,xe.outputColorSpace=q,xe.toneMapping=Y;return ge}function il(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=Vs.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function sl(I,W){let K=Fe.get(I);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function lu(I,W,K,q,Y){if(W.isScene!==!0)W=xt;Ge.resetTextureUnits();let xe=W.fog,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?W.environment:null,ge=N===null?b.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:it.workingColorSpace,be=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,De=rn.get(q.envMap||Te,be),je=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,at=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Re=!!K.morphAttributes.position,lt=!!K.morphAttributes.normal,Vt=!!K.morphAttributes.color,Tt=0;if(q.toneMapped){if(N===null||N.isXRRenderTarget===!0)Tt=b.toneMapping}let wt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,mn=wt!==void 0?wt.length:0,Ae=Fe.get(q),Sn=R.state.lights;if(Ie===!0){if(qe===!0||I!==G){let Ut=I===G&&q.id===O;j.setState(q,I,Ut)}}let gt=!1,qi=!1;if(q.version===Ae.__version){if(Ae.needsLights&&Ae.lightsStateVersion!==Sn.state.version)gt=!0;else if(Y.isBatchedMesh&&Ae.batching===!1)gt=!0;else if(!Y.isBatchedMesh&&Ae.batching===!0)gt=!0;else if(Y.isBatchedMesh&&Ae.batchingColor===!0&&Y._colorsTexture===null)gt=!0;else if(Y.isBatchedMesh&&Ae.batchingColor===!1&&Y._colorsTexture!==null)gt=!0;else if(Y.isInstancedMesh&&Ae.instancing===!1)gt=!0;else if(!Y.isInstancedMesh&&Ae.instancing===!0)gt=!0;else if(Y.isSkinnedMesh&&Ae.skinning===!1)gt=!0;else if(!Y.isSkinnedMesh&&Ae.skinning===!0)gt=!0;else if(Y.isInstancedMesh&&Ae.instancingColor===!0&&Y.instanceColor===null)gt=!0;else if(Y.isInstancedMesh&&Ae.instancingColor===!1&&Y.instanceColor!==null)gt=!0;else if(Y.isInstancedMesh&&Ae.instancingMorph===!0&&Y.morphTexture===null)gt=!0;else if(Y.isInstancedMesh&&Ae.instancingMorph===!1&&Y.morphTexture!==null)gt=!0;else if(Ae.envMap!==De)gt=!0;else if(q.fog===!0&&Ae.fog!==xe)gt=!0;else if(Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==j.numPlanes||Ae.numIntersection!==j.numIntersection))gt=!0;else if(Ae.vertexAlphas!==je)gt=!0;else if(Ae.vertexTangents!==at)gt=!0;else if(Ae.morphTargets!==Re)gt=!0;else if(Ae.morphNormals!==lt)gt=!0;else if(Ae.morphColors!==Vt)gt=!0;else if(Ae.morphTargetsCount!==mn)gt=!0;else if(Ae.numLightProbeGrids!==nl(R.state.lightProbeGridArray))gt=!0;else if(Ae.outputColorSpace!==ge||Ae.toneMapping!==Tt)qi=!0}else gt=!0,Ae.__version=q.version;let gn=Ae.currentProgram;if(gt===!0||qi===!0){if(gn=qi===!0?au(q,W,Y,ge,Tt):Us(q,W,Y),S&&q.isNodeMaterial)S.onUpdateProgram(q,gn,Ae)}let gr=!1,Ci=!1,Yi=!1,dt=gn.getUniforms(),dn=Ae.uniforms;if(pe.useProgram(gn.program))gr=!0,Ci=!0,Yi=!0;if(q.id!==O)O=q.id,Ci=!0;if(gr||G!==I){if(pe.buffers.depth.getReversed()&&I.reversedDepth!==!0)I._reversedDepth=!0,I.updateProjectionMatrix();dt.setValue(B,"projectionMatrix",I.projectionMatrix),dt.setValue(B,"viewMatrix",I.matrixWorldInverse);let an=dt.map.cameraPosition;if(an!==void 0)an.setValue(B,Ze.setFromMatrixPosition(I.matrixWorld));if(ot.logarithmicDepthBuffer)dt.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2));if(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)dt.setValue(B,"isOrthographic",I.isOrthographicCamera===!0);if(G!==I)G=I,Ci=!0,Yi=!0}if(Ae.needsLights){if(Sn.state.sunShadowMap.length>0)dt.setValue(B,"sunShadowMap",Sn.state.sunShadowMap,Ge);if(Sn.state.directionalShadowMap.length>0)dt.setValue(B,"directionalShadowMap",Sn.state.directionalShadowMap,Ge);if(Sn.state.spotShadowMap.length>0)dt.setValue(B,"spotShadowMap",Sn.state.spotShadowMap,Ge);if(Sn.state.pointShadowMap.length>0)dt.setValue(B,"pointShadowMap",Sn.state.pointShadowMap,Ge)}if(Y.isSkinnedMesh){dt.setOptional(B,Y,"bindMatrix"),dt.setOptional(B,Y,"bindMatrixInverse");let Ut=Y.skeleton;if(Ut){if(Ut.boneTexture===null)Ut.computeBoneTexture();dt.setValue(B,"boneTexture",Ut.boneTexture,Ge)}}if(Y.isBatchedMesh){if(dt.setOptional(B,Y,"batchingTexture"),dt.setValue(B,"batchingTexture",Y._matricesTexture,Ge),dt.setOptional(B,Y,"batchingIdTexture"),dt.setValue(B,"batchingIdTexture",Y._indirectTexture,Ge),dt.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null)dt.setValue(B,"batchingColorTexture",Y._colorsTexture,Ge)}let qn=K.morphAttributes;if(qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)k.update(Y,K,gn);if(Ci||Ae.receiveShadow!==Y.receiveShadow)Ae.receiveShadow=Y.receiveShadow,dt.setValue(B,"receiveShadow",Y.receiveShadow);if((q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&W.environment!==null)dn.envMapIntensity.value=W.environmentIntensity;if(dn.dfgLUT!==void 0)dn.dfgLUT.value=Hm();if(Ci){if(dt.setValue(B,"toneMappingExposure",b.toneMappingExposure),Ae.needsLights)cu(dn,Yi);if(xe&&q.fog===!0)ne.refreshFogUniforms(dn,xe);if(ne.refreshMaterialUniforms(dn,q,se,le,R.state.transmissionRenderTarget[I.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Ut=w,an=0;for(let di of R.state.lightProbeGridArray){if(di.texture===null)continue;Ut.textures[an]=di.texture,Ut.min[an]=di.boundingBox.min,Ut.max[an]=di.boundingBox.max,Ut.resolution[an]=di.resolution,an++}for(let di in Ut)Ut[di].length=an;dn.probesSH.value=Ut.textures,dn.probesMin.value=Ut.min,dn.probesMax.value=Ut.max,dn.probesResolution.value=Ut.resolution}Vs.upload(B,il(Ae),dn,Ge)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0)Vs.upload(B,il(Ae),dn,Ge),q.uniformsNeedUpdate=!1;if(q.isSpriteMaterial)dt.setValue(B,"center",Y.center);if(dt.setValue(B,"modelViewMatrix",Y.modelViewMatrix),dt.setValue(B,"normalMatrix",Y.normalMatrix),dt.setValue(B,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Ut=q.uniformsGroups;for(let an=0,di=Ut.length;an<di;an++){let ol=Ut[an];ve.update(ol,gn),ve.bind(ol,gn)}}return gn}function cu(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.sunLights.needsUpdate=W,I.sunLightShadows.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function hu(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(I,W,K){let q=Fe.get(I);if(q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1)q.__useRenderToTexture=!1;Fe.get(I.texture).__webglTexture=W,Fe.get(I.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){let K=Fe.get(I);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(I,W=0,K=0){N=I,M=W,L=K;let q=null,Y=!1,xe=!1;if(I){let ge=Fe.get(I);if(ge.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(B.FRAMEBUFFER,ge.__webglFramebuffer),H.copy(I.viewport),Z.copy(I.scissor),ie=I.scissorTest,pe.viewport(H),pe.scissor(Z),pe.setScissorTest(ie),O=-1;return}else if(ge.__webglFramebuffer===void 0)Ge.setupRenderTarget(I);else if(ge.__hasExternalTextures)Ge.rebindTextures(I,Fe.get(I.texture).__webglTexture,Fe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let je=I.depthTexture;if(ge.__boundDepthTexture!==je){if(je!==null&&Fe.has(je)&&(I.width!==je.image.width||I.height!==je.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(I)}}let be=I.texture;if(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)xe=!0;let De=Fe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget){if(Array.isArray(De[W]))q=De[W][K];else q=De[W];Y=!0}else if(I.samples>0&&Ge.useMultisampledRTT(I)===!1)q=Fe.get(I).__webglMultisampledFramebuffer;else if(Array.isArray(De))q=De[K];else q=De;H.copy(I.viewport),Z.copy(I.scissor),ie=I.scissorTest}else H.copy(Me).multiplyScalar(se).floor(),Z.copy(Pe).multiplyScalar(se).floor(),ie=rt;if(K!==0)q=D;if(pe.bindFramebuffer(B.FRAMEBUFFER,q))pe.drawBuffers(I,q);if(pe.viewport(H),pe.scissor(Z),pe.setScissorTest(ie),Y){let ge=Fe.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,ge.__webglTexture,K)}else if(xe){let ge=W;for(let be=0;be<I.textures.length;be++){let De=Fe.get(I.textures[be]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+be,De.__webglTexture,K,ge)}}else if(I!==null&&K!==0){let ge=Fe.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,K)}O=-1};function rl(I){let W=Fe.get(I);if(W.__readFormat!==I.format||W.__readType!==I.type)W.__readFormat=I.format,W.__readType=I.type,W.__formatReadable=ot.textureFormatReadable(I.format),W.__typeReadable=ot.textureTypeReadable(I.type);return W}if(this.readRenderTargetPixels=function(I,W,K,q,Y,xe,Te,ge=0){if(!(I&&I.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Fe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Te!==void 0){if(be=be[Te],Array.isArray(be))be=be[0]}if(be){pe.bindFramebuffer(B.FRAMEBUFFER,be);try{let De=I.textures[ge],{format:je,type:at}=De;if(I.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+ge);let Re=rl(De);if(Re.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(W>=0&&W<=I.width-q&&(K>=0&&K<=I.height-Y))B.readPixels(W,K,q,Y,ue.convert(je),ue.convert(at),xe)}finally{let De=N!==null?Fe.get(N).__webglFramebuffer:null;pe.bindFramebuffer(B.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(I,W,K,q,Y,xe,Te,ge=0){if(!(I&&I.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Fe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Te!==void 0){if(be=be[Te],Array.isArray(be))be=be[0]}if(be)if(W>=0&&W<=I.width-q&&(K>=0&&K<=I.height-Y)){pe.bindFramebuffer(B.FRAMEBUFFER,be);let De=I.textures[ge],{format:je,type:at}=De;if(I.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+ge);let Re=rl(De);if(Re.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,lt),B.bufferData(B.PIXEL_PACK_BUFFER,xe.byteLength,B.STREAM_READ),B.readPixels(W,K,q,Y,ue.convert(je),ue.convert(at),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Vt=N!==null?Fe.get(N).__webglFramebuffer:null;pe.bindFramebuffer(B.FRAMEBUFFER,Vt);let Tt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await pu(B,Tt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,lt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(lt),B.deleteSync(Tt),xe}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,K=0){let q=Math.pow(2,-K),Y=Math.floor(I.image.width*q),xe=Math.floor(I.image.height*q),Te=W!==null?W.x:0,ge=W!==null?W.y:0;Ge.setTexture2D(I,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Te,ge,Y,xe),pe.unbindTexture()},this.copyTextureToTexture=function(I,W,K=null,q=null,Y=0,xe=0){let Te,ge,be,De,je,at,Re,lt,Vt,Tt=I.isCompressedTexture?I.mipmaps[xe]:I.image;if(K!==null)Te=K.max.x-K.min.x,ge=K.max.y-K.min.y,be=K.isBox3?K.max.z-K.min.z:1,De=K.min.x,je=K.min.y,at=K.isBox3?K.min.z:0;else{let dt=Math.pow(2,-Y);if(Te=Math.floor(Tt.width*dt),ge=Math.floor(Tt.height*dt),I.isDataArrayTexture)be=Tt.depth;else if(I.isData3DTexture)be=Math.floor(Tt.depth*dt);else be=1;De=0,je=0,at=0}if(q!==null)Re=q.x,lt=q.y,Vt=q.z;else Re=0,lt=0,Vt=0;let wt=ue.convert(W.format),mn=ue.convert(W.type),Ae;if(W.isData3DTexture)Ge.setTexture3D(W,0),Ae=B.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)Ge.setTexture2DArray(W,0),Ae=B.TEXTURE_2D_ARRAY;else Ge.setTexture2D(W,0),Ae=B.TEXTURE_2D;pe.activeTexture(B.TEXTURE0),pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),pe.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let Sn=pe.getParameter(B.UNPACK_ROW_LENGTH),gt=pe.getParameter(B.UNPACK_IMAGE_HEIGHT),qi=pe.getParameter(B.UNPACK_SKIP_PIXELS),gn=pe.getParameter(B.UNPACK_SKIP_ROWS),gr=pe.getParameter(B.UNPACK_SKIP_IMAGES);pe.pixelStorei(B.UNPACK_ROW_LENGTH,Tt.width),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tt.height),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,De),pe.pixelStorei(B.UNPACK_SKIP_ROWS,je),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,at);let Ci=I.isDataArrayTexture||I.isData3DTexture,Yi=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){let dt=Fe.get(I),dn=Fe.get(W),qn=Fe.get(dt.__renderTarget),Ut=Fe.get(dn.__renderTarget);pe.bindFramebuffer(B.READ_FRAMEBUFFER,qn.__webglFramebuffer),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let an=0;an<be;an++){if(Ci)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(I).__webglTexture,Y,at+an),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(W).__webglTexture,xe,Vt+an);B.blitFramebuffer(De,je,De+Te,je+ge,Re,lt,Re+Te,lt+ge,B.DEPTH_BUFFER_BIT,B.NEAREST)}pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||I.isRenderTargetTexture||Fe.has(I)){let dt=Fe.get(I),dn=Fe.get(W);pe.bindFramebuffer(B.READ_FRAMEBUFFER,P),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,C);for(let qn=0;qn<be;qn++){if(Ci)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dt.__webglTexture,Y,at+qn);else B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dt.__webglTexture,Y);if(Yi)B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dn.__webglTexture,xe,Vt+qn);else B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dn.__webglTexture,xe);if(Y!==0)B.blitFramebuffer(De,je,De+Te,je+ge,Re,lt,Re+Te,lt+ge,B.COLOR_BUFFER_BIT,B.NEAREST);else if(Yi)B.copyTexSubImage3D(Ae,xe,Re,lt,Vt+qn,De,je,Te,ge);else B.copyTexSubImage2D(Ae,xe,Re,lt,De,je,Te,ge)}pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Yi)if(I.isDataTexture||I.isData3DTexture)B.texSubImage3D(Ae,xe,Re,lt,Vt,Te,ge,be,wt,mn,Tt.data);else if(W.isCompressedArrayTexture)B.compressedTexSubImage3D(Ae,xe,Re,lt,Vt,Te,ge,be,wt,Tt.data);else B.texSubImage3D(Ae,xe,Re,lt,Vt,Te,ge,be,wt,mn,Tt);else if(I.isDataTexture)B.texSubImage2D(B.TEXTURE_2D,xe,Re,lt,Te,ge,wt,mn,Tt.data);else if(I.isCompressedTexture)B.compressedTexSubImage2D(B.TEXTURE_2D,xe,Re,lt,Tt.width,Tt.height,wt,Tt.data);else B.texSubImage2D(B.TEXTURE_2D,xe,Re,lt,Te,ge,wt,mn,Tt);if(pe.pixelStorei(B.UNPACK_ROW_LENGTH,Sn),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,gt),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,qi),pe.pixelStorei(B.UNPACK_SKIP_ROWS,gn),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,gr),xe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0)B.generateMipmap(Ae);pe.unbindTexture()},this.initRenderTarget=function(I){if(Fe.get(I).__webglFramebuffer===void 0)Ge.setupRenderTarget(I)},this.initTexture=function(I){if(I.isCubeTexture)Ge.setTextureCube(I,0);else if(I.isData3DTexture)Ge.setTexture3D(I,0);else if(I.isDataArrayTexture||I.isCompressedArrayTexture)Ge.setTexture2DArray(I,0);else Ge.setTexture2D(I,0);pe.unbindTexture()},this.resetState=function(){M=0,L=0,N=null,pe.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),n.unpackColorSpace=it._getUnpackColorSpace()}}class ba extends Zs{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let e=new kn;e.deleteAttribute("uv");let n=new wi({side:Ts}),t=new wi,s=new Ot(16777215,900,28,2);s.position.set(0.418,16.199,0.3),this.add(s);let i=new He(e,n);i.position.set(-0.757,13.219,0.717),i.scale.set(31.713,28.305,28.591),this.add(i);let r=new On(e,t,6),o=new Ht;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let a=new He(e,Ls(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new He(e,Ls(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new He(e,Ls(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let u=new He(e,Ls(43));u.position.set(-0.462,8.89,14.52),u.scale.set(4.38,5.441,0.088),this.add(u);let f=new He(e,Ls(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,0.1),this.add(f);let d=new He(e,Ls(100));d.position.set(0,20,0),d.scale.set(1,0.1,1),this.add(d)}dispose(){let e=new Set;this.traverse((n)=>{if(n.isMesh)e.add(n.geometry),e.add(n.material)});for(let n of e)n.dispose()}}function Ls(e){return new fa({color:0,emissive:16777215,emissiveIntensity:e})}var ai={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class _n{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var km=new Ks(-1,1,1,-1,0,1);class lh extends mt{constructor(){super();this.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ze([0,2,0,0,2,0],2))}}var Wm=new lh;class $n{constructor(e){this._mesh=new He(Wm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,km)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ma extends _n{constructor(e,n="tDiffuse"){super();if(this.textureID=n,this.uniforms=null,this.material=null,e instanceof ft)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=cn.clone(e.uniforms),this.material=new ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new $n(this.material)}render(e,n,t){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=t.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(n),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class oo extends _n{constructor(e,n){super();this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,t){let s=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let r,o;if(this.inverse)r=0,o=1;else r=1,o=0;if(i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),i.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(t),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear)e.clear();e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(s.EQUAL,1,4294967295),i.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),i.buffers.stencil.setLocked(!0)}}class wa extends _n{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ea{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let t=e.getSize(new we);this._width=t.width,this._height=t.height,n=new Pt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ma(ai),this.copyPass.material.blending=jn,this.timer=new va}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let n=this.passes.indexOf(e);if(n!==-1)this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let n=this.renderer.getRenderTarget(),t=!1;for(let s=0,i=this.passes.length;s<i;s++){let r=this.passes[s];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,t),r.needsSwap){if(t){let o=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),a.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}if(oo!==void 0){if(r instanceof oo)t=!0;else if(r instanceof wa)t=!1}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){let n=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;let t=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(t,s),this.renderTarget2.setSize(t,s);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(t,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ta extends _n{constructor(e,n,t=null,s=null,i=null){super();this.scene=e,this.camera=n,this.overrideMaterial=t,this.clearColor=s,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ce}render(e,n,t){let s=e.autoClear;e.autoClear=!1;let i,r;if(this.overrideMaterial!==null)r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha());if(this.clearAlpha!==null)i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)e.clearDepth();if(e.setRenderTarget(this.renderToScreen?null:t),this.clear===!0)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);if(e.render(this.scene,this.camera),this.clearColor!==null)e.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)e.setClearAlpha(i);if(this.overrideMaterial!==null)this.scene.overrideMaterial=r;e.autoClear=s}}var $s={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new we},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ke},cameraProjectionMatrixInverse:{value:new Ke},cameraWorldMatrix:{value:new Ke},radius:{value:0.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new z(-1,-1,-1)},sceneBoxMax:{value:new z(1,1,1)}},vertexShader:`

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
		}`},er={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ao={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function ch(e=5){let n=Math.floor(e)%2===0?Math.floor(e)+1:Math.floor(e),t=Vm(n),s=t.length,i=new Uint8Array(s*4);for(let o=0;o<s;++o){let a=t[o],l=2*Math.PI*a/s,c=new z(Math.cos(l),Math.sin(l),0).normalize();i[o*4]=(c.x*0.5+0.5)*255,i[o*4+1]=(c.y*0.5+0.5)*255,i[o*4+2]=127,i[o*4+3]=255}let r=new $i(i,n,n);return r.wrapS=Si,r.wrapT=Si,r.needsUpdate=!0,r}function Vm(e){let n=Math.floor(e)%2===0?Math.floor(e)+1:Math.floor(e),t=n*n,s=Array(t).fill(0),i=Math.floor(n/2),r=n-1;for(let o=1;o<=t;){if(i===-1&&r===n)r=n-2,i=0;else{if(r===n)r=0;if(i<0)i=n-1}if(s[i*n+r]!==0){r-=2,i++;continue}else s[i*n+r]=o++;r++,i--}return s}var tr={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Ra(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new we},cameraProjectionMatrixInverse:{value:new Ke},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Ra(e,n,t){let s=Xm(e,n,t),i="vec3[SAMPLES](";for(let r=0;r<e;r++){let o=s[r];i+=`vec3(${o.x}, ${o.y}, ${o.z})${r<e-1?",":")"}`}return i}function Xm(e,n,t){let s=[];for(let i=0;i<e;i++){let r=2*Math.PI*n*i/e,o=Math.pow(i/(e-1),t);s.push(new z(Math.cos(r),Math.sin(r),o))}return s}class Aa{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let n=0;n<256;n++)this.p[n]=Math.floor(e.random()*256);this.perm=[];for(let n=0;n<512;n++)this.perm[n]=this.p[n&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,n){let t,s,i,r=0.5*(Math.sqrt(3)-1),o=(e+n)*r,a=Math.floor(e+o),l=Math.floor(n+o),c=(3-Math.sqrt(3))/6,u=(a+l)*c,f=a-u,d=l-u,v=e-f,m=n-d,x,p;if(v>m)x=1,p=0;else x=0,p=1;let h=v-x+c,_=m-p+c,w=v-1+2*c,E=m-1+2*c,R=a&255,T=l&255,g=this.perm[R+this.perm[T]]%12,y=this.perm[R+x+this.perm[T+p]]%12,b=this.perm[R+1+this.perm[T+1]]%12,U=0.5-v*v-m*m;if(U<0)t=0;else U*=U,t=U*U*this._dot(this.grad3[g],v,m);let S=0.5-h*h-_*_;if(S<0)s=0;else S*=S,s=S*S*this._dot(this.grad3[y],h,_);let D=0.5-w*w-E*E;if(D<0)i=0;else D*=D,i=D*D*this._dot(this.grad3[b],w,E);return 70*(t+s+i)}noise3d(e,n,t){let s,i,r,o,a=0.3333333333333333,l=(e+n+t)*0.3333333333333333,c=Math.floor(e+l),u=Math.floor(n+l),f=Math.floor(t+l),d=0.16666666666666666,v=(c+u+f)*0.16666666666666666,m=c-v,x=u-v,p=f-v,h=e-m,_=n-x,w=t-p,E,R,T,g,y,b;if(h>=_)if(_>=w)E=1,R=0,T=0,g=1,y=1,b=0;else if(h>=w)E=1,R=0,T=0,g=1,y=0,b=1;else E=0,R=0,T=1,g=1,y=0,b=1;else if(_<w)E=0,R=0,T=1,g=0,y=1,b=1;else if(h<w)E=0,R=1,T=0,g=0,y=1,b=1;else E=0,R=1,T=0,g=1,y=1,b=0;let U=h-E+0.16666666666666666,S=_-R+0.16666666666666666,D=w-T+0.16666666666666666,P=h-g+0.3333333333333333,C=_-y+0.3333333333333333,M=w-b+0.3333333333333333,L=h-1+0.5,N=_-1+0.5,O=w-1+0.5,G=c&255,H=u&255,Z=f&255,ie=this.perm[G+this.perm[H+this.perm[Z]]]%12,V=this.perm[G+E+this.perm[H+R+this.perm[Z+T]]]%12,J=this.perm[G+g+this.perm[H+y+this.perm[Z+b]]]%12,ae=this.perm[G+1+this.perm[H+1+this.perm[Z+1]]]%12,le=0.6-h*h-_*_-w*w;if(le<0)s=0;else le*=le,s=le*le*this._dot3(this.grad3[ie],h,_,w);let se=0.6-U*U-S*S-D*D;if(se<0)i=0;else se*=se,i=se*se*this._dot3(this.grad3[V],U,S,D);let oe=0.6-P*P-C*C-M*M;if(oe<0)r=0;else oe*=oe,r=oe*oe*this._dot3(this.grad3[J],P,C,M);let Ee=0.6-L*L-N*N-O*O;if(Ee<0)o=0;else Ee*=Ee,o=Ee*Ee*this._dot3(this.grad3[ae],L,N,O);return 32*(s+i+r+o)}noise4d(e,n,t,s){let i=this.grad4,r=this.simplex,o=this.perm,a=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,c,u,f,d,v,m=(e+n+t+s)*a,x=Math.floor(e+m),p=Math.floor(n+m),h=Math.floor(t+m),_=Math.floor(s+m),w=(x+p+h+_)*l,E=x-w,R=p-w,T=h-w,g=_-w,y=e-E,b=n-R,U=t-T,S=s-g,D=y>b?32:0,P=y>U?16:0,C=b>U?8:0,M=y>S?4:0,L=b>S?2:0,N=U>S?1:0,O=D+P+C+M+L+N,G=r[O][0]>=3?1:0,H=r[O][1]>=3?1:0,Z=r[O][2]>=3?1:0,ie=r[O][3]>=3?1:0,V=r[O][0]>=2?1:0,J=r[O][1]>=2?1:0,ae=r[O][2]>=2?1:0,le=r[O][3]>=2?1:0,se=r[O][0]>=1?1:0,oe=r[O][1]>=1?1:0,Ee=r[O][2]>=1?1:0,Me=r[O][3]>=1?1:0,Pe=y-G+l,rt=b-H+l,re=U-Z+l,Ue=S-ie+l,Ie=y-V+2*l,qe=b-J+2*l,ut=U-ae+2*l,Ze=S-le+2*l,tt=y-se+3*l,xt=b-oe+3*l,Ct=U-Ee+3*l,zt=S-Me+3*l,B=y-1+4*l,ke=b-1+4*l,Le=U-1+4*l,ot=S-1+4*l,pe=x&255,pt=p&255,Fe=h&255,Ge=_&255,rn=o[pe+o[pt+o[Fe+o[Ge]]]]%32,F=o[pe+G+o[pt+H+o[Fe+Z+o[Ge+ie]]]]%32,A=o[pe+V+o[pt+J+o[Fe+ae+o[Ge+le]]]]%32,X=o[pe+se+o[pt+oe+o[Fe+Ee+o[Ge+Me]]]]%32,ce=o[pe+1+o[pt+1+o[Fe+1+o[Ge+1]]]]%32,ne=0.6-y*y-b*b-U*U-S*S;if(ne<0)c=0;else ne*=ne,c=ne*ne*this._dot4(i[rn],y,b,U,S);let he=0.6-Pe*Pe-rt*rt-re*re-Ue*Ue;if(he<0)u=0;else he*=he,u=he*he*this._dot4(i[F],Pe,rt,re,Ue);let de=0.6-Ie*Ie-qe*qe-ut*ut-Ze*Ze;if(de<0)f=0;else de*=de,f=de*de*this._dot4(i[A],Ie,qe,ut,Ze);let j=0.6-tt*tt-xt*xt-Ct*Ct-zt*zt;if(j<0)d=0;else j*=j,d=j*j*this._dot4(i[X],tt,xt,Ct,zt);let ee=0.6-B*B-ke*ke-Le*Le-ot*ot;if(ee<0)v=0;else ee*=ee,v=ee*ee*this._dot4(i[ce],B,ke,Le,ot);return 27*(c+u+f+d+v)}_dot(e,n,t){return e[0]*n+e[1]*t}_dot3(e,n,t,s){return e[0]*n+e[1]*t+e[2]*s}_dot4(e,n,t,s,i){return e[0]*n+e[1]*t+e[2]*s+e[3]*i}}class Wn extends _n{constructor(e,n,t=512,s=512,i,r,o){super();if(this.width=t,this.height=s,this.clear=!0,this.camera=n,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ch(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Pt(this.width,this.height,{type:Cn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ft({defines:Object.assign({},$s.defines),uniforms:cn.clone($s.uniforms),vertexShader:$s.vertexShader,fragmentShader:$s.fragmentShader,blending:jn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new da,this.normalMaterial.blending=jn,this.pdMaterial=new ft({defines:Object.assign({},tr.defines),uniforms:cn.clone(tr.uniforms),vertexShader:tr.vertexShader,fragmentShader:tr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ft({defines:Object.assign({},er.defines),uniforms:cn.clone(er.uniforms),vertexShader:er.vertexShader,fragmentShader:er.fragmentShader,blending:jn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ft({uniforms:cn.clone(ai.uniforms),vertexShader:ai.vertexShader,fragmentShader:ai.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:jo,blendDst:qs,blendEquation:Xs,blendSrcAlpha:Ko,blendDstAlpha:qs,blendEquationAlpha:Xs}),this.blendMaterial=new ft({uniforms:cn.clone(ao.uniforms),vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:rc,blendSrc:jo,blendDst:qs,blendEquation:Xs,blendSrcAlpha:Ko,blendDstAlpha:qs,blendEquationAlpha:Xs}),this._fsQuad=new $n(null),this._originalClearColor=new Ce,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),r!==void 0)this.updateGtaoMaterial(r);if(o!==void 0)this.updatePdMaterial(o)}setSize(e,n){if(this.width=e,this.height=n,this.gtaoRenderTarget.setSize(e,n),this.normalRenderTarget)this.normalRenderTarget.setSize(e,n);this.pdRenderTarget.setSize(e,n),this.gtaoMaterial.uniforms.resolution.value.set(e,n),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,n),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){if(this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget)this.normalRenderTarget.dispose();this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,n){if(e!==void 0)this.depthTexture=e,this.normalTexture=n,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let s=new yi;s.format=gc,s.type=pc,this.normalRenderTarget=new Pt(this.width,this.height,{minFilter:Rs,magFilter:Rs,type:Cn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let t=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=t,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=t,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){if(e)this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max);else this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0}updateGtaoMaterial(e){if(e.radius!==void 0)this.gtaoMaterial.uniforms.radius.value=e.radius;if(e.distanceExponent!==void 0)this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent;if(e.thickness!==void 0)this.gtaoMaterial.uniforms.thickness.value=e.thickness;if(e.distanceFallOff!==void 0)this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0;if(e.scale!==void 0)this.gtaoMaterial.uniforms.scale.value=e.scale;if(e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES)this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0;if(e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS)this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0}updatePdMaterial(e){let n=!1;if(e.lumaPhi!==void 0)this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi;if(e.depthPhi!==void 0)this.pdMaterial.uniforms.depthPhi.value=e.depthPhi;if(e.normalPhi!==void 0)this.pdMaterial.uniforms.normalPhi.value=e.normalPhi;if(e.radius!==void 0&&e.radius!==this.radius)this.pdMaterial.uniforms.radius.value=e.radius;if(e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent)this.pdRadiusExponent=e.radiusExponent,n=!0;if(e.rings!==void 0&&e.rings!==this.pdRings)this.pdRings=e.rings,n=!0;if(e.samples!==void 0&&e.samples!==this.pdSamples)this.pdSamples=e.samples,n=!0;if(n)this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Ra(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0}render(e,n,t){if(this._renderGBuffer)this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility();switch(this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Wn.OUTPUT.Off:break;case Wn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=jn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case Wn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=jn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case Wn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=jn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case Wn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:n);break;case Wn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=jn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case Wn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=jn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,n,t,s,i){e.getClearColor(this._originalClearColor);let r=e.getClearAlpha(),o=e.autoClear;if(e.setRenderTarget(t),e.autoClear=!1,s!==void 0&&s!==null)e.setClearColor(s),e.setClearAlpha(i||0),e.clear();this._fsQuad.material=n,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_renderOverride(e,n,t,s,i){e.getClearColor(this._originalClearColor);let r=e.getClearAlpha(),o=e.autoClear;if(e.setRenderTarget(t),e.autoClear=!1,s=n.clearColor||s,i=n.clearAlpha||i,s!==void 0&&s!==null)e.setClearColor(s),e.setClearAlpha(i||0),e.clear();this.scene.overrideMaterial=n,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_overrideVisibility(){let e=this.scene,n=this._visibilityCache;e.traverse(function(t){if((t.isPoints||t.isLine||t.isLine2)&&t.visible)t.visible=!1,n.push(t)})}_restoreVisibility(){let e=this._visibilityCache;for(let n=0;n<e.length;n++)e[n].visible=!0;e.length=0}_generateNoise(e=64){let n=new Aa,t=e*e*4,s=new Uint8Array(t);for(let r=0;r<e;r++)for(let o=0;o<e;o++){let a=r,l=o;s[(r*e+o)*4]=(n.noise(a,l)*0.5+0.5)*255,s[(r*e+o)*4+1]=(n.noise(a+e,l)*0.5+0.5)*255,s[(r*e+o)*4+2]=(n.noise(a,l+e)*0.5+0.5)*255,s[(r*e+o)*4+3]=(n.noise(a+e,l+e)*0.5+0.5)*255}let i=new $i(s,e,e,mc,fc);return i.wrapS=Si,i.wrapT=Si,i.needsUpdate=!0,i}}Wn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var hh={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class es extends _n{constructor(e,n=1,t,s){super();this.strength=n,this.radius=t,this.threshold=s,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new Ce(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Pt(i,r,{type:Cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new Pt(i,r,{type:Cn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Pt(i,r,{type:Cn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),i=Math.round(i/2),r=Math.round(r/2)}let o=hh;this.highPassUniforms=cn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new ft({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];i=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new we(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cn.clone(ai.uniforms),this.blendMaterial=new ft({uniforms:this.copyUniforms,vertexShader:ai.vertexShader,fragmentShader:ai.fragmentShader,premultipliedAlpha:!0,blending:qt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ce,this._oldClearAlpha=1,this._basic=new Pn,this._fsQuad=new $n(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let t=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(t,s);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(t,s),this.renderTargetsVertical[i].setSize(t,s),this.separableBlurMaterials[i].uniforms.invSize.value=new we(1/t,1/s),t=Math.round(t/2),s=Math.round(s/2)}render(e,n,t,s,i){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),i)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=t.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=t.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[a].uniforms.direction.value=es.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[a]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=es.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[a]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[a];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(t),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let n=[],t=e/3;for(let r=0;r<e;r++)n.push(0.39894*Math.exp(-0.5*r*r/(t*t))/t);let s=[],i=[];for(let r=1;r<e;r+=2){let o=n[r],a=r+1<e?n[r+1]:0,l=o+a;s.push((r*o+(r+1)*a)/l),i.push(l)}return new ft({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new we(0.5,0.5)},direction:{value:new we(0.5,0.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:s},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}es.BlurDirectionX=new we(1,0);es.BlurDirectionY=new we(0,1);var nr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ca extends _n{constructor(){super();this.isOutputPass=!0,this.uniforms=cn.clone(nr.uniforms),this.material=new to({name:nr.name,uniforms:this.uniforms,vertexShader:nr.vertexShader,fragmentShader:nr.fragmentShader}),this._fsQuad=new $n(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,t){if(this.uniforms.tDiffuse.value=t.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===_c)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===oc)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===ac)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===lc)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===qr)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===hc)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===uc)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===cc)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(n),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var ir={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new we(0.0009765625,0.001953125)}},vertexShader:`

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

		}`},sr={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new we(0.0009765625,0.001953125)}},vertexShader:`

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

		}`},lo={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new we(0.0009765625,0.001953125)}},vertexShader:`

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

		}`};class Pa extends _n{constructor(){super();this._edgesRT=new Pt(1,1,{depthBuffer:!1,type:Cn}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Pt(1,1,{depthBuffer:!1,type:Cn}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,n=new Image;n.src=this._getAreaTexture(),n.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new jt,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=n,this._areaTexture.minFilter=Yr,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let t=new Image;t.src=this._getSearchTexture(),t.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new jt,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=t,this._searchTexture.magFilter=Rs,this._searchTexture.minFilter=Rs,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=cn.clone(ir.uniforms),this._materialEdges=new ft({defines:Object.assign({},ir.defines),uniforms:this._uniformsEdges,vertexShader:ir.vertexShader,fragmentShader:ir.fragmentShader}),this._uniformsWeights=cn.clone(sr.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new ft({defines:Object.assign({},sr.defines),uniforms:this._uniformsWeights,vertexShader:sr.vertexShader,fragmentShader:sr.fragmentShader}),this._uniformsBlend=cn.clone(lo.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new ft({uniforms:this._uniformsBlend,vertexShader:lo.vertexShader,fragmentShader:lo.fragmentShader}),this._fsQuad=new $n(null)}render(e,n,t){if(this._uniformsEdges.tDiffuse.value=t.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear)e.clear();if(this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear)e.clear();if(this._fsQuad.render(e),this._uniformsBlend.tColor.value=t.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(n),this.clear)e.clear();this._fsQuad.render(e)}}setSize(e,n){this._edgesRT.setSize(e,n),this._weightsRT.setSize(e,n),this._materialEdges.uniforms.resolution.value.set(1/e,1/n),this._materialWeights.uniforms.resolution.value.set(1/e,1/n),this._materialBlend.uniforms.resolution.value.set(1/e,1/n)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAIwCAIAAACOVPcQAACBeklEQVR42u39W4xlWXrnh/3WWvuciIzMrKxrV8/0rWbY0+SQFKcb4owIkSIFCjY9AC1BT/LYBozRi+EX+cV+8IMsYAaCwRcBwjzMiw2jAWtgwC8WR5Q8mDFHZLNHTarZGrLJJllt1W2qKrsumZWZcTvn7L3W54e1vrXX3vuciLPPORFR1XE2EomorB0nVuz//r71re/y/1eMvb4Cb3N11xV/PP/2v4UBAwJG/7H8urx6/25/Gf8O5hypMQ0EEEQwAqLfoN/Z+97f/SW+/NvcgQk4sGBJK6H7N4PFVL+K+e0N11yNfkKvwUdwdlUAXPHHL38oa15f/i/46Ih6SuMSPmLAYAwyRKn7dfMGH97jaMFBYCJUgotIC2YAdu+LyW9vvubxAP8kAL8H/koAuOKP3+q6+xGnd5kdYCeECnGIJViwGJMAkQKfDvB3WZxjLKGh8VSCCzhwEWBpMc5/kBbjawT4HnwJfhr+pPBIu7uu+OOTo9vsmtQcniMBGkKFd4jDWMSCRUpLjJYNJkM+IRzQ+PQvIeAMTrBS2LEiaiR9b/5PuT6Ap/AcfAFO4Y3dA3DFH7/VS+M8k4baEAQfMI4QfbVDDGIRg7GKaIY52qAjTAgTvGBAPGIIghOCYAUrGFNgzA7Q3QhgCwfwAnwe5vDejgG44o/fbm1C5ZlYQvQDARPAIQGxCWBM+wWl37ZQESb4gImexGMDouhGLx1Cst0Saa4b4AqO4Hk4gxo+3DHAV/nx27p3JziPM2pVgoiia5MdEzCGULprIN7gEEeQ5IQxEBBBQnxhsDb5auGmAAYcHMA9eAAz8PBol8/xij9+C4Djlim4gJjWcwZBhCBgMIIYxGAVIkH3ZtcBuLdtRFMWsPGoY9rN+HoBji9VBYdwD2ZQg4cnO7OSq/z4rU5KKdwVbFAjNojCQzTlCLPFSxtamwh2jMUcEgg2Wm/6XgErIBhBckQtGN3CzbVacERgCnfgLswhnvqf7QyAq/z4rRZm1YglYE3affGITaZsdIe2FmMIpnOCap25I6jt2kCwCW0D1uAD9sZctNGXcQIHCkINDQgc78aCr+zjtw3BU/ijdpw3zhCwcaONwBvdeS2YZKkJNJsMPf2JKEvC28RXxxI0ASJyzQCjCEQrO4Q7sFArEzjZhaFc4cdv+/JFdKULM4px0DfUBI2hIsy06BqLhGTQEVdbfAIZXYMPesq6VoCHICzUyjwInO4Y411//LYLs6TDa9wvg2CC2rElgAnpTBziThxaL22MYhzfkghz6GAs2VHbbdM91VZu1MEEpupMMwKyVTb5ij9+u4VJG/5EgEMMmFF01cFai3isRbKbzb+YaU/MQbAm2XSMoUPAmvZzbuKYRIFApbtlrfFuUGd6vq2hXNnH78ZLh/iFhsQG3T4D1ib7k5CC6vY0DCbtrohgLEIClXiGtl10zc0CnEGIhhatLBva7NP58Tvw0qE8yWhARLQ8h4+AhQSP+I4F5xoU+VilGRJs6wnS7ruti/4KvAY/CfdgqjsMy4pf8fodQO8/gnuX3f/3xi3om1/h7THr+co3x93PP9+FBUfbNUjcjEmhcrkT+8K7ml7V10Jo05mpIEFy1NmCJWx9SIKKt+EjAL4Ez8EBVOB6havuT/rByPvHXK+9zUcfcbb254+9fydJknYnRr1oGfdaiAgpxu1Rx/Rek8KISftx3L+DfsLWAANn8Hvw0/AFeAGO9DFV3c6D+CcWbL8Dj9e7f+T1k8AZv/d7+PXWM/Z+VvdCrIvuAKO09RpEEQJM0Ci6+B4xhTWr4cZNOvhktabw0ta0rSJmqz3Yw5/AKXwenod7cAhTmBSPKf6JBdvH8IP17h95pXqw50/+BFnj88fev4NchyaK47OPhhtI8RFSvAfDSNh0Ck0p2gLxGkib5NJj/JWCr90EWQJvwBzO4AHcgztwAFN1evHPUVGwfXON+0debT1YeGON9Yy9/63X+OguiwmhIhQhD7l4sMqlG3D86Suc3qWZ4rWjI1X7u0Ytw6x3rIMeIOPDprfe2XzNgyj6PahhBjO4C3e6puDgXrdg+/5l948vF3bqwZetZ+z9Rx9zdIY5pInPK4Nk0t+l52xdK2B45Qd87nM8fsD5EfUhIcJcERw4RdqqH7Yde5V7m1vhNmtedkz6EDzUMF/2jJYWbC+4fzzA/Y+/8PPH3j9dcBAPIRP8JLXd5BpAu03aziOL3VVHZzz3CXWDPWd+SH2AnxIqQoTZpo9Ckc6HIrFbAbzNmlcg8Ag8NFDDAhbJvTBZXbC94P7t68EXfv6o+21gUtPETU7bbkLxvNKRFG2+KXzvtObonPP4rBvsgmaKj404DlshFole1Glfh02fE7bYR7dZ82oTewIBGn1Md6CG6YUF26X376oevOLzx95vhUmgblI6LBZwTCDY7vMq0op5WVXgsObOXJ+1x3qaBl9j1FeLxbhU9w1F+Wiba6s1X/TBz1LnUfuYDi4r2C69f1f14BWfP+p+W2GFKuC9phcELMYRRLur9DEZTUdEH+iEqWdaM7X4WOoPGI+ZYD2+wcQ+y+ioHUZ9dTDbArzxmi/bJI9BND0Ynd6lBdve/butBw8+f/T9D3ABa3AG8W3VPX4hBin+bj8dMMmSpp5pg7fJ6xrBFE2WQQEWnV8Qg3FbAWzYfM1rREEnmvkN2o1+acG2d/9u68GDzx91v3mAjb1zkpqT21OipPKO0b9TO5W0nTdOmAQm0TObts3aBKgwARtoPDiCT0gHgwnbArzxmtcLc08HgF1asN0C4Ms/fvD5I+7PhfqyXE/b7RbbrGyRQRT9ARZcwAUmgdoz0ehJ9Fn7QAhUjhDAQSw0bV3T3WbNa59jzmiP6GsWbGXDX2ytjy8+f9T97fiBPq9YeLdBmyuizZHaqXITnXiMUEEVcJ7K4j3BFPurtB4bixW8wTpweL8DC95szWMOqucFYGsWbGU7p3TxxxefP+r+oTVktxY0v5hbq3KiOKYnY8ddJVSBxuMMVffNbxwIOERShst73HZ78DZrHpmJmH3K6sGz0fe3UUj0eyRrSCGTTc+rjVNoGzNSv05srAxUBh8IhqChiQgVNIIBH3AVPnrsnXQZbLTm8ammv8eVXn/vWpaTem5IXRlt+U/LA21zhSb9cye6jcOfCnOwhIAYXAMVTUNV0QhVha9xjgA27ODJbLbmitt3tRN80lqG6N/khgot4ZVlOyO4WNg3OIMzhIZQpUEHieg2im6F91hB3I2tubql6BYNN9Hj5S7G0G2tahslBWKDnOiIvuAEDzakDQKDNFQT6gbn8E2y4BBubM230YIpBnDbMa+y3dx0n1S0BtuG62lCCXwcY0F72T1VRR3t2ONcsmDjbmzNt9RFs2LO2hQNyb022JisaI8rAWuw4HI3FuAIhZdOGIcdjLJvvObqlpqvWTJnnQbyi/1M9O8UxWhBs//H42I0q1Yb/XPGONzcmm+ri172mHKvZBpHkJaNJz6v9jxqiklDj3U4CA2ugpAaYMWqNXsdXbmJNd9egCnJEsphXNM+MnK3m0FCJ5S1kmJpa3DgPVbnQnPGWIDspW9ozbcO4K/9LkfaQO2KHuqlfFXSbdNzcEcwoqNEFE9zcIXu9/6n/ym/BC/C3aJLzEKPuYVlbFnfhZ8kcWxV3dbv4bKl28566wD+8C53aw49lTABp9PWbsB+knfc/Li3eVizf5vv/xmvnPKg5ihwKEwlrcHqucuVcVOxEv8aH37E3ZqpZypUulrHEtIWKUr+txHg+ojZDGlwnqmkGlzcVi1dLiNSJiHjfbRNOPwKpx9TVdTn3K05DBx4psIk4Ei8aCkJahRgffk4YnEXe07T4H2RR1u27E6wfQsBDofUgjFUFnwC2AiVtA+05J2zpiDK2Oa0c5fmAecN1iJzmpqFZxqYBCYhFTCsUNEmUnIcZ6aEA5rQVhEywG6w7HSW02XfOoBlQmjwulOFQAg66SvJblrTEX1YtJ3uG15T/BH1OfOQeuR8g/c0gdpT5fx2SKbs9EfHTKdM8A1GaJRHLVIwhcGyydZsbifAFVKl5EMKNU2Hryo+06BeTgqnxzYjThVySDikbtJPieco75lYfKAJOMEZBTjoITuWHXXZVhcUDIS2hpiXHV9Ku4u44bN5OYLDOkJo8w+xJSMbhBRHEdEs9JZUCkQrPMAvaHyLkxgkEHxiNkx/x2YB0mGsQ8EUWj/stW5YLhtS5SMu+/YBbNPDCkGTUybN8krRLBGPlZkVOA0j+a1+rkyQKWGaPHPLZOkJhioQYnVZ2hS3zVxMtgC46KuRwbJNd9nV2PHgb36F194ecf/Yeu2vAFe5nm/bRBFrnY4BauE8ERmZRFUn0k8hbftiVYSKMEme2dJCJSCGYAlNqh87bXOPdUkGy24P6d1ll21MBqqx48Fvv8ZHH8HZFY7j/uAq1xMJUFqCSUlJPmNbIiNsmwuMs/q9CMtsZsFO6SprzCS1Z7QL8xCQClEelpjTduDMsmWD8S1PT152BtvmIGvUeDA/yRn83u/x0/4qxoPHjx+PXY9pqX9bgMvh/Nz9kpP4pOe1/fYf3axUiMdHLlPpZCNjgtNFAhcHEDxTumNONhHrBduW+vOyY++70WWnPXj98eA4kOt/mj/5E05l9+O4o8ePx67HFqyC+qSSnyselqjZGaVK2TadbFLPWAQ4NBhHqDCCV7OTpo34AlSSylPtIdd2AJZlyzYQrDJ5lcWGNceD80CunPLGGzsfD+7wRb95NevJI5docQ3tgCyr5bGnyaPRlmwNsFELViOOx9loebGNq2moDOKpHLVP5al2cymWHbkfzGXL7kfRl44H9wZy33tvt+PB/Xnf93e+nh5ZlU18wCiRUa9m7kib9LYuOk+hudQNbxwm0AQqbfloimaB2lM5fChex+ylMwuTbfmXQtmWlenZljbdXTLuOxjI/fDDHY4Hjx8/Hrse0zXfPFxbUN1kKqSCCSk50m0Ajtx3ub9XHBKHXESb8iO6E+qGytF4nO0OG3SXzbJlhxBnKtKyl0NwybjvYCD30aMdjgePHz8eu56SVTBbgxJMliQ3Oauwg0QHxXE2Ez/EIReLdQj42Gzb4CLS0YJD9xUx7bsi0vJi5mUbW1QzL0h0PFk17rtiIPfJk52MB48fPx67npJJwyrBa2RCCQRTbGZSPCxTPOiND4G2pYyOQ4h4jINIJh5wFU1NFZt+IsZ59LSnDqBjZ2awbOku+yInunLcd8VA7rNnOxkPHj9+PGY9B0MWJJNozOJmlglvDMXDEozdhQWbgs/U6oBanGzLrdSNNnZFjOkmbi5bNt1lX7JLLhn3vXAg9/h4y/Hg8ePHI9dzQMEkWCgdRfYykYKnkP7D4rIujsujaKPBsB54vE2TS00ccvFY/Tth7JXeq1hz+qgVy04sAJawTsvOknHfCwdyT062HA8eP348Zj0vdoXF4pilKa2BROed+9fyw9rWRXeTFXESMOanvDZfJuJaSXouQdMdDJZtekZcLLvEeK04d8m474UDuaenW44Hjx8/Xns9YYqZpszGWB3AN/4VHw+k7WSFtJ3Qicuqb/NlVmgXWsxh570xg2UwxUw3WfO6B5nOuO8aA7lnZxuPB48fPx6znm1i4bsfcbaptF3zNT78eFPtwi1OaCNOqp1x3zUGcs/PN++AGD1+fMXrSVm2baTtPhPahbPhA71wIHd2bXzRa69nG+3CraTtPivahV/55tXWg8fyRY/9AdsY8VbSdp8V7cKrrgdfM//z6ILQFtJ2nxHtwmuoB4/kf74+gLeRtvvMaBdeSz34+vifx0YG20jbfTa0C6+tHrwe//NmOG0L8EbSdp8R7cLrrQe/996O+ai3ujQOskpTNULa7jOjXXj99eCd8lHvoFiwsbTdZ0a78PrrwTvlo966pLuRtB2fFe3Cm6oHP9kNH/W2FryxtN1nTLvwRurBO+Kj3pWXHidtx2dFu/Bm68Fb81HvykuPlrb7LGkX3mw9eGs+6h1Y8MbSdjegXcguQLjmevDpTQLMxtJ2N6NdyBZu9AbrwVvwUW+LbteULUpCdqm0HTelXbhNPe8G68Gb8lFvVfYfSNuxvrTdTWoXbozAzdaDZzfkorOj1oxVxlIMlpSIlpLrt8D4hrQL17z+c3h6hU/wv4Q/utps4+bm+6P/hIcf0JwQ5oQGPBL0eKPTYEXTW+eL/2DKn73J9BTXYANG57hz1cEMviVf/4tf5b/6C5pTQkMIWoAq7hTpOJjtAM4pxKu5vg5vXeUrtI09/Mo/5H+4z+Mp5xULh7cEm2QbRP2tFIKR7WM3fPf/jZ3SWCqLM2l4NxID5zB72HQXv3jj/8mLR5xXNA5v8EbFQEz7PpRfl1+MB/hlAN65qgDn3wTgH13hK7T59bmP+NIx1SHHU84nLOITt3iVz8mNO+lPrjGAnBFqmioNn1mTyk1ta47R6d4MrX7tjrnjYUpdUbv2rVr6YpVfsGG58AG8Ah9eyUN8CX4WfgV+G8LVWPDGb+Zd4cU584CtqSbMKxauxTg+dyn/LkVgA+IR8KHtejeFKRtTmLLpxN6mYVLjYxwXf5x2VofiZcp/lwKk4wGOpYDnoIZPdg/AAbwMfx0+ge9dgZvYjuqKe4HnGnykYo5TvJbG0Vj12JagRhwKa44H95ShkZa5RyLGGdfYvG7aw1TsF6iapPAS29mNS3NmsTQZCmgTzFwgL3upCTgtBTRwvGMAKrgLn4evwin8+afJRcff+8izUGUM63GOOuAs3tJkw7J4kyoNreqrpO6cYLQeFUd7TTpr5YOTLc9RUUogUOVJQ1GYJaFLAW0oTmKyYS46ZooP4S4EON3xQ5zC8/CX4CnM4c1PE8ApexpoYuzqlP3d4S3OJP8ZDK7cKWNaTlqmgDiiHwl1YsE41w1zT4iRTm3DBqxvOUsbMKKDa/EHxagtnta072ejc3DOIh5ojvh8l3tk1JF/AV6FU6jh3U8HwEazLgdCLYSQ+MYiAI2ltomkzttUb0gGHdSUUgsIYjTzLG3mObX4FBRaYtpDVNZrih9TgTeYOBxsEnN1gOCTM8Bsw/ieMc75w9kuAT6A+/AiHGvN/+Gn4KRkiuzpNNDYhDGFndWRpE6SVfm8U5bxnSgVV2jrg6JCKmneqey8VMFgq2+AM/i4L4RUbfSi27lNXZ7R7W9RTcq/q9fk4Xw3AMQd4I5ifAZz8FcVtm9SAom/dyN4lczJQW/kC42ZrHgcCoIf1oVMKkVItmMBi9cOeNHGLqOZk+QqQmrbc5YmYgxELUUN35z2iohstgfLIFmcMV7s4CFmI74L9+EFmGsi+tGnAOD4Yk9gIpo01Y4cA43BWGygMdr4YZekG3OBIUXXNukvJS8tqa06e+lSDCtnqqMFu6hWHXCF+WaYt64m9QBmNxi7Ioy7D+fa1yHw+FMAcPt7SysFLtoG4PXAk7JOA3aAxBRqUiAdU9Yp5lK3HLSRFtOim0sa8euEt08xvKjYjzeJ2GU7YawexrnKI9tmobInjFXCewpwriY9+RR4aaezFhMhGCppKwom0ChrgFlKzyPKkGlTW1YQrE9HJqu8hKGgMc6hVi5QRq0PZxNfrYNgE64utmRv6KKHRpxf6VDUaOvNP5jCEx5q185My/7RKz69UQu2im5k4/eownpxZxNLwiZ1AZTO2ZjWjkU9uaB2HFn6Q3u0JcsSx/qV9hTEApRzeBLDJQXxYmTnq7bdLa3+uqFrxLJ5w1TehnNHx5ECvCh2g2c3hHH5YsfdaSKddztfjQ6imKFGSyFwlLzxEGPp6r5IevVjk1AMx3wMqi1NxDVjLBiPs9tbsCkIY5we5/ML22zrCScFxnNtzsr9Wcc3CnD+pYO+4VXXiDE0oc/vQQ/fDK3oPESJMYXNmJa/DuloJZkcTpcYE8lIH8Dz8DJMiynNC86Mb2lNaaqP/+L7f2fcE/yP7/Lde8xfgSOdMxvOixZf/9p3+M4hT1+F+zApxg9XfUvYjc8qX2lfOOpK2gNRtB4flpFu9FTKCp2XJRgXnX6olp1zyYjTKJSkGmLE2NjUr1bxFM4AeAAHBUFIeSLqXR+NvH/M9fOnfHzOD2vCSyQJKzfgsCh+yi/Mmc35F2fUrw7miW33W9hBD1vpuUojFphIyvg7aTeoymDkIkeW3XLHmguMzbIAJejN6B5MDrhipE2y6SoFRO/AK/AcHHZHNIfiWrEe/C6cr3f/yOvrQKB+zMM55/GQdLDsR+ifr5Fiuu+/y+M78LzOE5dsNuXC3PYvYWd8NXvphLSkJIasrlD2/HOqQ+RjcRdjKTGWYhhVUm4yxlyiGPuMsZR7sMCHUBeTuNWA7if+ifXgc/hovftHXs/DV+Fvwe+f8shzMiMcweFgBly3//vwJfg5AN4450fn1Hd1Rm1aBLu22Dy3y3H2+OqMemkbGZ4jozcDjJf6596xOLpC0eMTHbKnxLxH27uZ/bMTGs2jOaMOY4m87CfQwF0dw53oa1k80JRuz/XgS+8fX3N9Af4qPIMfzKgCp4H5TDGe9GGeFPzSsZz80SlPTxXjgwJmC45njzgt2vbQ4b4OAdUK4/vWhO8d8v6EE8fMUsfakXbPpFJeLs2ubM/qdm/la3WP91uWhxXHjoWhyRUq2iJ/+5mA73zwIIo+LoZ/SgvIRjAd1IMvvn98PfgOvAJfhhm8scAKVWDuaRaK8aQ9f7vuPDH6Bj47ZXau7rqYJ66mTDwEDU6lLbCjCK0qTXyl5mnDoeNRxanj3FJbaksTk0faXxHxLrssgPkWB9LnA/MFleXcJozzjwsUvUG0X/QCve51qkMDXp9mtcyOy3rwBfdvVJK7D6/ACSzg3RoruIq5UDeESfEmVclDxnniU82vxMLtceD0hGZWzBNPMM/jSPne2OVatiTKUpY5vY7gc0LdUAWeWM5tH+O2I66AOWw9xT2BuyRVLGdoDHUsVRXOo/c+ZdRXvFfnxWyIV4upFLCl9eAL7h8Zv0QH8Ry8pA2cHzQpGesctVA37ZtklBTgHjyvdSeKY/RZw/kJMk0Y25cSNRWSigQtlULPTw+kzuJPeYEkXjQRpoGZobYsLF79pyd1dMRHInbgFTZqNLhDqiIsTNpoex2WLcy0/X6rHcdMMQvFSd5dWA++4P7xv89deACnmr36uGlL69bRCL6BSZsS6c0TU2TKK5gtWCzgAOOwQcurqk9j8whvziZSMLcq5hbuwBEsYjopUBkqw1yYBGpLA97SRElEmx5MCInBY5vgLk94iKqSWmhIGmkJ4Bi9m4L645J68LyY4wsFYBfUg5feP/6gWWm58IEmKQM89hq7KsZNaKtP5TxxrUZZVkNmMJtjbKrGxLNEbHPJxhqy7lAmbC32ZqeF6lTaknRWcYaFpfLUBh/rwaQycCCJmW15Kstv6jRHyJFry2C1ahkkIW0LO75s61+owxK1y3XqweX9m5YLM2DPFeOjn/iiqCKJ+yKXF8t5Yl/kNsqaSCryxPq5xWTFIaP8KSW0RYxqupaUf0RcTNSSdJZGcKYdYA6kdtrtmyBckfKXwqk0pHpUHlwWaffjNRBYFPUDWa8e3Lt/o0R0CdisKDM89cX0pvRHEfM8ca4t0s2Xx4kgo91MPQJ/0c9MQYq0co8MBh7bz1fio0UUHLR4aAIOvOmoYO6kwlEVODSSTliWtOtH6sPkrtctF9ZtJ9GIerBskvhdVS5cFNv9s1BU0AbdUgdK4FG+dRnjFmDTzniRMdZO1QhzMK355vigbdkpz9P6qjUGE5J2qAcXmwJ20cZUiAD0z+pGMx6xkzJkmEf40Hr4qZfVg2XzF9YOyoV5BjzVkUJngKf8lgNYwKECEHrCNDrWZzMlflS3yBhr/InyoUgBc/lKT4pxVrrC6g1YwcceK3BmNxZcAtz3j5EIpqguh9H6wc011YN75cKDLpFDxuwkrPQmUwW4KTbj9mZTwBwLq4aQMUZbHm1rylJ46dzR0dua2n3RYCWZsiHROeywyJGR7mXKlpryyCiouY56sFkBWEnkEB/raeh/Sw4162KeuAxMQpEkzy5alMY5wamMsWKKrtW2WpEWNnReZWONKWjrdsKZarpFjqCslq773PLmEhM448Pc3+FKr1+94vv/rfw4tEcu+lKTBe4kZSdijBrykwv9vbCMPcLQTygBjzVckSLPRVGslqdunwJ4oegtFOYb4SwxNgWLCmD7T9kVjTv5YDgpo0XBmN34Z/rEHp0sgyz7lngsrm4lvMm2Mr1zNOJYJ5cuxuQxwMGJq/TP5emlb8fsQBZviK4t8hFL+zbhtlpwaRSxQRWfeETjuauPsdGxsBVdO7nmP4xvzSoT29pRl7kGqz+k26B3Oy0YNV+SXbbQas1ctC/GarskRdFpKczVAF1ZXnLcpaMuzVe6lZ2g/1ndcvOVgRG3sdUAY1bKD6achijMPdMxV4muKVorSpiDHituH7rSTs7n/4y5DhRXo4FVBN4vO/zbAcxhENzGbHCzU/98Mcx5e7a31kWjw9FCe/zNeYyQjZsWb1uc7U33pN4Mji6hCLhivqfa9Ss6xLg031AgfesA/l99m9fgvnaF9JoE6bYKmkGNK3aPbHB96w3+DnxFm4hs0drLsk7U8kf/N/CvwQNtllna0rjq61sH8L80HAuvwH1tvBy2ChqWSCaYTaGN19sTvlfzFD6n+iKTbvtayfrfe9ueWh6GJFoxLdr7V72a5ZpvHcCPDzma0wTO4EgbLyedxstO81n57LYBOBzyfsOhUKsW1J1BB5vr/tz8RyqOFylQP9Tvst2JALsC5lsH8PyQ40DV4ANzYa4dedNiKNR1s+x2wwbR7q4/4cTxqEk4LWDebfisuo36JXLiWFjOtLrlNWh3K1rRS4xvHcDNlFnNmWBBAl5SWaL3oPOfnvbr5pdjVnEaeBJSYjuLEkyLLsWhKccadmOphZkOPgVdalj2QpSmfOsADhMWE2ZBu4+EEJI4wKTAuCoC4xwQbWXBltpxbjkXJtKxxabo9e7tyhlgb6gNlSbUpMh+l/FaqzVwewGu8BW1Zx7pTpQDJUjb8tsUTW6+GDXbMn3mLbXlXJiGdggxFAoUrtPS3wE4Nk02UZG2OOzlk7fRs7i95QCLo3E0jtrjnM7SR3uS1p4qtS2nJ5OwtQVHgOvArLBFijZUV9QtSl8dAY5d0E0hM0w3HS2DpIeB6m/A1+HfhJcGUq4sOxH+x3f5+VO+Ds9rYNI7zPXOYWPrtf8bYMx6fuOAX5jzNR0PdsuON+X1f7EERxMJJoU6GkTEWBvVolVlb5lh3tKCg6Wx1IbaMDdJ+9sUCc5KC46hKGCk3IVOS4TCqdBNfUs7Kd4iXf2RjnT/LLysJy3XDcHLh/vde3x8DoGvwgsa67vBk91G5Pe/HbOe7xwym0NXbtiuuDkGO2IJDh9oQvJ4cY4vdoqLDuoH9Zl2F/ofsekn8lkuhIlhQcffUtSjytFyp++p6NiE7Rqx/lodgKVoceEp/CP4FfjrquZaTtj2AvH5K/ywpn7M34K/SsoYDAdIN448I1/0/wveW289T1/lX5xBzc8N5IaHr0XMOQdHsIkDuJFifj20pBm5jzwUv9e2FhwRsvhAbalCIuIw3bhJihY3p6nTFFIZgiSYjfTf3aXuOjmeGn4bPoGvwl+CFzTRczBIuHBEeImHc37/lGfwZR0cXzVDOvaKfNHvwe+suZ771K/y/XcBlsoN996JpBhoE2toYxOznNEOS5TJc6Id5GEXLjrWo+LEWGNpPDU4WAwsIRROu+1vM+0oW37z/MBN9kqHnSArwPfgFJ7Cq/Ai3Ie7g7ncmI09v8sjzw9mzOAEXoIHxURueaAce5V80f/DOuuZwHM8vsMb5wBzOFWM7wymTXPAEvm4vcFpZ2ut0VZRjkiP2MlmLd6DIpbGSiHOjdnUHN90hRYmhTnmvhzp1iKDNj+b7t5hi79lWGwQ+HN9RsfFMy0FXbEwhfuczKgCbyxYwBmcFhhvo/7a44v+i3XWcwDP86PzpGQYdWh7csP5dBvZ1jNzdxC8pBGuxqSW5vw40nBpj5JhMwvOzN0RWqERHMr4Lv1kWX84xLR830G3j6yqZ1a8UstTlW+qJPOZ+sZ7xZPKTJLhiNOAFd6tk+jrTH31ncLOxid8+nzRb128HhUcru/y0Wn6iT254YPC6FtVSIMoW2sk727AhvTtrWKZTvgsmckfXYZWeNRXx/3YQ2OUxLDrbHtN11IwrgXT6c8dATDwLniYwxzO4RzuQqTKSC5gAofMZ1QBK3zQ4JWobFbcvJm87FK+6JXrKahLn54m3p+McXzzYtP8VF/QpJuh1OwieElEoI1pRxPS09FBrkq2tWCU59+HdhNtTIqKm8EBrw2RTOEDpG3IKo2Y7mFdLm3ZeVjYwVw11o/oznceMve4CgMfNym/utA/d/ILMR7gpXzRy9eDsgLcgbs8O2Va1L0zzIdwGGemTBuwROHeoMShkUc7P+ISY3KH5ZZeWqO8mFTxQYeXTNuzvvK5FGPdQfuu00DwYFY9dyhctEt+OJDdnucfpmyhzUJzfsJjr29l8S0bXBfwRS9ZT26tmMIdZucch5ZboMz3Nio3nIOsYHCGoDT4kUA9MiXEp9Xsui1S8th/kbWIrMBxDGLodWUQIWcvnXy+9M23xPiSMOiRPqM+YMXkUN3gXFrZJwXGzUaMpJfyRS9ZT0lPe8TpScuRlbMHeUmlaKDoNuy62iWNTWNFYjoxFzuJs8oR+RhRx7O4SVNSXpa0ZJQ0K1LAHDQ+D9IepkMXpcsq5EVCvClBUIzDhDoyKwDw1Lc59GbTeORivugw1IcuaEOaGWdNm+Ps5fQ7/tm0DjMegq3yM3vb5j12qUId5UZD2oxDSEWOZMSqFl/W+5oynWDa/aI04tJRQ2eTXusg86SQVu/nwSYwpW6wLjlqIzwLuxGIvoAvul0PS+ZNz0/akp/pniO/8JDnGyaCkzbhl6YcqmK/69prxPqtpx2+Km9al9sjL+rwMgHw4jE/C8/HQ3m1vBuL1fldbzd8mOueVJ92syqdEY4KJjSCde3mcRw2TA6szxedn+zwhZMps0XrqEsiUjnC1hw0TELC2Ek7uAAdzcheXv1BYLagspxpzSAoZZUsIzIq35MnFQ9DOrlNB30jq3L4pkhccKUAA8/ocvN1Rzx9QyOtERs4CVsJRK/DF71kPYrxYsGsm6RMh4cps5g1DOmM54Ly1ii0Hd3Y/BMk8VWFgBVmhqrkJCPBHAolwZaWzLR9Vb7bcWdX9NyUYE+uB2BKfuaeBUcjDljbYVY4DdtsVWvzRZdWnyUzDpjNl1Du3aloAjVJTNDpcIOVVhrHFF66lLfJL1zJr9PQ2nFJSBaKoDe+sAvLufZVHVzYh7W0h/c6AAZ+7Tvj6q9j68G/cTCS/3n1vLKHZwNi+P+pS0WkZNMBMUl+LDLuiE4omZy71r3UFMwNJV+VJ/GC5ixVUkBStsT4gGKh0Gm4Oy3qvq7Lbmq24nPdDuDR9deR11XzP4vFu3TYzfnIyiSVmgizUYGqkIXNdKTY9pgb9D2Ix5t0+NHkVzCdU03suWkkVZAoCONCn0T35gAeW38de43mf97sMOpSvj4aa1KYUm58USI7Wxxes03bAZdRzk6UtbzMaCQ6IxO0dy7X+XsjoD16hpsBeGz9dfzHj+R/Hp8nCxZRqkEDTaCKCSywjiaoMJ1TITE9eg7Jqnq8HL6gDwiZb0u0V0Rr/rmvqjxKuaLCX7ZWXTvAY+uvm3z8CP7nzVpngqrJpZKwWnCUjIviYVlirlGOzPLI3SMVyp/elvBUjjDkNhrtufFFErQ8pmdSlbK16toBHlt/HV8uHMX/vEGALkV3RJREiSlopxwdMXOZPLZ+ix+kAHpMKIk8UtE1ygtquttwxNhphrIZ1IBzjGF3IIGxGcBj6q8bHJBG8T9vdsoWrTFEuebEZuVxhhClH6P5Zo89OG9fwHNjtNQTpD0TG9PJLEYqvEY6Rlxy+ZZGfL0Aj62/bnQCXp//eeM4KzfQVJbgMQbUjlMFIm6TpcfWlZje7NBSV6IsEVmumWIbjiloUzQX9OzYdo8L1wjw2PrrpimONfmfNyzKklrgnEkSzT5QWYQW40YShyzqsRmMXbvVxKtGuYyMKaU1ugenLDm5Ily4iT14fP11Mx+xJv+zZ3MvnfdFqxU3a1W/FTB4m3Qfsyc1XUcdVhDeUDZXSFHHLQj/Y5jtC7ZqM0CXGwB4bP11i3LhOvzPGygYtiUBiwQV/4wFO0majijGsafHyRLu0yG6q35cL1rOpVxr2s5cM2jJYMCdc10Aj6q/blRpWJ//+dmm5psMl0KA2+AFRx9jMe2WbC4jQxnikd4DU8TwUjRVacgdlhmr3bpddzuJ9zXqr2xnxJfzP29RexdtjDVZqzkqa6PyvcojGrfkXiJ8SEtml/nYskicv0ivlxbqjemwUjMw5evdg8fUX9nOiC/lf94Q2i7MURk9nW1MSj5j8eAyV6y5CN2S6qbnw3vdA1Iwq+XOSCl663udN3IzLnrt+us25cI1+Z83SXQUldqQq0b5XOT17bGpLd6ssN1VMPf8c+jG8L3NeCnMdF+Ra3fRa9dft39/LuZ/3vwHoHrqGmQFafmiQw6eyzMxS05K4bL9uA+SKUQzCnSDkqOGokXyJvbgJ/BHI+qvY69//4rl20NsmK2ou2dTsyIALv/91/8n3P2Aao71WFGi8KKv1fRC5+J67Q/507/E/SOshqN5TsmYIjVt+kcjAx98iz/4SaojbIV1rexE7/C29HcYD/DX4a0rBOF5VTu7omsb11L/AWcVlcVZHSsqGuXLLp9ha8I//w3Mv+T4Ew7nTBsmgapoCrNFObIcN4pf/Ob/mrvHTGqqgAupL8qWjWPS9m/31jAe4DjA+4+uCoQoT/zOzlrNd3qd4SdphFxsUvYwGWbTWtISc3wNOWH+kHBMfc6kpmpwPgHWwqaSUG2ZWWheYOGQGaHB+eQ/kn6b3pOgLV+ODSn94wDvr8Bvb70/LLuiPPEr8OGVWfDmr45PZyccEmsVXZGe1pRNX9SU5+AVQkNTIVPCHF/jGmyDC9j4R9LfWcQvfiETmgMMUCMN1uNCakkweZsowdYobiMSlnKA93u7NzTXlSfe+SVbfnPQXmg9LpYAQxpwEtONyEyaueWM4FPjjyjG3uOaFmBTWDNgBXGEiQpsaWhnAqIijB07Dlsy3fUGeP989xbWkyf+FF2SNEtT1E0f4DYYVlxFlbaSMPIRMk/3iMU5pME2SIWJvjckciebkQuIRRyhUvkHg/iUljG5kzVog5hV7vIlCuBrmlhvgPfNHQM8lCf+FEGsYbMIBC0qC9a0uuy2wLXVbLBaP5kjHokCRxapkQyzI4QEcwgYHRZBp+XEFTqXFuNVzMtjXLJgX4gAid24Hjwc4N3dtVSe+NNiwTrzH4WVUOlDobUqr1FuAgYllc8pmzoVrELRHSIW8ViPxNy4xwjBpyR55I6J220qQTZYR4guvUICJiSpr9gFFle4RcF/OMB7BRiX8sSfhpNSO3lvEZCQfLUVTKT78Ek1LRLhWN+yLyTnp8qWUZ46b6vxdRGXfHVqx3eI75YaLa4iNNiK4NOW7wPW6lhbSOF9/M9qw8e/aoB3d156qTzxp8pXx5BKAsYSTOIIiPkp68GmTq7sZtvyzBQaRLNxIZ+paozHWoLFeExIhRBrWitHCAHrCF7/thhD8JhYz84wg93QRV88wLuLY8zF8sQ36qF1J455bOlgnELfshKVxYOXKVuKx0jaj22sczTQqPqtV/XDgpswmGTWWMSDw3ssyUunLLrVPGjYRsH5ggHeHSWiV8kT33ycFSfMgkoOK8apCye0J6VW6GOYvffgU9RWsukEi2kUV2nl4dOYUzRik9p7bcA4ggdJ53LxKcEe17B1R8eqAd7dOepV8sTXf5lhejoL85hUdhDdknPtKHFhljOT+bdq0hxbm35p2nc8+Ja1Iw+tJykgp0EWuAAZYwMVwac5KzYMslhvgHdHRrxKnvhTYcfKsxTxtTETkjHO7rr3zjoV25lAQHrqpV7bTiy2aXMmUhTBnKS91jhtR3GEoF0oLnWhWNnYgtcc4N0FxlcgT7yz3TgNIKkscx9jtV1ZKpWW+Ub1tc1eOv5ucdgpx+FJy9pgbLE7xDyXb/f+hLHVGeitHOi6A7ybo3sF8sS7w7cgdk0nJaOn3hLj3uyD0Zp5pazFIUXUpuTTU18d1EPkDoX8SkmWTnVIozEdbTcZjoqxhNHf1JrSS/AcvHjZ/SMHhL/7i5z+POsTUh/8BvNfYMTA8n+yU/MlTZxSJDRStqvEuLQKWwDctMTQogUDyQRoTQG5Kc6oQRE1yV1jCA7ri7jdZyK0sYTRjCR0Hnnd+y7nHxNgTULqw+8wj0mQKxpYvhjm9uSUxg+TTy7s2GtLUGcywhXSKZN275GsqlclX90J6bRI1aouxmgL7Q0Nen5ziM80SqMIo8cSOo+8XplT/5DHNWsSUr/6lLN/QQ3rDyzLruEW5enpf7KqZoShEduuSFOV7DLX7Ye+GmXb6/hnNNqKsVXuMDFpb9Y9eH3C6NGEzuOuI3gpMH/I6e+zDiH1fXi15t3vA1czsLws0TGEtmPEJdiiFPwlwKbgLHAFk4P6ZyPdymYYHGE0dutsChQBl2JcBFlrEkY/N5bQeXQ18gjunuMfMfsBlxJSx3niO485fwO4fGD5T/+3fPQqkneWVdwnw/3bMPkW9Wbqg+iC765Zk+xcT98ibKZc2EdgHcLoF8cSOo/Oc8fS+OyEULF4g4sJqXVcmfMfsc7A8v1/yfGXmL9I6Fn5pRwZhsPv0TxFNlAfZCvG+Oohi82UC5f/2IsJo0cTOm9YrDoKhFPEUr/LBYTUNht9zelHXDqwfPCIw4owp3mOcIQcLttWXFe3VZ/j5H3cIc0G6oPbCR+6Y2xF2EC5cGUm6wKC5tGEzhsWqw5hNidUiKX5gFWE1GXh4/Qplw4sVzOmx9QxU78g3EF6wnZlEN4FzJ1QPSLEZz1KfXC7vd8ssGdIbNUYpVx4UapyFUHzJoTOo1McSkeNn1M5MDQfs4qQuhhX5vQZFw8suwWTcyYTgioISk2YdmkhehG4PkE7w51inyAGGaU+uCXADabGzJR1fn3lwkty0asIo8cROm9Vy1g0yDxxtPvHDAmpu+PKnM8Ix1wwsGw91YJqhteaWgjYBmmQiebmSpwKKzE19hx7jkzSWOm66oPbzZ8Yj6kxVSpYjVAuvLzYMCRo3oTQecOOjjgi3NQ4l9K5/hOGhNTdcWVOTrlgYNkEXINbpCkBRyqhp+LdRB3g0OU6rMfW2HPCFFMV9nSp+uB2woepdbLBuJQyaw/ZFysXrlXwHxI0b0LovEkiOpXGA1Ijagf+KUNC6rKNa9bQnLFqYNkEnMc1uJrg2u64ELPBHpkgWbmwKpJoDhMwNbbGzAp7Yg31wS2T5rGtzit59PrKhesWG550CZpHEzpv2NGRaxlNjbMqpmEIzygJqQfjypycs2pg2cS2RY9r8HUqkqdEgKTWtWTKoRvOBPDYBltja2SO0RGjy9UHtxwRjA11ujbKF+ti5cIR9eCnxUg6owidtyoU5tK4NLji5Q3HCtiyF2IqLGYsHViOXTXOYxucDqG0HyttqYAKqYo3KTY1ekyDXRAm2AWh9JmsVh/ccg9WJ2E8YjG201sPq5ULxxX8n3XLXuMInbft2mk80rRGjCGctJ8/GFdmEQ9Ug4FlE1ll1Y7jtiraqm5Fe04VV8lvSVBL8hiPrfFVd8+7QH3Qbu2ipTVi8cvSGivc9cj8yvH11YMHdNSERtuOslM97feYFOPKzGcsI4zW0YGAbTAOaxCnxdfiYUmVWslxiIblCeAYr9VYR1gM7GmoPrilunSxxeT3DN/2eBQ9H11+nk1adn6VK71+5+Jfct4/el10/7KBZfNryUunWSCPxPECk1rdOv1WVSrQmpC+Tl46YD3ikQYcpunSQgzVB2VHFhxHVGKDgMEY5GLlQnP7FMDzw7IacAWnO6sBr12u+XanW2AO0wQ8pknnFhsL7KYIqhkEPmEXFkwaN5KQphbkUmG72wgw7WSm9RiL9QT925hkjiVIIhphFS9HKI6/8QAjlpXqg9W2C0apyaVDwKQwrwLY3j6ADR13ZyUNByQXHQu6RY09Hu6zMqXRaNZGS/KEJs0cJEe9VH1QdvBSJv9h09eiRmy0V2uJcqHcShcdvbSNg5fxkenkVprXM9rDVnX24/y9MVtncvbKY706anNl3ASll9a43UiacVquXGhvq4s2FP62NGKfQLIQYu9q1WmdMfmUrDGt8eDS0cXozH/fjmUH6Jruvm50hBDSaEU/2Ru2LEN/dl006TSc/g7tfJERxGMsgDUEr104pfWH9lQaN+M4KWQjwZbVc2rZVNHsyHal23wZtIs2JJqtIc/WLXXRFCpJkfE9jvWlfFbsNQ9pP5ZBS0zKh4R0aMFj1IjTcTnvi0Zz2rt7NdvQb2mgbju1plsH8MmbnEk7KbK0b+wC2iy3aX3szW8xeZvDwET6hWZYwqTXSSG+wMETKum0Dq/q+x62gt2ua2ppAo309TRk9TPazfV3qL9H8z7uhGqGqxNVg/FKx0HBl9OVUORn8Q8Jx9gFttGQUDr3tzcXX9xGgN0EpzN9mdZ3GATtPhL+CjxFDmkeEU6x56kqZRusLzALXVqkCN7zMEcqwjmywDQ6OhyUe0Xao1Qpyncrg6wKp9XfWDsaZplElvQ/b3sdweeghorwBDlHzgk1JmMc/wiERICVy2VJFdMjFuLQSp3S0W3+sngt2njwNgLssFGVQdJ0tu0KH4ky1LW4yrbkuaA6Iy9oz/qEMMXMMDWyIHhsAyFZc2peV9hc7kiKvfULxCl9iddfRK1f8kk9qvbdOoBtOg7ZkOZ5MsGrSHsokgLXUp9y88smniwWyuFSIRVmjplga3yD8Uij5QS1ZiM4U3Qw5QlSm2bXjFe6jzzBFtpg+/YBbLAWG7OPynNjlCw65fukGNdkJRf7yM1fOxVzbxOJVocFoYIaGwH22mIQkrvu1E2nGuebxIgW9U9TSiukPGU+Lt++c3DJPKhyhEEbXCQLUpae2exiKy6tMPe9mDRBFCEMTWrtwxN8qvuGnt6MoihKWS5NSyBhbH8StXoAz8PLOrRgLtOT/+4vcu+7vDLnqNvztOq7fmd8sMmY9Xzn1zj8Dq8+XVdu2Nv0IIySgEdQo3xVHps3Q5i3fLFsV4aiqzAiBhbgMDEd1uh8qZZ+lwhjkgokkOIv4xNJmyncdfUUzgB4oFMBtiu71Xumpz/P+cfUP+SlwFExwWW62r7b+LSPxqxn/gvMZ5z9C16t15UbNlq+jbGJtco7p8wbYlL4alSyfWdeuu0j7JA3JFNuVAwtst7F7FhWBbPFNKIUORndWtLraFLmMu7KFVDDOzqkeaiN33YAW/r76wR4XDN/yN1z7hejPau06EddkS/6XThfcz1fI/4K736fO48vlxt2PXJYFaeUkFS8U15XE3428xdtn2kc8GQlf1vkIaNRRnOMvLTWrZbElEHeLWi1o0dlKPAh1MVgbbVquPJ5+Cr8LU5/H/+I2QlHIU2ClXM9G8v7Rr7oc/hozfUUgsPnb3D+I+7WF8kNO92GY0SNvuxiE+2Bt8prVJTkzE64sfOstxuwfxUUoyk8VjcTlsqe2qITSFoSj6Epd4KsT6BZOWmtgE3hBfir8IzZDwgV4ZTZvD8VvPHERo8v+vL1DASHTz/i9OlKueHDjK5Rnx/JB1Vb1ioXdBra16dmt7dgik10yA/FwJSVY6XjA3oy4SqM2frqDPPSRMex9qs3XQtoWxMj7/Er8GWYsXgjaVz4OYumP2+9kbxvny/6kvWsEBw+fcb5bInc8APdhpOSs01tEqIkoiZjbAqKMruLbJYddHuHFRIyJcbdEdbl2sVLaySygunutBg96Y2/JjKRCdyHV+AEFtTvIpbKIXOamknYSiB6KV/0JetZITgcjjk5ZdaskBtWO86UF0ap6ozGXJk2WNiRUlCPFir66lzdm/SLSuK7EUdPz8f1z29Skq6F1fXg8+5UVR6bszncP4Tn4KUkkdJ8UFCY1zR1i8RmL/qQL3rlei4THG7OODlnKko4oI01kd3CaM08Ia18kC3GNoVaO9iDh+hWxSyTXFABXoau7Q6q9OxYg/OVEMw6jdbtSrJ9cBcewGmaZmg+bvkUnUUaGr+ZfnMH45Ivevl61hMcXsxYLFTu1hTm2zViCp7u0o5l+2PSUh9bDj6FgYypufBDhqK2+oXkiuHFHR3zfj+9PtA8oR0xnqX8qn+sx3bFODSbbF0X8EUvWQ8jBIcjo5bRmLOljDNtcqNtOe756h3l0VhKa9hDd2l1eqmsnh0MNMT/Cqnx6BInumhLT8luljzQ53RiJeA/0dxe5NK0o2fA1+GLXr6eNQWHNUOJssQaTRlGpLHKL9fD+IrQzTOMZS9fNQD4AnRNVxvTdjC+fJdcDDWQcyB00B0t9BDwTxXgaAfzDZ/DBXzRnfWMFRwuNqocOmX6OKNkY63h5n/fFcB28McVHqnXZVI27K0i4rDLNE9lDKV/rT+udVbD8dFFu2GGZ8mOt0kAXcoX3ZkIWVtw+MNf5NjR2FbivROHmhV1/pj2egv/fMGIOWTIWrV3Av8N9imV9IWml36H6cUjqEWNv9aNc+veb2sH46PRaHSuMBxvtW+twxctq0z+QsHhux8Q7rCY4Ct8lqsx7c6Sy0dl5T89rIeEuZKoVctIk1hNpfavER6yyH1Vvm3MbsUHy4ab4hWr/OZPcsRBphnaV65/ZcdYPNNwsjN/djlf9NqCw9U5ExCPcdhKxUgLSmfROpLp4WSUr8ojdwbncbvCf+a/YzRaEc6QOvXcGO256TXc5Lab9POvB+AWY7PigWYjzhifbovuunzRawsO24ZqQQAqguBtmpmPB7ysXJfyDDaV/aPGillgz1MdQg4u5MYaEtBNNHFjkRlSpd65lp4hd2AVPTfbV7FGpyIOfmNc/XVsPfg7vzaS/3nkvLL593ANLvMuRMGpQIhiF7kUEW9QDpAUbTWYBcbp4WpacHHY1aacqQyjGZS9HI3yCBT9kUZJhVOD+zUDvEH9ddR11fzPcTDQ5TlgB0KwqdXSavk9BC0pKp0WmcuowSw07VXmXC5guzSa4p0UvRw2lbDiYUx0ExJJRzWzi6Gm8cnEkfXXsdcG/M/jAJa0+bmCgdmQ9CYlNlSYZOKixmRsgiFxkrmW4l3KdFKv1DM8tk6WxPYJZhUUzcd8Kdtgrw/gkfXXDT7+avmfVak32qhtkg6NVdUS5wgkru1YzIkSduTW1FDwVWV3JQVJVuieTc0y4iDpFwc7/BvSalvKdQM8sv662cevz/+8sQVnjVAT0W2wLllw1JiMhJRxgDjCjLQsOzSFSgZqx7lAW1JW0e03yAD3asC+GD3NbQhbe+mN5GXH1F83KDOM4n/e5JIuH4NpdQARrFPBVptUNcjj4cVMcFSRTE2NpR1LEYbYMmfWpXgP9KejaPsLUhuvLCsVXznAG9dfx9SR1ud/3hZdCLHb1GMdPqRJgqDmm76mHbvOXDtiO2QPUcKo/TWkQ0i2JFXpBoo7vij1i1Lp3ADAo+qvG3V0rM//vFnnTE4hxd5Ka/Cor5YEdsLVJyKtDgVoHgtW11pWSjolPNMnrlrVj9Fv2Qn60twMwKPqr+N/wvr8z5tZcDsDrv06tkqyzESM85Ycv6XBWA2birlNCXrI6VbD2lx2L0vQO0QVTVVLH4SE67fgsfVXv8n7sz7/85Z7cMtbE6f088wSaR4kCkCm10s6pKbJhfqiUNGLq+0gLWC6eUAZFPnLjwqtKd8EwGvWX59t7iPW4X/eAN1svgRVSY990YZg06BD1ohLMtyFTI4pKTJsS9xREq9EOaPWiO2gpms7397x6nQJkbh+Fz2q/rqRROX6/M8bJrqlVW4l6JEptKeUFuMYUbtCQ7CIttpGc6MY93x1r1vgAnRXvY5cvwWPqb9uWQm+lP95QxdNMeWhOq1x0Db55C7GcUv2ZUuN6n8iKzsvOxibC//Yfs9Na8r2Rlz02vXXDT57FP/zJi66/EJSmsJKa8QxnoqW3VLQ+jZVUtJwJ8PNX1NQCwfNgdhhHD9on7PdRdrdGPF28rJr1F+3LBdeyv+8yYfLoMYet1vX4upNAjVvwOUWnlNXJXlkzk5Il6kqeoiL0C07qno+/CYBXq/+utlnsz7/Mzvy0tmI4zm4ag23PRN3t/CWryoUVJGm+5+K8RJ0V8Hc88/XHUX/HfiAq7t+BH+x6v8t438enWmdJwFA6ZINriLGKv/95f8lT9/FnyA1NMVEvQyaXuu+gz36f/DD73E4pwqpLcvm/o0Vle78n//+L/NPvoefp1pTJye6e4A/D082FERa5/opeH9zpvh13cNm19/4v/LDe5xMWTi8I0Ta0qKlK27AS/v3/r+/x/2GO9K2c7kVMonDpq7//jc5PKCxeNPpFVzaRr01wF8C4Pu76hXuX18H4LduTr79guuFD3n5BHfI+ZRFhY8w29TYhbbLi/bvBdqKE4fUgg1pBKnV3FEaCWOWyA+m3WpORZr/j+9TKJtW8yBTF2/ZEODI9/QavHkVdGFp/Pjn4Q+u5hXapsP5sOH+OXXA1LiKuqJxiMNbhTkbdJTCy4llEt6NnqRT4dhg1V3nbdrm6dYMecA1yTOL4PWTE9L5VzPFlLBCvlG58AhehnN4uHsAYinyJ+AZ/NkVvELbfOBUuOO5syBIEtiqHU1k9XeISX5bsimrkUUhnGDxourN8SgUsCZVtKyGbyGzHXdjOhsAvOAswSRyIBddRdEZWP6GZhNK/yjwew9ehBo+3jEADu7Ay2n8mDc+TS7awUHg0OMzR0LABhqLD4hJEh/BEGyBdGlSJoXYXtr+3HS4ijzVpgi0paWXtdruGTknXBz+11qT1Q2inxaTzQCO46P3lfLpyS4fou2PH/PupwZgCxNhGlj4IvUuWEsTkqMWm6i4xCSMc9N1RDQoCVcuGItJ/MRWefais+3synowi/dESgJjkilnWnBTGvRWmaw8oR15257t7CHmCf8HOn7cwI8+NQBXMBEmAa8PMRemrNCEhLGEhDQKcGZWS319BX9PFBEwGTbRBhLbDcaV3drFcDqk5kCTd2JF1Wp0HraqBx8U0wwBTnbpCadwBA/gTH/CDrcCs93LV8E0YlmmcyQRQnjBa8JESmGUfIjK/7fkaDJpmD2QptFNVJU1bbtIAjjWQizepOKptRjbzR9Kag6xZmMLLjHOtcLT3Tx9o/0EcTT1XN3E45u24AiwEypDJXihKjQxjLprEwcmRKclaDNZCVqr/V8mYWyFADbusiY5hvgFoU2vio49RgJLn5OsReRFN6tabeetiiy0V7KFHT3HyZLx491u95sn4K1QQSPKM9hNT0wMVvAWbzDSVdrKw4zRjZMyJIHkfq1VAVCDl/bUhNKlGq0zGr05+YAceXVPCttVk0oqjVwMPt+BBefx4yPtGVkUsqY3CHDPiCM5ngupUwCdbkpd8kbPrCWHhkmtIKLEetF2499eS1jZlIPGYnlcPXeM2KD9vLS0bW3ktYNqUllpKLn5ZrsxlIzxvDu5eHxzGLctkZLEY4PgSOg2IUVVcUONzUDBEpRaMoXNmUc0tFZrTZquiLyKxrSm3DvIW9Fil+AkhXu5PhEPx9mUNwqypDvZWdKlhIJQY7vn2OsnmBeOWnYZ0m1iwbbw1U60by5om47iHRV6fOgzjMf/DAZrlP40Z7syxpLK0lJ0gqaAK1c2KQKu7tabTXkLFz0sCftuwX++MyNeNn68k5Buq23YQhUh0SNTJa1ioQ0p4nUG2y0XilF1JqODqdImloPS4Bp111DEWT0jJjVv95uX9BBV7eB3bUWcu0acSVM23YZdd8R8UbQUxJ9wdu3oMuhdt929ME+mh6JXJ8di2RxbTi6TbrDquqV4aUKR2iwT6aZbyOwEXN3DUsWr8Hn4EhwNyHuXHh7/pdaUjtR7vnDh/d8c9xD/s5f501eQ1+CuDiCvGhk1AN/4Tf74RfxPwD3toLarR0zNtsnPzmS64KIRk861dMWCU8ArasG9T9H0ZBpsDGnjtAOM2+/LuIb2iIUGXNgl5ZmKD/Tw8TlaAuihaFP5yrw18v4x1898zIdP+DDAX1bM3GAMvPgRP/cJn3zCW013nrhHkrITyvYuwOUkcHuKlRSW5C6rzIdY4ppnF7J8aAJbQepgbJYBjCY9usGXDKQxq7RZfh9eg5d1UHMVATRaD/4BHK93/1iAgYZ/+jqPn8Dn4UExmWrpa3+ZOK6MvM3bjwfzxNWA2dhs8+51XHSPJiaAhGSpWevEs5xHLXcEGFXYiCONySH3fPWq93JIsBiSWvWyc3CAN+EcXoT7rCSANloPPoa31rt/5PUA/gp8Q/jDD3hyrjzlR8VkanfOvB1XPubt17vzxAfdSVbD1pzAnfgyF3ycadOTOTXhpEUoLC1HZyNGW3dtmjeXgr2r56JNmRwdNNWaQVBddd6rh4MhviEB9EFRD/7RGvePvCbwAL4Mx/D6M541hHO4D3e7g6PafdcZVw689z7NGTwo5om7A8sPhccT6qKcl9NJl9aM/9kX+e59Hh1yPqGuCCZxuITcsmNaJ5F7d0q6J3H48TO1/+M57085q2icdu2U+W36Ldllz9Agiv4YGljoEN908EzvDOrBF98/vtJwCC/BF2AG75xxEmjmMIcjxbjoaxqOK3/4hPOZzhMPBpYPG44CM0dTVm1LjLtUWWVz1Bcf8tEx0zs8O2A2YVHRxKYOiy/aOVoAaMu0i7ubu43njjmd4ibMHU1sIDHaQNKrZND/FZYdk54oCXetjq7E7IVl9eAL7t+oHnwXXtLx44czzoRFHBztYVwtH1d+NOMkupZ5MTM+gUmq90X+Bh9zjRlmaQ+m7YMqUL/veemcecAtOJ0yq1JnVlN27di2E0+Klp1tAJ4KRw1eMI7aJjsO3R8kPSI3fUFXnIOfdQe86sIIVtWDL7h//Ok6vj8vwDk08NEcI8zz7OhBy+WwalzZeZ4+0XniRfst9pAJqQHDGLzVQ2pheZnnv1OWhwO43/AgcvAEXEVVpa4db9sGvNK8wjaENHkfFQ4Ci5i7dqnQlPoLQrHXZDvO3BIXZbJOBrOaEbML6sFL798I4FhKihjHMsPjBUZYCMFr6nvaArxqXPn4lCa+cHfSa2cP27g3Z3ziYTRrcbQNGLQmGF3F3cBdzzzX7AILx0IB9rbwn9kx2G1FW3Inic+ZLIsVvKR8Zwfj0l1fkqo8LWY1M3IX14OX3r9RKTIO+d9XzAI8qRPGPn/4NC2n6o4rN8XJ82TOIvuVA8zLKUHRFgBCetlDZlqR1gLKjS39xoE7Bt8UvA6BxuEDjU3tFsEijgA+615tmZkXKqiEENrh41iLDDZNq4pKTWR3LZfnos81LOuNa15cD956vLMsJd1rqYp51gDUQqMYm2XsxnUhD2jg1DM7SeuJxxgrmpfISSXVIJIS5qJJSvJPEQ49DQTVIbYWJ9QWa/E2+c/oPK1drmC7WSfJRNKBO5Yjvcp7Gc3dmmI/Xh1kDTEuiSnWqQf37h+fTMhGnDf6dsS8SQfQWlqqwXXGlc/PEZ/SC5mtzIV0nAshlQdM/LvUtYutrEZ/Y+EAFtq1k28zQhOwLr1AIeANzhF8t9qzTdZf2qRKO6MWE9ohBYwibbOmrFtNmg3mcS+tB28xv2uKd/agYCvOP+GkSc+0lr7RXzyufL7QbkUpjLjEWFLqOIkAGu2B0tNlO9Eau2W1qcOUvVRgKzypKIQZ5KI3q0MLzqTNRYqiZOqmtqloIRlmkBHVpHmRYV6/HixbO6UC47KOFJnoMrVyr7wYz+SlW6GUaghYbY1I6kkxA2W1fSJokUdSh2LQ1GAimRGm0MT+uu57H5l7QgOWxERpO9moLRPgTtquWCfFlGlIjQaRly9odmzMOWY+IBO5tB4sW/0+VWGUh32qYk79EidWKrjWuiLpiVNGFWFRJVktyeXWmbgBBzVl8anPuXyNJlBJOlKLTgAbi/EYHVHxWiDaVR06GnHQNpJcWcK2jJtiCfG2sEHLzuI66sGrMK47nPIInPnu799935aOK2cvmvubrE38ZzZjrELCmXM2hM7UcpXD2oC3+ECVp7xtIuxptJ0jUr3sBmBS47TVxlvJ1Sqb/E0uLdvLj0lLr29ypdd/eMX3f6lrxGlKwKQxEGvw0qHbkbwrF3uHKwVENbIV2wZ13kNEF6zD+x24aLNMfDTCbDPnEikZFyTNttxWBXDaBuM8KtI2rmaMdUY7cXcUPstqTGvBGSrFWIpNMfbdea990bvAOC1YX0qbc6smDS1mPxSJoW4fwEXvjMmhlijDRq6qale6aJEuFGoppYDoBELQzLBuh/mZNx7jkinv0EtnUp50lO9hbNK57lZaMAWuWR5Yo9/kYwcYI0t4gWM47Umnl3YmpeBPqSyNp3K7s2DSAS/39KRuEN2bS4xvowV3dFRMx/VFcp2Yp8w2nTO9hCXtHG1kF1L4KlrJr2wKfyq77R7MKpFKzWlY9UkhYxyHWW6nBWPaudvEAl3CGcNpSXPZ6R9BbBtIl6cHL3gIBi+42CYXqCx1gfGWe7Ap0h3luyXdt1MKy4YUT9xSF01G16YEdWsouW9mgDHd3veyA97H+Ya47ZmEbqMY72oPztCGvK0onL44AvgC49saZKkWRz4veWljE1FHjbRJaWv6ZKKtl875h4CziFCZhG5rx7tefsl0aRT1bMHZjm8dwL/6u7wCRysaQblQoG5yAQN5zpatMNY/+yf8z+GLcH/Qn0iX2W2oEfXP4GvwQHuIL9AYGnaO3zqAX6946nkgqZNnUhx43DIdQtMFeOPrgy/y3Yd85HlJWwjLFkU3kFwq28xPnuPhMWeS+tDLV9Otllq7pQCf3uXJDN9wFDiUTgefHaiYbdfi3b3u8+iY6TnzhgehI1LTe8lcd7s1wJSzKbahCRxKKztTLXstGAiu3a6rPuQs5pk9TWAan5f0BZmGf7Ylxzzk/A7PAs4QPPPAHeFQ2hbFHszlgZuKZsJcUmbDC40sEU403cEjczstOEypa+YxevL4QBC8oRYqWdK6b7sK25tfE+oDZgtOQ2Jg8T41HGcBE6fTWHn4JtHcu9S7uYgU5KSCkl/mcnq+5/YBXOEr6lCUCwOTOM1taOI8mSxx1NsCXBEmLKbMAg5MkwbLmpBaFOPrNSlO2HnLiEqW3tHEwd8AeiQLmn+2gxjC3k6AxREqvKcJbTEzlpLiw4rNZK6oJdidbMMGX9FULKr0AkW+2qDEPBNNm5QAt2Ik2nftNWHetubosHLo2nG4vQA7GkcVCgVCgaDixHqo9UUn1A6OshapaNR/LPRYFV8siT1cCtJE0k/3WtaNSuUZYKPnsVIW0xXWnMUxq5+En4Kvw/MqQmVXnAXj9Z+9zM98zM/Agy7F/qqj2Nh67b8HjFnPP3iBn/tkpdzwEJX/whIcQUXOaikeliCRGUk7tiwF0rItwMEhjkZ309hikFoRAmLTpEXWuHS6y+am/KB/fM50aLEhGnSMwkpxzOov4H0AvgovwJ1iGzDLtJn/9BU+fAINfwUe6FHSLhu83viV/+/HrOePX+STT2B9uWGbrMHHLldRBlhS/CJQmcRxJFqZica01XixAZsYiH1uolZxLrR/SgxVIJjkpQP4PE9sE59LKLr7kltSBogS5tyszzH8Fvw8/AS8rNOg0xUS9fIaHwb+6et8Q/gyvKRjf5OusOzGx8evA/BP4IP11uN/grca5O0lcsPLJ5YjwI4QkJBOHa0WdMZYGxPbh2W2nR9v3WxEWqgp/G3+6VZbRLSAAZ3BhdhAaUL33VUSw9yjEsvbaQ9u4A/gGXwZXoEHOuU1GSj2chf+Mo+f8IcfcAxfIKVmyunRbYQVnoevwgfw3TXXcw++xNuP4fhyueEUNttEduRVaDttddoP0eSxLe2LENk6itYxlrxBNBYrNNKSQmeaLcm9c8UsaB5WyO6675yyQIAWSDpBVoA/gxmcwEvwoDv0m58UE7gHn+fJOa8/Ywan8EKRfjsopF83eCglX/Sfr7OeaRoQfvt1CGvIDccH5BCvw1sWIzRGC/66t0VTcLZQZtm6PlAasbOJ9iwWtUo7biktTSIPxnR24jxP1ZKaqq+2RcXM9OrBAm/AAs7hDJ5bNmGb+KIfwCs8a3jnjBrOFeMjHSCdbKr+2uOLfnOd9eiA8Hvvwwq54VbP2OqwkB48Ytc4YEOiH2vTXqodabfWEOzso4qxdbqD5L6tbtNPECqbhnA708DZH4QOJUXqScmUlks7Ot6FBuZw3n2mEbaUX7kDzxHOOQk8nKWMzAzu6ZZ8sOFw4RK+6PcuXo9tB4SbMz58ApfKDXf3szjNIIbGpD5TKTRxGkEMLjLl+K3wlWXBsCUxIDU+jbOiysESqAy1MGUJpXgwbTWzNOVEziIXZrJ+VIztl1PUBxTSo0dwn2bOmfDRPD3TRTGlfbCJvO9KvuhL1hMHhB9wPuPRLGHcdOWG2xc0U+5bQtAJT0nRTewXL1pgk2+rZAdeWmz3jxAqfNQQdzTlbF8uJ5ecEIWvTkevAHpwz7w78QujlD/Lr491bD8/1vhM2yrUQRrWXNQY4fGilfctMWYjL72UL/qS9eiA8EmN88nbNdour+PBbbAjOjIa4iBhfFg6rxeKdEGcL6p3EWR1Qq2Qkhs2DrnkRnmN9tG2EAqmgPw6hoL7Oza7B+3SCrR9tRftko+Lsf2F/mkTndN2LmzuMcKTuj/mX2+4Va3ki16+nnJY+S7MefpkidxwnV+4wkXH8TKnX0tsYzYp29DOOoSW1nf7nTh2akYiWmcJOuTidSaqESrTYpwjJJNVGQr+rLI7WsqerHW6Kp/oM2pKuV7T1QY9gjqlZp41/WfKpl56FV/0kvXQFRyeQ83xaTu5E8p5dNP3dUF34ihyI3GSpeCsywSh22ZJdWto9winhqifb7VRvgktxp13vyjrS0EjvrRfZ62uyqddSWaWYlwTPAtJZ2oZ3j/Sgi/mi+6vpzesfAcWNA0n8xVyw90GVFGuZjTXEQy+6GfLGLMLL523f5E0OmxVjDoOuRiH91RKU+vtoCtH7TgmvBLvtFXWLW15H9GTdVw8ow4IlRLeHECN9ym1e9K0I+Cbnhgv4Yu+aD2HaQJ80XDqOzSGAV4+4yCqBxrsJAX6ZTIoX36QnvzhhzzMfFW2dZVLOJfo0zbce5OvwXMFaZ81mOnlTVXpDZsQNuoYWveketKb5+6JOOsgX+NTm7H49fUTlx+WLuWL7qxnOFh4BxpmJx0p2gDzA/BUARuS6phR+pUsY7MMboAHx5xNsSVfVZcYSwqCKrqon7zM+8ecCkeS4nm3rINuaWvVNnMRI1IRpxTqx8PZUZ0Br/UEduo3B3hNvmgZfs9gQPj8vIOxd2kndir3awvJ6BLvoUuOfFWNYB0LR1OQJoUySKb9IlOBx74q1+ADC2G6rOdmFdJcD8BkfualA+BdjOOzP9uUhGUEX/TwhZsUduwRr8wNuXKurCixLBgpQI0mDbJr9dIqUuV+92ngkJZ7xduCk2yZKbfWrH1VBiTg9VdzsgRjW3CVXCvAwDd+c1z9dWw9+B+8MJL/eY15ZQ/HqvTwVdsZn5WQsgRRnMaWaecu3jFvMBEmgg+FJFZsnSl0zjB9OqPYaBD7qmoVyImFvzi41usesV0julaAR9dfR15Xzv9sEruRDyk1nb+QaLU67T885GTls6YgcY+UiMa25M/pwGrbCfzkvR3e0jjtuaFtnwuagHTSb5y7boBH119HXhvwP487jJLsLJ4XnUkHX5sLbS61dpiAXRoZSCrFJ+EjpeU3puVfitngYNo6PJrAigKktmwjyQdZpfq30mmtulaAx9Zfx15Xzv+cyeuiBFUs9zq8Kq+XB9a4PVvph3GV4E3y8HENJrN55H1X2p8VyqSKwVusJDKzXOZzplWdzBUFK9e+B4+uv468xvI/b5xtSAkBHQaPvtqWzllVvEOxPbuiE6+j2pvjcKsbvI7txnRErgfH7LdXqjq0IokKzga14GzQ23SSbCQvO6r+Or7SMIr/efOkkqSdMnj9mBx2DRsiY29Uj6+qK9ZrssCKaptR6HKURdwUYeUWA2kPzVKQO8ku2nU3Anhs/XWkBx3F/7wJtCTTTIKftthue1ty9xvNYLY/zo5KSbIuKbXpbEdSyeRyYdAIwKY2neyoc3+k1XUaufYga3T9daMUx/r8z1s10ITknIO0kuoMt+TB8jK0lpayqqjsJ2qtXAYwBU932zinimgmd6mTRDnQfr88q36NAI+tv24E8Pr8zxtasBqx0+xHH9HhlrwsxxNUfKOHQaZBITNf0uccj8GXiVmXAuPEAKSdN/4GLHhs/XWj92dN/uetNuBMnVR+XWDc25JLjo5Mg5IZIq226tmCsip2zZliL213YrTlL2hcFjpCduyim3M7/eB16q/blQsv5X/esDRbtJeabLIosWy3ycavwLhtxdWzbMmHiBTiVjJo6lCLjXZsi7p9PEPnsq6X6wd4bP11i0rD5fzPm/0A6brrIsllenZs0lCJlU4abakR59enZKrKe3BZihbTxlyZ2zl1+g0wvgmA166/bhwDrcn/7Ddz0eWZuJvfSESug6NzZsox3Z04FIxz0mUjMwVOOVTq1CQ0AhdbBGVdjG/CgsfUX7esJl3K/7ytWHRv683praW/8iDOCqWLLhpljDY1ZpzK75QiaZoOTpLKl60auHS/97oBXrv+umU9+FL+5+NtLFgjqVLCdbmj7pY5zPCPLOHNCwXGOcLquOhi8CmCWvbcuO73XmMUPab+ug3A6/A/78Bwe0bcS2+tgHn4J5pyS2WbOck0F51Vq3LcjhLvZ67p1ABbaL2H67bg78BfjKi/jr3+T/ABV3ilLmNXTI2SpvxWBtt6/Z//D0z/FXaGbSBgylzlsEGp+5//xrd4/ae4d8DUUjlslfIYS3t06HZpvfQtvv0N7AHWqtjP2pW08QD/FLy//da38vo8PNlKHf5y37Dxdfe/oj4kVIgFq3koLReSR76W/bx//n9k8jonZxzWTANVwEniDsg87sOSd/z7//PvMp3jQiptGVWFX2caezzAXwfgtzYUvbr0iozs32c3Uge7varH+CNE6cvEYmzbPZ9hMaYDdjK4V2iecf6EcEbdUDVUARda2KzO/JtCuDbNQB/iTeL0EG1JSO1jbXS+nLxtPMDPw1fh5+EPrgSEKE/8Gry5A73ui87AmxwdatyMEBCPNOCSKUeRZ2P6Myb5MRvgCHmA9ywsMifU+AYXcB6Xa5GibUC5TSyerxyh0j6QgLVpdyhfArRTTLqQjwe4HOD9s92D4Ap54odXAPBWLAwB02igG5Kkc+piN4lvODIFGAZgT+EO4Si1s7fjSR7vcQETUkRm9O+MXyo9OYhfe4xt9STQ2pcZRLayCV90b4D3jR0DYAfyxJ+eywg2IL7NTMXna7S/RpQ63JhWEM8U41ZyQGjwsVS0QBrEKLu8xwZsbi4wLcCT+OGidPIOCe1PiSc9Qt+go+vYqB7cG+B9d8cAD+WJPz0Am2gxXgU9IneOqDpAAXOsOltVuMzpdakJXrdPCzXiNVUpCeOos5cxnpQT39G+XVLhs1osQVvJKPZyNq8HDwd4d7pNDuWJPxVX7MSzqUDU6gfadKiNlUFTzLeFHHDlzO4kpa7aiKhBPGKwOqxsBAmYkOIpipyXcQSPlRTf+Tii0U3EJGaZsDER2qoB3h2hu0qe+NNwUooYU8y5mILbJe6OuX+2FTKy7bieTDAemaQyQ0CPthljSWO+xmFDIYiESjM5xKd6Ik5lvLq5GrQ3aCMLvmCA9wowLuWJb9xF59hVVP6O0CrBi3ZjZSNOvRy+I6klNVRJYRBaEzdN+imiUXQ8iVF8fsp+W4JXw7WISW7fDh7lptWkCwZ4d7QTXyBPfJMYK7SijjFppGnlIVJBJBYj7eUwtiP1IBXGI1XCsjNpbjENVpSAJ2hq2LTywEly3hUYazt31J8w2+aiLx3g3fohXixPfOMYm6zCGs9LVo9MoW3MCJE7R5u/WsOIjrqBoHUO0bJE9vxBpbhsd3+Nb4/vtPCZ4oZYCitNeYuC/8UDvDvy0qvkiW/cgqNqRyzqSZa/s0mqNGjtKOoTm14zZpUauiQgVfqtQiZjq7Q27JNaSK5ExRcrGCXO1FJYh6jR6CFqK7bZdQZ4t8g0rSlPfP1RdBtqaa9diqtzJkQ9duSryi2brQXbxDwbRUpFMBHjRj8+Nt7GDKgvph9okW7LX47gu0SpGnnFQ1S1lYldOsC7hYteR574ZuKs7Ei1lBsfdz7IZoxzzCVmmVqaSySzQbBVAWDek+N4jh9E/4VqZrJjPwiv9BC1XcvOWgO8275CVyBPvAtTVlDJfZkaZGU7NpqBogAj/xEHkeAuJihWYCxGN6e8+9JtSegFXF1TrhhLGP1fak3pebgPz192/8gB4d/6WT7+GdYnpH7hH/DJzzFiYPn/vjW0SgNpTNuPIZoAEZv8tlGw4+RLxy+ZjnKa5NdFoC7UaW0aduoYse6+bXg1DLg6UfRYwmhGEjqPvF75U558SANrElK/+MdpXvmqBpaXOa/MTZaa1DOcSiLaw9j0NNNst3c+63c7EKTpkvKHzu6bPbP0RkuHAVcbRY8ijP46MIbQeeT1mhA+5PV/inyDdQipf8LTvMXbwvoDy7IruDNVZKTfV4CTSRUYdybUCnGU7KUTDxLgCknqUm5aAW6/1p6eMsOYsphLzsHrE0Y/P5bQedx1F/4yPHnMB3/IOoTU9+BL8PhtjuFKBpZXnYNJxTuv+2XqolKR2UQgHhS5novuxVySJhBNRF3SoKK1XZbbXjVwWNyOjlqWJjrWJIy+P5bQedyldNScP+HZ61xKSK3jyrz+NiHG1hcOLL/+P+PDF2gOkekKGiNWKgJ+8Z/x8Iv4DdQHzcpZyF4v19I27w9/yPGDFQvmEpKtqv/TLiWMfn4sofMm9eAH8Ao0zzh7h4sJqYtxZd5/D7hkYPneDzl5idlzNHcIB0jVlQ+8ULzw/nc5/ojzl2juE0apD7LRnJxe04dMz2iOCFNtGFpTuXA5AhcTRo8mdN4kz30nVjEC4YTZQy4gpC7GlTlrePKhGsKKgeXpCYeO0MAd/GH7yKQUlXPLOasOH3FnSphjHuDvEu4gB8g66oNbtr6eMbFIA4fIBJkgayoXriw2XEDQPJrQeROAlY6aeYOcMf+IVYTU3XFlZufMHinGywaW3YLpObVBAsbjF4QJMsVUSayjk4voPsHJOQfPWDhCgDnmDl6XIRerD24HsGtw86RMHOLvVSHrKBdeVE26gKB5NKHzaIwLOmrqBWJYZDLhASG16c0Tn+CdRhWDgWXnqRZUTnPIHuMJTfLVpkoYy5CzylHVTGZMTwkGAo2HBlkQplrJX6U+uF1wZz2uwS1SQ12IqWaPuO4baZaEFBdukksJmkcTOm+YJSvoqPFzxFA/YUhIvWxcmSdPWTWwbAKVp6rxTtPFUZfKIwpzm4IoMfaYQLWgmlG5FME2gdBgm+J7J+rtS/XBbaVLsR7bpPQnpMFlo2doWaVceHk9+MkyguZNCJ1He+kuHTWyQAzNM5YSUg/GlTk9ZunAsg1qELVOhUSAK0LABIJHLKbqaEbHZLL1VA3VgqoiOKXYiS+HRyaEKgsfIqX64HYWbLRXy/qWoylIV9gudL1OWBNgBgTNmxA6b4txDT4gi3Ri7xFSLxtXpmmYnzAcWDZgY8d503LFogz5sbonDgkKcxGsWsE1OI+rcQtlgBBCSOKD1mtqYpIU8cTvBmAT0yZe+zUzeY92fYjTtGipXLhuR0ePoHk0ofNWBX+lo8Z7pAZDk8mEw5L7dVyZZoE/pTewbI6SNbiAL5xeygW4xPRuLCGbhcO4RIeTMFYHEJkYyEO9HmJfXMDEj/LaH781wHHZEtqSQ/69UnGpzH7LKIAZEDSPJnTesJTUa+rwTepI9dLJEawYV+ZkRn9g+QirD8vF8Mq0jFQ29js6kCS3E1+jZIhgPNanHdHFqFvPJLHqFwQqbIA4jhDxcNsOCCQLDomaL/dr5lyJaJU6FxPFjO3JOh3kVMcROo8u+C+jo05GjMF3P3/FuDLn5x2M04xXULPwaS6hBYki+MrMdZJSgPHlcB7nCR5bJ9Kr5ACUn9jk5kivdd8tk95SOGrtqu9lr2IhK65ZtEl7ZKrp7DrqwZfRUSN1el7+7NJxZbywOC8neNKTch5vsTEMNsoCCqHBCqIPRjIPkm0BjvFODGtto99rCl+d3wmHkW0FPdpZtC7MMcVtGFQjJLX5bdQ2+x9ypdc313uj8xlsrfuLgWXz1cRhZvJYX0iNVBRcVcmCXZs6aEf3RQF2WI/TcCbKmGU3IOoDJGDdDub0+hYckt6PlGu2BcxmhbTdj/klhccLGJMcqRjMJP1jW2ETqLSWJ/29MAoORluJ+6LPffBZbi5gqi5h6catQpmOT7/OFf5UorRpLzCqcMltBLhwd1are3kztrSzXO0LUbXRQcdLh/RdSZ+swRm819REDrtqzC4es6Gw4JCKlSnjYVpo0xeq33PrADbFLL3RuCmObVmPN+24kfa+AojDuM4umKe2QwCf6EN906HwjujaitDs5o0s1y+k3lgbT2W2i7FJdnwbLXhJUBq/9liTctSmFC/0OqUinb0QddTWamtjbHRFuWJJ6NpqZ8vO3fZJ37Db+2GkaPYLGHs7XTTdiFQJ68SkVJFVmY6McR5UycflNCsccHFaV9FNbR4NttLxw4pQ7wJd066Z0ohVbzihaxHVExd/ay04oxUKWt+AsdiQ9OUyZ2krzN19IZIwafSTFgIBnMV73ADj7V/K8u1MaY2sJp2HWm0f41tqwajEvdHWOJs510MaAqN4aoSiPCXtN2KSi46dUxHdaMquar82O1x5jqhDGvqmoE9LfxcY3zqA7/x3HA67r9ZG4O6Cuxu12/+TP+eLP+I+HErqDDCDVmBDO4larujNe7x8om2rMug0MX0rL1+IWwdwfR+p1TNTyNmVJ85ljWzbWuGv8/C7HD/izjkHNZNYlhZcUOKVzKFUxsxxN/kax+8zPWPSFKw80rJr9Tizyj3o1gEsdwgWGoxPezDdZ1TSENE1dLdNvuKL+I84nxKesZgxXVA1VA1OcL49dFlpFV5yJMhzyCmNQ+a4BqusPJ2bB+xo8V9u3x48VVIEPS/mc3DvAbXyoYr6VgDfh5do5hhHOCXMqBZUPhWYbWZECwVJljLgMUWOCB4MUuMaxGNUQDVI50TQ+S3kFgIcu2qKkNSHVoM0SHsgoZxP2d5HH8B9woOk4x5bPkKtAHucZsdykjxuIpbUrSILgrT8G7G5oCW+K0990o7E3T6AdW4TilH5kDjds+H64kS0mz24grtwlzDHBJqI8YJQExotPvoC4JBq0lEjjQkyBZ8oH2LnRsQ4Hu1QsgDTJbO8fQDnllitkxuVskoiKbRF9VwzMDvxHAdwB7mD9yCplhHFEyUWHx3WtwCbSMMTCUCcEmSGlg4gTXkHpZXWQ7kpznK3EmCHiXInqndkQjunG5kxTKEeGye7jWz9cyMR2mGiFQ15ENRBTbCp+Gh86vAyASdgmJq2MC6hoADQ3GosP0QHbnMHjyBQvQqfhy/BUbeHd5WY/G/9LK/8Ka8Jd7UFeNWEZvzPb458Dn8DGLOe3/wGL/4xP+HXlRt+M1PE2iLhR8t+lfgxsuh7AfO2AOf+owWhSZRYQbd622hbpKWKuU+XuvNzP0OseRDa+mObgDHJUSc/pKx31QdKffQ5OIJpt8GWjlgTwMc/w5MPCR/yl1XC2a2Yut54SvOtMev55Of45BOat9aWG27p2ZVORRvnEk1hqWMVUmqa7S2YtvlIpspuF1pt0syuZS2NV14mUidCSfzQzg+KqvIYCMljIx2YK2AO34fX4GWdu5xcIAb8MzTw+j/lyWM+Dw/gjs4GD6ehNgA48kX/AI7XXM/XAN4WHr+9ntywqoCakCqmKP0rmQrJJEErG2Upg1JObr01lKQy4jskWalKYfJ/EDLMpjNSHFEUAde2fltaDgmrNaWQ9+AAb8I5vKjz3L1n1LriB/BXkG/wwR9y/oRX4LlioHA4LzP2inzRx/DWmutRweFjeP3tNeSGlaE1Fde0OS11yOpmbIp2u/jF1n2RRZviJM0yBT3IZl2HWImKjQOxIyeU325b/qWyU9Moj1o07tS0G7qJDoGHg5m8yeCxMoEH8GU45tnrNM84D2l297DQ9t1YP7jki/7RmutRweEA77/HWXOh3HCxkRgldDQkAjNTMl2Iloc1qN5JfJeeTlyTRzxURTdn1Ixv2uKjs12AbdEWlBtmVdk2k7FFwj07PCZ9XAwW3dG+8xKzNFr4EnwBZpy9Qzhh3jDXebBpYcpuo4fQ44u+fD1dweEnHzI7v0xuuOALRUV8rXpFyfSTQYkhd7IHm07jpyhlkCmI0ALYqPTpUxXS+z4jgDj1Pflvmz5ecuItpIBxyTHpSTGWd9g1ApfD/bvwUhL4nT1EzqgX7cxfCcNmb3mPL/qi9SwTHJ49oj5ZLjccbTG3pRmlYi6JCG0mQrAt1+i2UXTZ2dv9IlQpN5naMYtviaXlTrFpoMsl3bOAFEa8sqPj2WCMrx3Yjx99qFwO59Aw/wgx+HlqNz8oZvA3exRDvuhL1jMQHPaOJ0+XyA3fp1OfM3qObEVdhxjvynxNMXQV4+GJyvOEFqeQBaIbbO7i63rpxCltdZShPFxkjM2FPVkn3TG+Rp9pO3l2RzFegGfxGDHIAh8SteR0C4HopXzRF61nheDw6TFN05Ebvq8M3VKKpGjjO6r7nhudTEGMtYM92HTDaR1FDMXJ1eThsbKfywyoWwrzRSXkc51flG3vIid62h29bIcFbTGhfV+faaB+ohj7dPN0C2e2lC96+XouFByen9AsunLDJZ9z7NExiUc0OuoYW6UZkIyx2YUR2z6/TiRjyKMx5GbbjLHvHuf7YmtKghf34LJfx63Yg8vrvN2zC7lY0x0tvKezo4HmGYDU+Gab6dFL+KI761lDcNifcjLrrr9LWZJctG1FfU1uwhoQE22ObjdfkSzY63CbU5hzs21WeTddH2BaL11Gi7lVdlxP1nkxqhnKhVY6knS3EPgVGg1JpN5cP/hivujOelhXcPj8HC/LyI6MkteVjlolBdMmF3a3DbsuAYhL44dxzthWSN065xxUd55Lmf0wRbOYOqH09/o9WbO2VtFdaMb4qBgtFJoT1SqoN8wPXMoXLb3p1PUEhxfnnLzGzBI0Ku7FxrKsNJj/8bn/H8fPIVOd3rfrklUB/DOeO+nkghgSPzrlPxluCMtOnDL4Yml6dK1r3vsgMxgtPOrMFUZbEUbTdIzii5beq72G4PD0DKnwjmBULUVFmy8t+k7fZ3pKc0Q4UC6jpVRqS9Umv8bxw35flZVOU1X7qkjnhZlsMbk24qQ6Hz7QcuL6sDC0iHHki96Uh2UdvmgZnjIvExy2TeJdMDZNSbdZyAHe/Yd1xsQhHiKzjh7GxQ4yqMPaywPkjMamvqrYpmO7Knad+ZQC5msCuAPWUoxrxVhrGv7a+KLXFhyONdTMrZ7ke23qiO40ZJUyzgYyX5XyL0mV7NiUzEs9mjtbMN0dERqwyAJpigad0B3/zRV7s4PIfXSu6YV/MK7+OrYe/JvfGMn/PHJe2fyUdtnFrKRNpXV0Y2559aWPt/G4BlvjTMtXlVIWCnNyA3YQBDmYIodFz41PvXPSa6rq9lWZawZ4dP115HXV/M/tnFkkrBOdzg6aP4pID+MZnTJ1SuuB6iZlyiox4HT2y3YBtkUKWooacBQUDTpjwaDt5poBHl1/HXltwP887lKKXxNUEyPqpGTyA699UqY/lt9yGdlUKra0fFWS+36iylVWrAyd7Uw0CZM0z7xKTOduznLIjG2Hx8cDPLb+OvK6Bv7n1DYci4CxUuRxrjBc0bb4vD3rN5Zz36ntLb83eVJIB8LiIzCmn6SMPjlX+yNlTjvIGjs+QzHPf60Aj62/jrzG8j9vYMFtm1VoRWCJdmw7z9N0t+c8cxZpPeK4aTRicS25QhrVtUp7U578chk4q04Wx4YoQSjFryUlpcQ1AbxZ/XVMknIU//OGl7Q6z9Zpxi0+3yFhSkjUDpnCIUhLWVX23KQ+L9vKvFKI0ZWFQgkDLvBoylrHNVmaw10zwCPrr5tlodfnf94EWnQ0lFRWy8pW9LbkLsyUVDc2NSTHGDtnD1uMtchjbCeb1mpxFP0YbcClhzdLu6lfO8Bj6q+bdT2sz/+8SZCV7VIxtt0DUn9L7r4cLYWDSXnseEpOGFuty0qbOVlS7NNzs5FOGJUqQpl2Q64/yBpZf90sxbE+//PGdZ02HSipCbmD6NItmQ4Lk5XUrGpDMkhbMm2ZVheNYV+VbUWTcv99+2NyX1VoafSuC+AN6q9bFIMv5X/eagNWXZxEa9JjlMwNWb00akGUkSoepp1/yRuuqHGbUn3UdBSTxBU6SEVklzWRUkPndVvw2PrrpjvxOvzPmwHc0hpmq82npi7GRro8dXp0KXnUQmhZbRL7NEVp1uuZmO45vuzKsHrktS3GLWXODVjw+vXXLYx4Hf7njRPd0i3aoAGX6W29GnaV5YdyDj9TFkakje7GHYzDoObfddHtOSpoi2SmzJHrB3hM/XUDDEbxP2/oosszcRlehWXUvzHv4TpBVktHqwenFo8uLVmy4DKLa5d3RtLrmrM3aMFr1183E4sewf+85VWeg1c5ag276NZrM9IJVNcmLEvDNaV62aq+14IAOGFsBt973Ra8Xv11YzXwNfmft7Jg2oS+XOyoC8/cwzi66Dhmgk38kUmP1CUiYWOX1bpD2zWXt2FCp7uq8703APAa9dfNdscR/M/bZLIyouVxqJfeWvG9Je+JVckHQ9+CI9NWxz+blX/KYYvO5n2tAP/vrlZ7+8/h9y+9qeB/Hnt967e5mevX10rALDWK//FaAT5MXdBXdP0C/BAes792c40H+AiAp1e1oH8HgH94g/Lttx1gp63op1eyoM/Bvw5/G/7xFbqJPcCXnmBiwDPb/YKO4FX4OjyCb289db2/Noqicw4i7N6TVtoz8tNwDH+8x/i6Ae7lmaQVENzJFb3Di/BFeAwz+Is9SjeQySpPqbLFlNmyz47z5a/AF+AYFvDmHqibSXTEzoT4Gc3OALaqAP4KPFUJ6n+1x+rGAM6Zd78bgJ0a8QN4GU614vxwD9e1Amy6CcskNrczLx1JIp6HE5UZD/DBHrFr2oNlgG4Odv226BodoryjGJ9q2T/AR3vQrsOCS0ctXZi3ruLlhpFDJYl4HmYtjQCP9rhdn4suySLKDt6wLcC52h8xPlcjju1fn+yhuw4LZsAGUuo2b4Fx2UwQu77uqRHXGtg92aN3tQCbFexc0uk93vhTXbct6y7MulLycoUljx8ngDMBg1tvJjAazpEmOtxlzclvj1vQf1Tx7QlPDpGpqgtdSKz/d9/hdy1vTfFHSmC9dGDZbLiezz7Ac801HirGZsWjydfZyPvHXL/Y8Mjzg8BxTZiuwKz4Eb8sBE9zznszmjvFwHKPIWUnwhqfVRcd4Ck0K6ate48m1oOfrX3/yOtvAsJ8zsPAM89sjnddmuLuDPjX9Bu/L7x7xpMzFk6nWtyQfPg278Gn4Aekz2ZgOmU9eJ37R14vwE/BL8G3aibCiWMWWDQ0ZtkPMnlcGeAu/Ag+8ZyecU5BPuy2ILD+sQqyZhAKmn7XZd+jIMTN9eBL7x95xVLSX4On8EcNlXDqmBlqS13jG4LpmGbkF/0CnOi3H8ETOIXzmnmtb0a16Tzxj1sUvQCBiXZGDtmB3KAefPH94xcUa/6vwRn80GOFyjEXFpba4A1e8KQfFF+259tx5XS4egYn8fQsLGrqGrHbztr+uByTahWuL1NUGbDpsnrwBfePPwHHIf9X4RnM4Z2ABWdxUBlqQ2PwhuDxoS0vvqB1JzS0P4h2nA/QgTrsJFn+Y3AOjs9JFC07CGWX1oNX3T/yHOzgDjwPn1PM3g9Jk9lZrMEpxnlPmBbjyo2+KFXRU52TJM/2ALcY57RUzjObbjqxVw++4P6RAOf58pcVsw9Daje3htriYrpDOonre3CudSe6bfkTEgHBHuDiyu5MCsc7BHhYDx7ePxLjqigXZsw+ijMHFhuwBmtoTPtOxOrTvYJDnC75dnUbhfwu/ZW9AgYd+peL68HD+0emKquiXHhWjJg/UrkJYzuiaL3E9aI/ytrCvAd4GcYZMCkSQxfUg3v3j8c4e90j5ZTPdvmJJGHnOCI2nHS8081X013pHuBlV1gB2MX1YNmWLHqqGN/TWmG0y6clJWthxNUl48q38Bi8vtMKyzzpFdSDhxZ5WBA5ZLt8Jv3895DduBlgbPYAj8C4B8hO68FDkoh5lydC4FiWvBOVqjYdqjiLv92t8yPDjrDaiHdUD15qkSURSGmXJwOMSxWAXYwr3zaAufJ66l+94vv3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/wHuD9tQd4f+0B3l97gPfXHuD9tQd4f+0B3l97gG8LwP8G/AL8O/A5OCq0Ys2KIdv/qOIXG/4mvFAMF16gZD+2Xvu/B8as5+8bfllWyg0zaNO5bfXj6vfhhwD86/Aq3NfRS9t9WPnhfnvCIw/CT8GLcFTMnpntdF/z9V+PWc/vWoIH+FL3Znv57PitcdGP4R/C34avw5fgRVUInCwbsn1yyA8C8zm/BH8NXoXnVE6wVPjdeCI38kX/3+Ct9dbz1pTmHFRu+Hm4O9Ch3clr99negxfwj+ER/DR8EV6B5+DuQOnTgUw5rnkY+FbNU3gNXh0o/JYTuWOvyBf9FvzX663HH/HejO8LwAl8Hl5YLTd8q7sqA3wbjuExfAFegQdwfyDoSkWY8swzEf6o4Qyewefg+cHNbqMQruSL/u/WWc+E5g7vnnEXgDmcDeSGb/F4cBcCgT+GGRzDU3hZYburAt9TEtHgbM6JoxJ+6NMzzTcf6c2bycv2+KK/f+l6LBzw5IwfqZJhA3M472pWT/ajKxnjv4AFnMEpnBTPND6s2J7qHbPAqcMK74T2mZ4VGB9uJA465It+/eL1WKhYOD7xHOkr1ajK7d0C4+ke4Hy9qXZwpgLr+Znm/uNFw8xQOSy8H9IzjUrd9+BIfenYaylf9FsXr8fBAadnPIEDna8IBcwlxnuA0/Wv6GAWPd7dDIKjMdSWueAsBj4M7TOd06qBbwDwKr7oleuxMOEcTuEZTHWvDYUO7aHqAe0Bbq+HEFRzOz7WVoTDQkVds7A4sIIxfCQdCefFRoIOF/NFL1mPab/nvOakSL/Q1aFtNpUb/nFOVX6gzyg/1nISyDfUhsokIzaBR9Kxm80s5mK+6P56il1jXic7nhQxsxSm3OwBHl4fFdLqi64nDQZvqE2at7cWAp/IVvrN6/BFL1mPhYrGMBfOi4PyjuSGf6wBBh7p/FZTghCNWGgMzlBbrNJoPJX2mW5mwZfyRffXo7OFi5pZcS4qZUrlViptrXtw+GQoyhDPS+ANjcGBNRiLCQDPZPMHuiZfdFpPSTcQwwKYdRNqpkjm7AFeeT0pJzALgo7g8YYGrMHS0iocy+YTm2vyRUvvpXCIpQ5pe666TJrcygnScUf/p0NDs/iAI/nqDHC8TmQT8x3NF91l76oDdQGwu61Z6E0ABv7uO1dbf/37Zlv+Zw/Pbh8f1s4Avur6657/+YYBvur6657/+YYBvur6657/+YYBvur6657/+aYBvuL6657/+VMA8FXWX/f8zzcN8BXXX/f8zzcNMFdbf93zP38KLPiK6697/uebtuArrr/u+Z9vGmCusP6653/+1FjwVdZf9/zPN7oHX339dc//fNMu+irrr3v+50+Bi+Zq6697/uebA/jz8Pudf9ht/fWv517J/XUzAP8C/BAeX9WCDrUpZ3/dEMBxgPcfbtTVvsYV5Yn32u03B3Ac4P3b8I+vxNBKeeL9dRMAlwO83959qGO78sT769oB7g3w/vGVYFzKE++v6wV4OMD7F7tckFkmT7y/rhHgpQO8b+4Y46XyxPvrugBeNcB7BRiX8sT767oAvmCA9woAHsoT76+rBJjLBnh3txOvkifeX1dswZcO8G6N7sXyxPvr6i340gHe3TnqVfLE++uKAb50gHcXLnrX8sR7gNdPRqwzwLu7Y/FO5Yn3AK9jXCMGeHdgxDuVJ75VAI8ljP7PAb3/RfjcZfePHBB+79dpfpH1CanN30d+mT1h9GqAxxJGM5LQeeQ1+Tb+EQJrElLb38VHQ94TRq900aMIo8cSOo+8Dp8QfsB8zpqE1NO3OI9Zrj1h9EV78PqE0WMJnUdeU6E+Jjyk/hbrEFIfeWbvId8H9oTRFwdZaxJGvziW0Hn0gqYB/wyZ0PwRlxJST+BOw9m77Amj14ii1yGM/txYQudN0qDzGe4EqfA/5GJCagsHcPaEPWH0esekSwmjRxM6b5JEcZ4ww50ilvAOFxBSx4yLW+A/YU8YvfY5+ALC6NGEzhtmyZoFZoarwBLeZxUhtY4rc3bKnjB6TKJjFUHzJoTOozF2YBpsjcyxDgzhQ1YRUse8+J4wenwmaylB82hC5w0zoRXUNXaRBmSMQUqiWSWkLsaVqc/ZE0aPTFUuJWgeTei8SfLZQeMxNaZSIzbII4aE1Nmr13P2hNHjc9E9guYNCZ032YlNwESMLcZiLQHkE4aE1BFg0yAR4z1h9AiAGRA0jyZ03tyIxWMajMPWBIsxYJCnlITU5ShiHYdZ94TR4wCmSxg9jtB5KyPGYzymAYexWEMwAPIsAdYdV6aObmNPGD0aYLoEzaMJnTc0Ygs+YDw0GAtqxBjkuP38bMRWCHn73xNGjz75P73WenCEJnhwyVe3AEe8TtKdJcYhBl97wuhNAObK66lvD/9J9NS75v17wuitAN5fe4D31x7g/bUHeH/tAd5fe4D3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/w/toDvAd4f/24ABzZ8o+KLsSLS+Pv/TqTb3P4hKlQrTGh+fbIBT0Axqznnb+L/V2mb3HkN5Mb/nEHeK7d4IcDld6lmDW/iH9E+AH1MdOw/Jlu2T1xNmY98sv4wHnD7D3uNHu54WUuOsBTbQuvBsPT/UfzNxGYzwkP8c+Yz3C+r/i6DcyRL/rZ+utRwWH5PmfvcvYEt9jLDS/bg0/B64DWKrQM8AL8FPwS9beQCe6EMKNZYJol37jBMy35otdaz0Bw2H/C2Smc7+WGB0HWDELBmOByA3r5QONo4V+DpzR/hFS4U8wMW1PXNB4TOqYz9urxRV++ntWCw/U59Ty9ebdWbrgfRS9AYKKN63ZokZVygr8GZ/gfIhZXIXPsAlNjPOLBby5c1eOLvmQ9lwkOy5x6QV1j5TYqpS05JtUgUHUp5toHGsVfn4NX4RnMCe+AxTpwmApTYxqMxwfCeJGjpXzRF61nbcHhUBPqWze9svwcHJ+S6NPscKrEjug78Dx8Lj3T8D4YxGIdxmJcwhi34fzZUr7olevZCw5vkOhoClq5zBPZAnygD/Tl9EzDh6kl3VhsHYcDEb+hCtJSvuiV69kLDm+WycrOTArHmB5/VYyP6jOVjwgGawk2zQOaTcc1L+aLXrKeveDwZqlKrw8U9Y1p66uK8dEzdYwBeUQAY7DbyYNezBfdWQ97weEtAKYQg2xJIkuveAT3dYeLGH+ShrWNwZgN0b2YL7qznr3g8JYAo5bQBziPjx7BPZ0d9RCQp4UZbnFdzBddor4XHN4KYMrB2qHFRIzzcLAHQZ5the5ovui94PCWAPefaYnxIdzRwdHCbuR4B+tbiy96Lzi8E4D7z7S0mEPd+eqO3cT53Z0Y8SV80XvB4Z0ADJi/f7X113f+7p7/+UYBvur6657/+YYBvur6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+VMA8FXWX/f8z58OgK+y/rrnf75RgLna+uue//lTA/CV1V/3/M837aKvvv6653++UQvmauuve/7nTwfAV1N/3fM/fzr24Cuuv+75nz8FFnxl9dc9//MOr/8/glixwRuUfM4AAAAASUVORK5CYII="}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}var rr=new z;function Vn(e,n,t,s,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;rr.copy(n),rr[s]=0,rr.normalize();let c=0.5*o/(o+a),u=1-rr.angleTo(e)/l;if(Math.sign(rr[t])===1)return u*c;else return a/(o+a)+c+c*(1-u)}class co extends kn{constructor(e=1,n=1,t=1,s=2,i=0.1){let r=s*2+1;i=Math.min(e/2,n/2,t/2,i);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:t,segments:s,radius:i},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new z,l=new z,c=new z(e,n,t).divideScalar(2).subScalar(i),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,v=u.length/6,m=new z,x=0.5/r;for(let p=0,h=0;p<u.length;p+=3,h+=2)switch(a.fromArray(u,p),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[p+0]=c.x*Math.sign(a.x)+l.x*i,u[p+1]=c.y*Math.sign(a.y)+l.y*i,u[p+2]=c.z*Math.sign(a.z)+l.z*i,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/v)){case 0:m.set(1,0,0),d[h+0]=Vn(m,l,"z","y",i,t),d[h+1]=1-Vn(m,l,"y","z",i,n);break;case 1:m.set(-1,0,0),d[h+0]=1-Vn(m,l,"z","y",i,t),d[h+1]=1-Vn(m,l,"y","z",i,n);break;case 2:m.set(0,1,0),d[h+0]=1-Vn(m,l,"x","z",i,e),d[h+1]=Vn(m,l,"z","x",i,t);break;case 3:m.set(0,-1,0),d[h+0]=1-Vn(m,l,"x","z",i,e),d[h+1]=1-Vn(m,l,"z","x",i,t);break;case 4:m.set(0,0,1),d[h+0]=1-Vn(m,l,"x","y",i,e),d[h+1]=1-Vn(m,l,"y","x",i,n);break;case 5:m.set(0,0,-1),d[h+0]=Vn(m,l,"x","y",i,e),d[h+1]=1-Vn(m,l,"y","x",i,n);break}}static fromJSON(e){return new co(e.width,e.height,e.depth,e.segments,e.radius)}}function ho(e,n=!1){let t=e[0].index!==null,s=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),r={},o={},a=e[0].morphTargetsRelative,l=new mt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<e.length;++u){let f=e[u],d=0,v=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;if(r[m]===void 0)r[m]=[];r[m].push(f.attributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==e[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;if(o[m]===void 0)o[m]=[];o[m].push(f.morphAttributes[m]),v++}if(v!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(n){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,f=[];for(let d=0;d<e.length;++d){let v=e[d].index;for(let m=0;m<v.count;++m)f.push(v.getX(m)+u);u+=e[d].attributes.position.count}l.setIndex(f)}for(let u in r){let f=uh(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)continue;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let v=[];for(let x=0;x<o[u].length;++x)v.push(o[u][x][d]);let m=uh(v);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function uh(e){let n,t,s,i=-1,r=0;for(let c=0;c<e.length;++c){let u=e[c];if(n===void 0)n=u.array.constructor;if(n!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0)t=u.itemSize;if(t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0)s=u.normalized;if(s!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1)i=u.gpuType;if(i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new n(r),a=new Qt(o,t,s),l=0;for(let c=0;c<e.length;++c){let u=e[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let d=0,v=u.count;d<v;d++)for(let m=0;m<t;m++){let x=u.getComponent(d,m);a.setComponent(d+f,m,x)}}else o.set(u.array,l);l+=u.count*t}if(i!==void 0)a.gpuType=i;return a}var fh=new Fn,ph=new fn,or=new z(0,1,0),qm=Math.PI*2;function vt(e){let n=e>>>0;return function(){n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ye(e,n,t){return e+(n-e)*t}function tn(e,n,t){return Math.min(t,Math.max(n,e))}function La(e,n,t){return e+(n-e)*t}function Da(e=[0,0,0],n=[0,0,0],t=1){fh.set(n[0],n[1],n[2],"XYZ"),ph.setFromEuler(fh);let s=Array.isArray(t)?new z(t[0],t[1],t[2]):new z(t,t,t);return new Ke().compose(new z(e[0],e[1],e[2]),ph.clone(),s)}function Ve(e,n,t=[0,0,0],s=1){return e.applyMatrix4(Da(n,t,s)),e}function Ym(e,n,t,s=0.18,i=2){return new co(e,n,t,i,Math.max(0.001,Math.min(s,Math.min(e,n,t)*0.45)))}function Rt(e,n,t){return new kn(e,n,t)}function mh(e,n,t,s=20,i=!1){return new Oi(e,n,t,s,1,i)}function wn(e,n=24,t=16){return new Mn(e,n,t)}function pn(e,n,t=10,s=40){return new It(e,n,t,s)}function Zm(e,n,t=18){return new jr(e,n,t)}function ar(e,n=32){return new Mi(e,n)}function Yt(e,n,t=8){if(Js)return new Js(e,n,4,t);return new Oi(e,e*0.9,n,t)}var Ia=new Map;function Jm(e){let n=Math.round(e*100);if(Ia.has(n))return Ia.get(n).clone();let t=[],s=12;for(let r=0;r<=s;r++){let o=r/s;t.push(new we(e*o,e*(0.58*o*o-0.58)))}let i=new $r(t,24);return Ia.set(n,i),i.clone()}function Km(e,n,t=0.4,s=null){let i=new z(e[0],e[1],e[2]),r=new z(n[0],n[1],n[2]),o=r.clone().sub(i),a=o.length();if(a<0.00001)return null;let l=new fn().setFromUnitVectors(or,o.clone().normalize()),c=i.clone().add(r).multiplyScalar(0.5),u=new kn(s==null?t:s,a,t);return u.applyMatrix4(new Ke().compose(c,l,new z(1,1,1))),u}function Na(e,n,t=0.3,s=10){let i=new z(e[0],e[1],e[2]),r=new z(n[0],n[1],n[2]),o=r.clone().sub(i),a=o.length();if(a<0.00001)return null;let l=new fn().setFromUnitVectors(or,o.clone().normalize()),c=i.clone().add(r).multiplyScalar(0.5),u=new Oi(t,t,a,s,1,!1);return u.applyMatrix4(new Ke().compose(c,l,new z(1,1,1))),u}class Lt{constructor(){this.map=new Map}add(e,n){if(!e)return this;let t=e.index?e.toNonIndexed():e;for(let i of Object.keys(t.attributes))if(i!=="position"&&i!=="normal"&&i!=="uv")t.deleteAttribute(i);let s=this.map.get(n);if(!s)s=[],this.map.set(n,s);if(!n){let i=Error("undef mat add");window.__errs.push((i.stack||"").split(`
`).slice(1,5).join(" | "))}return s.push(t),this}box(e,n,t,s,i=[0,0,0],r=[0,0,0],o=0){let a=o>0?Ym(e,n,t,o):Rt(e,n,t);return this.add(Ve(a,i,r,1),s)}cyl(e,n,t,s,i=[0,0,0],r=[0,0,0],o=20,a=!1){return this.add(Ve(mh(e,n,t,o,a),i,r,1),s)}sphere(e,n,t=[0,0,0],s=1,i=22,r=14){return this.add(Ve(wn(e,i,r),t,[0,0,0],s),n)}torus(e,n,t,s=[0,0,0],i=[0,0,0],r=10,o=40){return this.add(Ve(pn(e,n,r,o),s,i,1),t)}cone(e,n,t,s=[0,0,0],i=[0,0,0],r=16){return this.add(Ve(Zm(e,n,r),s,i,1),t)}geo(e,n,t=[0,0,0],s=[0,0,0],i=1){return this.add(Ve(e.clone(),t,s,i),n)}beam(e,n,t,s,i=null){return this.add(Km(e,n,t,i),s)}rod(e,n,t,s,i=10){return this.add(Na(e,n,t,i),s)}dish(e,n,t=[0,0,0],s=[0,0,0]){return this.add(Ve(Jm(e),t,s,1),n)}build(e,{shadow:n=!0,receive:t=!0,cast:s=!0,name:i=""}={}){let r=[];for(let[o,a]of this.map){if(!a.length)continue;if(!o){let u=Error("undef mat in batch "+i);window.__errs.push(u.stack||String(u));continue}let l=ho(a,!1);if(!l)continue;l.computeBoundingSphere();let c=new He(l,o);if(i)c.name=i;c.castShadow=s&&n&&!o.transparent,c.receiveShadow=t&&n,e.add(c),r.push(c)}return this.map.clear(),r}}function Wt(e,n,t,{shadow:s=!1,receive:i=!1,colors:r=null,name:o=""}={}){if(!t.length)return null;let a=new On(e,n,t.length),l=new Ke,c=new Ce;for(let u=0;u<t.length;u++){let f=t[u];if(l.copy(Da(f.p||[0,0,0],f.r||[0,0,0],f.s==null?1:f.s)),a.setMatrixAt(u,l),r){if(typeof r==="function")c.set(r(f,u));else c.set(r);a.setColorAt(u,c)}}if(a.instanceMatrix.needsUpdate=!0,a.instanceColor)a.instanceColor.needsUpdate=!0;if(a.castShadow=s,a.receiveShadow=i,a.computeBoundingSphere(),o)a.name=o;return a}function Nt(e,n,t,s,i=0.26,r=5,o=null,a=10){let l=new z(t[0],t[1],t[2]),c=new z(s[0],s[1],s[2]),u=c.clone().sub(l),f=u.length();if(f<0.05)return;let d=u.clone().normalize(),v=new fn().setFromUnitVectors(or,d);e.add(Na(t,s,i,a),n);let m=Math.max(1,Math.floor(f/r));for(let x=0;x<=m;x++){let p=l.clone().lerp(c,x/m),h=new Oi(i*1.6,i*1.6,i*0.85,a,1,!1);h.applyMatrix4(new Ke().compose(p,v,new z(1,1,1))),e.add(h,o||n)}for(let[x,p]of[[l,1],[c,-1]]){let h=new Mn(i*1.25,8,6),_=d.clone().multiplyScalar(p*i*0.5);h.applyMatrix4(new Ke().makeTranslation(x.x+_.x,x.y+_.y,x.z+_.z)),e.add(h,o||n)}}function Zt(e,n,t,s,i=1.6,r=4,o=0.32,a=0.16,l=null){let c=new z(t[0],t[1],t[2]),f=new z(s[0],s[1],s[2]).clone().sub(c),d=f.length();if(d<0.1)return;let v=f.clone().normalize(),m=Math.abs(v.y)>0.92?new z(1,0,0):or,x=new z().crossVectors(m,v).normalize(),p=new z().crossVectors(v,x).normalize(),h=(R,T,g)=>c.clone().addScaledVector(x,R*i).addScaledVector(p,T*i).addScaledVector(v,g*d),_=l||n;for(let R of[-1,1])for(let T of[-1,1])e.beam(h(R,T,0).toArray(),h(R,T,1).toArray(),o,n);let w=Math.max(1,Math.round(d/r)),E=1/w;for(let R=0;R<=w;R++){let T=R*E;for(let g of[-1,1])e.beam(h(-1,g,T).toArray(),h(1,g,T).toArray(),a,_);for(let g of[-1,1])e.beam(h(g,-1,T).toArray(),h(g,1,T).toArray(),a,_);if(R<w){let g=(R+1)*E;for(let y of[-1,1])e.beam(h(-1,y,T).toArray(),h(1,y,g).toArray(),a,_);for(let y of[-1,1])e.beam(h(y,-1,T).toArray(),h(y,1,g).toArray(),a,_)}}}function gh(e,n,t,s,i=0.9,r=3.5,o=0.22,a=0.12,l=null){let c=new z(t[0],t[1],t[2]),f=new z(s[0],s[1],s[2]).clone().sub(c),d=f.length();if(d<0.2)return;let v=f.clone().normalize(),m=Math.abs(v.y)>0.92?new z(1,0,0):or,x=new z().crossVectors(m,v).normalize(),p=new z().crossVectors(v,x).normalize(),h=(w,E)=>{let R=w/3*qm+Math.PI/6;return c.clone().addScaledVector(v,E*d).addScaledVector(x,Math.cos(R)*i).addScaledVector(p,Math.sin(R)*i)};for(let w=0;w<3;w++)e.beam(h(w,0).toArray(),h(w,1).toArray(),o,n);let _=Math.max(1,Math.round(d/r));for(let w=0;w<=_;w++){let E=w/_;for(let R=0;R<3;R++)e.beam(h(R,E).toArray(),h((R+1)%3,E).toArray(),a,l||n);if(w<_){let R=(w+1)/_;for(let T=0;T<3;T++)e.beam(h(T,E).toArray(),h((T+1)%3,R).toArray(),a,l||n)}}}function uo(e,n,t,s,i,r,o,a,l=[0,0,0],c=0.5){let u=Da(a,l,[1,1,1]),f=new Lt;f.box(s,0.12,r,n,[0,i/2,0]),f.box(s,0.12,r,n,[0,-i/2,0]),f.box(0.12,i,r,n,[-s/2,0,0]),f.box(0.12,i,r,n,[s/2,0,0]);for(let d=0;d<o;d++){let v=-i/2+(d+0.5)*(i/o);f.box(s-0.2,0.06,r*0.8,t,[0,v,0],[c,0,0])}e.buildTmp(f,u)}Lt.prototype.buildTmp=function(e,n){for(let[t,s]of e.map)for(let i of s)i.applyMatrix4(n),this.add(i,t);e.map.clear()};function jm(e,n,t,s,i,r=1.1,o=2.4,a=0.055,l=0.07){let c=new z(s[0],s[1],s[2]),u=new z(i[0],i[1],i[2]),f=c.distanceTo(u);if(f<0.2)return;let d=Math.max(2,Math.round(f/o)+1);for(let v=0;v<d;v++){let m=c.clone().lerp(u,v/(d-1));e.add(Na([m.x,m.y,m.z],[m.x,m.y+r,m.z],a,6),n)}for(let v of[0.52,1])e.beam([c.x,c.y+r*v,c.z],[u.x,u.y+r*v,u.z],l,t)}function Ua(e,n,t,s,i=1.1,r=2.4){for(let o=0;o<s.length-1;o++)jm(e,n,t,s[o],s[o+1],i,r)}var $m=8;function ei(e,n){let t=document.createElement("canvas");return t.width=e,t.height=n,t}function ti(e,{srgb:n=!0,repeat:t=!0,aniso:s=!0}={}){let i=new aa(e);if(i.wrapS=t?Si:Qo,i.wrapT=t?Si:Qo,s)i.anisotropy=$m;return i.generateMipmaps=!0,i.minFilter=dc,i.magFilter=Yr,i.colorSpace=n?Zr:xc,i.needsUpdate=!0,i}function fo(e=[226,238,243],n=[160,194,206],t=11){let i=ei(512,512),r=i.getContext("2d"),o=vt(t);r.fillStyle=`rgb(${e[0]},${e[1]},${e[2]})`,r.fillRect(0,0,512,512);for(let a=0;a<512;a+=64)for(let l=0;l<512;l+=128){let c=0.94+o()*0.09;if(r.fillStyle=`rgba(${Math.floor(e[0]*c)},${Math.floor(e[1]*c)},${Math.floor(e[2]*c)},0.62)`,r.fillRect(l+2,a+2,124,60),o()>0.55)r.fillStyle=`rgba(${n[0]},${n[1]},${n[2]},0.22)`,r.fillRect(l+14+o()*40,a+12+o()*18,28+o()*20,10+o()*8)}r.strokeStyle=`rgb(${n[0]-30},${n[1]-24},${n[2]-20})`,r.lineWidth=2.4;for(let a=0;a<=512;a+=64)r.beginPath(),r.moveTo(0,a+0.5),r.lineTo(512,a+0.5),r.stroke();for(let a=0;a<512;a+=64){let l=(a/64|0)%2?64:0;for(let c=l;c<=512;c+=128)r.beginPath(),r.moveTo(c+0.5,a),r.lineTo(c+0.5,a+64),r.stroke()}r.fillStyle=`rgb(${n[0]-44},${n[1]-38},${n[2]-32})`;for(let a=4;a<512;a+=64)for(let l=8;l<512;l+=32)r.beginPath(),r.arc(l,a,1.8,0,Math.PI*2),r.fill(),r.beginPath(),r.arc(l,a+55,1.8,0,Math.PI*2),r.fill();for(let a=0;a<70;a++){r.strokeStyle=`rgba(110,150,162,${0.05+o()*0.12})`,r.lineWidth=0.7;let l=o()*512,c=o()*512;r.beginPath(),r.moveTo(l,c),r.lineTo(l+o()*28-14,c+o()*24-12),r.stroke()}for(let a=0;a<8;a++){let l=16+o()*400,c=16+o()*420;r.strokeStyle="rgba(72,94,108,0.65)",r.lineWidth=2,r.strokeRect(l,c,28+o()*20,14+o()*10),r.fillStyle="rgba(84,110,122,0.55)",r.fillRect(l+4,c+4,4,4)}return ti(i)}function xh(e=[30,54,66],n=[10,20,28],t=29){let i=ei(512,512),r=i.getContext("2d"),o=vt(t);r.fillStyle=`rgb(${e[0]},${e[1]},${e[2]})`,r.fillRect(0,0,512,512);for(let a=0;a<512;a+=32){let l=0.88+o()*0.2;r.fillStyle=`rgba(${Math.floor(e[0]*l)},${Math.floor(e[1]*l)},${Math.floor(e[2]*l)},0.65)`,r.fillRect(0,a+1,512,30)}r.strokeStyle=`rgb(${n[0]},${n[1]},${n[2]})`,r.lineWidth=1.8;for(let a=0;a<=512;a+=32)r.beginPath(),r.moveTo(0,a+0.5),r.lineTo(512,a+0.5),r.stroke();for(let a=0;a<=512;a+=96)r.beginPath(),r.moveTo(a+0.5,0),r.lineTo(a+0.5,512),r.stroke();for(let a=0;a<95;a++)r.fillStyle=`rgba(${76+o()*70},${112+o()*34},${128+o()*26},${0.03+o()*0.09})`,r.fillRect(o()*512,o()*512,8+o()*42,2+o()*8);return ti(i)}function eg(e=41){let t=ei(512,512),s=t.getContext("2d"),i=vt(e);s.fillStyle="#8b9299",s.fillRect(0,0,512,512);for(let r=0;r<512;r+=64)for(let o=0;o<512;o+=128){let a=78+Math.floor(i()*36);s.fillStyle=`rgba(${a},${a+8},${a+12},0.5)`,s.fillRect(o+1,r+1,126,62)}s.strokeStyle="#5e666e",s.lineWidth=2;for(let r=0;r<=512;r+=64)s.beginPath(),s.moveTo(0,r+0.5),s.lineTo(512,r+0.5),s.stroke();for(let r=0;r<512;r+=64)for(let o=(r/64|0)%2?64:0;o<=512;o+=128)s.beginPath(),s.moveTo(o+0.5,r),s.lineTo(o+0.5,r+64),s.stroke();for(let r=0;r<40;r++)s.fillStyle=`rgba(30,38,46,${0.02+i()*0.05})`,s.fillRect(i()*512,i()*512,20+i()*60,4+i()*10);return ti(t)}function tg(e=53){let t=ei(512,512),s=t.getContext("2d"),i=vt(e);s.fillStyle="#262e34",s.fillRect(0,0,512,512);for(let r=0;r<512;r+=128)for(let o=0;o<512;o+=256){let a=28+i()*14;s.fillStyle=`rgba(${a},${a+6},${a+10},0.55)`,s.fillRect(o+2,r+2,252,124)}s.strokeStyle="#12171c",s.lineWidth=3;for(let r=0;r<=512;r+=128)s.beginPath(),s.moveTo(0,r+0.5),s.lineTo(512,r+0.5),s.stroke();for(let r=0;r<=512;r+=256)s.beginPath(),s.moveTo(r+0.5,0),s.lineTo(r+0.5,512),s.stroke();s.strokeStyle="rgba(5,9,12,0.35)",s.lineWidth=1;for(let r=0;r<512;r+=32)s.beginPath(),s.moveTo(r+0.5,0),s.lineTo(r+0.5,512),s.stroke();for(let r=0;r<30;r++)s.strokeStyle=`rgba(8,12,15,${0.1+i()*0.25})`,s.lineWidth=2+i()*3,s.beginPath(),s.moveTo(i()*512,i()*512),s.lineTo(i()*512,i()*512),s.stroke();return ti(t)}function Fa(e=61,n="cool"){let s=ei(512,512),i=s.getContext("2d"),r=vt(e),l=n==="warm"?["#e9d7ba","#cfb184","#f2e4c7","#67717d","#3c4654","#aeb9c4","#d9b47c","#f4ecd8"]:["#b9d5e2","#8faabd","#5c778a","#d5e6ed","#293f52","#7e96a8","#e7f4f8","#3a5266"];i.fillStyle="#18252f",i.fillRect(0,0,512,512);let c=64;for(let u=0;u<8;u++)for(let f=0;f<8;f++){let d=f*c,v=u*c,m=l[Math.floor(r()*l.length)];i.fillStyle=m;let x=1+r()*5;if(r()>0.72)i.fillRect(d+x,v+x,c-x*2,c*0.42),i.fillStyle=l[Math.floor(r()*l.length)],i.fillRect(d+x,v+c*0.52,c-x*2,c*0.42);else i.fillRect(d+x,v+x,c-x*2,c-x*2);i.strokeStyle="rgba(8,15,22,0.85)",i.lineWidth=2,i.strokeRect(d+1,v+1,c-2,c-2);let h=r();if(h<0.22){i.fillStyle="rgba(10,18,26,0.75)";for(let _=0;_<5;_++)i.fillRect(d+12,v+12+_*8,c-24,3)}else if(h<0.42)i.strokeStyle="rgba(20,32,44,0.85)",i.lineWidth=3,i.beginPath(),i.arc(d+c*0.5,v+c*0.5,c*0.24,0,Math.PI*2),i.stroke(),i.fillStyle=l[Math.floor(r()*l.length)],i.beginPath(),i.arc(d+c*0.5,v+c*0.5,c*0.16,0,Math.PI*2),i.fill();else if(h<0.58)i.fillStyle="rgba(18,30,44,0.8)",i.fillRect(d+9,v+8,6,6),i.fillRect(d+c-15,v+8,6,6),i.fillRect(d+9,v+c-14,6,6),i.fillRect(d+c-15,v+c-14,6,6);if(r()>0.8)i.fillStyle=r()>0.5?"rgba(238,204,112,0.85)":"rgba(105,214,246,0.75)",i.fillRect(d+10,v+20,14+r()*18,4)}i.fillStyle="rgba(18,28,38,0.8)";for(let u=0;u<=512;u+=c)for(let f=0;f<=512;f+=c)i.beginPath(),i.arc(tn(f,4,508),tn(u,4,508),2.2,0,Math.PI*2),i.fill();return ti(s)}function ng(e=67){let t=ei(512,512),s=t.getContext("2d");s.fillStyle="#121820",s.fillRect(0,0,512,512);for(let i=-512;i<1024;i+=64)s.fillStyle="#e6bd56",s.beginPath(),s.moveTo(i,512),s.lineTo(i+32,512),s.lineTo(i+512+32,0),s.lineTo(i+512,0),s.closePath(),s.fill();s.strokeStyle="rgba(16,24,32,0.85)",s.lineWidth=4;for(let i=0;i<=512;i+=128)s.beginPath(),s.moveTo(0,i),s.lineTo(512,i),s.stroke();return ti(t)}function ig(e=73){let t=ei(512,512),s=t.getContext("2d"),i=vt(e);s.fillStyle="#0b1822",s.fillRect(0,0,512,512),s.lineCap="round";for(let r=0;r<90;r++){let o=i()*512,a=i()*512;s.strokeStyle=i()>0.3?"rgba(82,196,224,0.55)":"rgba(150,222,244,0.4)",s.lineWidth=1+i()*2.4,s.beginPath(),s.moveTo(o,a);for(let l=0;l<4;l++)o+=(i()>0.5?1:-1)*(12+i()*40),a+=(i()>0.5?1:-1)*(12+i()*40),s.lineTo(o,a);s.stroke(),s.fillStyle="rgba(132,223,250,0.9)",s.beginPath(),s.arc(o,a,2.5,0,Math.PI*2),s.fill()}for(let r=0;r<10;r++)s.strokeStyle="rgba(95,205,238,0.35)",s.strokeRect(i()*512,i()*512,30+i()*60,20+i()*40);return ti(t)}function Bt(e,n,t,s,i,r,o,a,l="left"){let c=r;e.font=`${o} ${c}px "Helvetica Neue", Arial, sans-serif`,e.fillStyle=a,e.textAlign=l,e.textBaseline="middle";let u=e.measureText(n).width;if(u>i){if(c=Math.max(10,Math.floor(c*i/u)),e.font=`${o} ${c}px "Helvetica Neue", Arial, sans-serif`,u=e.measureText(n).width,u>i)c=Math.max(10,Math.floor(c*i/u)),e.font=`${o} ${c}px "Helvetica Neue", Arial, sans-serif`}e.fillText(n,t,s)}function Bi(e){let s=ei(1024,512),i=s.getContext("2d"),c=i.createLinearGradient(0,0,0,512);c.addColorStop(0,"#071620"),c.addColorStop(0.55,"#0a2634"),c.addColorStop(1,"#030b12"),i.fillStyle=c,i.fillRect(0,0,1024,512);for(let f=0;f<512;f+=8)i.fillStyle=`rgba(120,220,245,${0.02+0.02*Math.sin(f*0.09+(e.charCodeAt(0)||0))})`,i.fillRect(0,f,1024,2);i.strokeStyle="rgba(127,225,250,0.75)",i.lineWidth=5,i.strokeRect(10,10,1004,492),i.strokeStyle="rgba(72,158,188,0.6)",i.lineWidth=2,i.strokeRect(22,22,980,468),i.strokeStyle="#8fe9ff",i.lineWidth=6;for(let[f,d,v,m]of[[10,10,1,1],[1014,10,-1,1],[10,502,1,-1],[1014,502,-1,-1]])i.beginPath(),i.moveTo(f+v*34,d),i.lineTo(f,d),i.lineTo(f,d+m*34),i.stroke();let u=vt(e.length*997+e.charCodeAt(0)*31+7);if(e==="NH12"){i.fillStyle="rgba(30,86,112,0.9)",i.fillRect(42,42,940,76),Bt(i,"ORBITAL OPERATIONS  ·  DEPARTURE CONTROL",64,78,860,32,600,"#e9fbff"),i.fillStyle="#f3c66f",i.fillRect(64,100,940,4),i.fillStyle="rgba(2,12,20,0.4)",i.fillRect(40,128,944,188),Bt(i,"NH-12",512,206,460,84,800,"#e9fbff","center"),Bt(i,"09:15   TS-31",512,292,780,78,800,"#e9fbff","center"),i.fillStyle="#8fe9ff",i.fillRect(60,302,904,4),["GATE 04  ·  LOCKED","VECTOR  HORIZON","WINDOW  09:15 → 09:42","STATUS  NOMINAL"].forEach((d,v)=>Bt(i,d,74,346+v*38,470,28,500,v===2?"#f3c66f":"#8fe9ff")),i.strokeStyle="#8fe9ff",i.lineWidth=3,i.beginPath();for(let d=0;d<=24;d++){let v=590+d*14,m=380-Math.sin(d*0.45)*34-u()*9;if(d===0)i.moveTo(v,m);else i.lineTo(v,m)}i.stroke(),i.strokeStyle="#3c7d96",i.lineWidth=1,i.strokeRect(580,320,370,120),i.fillStyle="#f3c66f",i.fillRect(590,450,88,8),i.fillStyle="#8fe9ff",i.fillRect(690,450,132,8),i.fillStyle="#3c7d96",i.fillRect(836,450,102,8)}else if(e==="HORIZON")i.fillStyle="rgba(3,14,22,0.55)",i.fillRect(30,118,964,270),Bt(i,"HORIZON",512,246,880,228,800,"#e9fbff","center"),i.fillStyle="#8fe9ff",i.fillRect(100,382,824,5),Bt(i,"ORBITAL SPACEPORT  ·  GATE 04  ·  OPEN",512,428,860,34,600,"#f3c66f","center"),Bt(i,"NH-12 09:15 TS-31",512,70,740,40,600,"#8fe9ff","center"),i.strokeStyle="rgba(132,222,244,0.35)",i.lineWidth=3,i.beginPath(),i.arc(512,246,420,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(512,246,398,0,Math.PI*2),i.stroke();else if(e==="TS31")i.fillStyle="rgba(3,14,22,0.5)",i.fillRect(50,120,924,210),Bt(i,"TS-31",512,224,780,190,800,"#e9fbff","center"),Bt(i,"TERMINAL SEQUENCE  ·  NH-12 09:15",512,404,840,34,600,"#f3c66f","center"),Bt(i,"ORBITAL SPACEPORT CONTROL",512,68,800,32,600,"#8fe9ff","center");else if(e==="ORBIT"){i.strokeStyle="#8fe9ff",i.lineWidth=8,i.beginPath(),i.arc(696.32,256,150,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(110,214,240,0.5)",i.lineWidth=2;for(let m=0;m<3;m++)i.beginPath(),i.ellipse(696.32,256,180+m*38,74+m*24,-0.35,0,Math.PI*2),i.stroke();i.fillStyle="#f3c66f",i.beginPath(),i.arc(546.32,206,16,0,Math.PI*2),i.fill(),i.fillStyle="#e9fbff",i.beginPath(),i.arc(766.32,366,10,0,Math.PI*2),i.fill();for(let m=0;m<8;m++){let x=m*0.785;i.fillStyle="#8fe9ff",i.fillRect(696.32+Math.cos(x)*142-3,256+Math.sin(x)*142-3,6,6)}Bt(i,"ORBIT VECTOR  NH-12",60,88,430,42,700,"#e9fbff"),["ALT  418 KM","INC  12.4°","PERIOD  91 MIN","WINDOW  09:15","TS-31 LOCK"].forEach((m,x)=>Bt(i,m,66,190+x*48,430,28,500,x===4?"#f3c66f":"#8fe9ff"))}else if(e==="TELEMETRY"){Bt(i,"TELEMETRY  ·  NH-12 09:15 TS-31",60,66,880,36,700,"#e9fbff");for(let f=0;f<6;f++){let d=122+f*62;i.fillStyle=f%2?"rgba(38,92,114,0.35)":"rgba(14,42,58,0.45)",i.fillRect(50,d,460,48),Bt(i,["POWER BUS","DOCK CLAMP","LIFE SUPPORT","COMM LINK","GRAV RING","THERMAL LOOP"][f],66,d+24,260,24,500,"#8fe9ff");let v=90+Math.floor(u()*120);i.fillStyle=f>3?"#f3c66f":"#65d7ef",i.fillRect(340,d+16,v,16),i.fillStyle="rgba(190,235,248,0.85)",Bt(i,`${72+Math.floor(u()*28)}%`,470,d+24,70,22,600,"#e9fbff")}i.strokeStyle="#3c7d96",i.lineWidth=2,i.strokeRect(560,120,400,300),i.strokeStyle="#8fe9ff",i.lineWidth=3;for(let f=0;f<3;f++){i.beginPath();for(let d=0;d<=40;d++){let v=570+d*9.5,m=150+f*80+Math.sin(d*0.34+f*1.7)*34;if(d===0)i.moveTo(v,m);else i.lineTo(v,m)}i.strokeStyle=f===2?"#f3c66f":"#8fe9ff",i.stroke()}}else if(e==="FEED"){let f=i.createLinearGradient(0,30,0,482);f.addColorStop(0,"#071421"),f.addColorStop(0.5,"#1a4056"),f.addColorStop(0.58,"#8a4b24"),f.addColorStop(0.65,"#291b21"),i.fillStyle=f,i.fillRect(26,26,972,460),i.fillStyle="rgba(210,130,60,0.6)",i.beginPath(),i.ellipse(690,300,250,92,-0.25,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255,215,160,0.5)",i.lineWidth=8,i.beginPath(),i.ellipse(690,304,390,62,-0.42,0,Math.PI*2),i.stroke(),i.fillStyle="#111a22",i.fillRect(26,330,972,156),i.fillStyle="#e6bd56",i.fillRect(140,345,520,7),i.fillStyle="#69d8f3",i.fillRect(78,360,140,16),i.fillStyle="#eef7ff";for(let d=0;d<30;d++)i.fillRect(90+d*27,316-Math.floor(u()*24),14,16+Math.floor(u()*24));i.strokeStyle="#8fe9ff",i.lineWidth=4,i.strokeRect(50,282,460,190),Bt(i,"FEED 04  ·  APRON / GATE 04",64,64,820,30,600,"#e9fbff"),Bt(i,"NH-12 09:15 TS-31",640,464,320,26,600,"#f3c66f","center")}else if(e==="MAP"){i.strokeStyle="rgba(100,195,222,0.3)",i.lineWidth=1;for(let f=50;f<1024;f+=46)i.beginPath(),i.moveTo(f,30),i.lineTo(f,482),i.stroke();for(let f=50;f<512;f+=46)i.beginPath(),i.moveTo(30,f),i.lineTo(994,f),i.stroke();i.strokeStyle="#8fe9ff",i.lineWidth=5,i.beginPath(),i.moveTo(100,470),i.bezierCurveTo(280,340,340,170,540,130),i.stroke(),i.beginPath(),i.moveTo(540,130),i.bezierCurveTo(700,170,820,330,940,430),i.stroke(),i.strokeStyle="#f3c66f",i.lineWidth=4,i.beginPath(),i.moveTo(240,460),i.bezierCurveTo(420,320,560,300,800,120),i.stroke(),i.fillStyle="rgba(52,110,135,0.7)";for(let[f,d,v,m]of[[150,110,120,80],[660,90,150,70],[440,330,130,88],[820,320,90,100]])i.fillRect(f,d,v,m);i.fillStyle="#8fe9ff",i.beginPath(),i.arc(540,200,28,0,Math.PI*2),i.fill(),i.fillStyle="#f3c66f",i.beginPath(),i.arc(380,280,20,0,Math.PI*2),i.fill(),Bt(i,"APRON MAP  ·  NH-12 09:15 TS-31",60,68,860,36,700,"#e9fbff"),Bt(i,"HORIZON  ·  GATE 04",640,460,320,28,600,"#f3c66f","right")}else{Bt(i,"SYSTEM STATUS  ·  NH-12 09:15 TS-31",70,80,860,38,700,"#e9fbff");for(let f=0;f<12;f++){let d=90+u()*200;i.fillStyle=f%3===0?"#f3c66f":f%3===1?"#8fe9ff":"#86dff5",i.fillRect(80+f*74,430-d,42,d)}i.strokeStyle="#8fe9ff",i.lineWidth=3,i.strokeRect(70,430,880,8),Bt(i,"HORIZON",860,460,180,30,700,"#f3c66f","right")}return i.fillStyle="rgba(180,230,248,0.05)",i.beginPath(),i.moveTo(0,0),i.lineTo(280,0),i.lineTo(90,512),i.lineTo(0,512),i.closePath(),i.fill(),ti(s,{repeat:!1,srgb:!0})}function Ds(e,{fg:n="#d8f6ff",accent:t="#6fd7f2",sub:s="",W:i=512,H:r=128,seed:o=5}={}){let a=ei(i,r),l=a.getContext("2d"),c=vt(o);if(l.fillStyle="#0a141d",l.fillRect(0,0,i,r),l.fillStyle="rgba(22,48,64,0.85)",l.fillRect(8,8,i-16,r-16),l.strokeStyle="#223846",l.lineWidth=3,l.strokeRect(8,8,i-16,r-16),l.fillStyle=t,l.fillRect(18,r-26,i-36,7),Bt(l,e,i/2,s?r*0.4:r*0.5,i-48,Math.min(r*0.38,84),700,n,"center"),s)Bt(l,s,i/2,r*0.68,i-60,Math.min(r*0.2,32),600,t,"center");l.fillStyle="rgba(120,142,156,0.8)";for(let[u,f]of[[14,14],[i-14,14],[14,r-14],[i-14,r-14]])l.beginPath(),l.arc(u,f,3,0,Math.PI*2),l.fill();for(let u=0;u<12;u++)l.fillStyle=`rgba(4,8,12,${0.04+c()*0.08})`,l.fillRect(c()*i,c()*r,12+c()*40,1+c()*4);return ti(a,{repeat:!1})}function sg(e="rgba(210,245,255,1)",n="rgba(70,190,235,0)"){let s=ei(128,128),i=s.getContext("2d"),r=i.createRadialGradient(64,64,0,64,64,64);return r.addColorStop(0,e),r.addColorStop(0.32,"rgba(120,222,248,0.5)"),r.addColorStop(1,n),i.fillStyle=r,i.fillRect(0,0,128,128),ti(s,{repeat:!1})}function rg(){let n=ei(128,128),t=n.getContext("2d"),s=vt(97),i=t.createRadialGradient(64,64,2,64,64,64);i.addColorStop(0,"rgba(205,235,248,0.7)"),i.addColorStop(0.45,"rgba(120,190,220,0.32)"),i.addColorStop(1,"rgba(90,160,200,0)"),t.fillStyle=i,t.fillRect(0,0,128,128);for(let r=0;r<18;r++)t.fillStyle=`rgba(180,220,240,${0.02+s()*0.05})`,t.beginPath(),t.arc(64+(s()-0.5)*50,64+(s()-0.5)*50,8+s()*18,0,Math.PI*2),t.fill();return ti(n,{repeat:!1})}function vh(){let e={};return e.armor=fo([228,240,245],[158,192,204],13),e.armorBlue=fo([176,208,222],[106,146,172],23),e.armorGrey=fo([186,196,204],[122,134,146],37),e.armorWarm=fo([232,224,206],[172,152,122],43),e.hull=xh([30,54,66],[8,16,24],31),e.hullDeep=xh([16,30,44],[4,8,14],47),e.concrete=eg(41),e.deck=tg(53),e.greebleCool=Fa(61,"cool"),e.greebleWarm=Fa(67,"warm"),e.greebleDeep=Fa(71,"cool"),e.hazard=ng(79),e.circuit=ig(83),e.displayNH12=Bi("NH12"),e.displayHorizon=Bi("HORIZON"),e.displayTS31=Bi("TS31"),e.displayOrbit=Bi("ORBIT"),e.displayTelemetry=Bi("TELEMETRY"),e.displayFeed=Bi("FEED"),e.displayMap=Bi("MAP"),e.displayStatus=Bi("STATUS"),e.glow=sg(),e.puff=rg(),e.signHorizon=Ds("HORIZON",{fg:"#e9fbff",accent:"#77dfef",sub:"ORBITAL SPACEPORT · GATE 04",seed:8}),e.signApron=Ds("APRON 04",{fg:"#e8f6ff",accent:"#e7c05a",sub:"DOCK B-12 · FREIGHT",seed:9}),e.signControl=Ds("CONTROL  TS-31",{fg:"#dff8ff",accent:"#69d8f2",sub:"NH-12 · 09:15 WINDOW",seed:10}),e.signDock=Ds("DOCKING RING",{fg:"#e6f6ff",accent:"#f0bd58",sub:"HABITAT · SECTOR 9",seed:11}),e.signTunnel=Ds("HEX TRANSIT · EXIT",{fg:"#e6fbff",accent:"#7ee4f4",sub:"TERMINAL HALL",seed:12}),e.signHangar=Ds("HANGAR",{fg:"#dff5ff",accent:"#efc25a",sub:"SERVICE BAY",seed:13,W:512,H:160}),e}var og=null;function _t(e,n={}){return new wi({...n,...e})}function In(e,n={}){return new ua({...n,...e})}function _h(e){let n={},t=(o,a,l)=>(o.repeat.set(a,l),o);n.armor=In({color:14148842,map:t(e.armor,2,2),metalness:0.32,roughness:0.34,clearcoat:0.45,clearcoatRoughness:0.22,envMapIntensity:1.05}),n.armorFine=In({color:14806514,map:t(e.armor,4,4),metalness:0.28,roughness:0.3,clearcoat:0.55,clearcoatRoughness:0.18,envMapIntensity:1.15}),n.armorBlue=In({color:10338002,map:t(e.armorBlue,2,2),metalness:0.5,roughness:0.3,clearcoat:0.42,clearcoatRoughness:0.24,envMapIntensity:1.15}),n.armorBlueFine=In({color:11127003,map:t(e.armorBlue,4,4),metalness:0.48,roughness:0.28,clearcoat:0.46,clearcoatRoughness:0.2,envMapIntensity:1.2}),n.armorGrey=In({color:10858939,map:t(e.armorGrey,2,2),metalness:0.45,roughness:0.38,clearcoat:0.3,clearcoatRoughness:0.3,envMapIntensity:1}),n.armorWarm=In({color:14670279,map:t(e.armorWarm,2,2),metalness:0.22,roughness:0.36,clearcoat:0.38,clearcoatRoughness:0.28,envMapIntensity:0.95}),n.hull=In({color:8297131,map:t(e.hull,2,2),metalness:0.82,roughness:0.38,clearcoat:0.16,clearcoatRoughness:0.35,envMapIntensity:1.15}),n.hullFine=In({color:7113373,map:t(e.hull,4,4),metalness:0.86,roughness:0.34,clearcoat:0.12,envMapIntensity:1.2}),n.hullDeep=_t({color:5994896,map:t(e.hullDeep,2,2),metalness:0.78,roughness:0.46,envMapIntensity:0.9}),n.steel=_t({color:8295843,metalness:0.9,roughness:0.26,envMapIntensity:1.2}),n.steelBright=_t({color:11716562,metalness:0.92,roughness:0.2,envMapIntensity:1.35}),n.darkSteel=_t({color:2439754,metalness:0.86,roughness:0.34,envMapIntensity:1}),n.navy=_t({color:793126,metalness:0.55,roughness:0.5,envMapIntensity:0.8}),n.rubber=_t({color:725013,metalness:0.05,roughness:0.94,envMapIntensity:0.4,map:e.hullDeep}),n.trimWarm=_t({color:12822138,metalness:0.78,roughness:0.32,envMapIntensity:1}),n.yellowPaint=_t({color:15252818,metalness:0.55,roughness:0.42,envMapIntensity:0.9}),n.yellowSoft=_t({color:14200395,metalness:0.4,roughness:0.55,envMapIntensity:0.7}),n.orangeMat=_t({color:13928261,metalness:0.55,roughness:0.42,envMapIntensity:0.9}),n.deck=_t({color:9147035,map:t(e.deck,3,3),metalness:0.28,roughness:0.66,envMapIntensity:0.55}),n.deckFine=_t({color:9410208,map:t(e.deck,8,8),metalness:0.24,roughness:0.6,envMapIntensity:0.6}),n.deckPanel=_t({color:1844782,metalness:0.5,roughness:0.44,envMapIntensity:0.85}),n.concrete=_t({color:9608614,map:t(e.concrete,2,2),metalness:0.2,roughness:0.72,envMapIntensity:0.6}),n.greebleCool=_t({color:13097442,map:t(e.greebleCool,1,1),metalness:0.52,roughness:0.46,envMapIntensity:0.95}),n.greebleDeep=_t({color:7569294,map:t(e.greebleDeep,1,1),metalness:0.66,roughness:0.42,envMapIntensity:1}),n.greebleWarm=_t({color:14207148,map:t(e.greebleWarm,1,1),metalness:0.42,roughness:0.5,envMapIntensity:0.9}),n.greebleOnce=_t({color:11978705,map:e.greebleCool,metalness:0.56,roughness:0.48,envMapIntensity:0.95}),n.circuit=_t({color:9155784,map:e.circuit,metalness:0.62,roughness:0.34,envMapIntensity:1.05}),n.hazard=_t({color:12895944,map:t(e.hazard,2,2),metalness:0.4,roughness:0.52,envMapIntensity:0.8}),n.glass=In({color:9425124,metalness:0.08,roughness:0.05,transparent:!0,opacity:0.27,side:Hn,depthWrite:!1,envMapIntensity:1.8,clearcoat:1,clearcoatRoughness:0.03}),n.glassBlue=In({color:4830426,metalness:0.1,roughness:0.04,transparent:!0,opacity:0.32,side:Hn,depthWrite:!1,envMapIntensity:1.9,clearcoat:1}),n.glassDeep=In({color:1924473,metalness:0.14,roughness:0.06,transparent:!0,opacity:0.4,side:Hn,depthWrite:!1,envMapIntensity:1.5,clearcoat:1}),n.glassWarm=In({color:11968641,metalness:0.05,roughness:0.08,transparent:!0,opacity:0.24,side:Hn,depthWrite:!1,envMapIntensity:1.3,clearcoat:0.8});let s=(o,a,l,c=0.3)=>_t({color:o,emissive:a,emissiveIntensity:l,metalness:0.25,roughness:c,envMapIntensity:0.5});n.cyanGlow=s(530724,4579314,2.7),n.cyanStrong=s(664112,7662847,3.4),n.cyanSoft=s(1187882,5228004,1.3),n.whiteGlow=s(1712940,14742783,3),n.whiteSoft=s(2107953,13822455,1.55),n.warmGlow=s(3221277,16766880,2.5),n.warmSoft=s(3287584,16107914,1.35),n.amberGlow=s(3023636,15972692,2.3),n.cyanWindow=s(661539,6475752,1.55),n.whiteWindow=s(1451566,13955324,1.75),n.warmWindow=s(2498326,15188620,1.35),n.orangeWindow=s(2759186,15770975,1.3),n.emissiveBlack=_t({color:132618,emissive:2239542,emissiveIntensity:0.4,roughness:0.6});let i=(o,a=1.2)=>_t({color:16777215,map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:a,metalness:0.1,roughness:0.36,envMapIntensity:0.25,toneMapped:!1});n.screenNH12=i(e.displayNH12,1),n.screenHorizon=i(e.displayHorizon,1.02),n.screenTS31=i(e.displayTS31,0.95),n.screenOrbit=i(e.displayOrbit,1.5),n.screenHologram=n.screenOrbit,n.screenTelemetry=i(e.displayTelemetry,1.35),n.screenFeed=i(e.displayFeed,1.45),n.screenMap=i(e.displayMap,1.35),n.screenStatus=i(e.displayStatus,1.35);let r=(o,a=0.85)=>_t({color:16777215,map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:a,metalness:0.15,roughness:0.5,envMapIntensity:0.3});return n.signHorizon=r(e.signHorizon,0.9),n.signApron=r(e.signApron,0.8),n.signControl=r(e.signControl,0.85),n.signDock=r(e.signDock,0.8),n.signTunnel=r(e.signTunnel,0.9),n.signHangar=r(e.signHangar,0.8),n.whiteSeat=In({color:15856883,map:t(e.armorWarm,3,3),metalness:0.1,roughness:0.27,clearcoat:0.62,clearcoatRoughness:0.16,envMapIntensity:1.1}),n.whitePanel=In({color:15133676,map:t(e.armor,2,2),metalness:0.25,roughness:0.32,clearcoat:0.4,clearcoatRoughness:0.25,envMapIntensity:1.05}),n.whiteGloss=_t({color:15330800,metalness:0.18,roughness:0.16,envMapIntensity:1.2}),n.creamPanel=_t({color:14275781,metalness:0.18,roughness:0.42,envMapIntensity:0.8}),n.chrome=_t({color:12174536,metalness:0.96,roughness:0.12,envMapIntensity:1.4}),n.skin=_t({color:10195332,metalness:0,roughness:0.82,envMapIntensity:0.3}),n.uniform=_t({color:16777215,metalness:0.05,roughness:0.66,envMapIntensity:0.4}),n.visor=_t({color:2700346,metalness:0.35,roughness:0.32,envMapIntensity:0.8}),n.holo=new Pn({color:9234687,map:e.displayOrbit,transparent:!0,opacity:0.72,blending:qt,depthWrite:!1,side:Hn,toneMapped:!0}),og=n,n}var Dt={x:-560,y:330,z:-2150,R:700,normal:new z(0.34,0.88,0.32).normalize(),light:new z(-0.48,0.42,0.77).normalize(),inner:1.28,outer:2.74},ag=`
varying vec3 vObj;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vObj = normalize(position);
  vNormal = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,lg=`
precision highp float;
uniform float uTime;
uniform vec3 uLight;
varying vec3 vObj;
varying vec3 vNormal;
varying vec3 vView;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                 mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                 mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) {
  float v = 0.0, a = 0.55;
  for (int i = 0; i < 5; i++) {
    v += a * noise3(p);
    p = p * 2.07 + vec3(11.3, 4.1, 7.9);
    a *= 0.49;
  }
  return v;
}
vec3 bandPalette(float t, vec3 p) {
  // warm amber / cream / coral belts
  vec3 c0 = vec3(0.98, 0.80, 0.50);
  vec3 c1 = vec3(0.86, 0.55, 0.27);
  vec3 c2 = vec3(0.70, 0.37, 0.17);
  vec3 c3 = vec3(1.00, 0.88, 0.68);
  vec3 c4 = vec3(0.57, 0.27, 0.13);
  vec3 col = mix(c0, c1, smoothstep(0.0, 0.26, t));
  col = mix(col, c2, smoothstep(0.24, 0.47, t) * (0.55 + 0.45 * sin(p.x * 9.0)));
  col = mix(col, c3, smoothstep(0.46, 0.64, t));
  col = mix(col, c4, smoothstep(0.58, 0.68, t));
  col = mix(col, c1, smoothstep(0.68, 0.80, t));
  col = mix(col, c0, smoothstep(0.80, 1.0, t));
  return col;
}
void main() {
  vec3 p = vObj;
  float t = uTime * 0.008;
  // zonal flow warp: longitudes drift at different speeds by latitude
  float lat = p.y;
  float flow = t * (0.22 + lat * 0.35);
  vec3 q = vec3(p.x * cos(flow) - p.z * sin(flow), p.y, p.x * sin(flow) + p.z * cos(flow));
  float warp = fbm(q * 5.6 + vec3(2.0, t, 0.0)) * 0.17;
  float latN = clamp(lat * 0.5 + 0.5 + warp * 0.5 + (fbm(q * 13.0) - 0.5) * 0.06, 0.0, 1.0);
  float bandMain = sin(latN * 42.0 + warp * 12.0) * 0.5 + 0.5;
  float bandBand = smoothstep(0.35, 0.69, bandMain);
  float tIdx = clamp(latN * 0.72 + bandBand * 0.28, 0.0, 1.0);
  vec3 col = bandPalette(tIdx, q);
  // push saturation so ACES keeps a warm amber read instead of pale cream
  col = max(mix(vec3(dot(col, vec3(0.333))), col, 1.75), 0.0);
  // swirl detail: cream filaments, amber storms, dark barges
  float f = fbm(q * 32.0 + vec3(7.3, 2.1, t * 2.0));
  float plume = smoothstep(0.53, 0.76, fbm(q * 12.0 + vec3(0.0, t * 1.2, 3.0)));
  col = mix(col, vec3(1.0, 0.92, 0.74), plume * 0.46);
  col *= 0.86 + 0.3 * (f - 0.5) + 0.03 * sin(p.y * 95.0);
  // one large storm oval in the southern hemisphere
  vec3 sc = normalize(vec3(-0.56, -0.36, 0.75));
  float sd = dot(q, sc);
  vec3 sx = normalize(cross(sc, vec3(0.0, 1.0, 0.0)));
  vec3 sy = normalize(cross(sc, sx));
  float u = dot(q, sx), v = dot(q, sy);
  float storm = exp(-(u * u / 0.028 + v * v / 0.012));
  col = mix(col, vec3(0.93, 0.63, 0.31) * (0.8 + 0.35 * sin(atan(v, u) * 3.0)), storm * 0.75);
  // small circulation systems
  float storm2 = exp(-(pow(dot(q, normalize(vec3(0.25, 0.22, -0.94))) - 0.84, 2.0)) * 38.0);
  col = mix(col, vec3(1.0, 0.86, 0.63), storm2 * 0.6);
  // lighting: warm sun from upper-left-front, limb falloff, rim glow
  vec3 n = normalize(vNormal);
  vec3 l = normalize(uLight);
  float ndl = max(dot(n, l), 0.0);
  float wrap = pow(clamp(0.42 + ndl * 0.75, 0.0, 1.0), 1.15);
  float limb = pow(1.0 - clamp(dot(n, normalize(vView)), 0.0, 1.0), 2.2);
  vec3 lit = col * (0.36 + wrap * 1.55);
  lit += vec3(0.95, 0.55, 0.24) * limb * 0.26 * (0.35 + ndl);
  // polar cooler, bluer caps
  lit = mix(lit, lit * vec3(0.82, 0.87, 1.02), smoothstep(0.52, 0.9, abs(p.y)) * 0.5);
  gl_FragColor = vec4(lit, 1.0);
}
`;function cg(e,n){let t=new ct,s=Dt.normal,i=new z(1,0,0).sub(s.clone().multiplyScalar(s.x)).normalize(),r=new z().crossVectors(s,i).normalize(),o=Dt.R,a=o*Dt.inner,l=o*Dt.outer,c=[{a:1.2,b:1.43,weight:0.16,size:[11,17],bright:0.35,hue:0},{a:1.43,b:1.86,weight:0.3,size:[11,19],bright:1,hue:1},{a:1.86,b:2.03,weight:0.1,size:[10,16],bright:0.55,hue:2},{a:2.08,b:2.43,weight:0.29,size:[12,20],bright:0.8,hue:1},{a:2.45,b:2.49,weight:0.05,size:[9,13],bright:0.95,hue:0},{a:2.56,b:2.68,weight:0.1,size:[8,12],bright:0.4,hue:3}],u=[[1,0.8,0.46],[0.97,0.7,0.34],[0.84,0.58,0.26],[0.71,0.47,0.22],[1,0.92,0.72],[0.58,0.35,0.16]],f=[],d=[],v=[],m=[],x=35000,p=c.reduce((P,C)=>P+C.weight,0);for(let P of c){let C=Math.floor(x*P.weight/p),M=o*P.a,L=o*P.b;for(let N=0;N<C;N++){let O=(n()+n())/2,G=M+(L-M)*O,H=n()*Math.PI*2,Z=1+0.012*Math.sin(H*3+G*0.0011),ie=G*Z,V=0.52+0.48*Math.sin(ie*0.018+Math.sin(H*7)*0.5);if(n()>V*1.12)continue;let J=(n()-0.5)*o*(0.0012+0.0014*(G-a)/(l-a)),ae=(i.x*Math.cos(H)+r.x*Math.sin(H))*ie+s.x*J,le=(i.y*Math.cos(H)+r.y*Math.sin(H))*ie+s.y*J,se=(i.z*Math.cos(H)+r.z*Math.sin(H))*ie+s.z*J;f.push(ae,le,se);let oe=0.72+0.3*Math.sin(H*11+G*0.004)+0.25*(n()-0.5),Ee=u[(P.hue+Math.floor(n()*3))%u.length],Me=tn(P.bright*oe*(0.55+n()*0.55),0.2,1.35);d.push(Ee[0]*Me,Ee[1]*Me,Ee[2]*Me)}}for(let P=0;P<3600;P++){let C=c[Math.floor(n()*c.length)],M=o*Ye(C.a,C.b,n()),N=Math.floor(n()*6)*(Math.PI/3)+0.2+(n()-0.5)*0.07+(n()-0.5)*0.01,O=(n()-0.5)*o*0.004,G=(i.x*Math.cos(N)+r.x*Math.sin(N))*M+s.x*O,H=(i.y*Math.cos(N)+r.y*Math.sin(N))*M+s.y*O,Z=(i.z*Math.cos(N)+r.z*Math.sin(N))*M+s.z*O;v.push(G,H,Z),m.push(0.7+n()*0.25,0.52+n()*0.25,0.32+n()*0.15)}let h=new mt;h.setAttribute("position",new ze(f,3)),h.setAttribute("color",new ze(d,3));let _=new Bn({size:20,map:e.glow,vertexColors:!0,transparent:!0,opacity:0.52,blending:qt,depthWrite:!1,sizeAttenuation:!0,alphaTest:0.01,toneMapped:!1}),w=new zn(h,_);w.name="planetRingMain",w.frustumCulled=!1,t.add(w);let E=[],R=[];for(let P=0;P<9000;P++){let C=c[Math.floor(n()*c.length)],M=n()>0.5?C.a:C.b,L=o*(M+(n()-0.5)*0.025),N=n()*Math.PI*2,O=(i.x*Math.cos(N)+r.x*Math.sin(N))*L,G=(i.y*Math.cos(N)+r.y*Math.sin(N))*L,H=(i.z*Math.cos(N)+r.z*Math.sin(N))*L;E.push(O,G,H),R.push(1,0.84+n()*0.1,0.58+n()*0.14)}let T=new mt;T.setAttribute("position",new ze(E,3)),T.setAttribute("color",new ze(R,3));let g=new Bn({size:11,map:e.glow,vertexColors:!0,transparent:!0,opacity:0.62,blending:qt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}),y=new zn(T,g);y.frustumCulled=!1,t.add(y);let b=new mt;b.setAttribute("position",new ze(v,3)),b.setAttribute("color",new ze(m,3));let U=new Bn({size:9,map:e.glow,vertexColors:!0,transparent:!0,opacity:0.25,blending:qt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}),S=new zn(b,U);S.frustumCulled=!1,t.add(S);let D=new He(new eo(o*1.18,o*2.78,96,1),new Pn({color:13209942,transparent:!0,opacity:0.045,blending:qt,depthWrite:!1,side:Hn,toneMapped:!1}));return D.quaternion.setFromUnitVectors(new z(0,0,1),s),D.renderOrder=-1,t.add(D),{group:t,U:i,V:r,N:s}}function hg(e,n,t,s){let i=Dt.R,r=[{a:1.18,s:13,off:0.4,col:14205089},{a:2.02,s:9,off:2.1,col:12168605},{a:2.56,s:15,off:4.4,col:15128258},{a:3.35,s:34,off:1.2,col:13348493},{a:-3.95,s:40,off:3.3,col:13676944}],{U:o,V:a,N:l}=c();function c(){let u=Dt.normal,f=new z(1,0,0).sub(u.clone().multiplyScalar(u.x)).normalize(),d=new z().crossVectors(u,f).normalize();return{U:f,V:d,N:u}}for(let u of r){let f=i*Math.abs(u.a),d=u.off,v=u.a>0?1:-1,m=(o.x*Math.cos(d)+a.x*Math.sin(d))*f+l.x*(v*26),x=(o.y*Math.cos(d)+a.y*Math.sin(d))*f+l.y*(v*26),p=(o.z*Math.cos(d)+a.z*Math.sin(d))*f+l.z*(v*26),h=new Qr(u.s,1),_=new wi({color:u.col,roughness:0.8,metalness:0.03,emissive:u.col,emissiveIntensity:0.24,flatShading:!0,fog:!1}),w=new He(h,_);w.position.set(m,x,p),w.name="ringMoon",e.add(w);let E=new Ot(u.col,0,0);E.visible=!1}return r}function yh(e,n,t){let s=vt(7741),i=new ct;i.name="gasGiant",i.position.set(Dt.x,Dt.y,Dt.z);let r=new He(new Mn(Dt.R*1.032,64,40),new ft({transparent:!0,blending:qt,side:Ts,depthWrite:!1,toneMapped:!1,uniforms:{uColor:{value:new Ce(13994574)}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 uColor; varying vec3 vN; varying vec3 vV; void main(){ float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 3.0); gl_FragColor = vec4(uColor * rim * 0.55, rim * 0.36); }"}));r.name="giantAtmo",i.add(r);let o=new ft({uniforms:{uTime:{value:0},uLight:{value:Dt.light.clone()}},vertexShader:ag,fragmentShader:lg,toneMapped:!1}),a=new He(new Mn(Dt.R,128,96),o);a.name="giantSurface",i.add(a);let{group:l}=cg(n,s);l.name="giantRings",i.add(l),hg(i,s,n,t);let c=420,u=[],f=[],d=Dt.normal,v=new z(1,0,0).sub(d.clone().multiplyScalar(d.x)).normalize(),m=new z().crossVectors(d,v).normalize();for(let E=0;E<c;E++){let R=s()*Math.PI*2,T=Dt.R*Ye(1.27,2.78,s()),g=(v.x*Math.cos(R)+m.x*Math.sin(R))*T,y=(v.y*Math.cos(R)+m.y*Math.sin(R))*T,b=(v.z*Math.cos(R)+m.z*Math.sin(R))*T;u.push(g,y,b),f.push(1,0.78,0.5)}let x=new mt;x.setAttribute("position",new ze(u,3)),x.setAttribute("color",new ze(f,3));let p=new Bn({size:42,map:n.glow,vertexColors:!0,transparent:!0,opacity:0.1,blending:qt,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}),h=new zn(x,p);h.name="ringHalo",h.frustumCulled=!1,i.add(h);let _=new js(16764822,1.25);_.position.set(Dt.x-800,Dt.y+480,Dt.z-420),_.target.position.set(0,20,-200),_.name="farWarmKey",e.add(_),e.add(_.target);let w=new Ot(14918236,1800,2400,1.9);return w.position.set(Dt.x-220,Dt.y-140,Dt.z+640),w.name="giantRim",e.add(w),e.add(i),{group:i,surface:a,atmo:r,ringGroup:l,surfMat:o,update(E){o.uniforms.uTime.value=E,l.rotation.y=E*0.0012,l.rotation.z=Math.sin(E*0.026)*0.008,i.position.y=Dt.y+Math.sin(E*0.035)*3.5}}}var ug=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,dg=`
precision highp float;
varying vec3 vDir;
uniform vec3 uPlanetDir;
uniform vec3 uPortDir;
uniform float uTime;

float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float noise3(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
                 mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
                 mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise3(p);
    p = p * 2.03 + vec3(3.7, 1.9, 8.2);
    a *= 0.5;
  }
  return v;
}
float band(vec3 p, vec3 n, float width) {
  float d = dot(p, n);
  return exp(-d * d / (width * width));
}
void main() {
  vec3 d = normalize(vDir);
  // vertical gradient: deep navy zenith to smoky blue horizon
  float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 zen = vec3(0.006, 0.011, 0.028);
  vec3 mid = vec3(0.028, 0.060, 0.120);
  vec3 hor = vec3(0.095, 0.170, 0.270);
  vec3 col = mix(hor, mid, smoothstep(0.42, 0.62, h));
  col = mix(col, zen, smoothstep(0.60, 0.95, h));

  // blue nebula clouds sweeping across the dust lanes
  float n1 = fbm(d * 3.8 + vec3(0.0, uTime * 0.004, 1.4));
  float n2 = fbm(d * 9.0 + vec3(4.2, 1.1, uTime * 0.002));
  float clouds = smoothstep(0.44, 0.76, n1 * 0.7 + n2 * 0.3);
  col += vec3(0.055, 0.115, 0.185) * clouds * (0.55 + 0.45 * band(d, normalize(vec3(0.1, 0.4, -0.9)), 0.48));
  col += vec3(0.035, 0.075, 0.145) * smoothstep(0.5, 0.85, n2) * 0.5;

  // milky band tilted across the sky
  vec3 mn = normalize(vec3(0.44, 0.22, 0.86));
  float mw = band(d, mn, 0.19);
  float mwNoise = fbm(d * 11.0 + vec3(2.1, 5.7, 0.3));
  float mwDust = smoothstep(0.43, 0.64, mwNoise);
  col += vec3(0.15, 0.22, 0.34) * mw * (0.35 + 0.65 * mwDust) * 0.85;
  col += vec3(0.05, 0.07, 0.12) * mw * (1.0 - mwDust);

  // warm glow behind gas giant (prevents hard cut-out edge, adds depth)
  float pg = max(dot(d, normalize(uPlanetDir)), 0.0);
  float halo = pow(pg, 9.0) * 0.27 + pow(pg, 40.0) * 0.55 + pow(pg, 180.0) * 0.55;
  col += vec3(0.62, 0.35, 0.16) * halo * 0.75;
  col += vec3(0.14, 0.18, 0.26) * pow(pg, 6.0) * 0.35;

  // port light pollution / luminous apron atmosphere low in the sky
  float pd = max(dot(d, normalize(uPortDir)), 0.0);
  col += vec3(0.026, 0.065, 0.105) * pow(pd, 3.0) * 0.55;
  // thin horizontal blue haze layers hugging the horizon
  float hband = exp(-pow((d.y - 0.02) / 0.055, 2.0));
  col += vec3(0.055, 0.095, 0.14) * hband * (0.4 + 0.6 * fbm(d * 13.0 + vec3(0.0, 0.0, uTime * 0.002)));
  // faint aurora curtains high on the left
  float aur = smoothstep(0.58, 0.78, fbm(vec3(d.x * 5.0, d.y * 8.0 + uTime * 0.004, d.z * 3.0)));
  col += vec3(0.018, 0.08, 0.11) * aur * smoothstep(0.15, 0.65, d.y) * 0.38;

  // subtle vignette-like darkening away from horizon
  col *= 0.94 + 0.06 * smoothstep(0.0, 0.6, h);

  gl_FragColor = vec4(col, 1.0);
}`;function fg(e,n){let t=new ct;t.name="starfield";let s=[{count:5200,size:[3.2,8.5],opacity:0.85,band:0.35},{count:1200,size:[8,16],opacity:0.9,band:0.5}],i=new z(0.44,0.22,0.86).normalize();for(let r=0;r<s.length;r++){let o=s[r],a=[],l=[];for(let d=0;d<o.count;d++){let v,m,x,p;do v=e()*2-1,m=e()*2-1,x=e()*2-1,p=Math.sqrt(v*v+m*m+x*x);while(p<0.1||p>1);if(v/=p,m/=p,x/=p,e()<o.band*(0.4+0.6*Math.exp(-Math.pow((v*i.x+m*i.y+x*i.z)/0.24,2)))){let g=v*i.x+m*i.y+x*i.z;v-=i.x*g*0.72,m-=i.y*g*0.72,x-=i.z*g*0.72;let y=Math.sqrt(v*v+m*m+x*x)||1;v/=y,m/=y,x/=y}if(m<-0.28&&e()>0.35){m=Math.abs(m)*0.4+0.02;let g=Math.sqrt(v*v+m*m+x*x)||1;v/=g,m/=g,x/=g}let h=6400;a.push(v*h,m*h,x*h);let _=e(),w,E,R;if(_<0.52)w=0.75,E=0.86,R=1;else if(_<0.78)w=1,E=0.92,R=0.82;else if(_<0.92)w=0.86,E=0.93,R=0.97;else w=1,E=0.68,R=0.45;let T=0.55+e()*0.6;l.push(w*T,E*T,R*T)}let c=new mt;c.setAttribute("position",new ze(a,3)),c.setAttribute("color",new ze(l,3));let u=new Bn({size:Ye(o.size[0],o.size[1],e())+(r===0?1:1.5),sizeAttenuation:!1,map:n.glow,vertexColors:!0,transparent:!0,opacity:o.opacity,blending:qt,depthWrite:!1,toneMapped:!1,alphaTest:0.01}),f=new zn(c,u);f.name="starsLayer"+r,f.frustumCulled=!1,f.renderOrder=-9,t.add(f)}return t}function pg(e,n){let t=new ct;t.name="nebulaVeils";let s=[{pos:[-1900,900,-5200],rot:[0.1,0.3,0.22],w:5600,h:2600,color:2050936,opacity:0.1},{pos:[1250,1300,-5600],rot:[-0.12,-0.25,-0.3],w:6200,h:3000,color:2374506,opacity:0.075},{pos:[-500,-100,-4200],rot:[0.02,0.1,0],w:8000,h:1300,color:2910858,opacity:0.06}];for(let i of s){let r=new Ft(i.w,i.h,1,1),o=new Pn({color:i.color,transparent:!0,opacity:i.opacity,blending:qt,depthWrite:!1,side:Hn,toneMapped:!1,fog:!1}),a=new He(r,o);a.position.set(...i.pos),a.rotation.set(...i.rot),a.renderOrder=-8,a.frustumCulled=!1,t.add(a)}return t}function Sh(e,n){let t=vt(9351),s=new Mn(7200,40,22),i=new ft({vertexShader:ug,fragmentShader:dg,side:Ts,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uPlanetDir:{value:new z(Dt.x,Dt.y,Dt.z).normalize()},uPortDir:{value:new z(0,0.12,-1).normalize()}}}),r=new He(s,i);r.name="skyDome",r.renderOrder=-10,r.frustumCulled=!1,e.add(r);let o=fg(t,n);o.position.set(0,0,0),e.add(o);let a=pg(n,t);e.add(a);let l=[],c=[],u=[[-0.42,0.46,-0.78],[0.63,0.31,-0.72],[0.2,0.63,-0.75],[-0.3,0.32,-0.9],[0.78,0.12,-0.61],[-0.68,0.4,-0.61]];for(let m of u){let x=new z(...m).normalize();l.push(x.x*6450,x.y*6450,x.z*6450),c.push(1,0.93,0.8)}let f=new mt;f.setAttribute("position",new ze(l,3)),f.setAttribute("color",new ze(c,3));let d=new Bn({size:26,map:n.glow,vertexColors:!0,transparent:!0,opacity:0.95,blending:qt,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1}),v=new zn(f,d);return v.name="beaconStars",v.frustumCulled=!1,v.renderOrder=-9,e.add(v),{dome:r,domeMat:i,stars:o,veils:a,update(m,x){i.uniforms.uTime.value=m,r.position.copy(x.position),o.position.copy(x.position)}}}var ht={x:-120,y:170,z:-1500,radius:170,normal:new z(0.2,0.94,0.28).normalize()},zi={x:-370,y:190,z:-1420};function bh(e,n,t,s,i,r,o,a){e.box(0.18,a,r,n,[Math.cos(o)*t,i,Math.sin(o)*t],[0,-o,0],0)}function Mh(e,n,t){let s=vt(8801),i=new ct;i.name="orbitalRingStation",e.add(i);let r=new ct;r.name="habitatRing",r.position.set(ht.x,ht.y,ht.z),r.quaternion.setFromUnitVectors(new z(0,1,0),ht.normal),i.add(r);let o=new Lt,a={cyan:[],white:[],warm:[]};o.geo(pn(ht.radius,17,16,112),t.armorGrey,[0,0,0],[Math.PI/2,0,0]),o.geo(pn(ht.radius+21,3.2,8,96),t.hull,[0,0,0],[Math.PI/2,0,0]),o.geo(pn(ht.radius-17,4,8,96),t.steelBright,[0,0,0],[Math.PI/2,0,0]),o.geo(pn(ht.radius,23,12,64),t.darkSteel,[0,0,0],[Math.PI/2,0,0]);let l=[t.armor,t.armorBlue,t.armorGrey,t.hull,t.armorFine,t.greebleCool],c=18;for(let S=0;S<c;S++){let D=S/c*Math.PI*2+0.09,P=Math.cos(D),C=Math.sin(D),M=l[S%l.length],L=ht.radius+1;o.box(26,22,42,M,[P*L,0,C*L],[0,-D,0],2.4),o.box(9,13,32,t.hull,[P*(L+16),0,C*(L+16)],[0,-D,0],1.8),o.box(11,3.4,33,t.steel,[P*L,12.7,C*L],[0,-D,0],0.8);for(let N=-1;N<=1;N++){let O=N*12.4,G=P*L-C*O,H=C*L+P*O;o.box(5.4,4.2,8.2,t.greebleCool,[G,14.6,H],[0,-D,0],0.6),o.box(2.2,1.2,5,t.darkSteel,[G,15.4,H],[0,-D,0],0.2)}if(bh(o,S%3===0?t.whiteWindow:t.cyanWindow,L+20.6,0,3.4,30,D,1.25),bh(o,S%4===1?t.warmWindow:t.cyanWindow,L+20.6,0,-3.4,30,D,1.25),o.box(12,6,24,t.hullDeep,[P*(L-19),-9,C*(L-19)],[0,-D,0],1.1),S%3===0){let N=ht.radius+44,O=Math.cos(D+0.09)*N,G=Math.sin(D+0.09)*N,H=Math.cos(D+0.09),Z=Math.sin(D+0.09);o.box(15,10,24,t.armorBlue,[O,0,G],[0,-(D+0.09),0],1.6),o.box(3.2,3,20,t.steelBright,[O+H*9,0,G+Z*9],[0,-(D+0.09),0],0.4),o.box(2.2,7,15,t.glassBlue,[O,6.2,G],[0,-(D+0.09),0],0.3),a.cyan.push({p:[O+H*10.5,4.5,G+Z*10.5],r:[0,-(D+0.09),0],s:[0.35,0.75,9.5]}),a.warm.push({p:[O-H*11.5,-3.8,G-Z*11.5],r:[0,-(D+0.09),0],s:[0.35,0.55,7]})}}let u=[-0.52,0.52,1.57,2.62,3.66,4.71,5.76];for(let S of u){let D=Math.cos(S),P=Math.sin(S),C=36,M=ht.radius-15,L=[D*36,0,P*36],N=[D*M,0,P*M];gh(o,t.steel,L,N,1.55,10.5,0.34,0.17,t.steelBright);let O=[-P*2.4,D*2.4];Nt(o,t.steelBright,[L[0]+O[0],1.1,L[2]+O[1]],[N[0]+O[0],1.1,N[2]+O[1]],0.36,14,t.hull,8),Nt(o,t.steel,[L[0]-O[0],-1.1,L[2]-O[1]],[N[0]-O[0],-1.1,N[2]-O[1]],0.3,16,t.hull,8),o.box(8.2,8.2,8.2,t.greebleCool,[D*(ht.radius-3),0,P*(ht.radius-3)],[0,-S,0],0.9),o.box(2,0.7,6,t.cyanGlow,[D*(ht.radius+15),7.2,P*(ht.radius+15)],[0,-S,0],0.1)}o.cyl(28,35,50,t.armor,[0,1,0],[0,0,0],32,!1),o.cyl(31,31,7,t.darkSteel,[0,27,0],[0,0,0],32,!1),o.cyl(23,23,9,t.armorBlue,[0,-25,0],[0,0,0],32,!1),o.geo(pn(36,3,10,48),t.steelBright,[0,4,0],[Math.PI/2,0,0]),o.geo(pn(27,4,10,48),t.hull,[0,26,0],[Math.PI/2,0,0]),o.geo(pn(20,3.2,10,40),t.steel,[0,-30,0],[Math.PI/2,0,0]),o.box(16,18,16,t.armorFine,[0,45,0],[0,0.3,0],2.2),o.box(12,8,12,t.glassBlue,[0,58,0],[0,0.3,0],1.2),o.cyl(5.2,9.8,10,t.hull,[0,65,0],[0,0,0],20,!1),o.cone(1.8,23,t.steelBright,[0,82,0],[0,0,0],12),o.geo(pn(21,2.2,8,40),t.cyanGlow,[0,39,0],[Math.PI/2,0,0]),o.cyl(9,14,22,t.hullDeep,[0,-40,0],[0,0,0],24,!1),o.cyl(5,8,16,t.darkSteel,[0,-58,0],[0,0,0],20,!1),o.geo(pn(11,1.6,8,32),t.cyanGlow,[0,-50,0],[Math.PI/2,0,0]),o.cone(2.5,14,t.steel,[0,-73,0],[Math.PI,0,0],12);for(let S=0;S<6;S++){let D=S*Math.PI/3+0.2;o.box(7,9,7,t.armorBlue,[Math.cos(D)*32,3,Math.sin(D)*32],[0,-D,0],1.4),o.box(4.4,0.35,4.4,t.cyanWindow,[Math.cos(D)*35.2,3,Math.sin(D)*35.2],[0,-D,0],0.15),o.box(3.4,0.3,3.4,t.warmWindow,[Math.cos(D)*35.2,7.2,Math.sin(D)*35.2],[0,-D,0],0.15)}for(let S=0;S<4;S++){let D=S*Math.PI/2+Math.PI/4,P=Math.cos(D),C=Math.sin(D);o.box(36,1,22,t.navy,[P*49,6,C*49],[0,-D,0.05],0.2),o.box(36,0.25,1.4,t.cyanSoft,[P*49,7.1,C*49],[0,-D,0.05],0),o.box(36,0.25,1.4,t.cyanSoft,[P*49,4.9,C*49],[0,-D,0.05],0),o.box(4.4,3,4.4,t.greebleWarm,[P*34,6,C*34],[0,-D,0],0.5)}for(let S=0;S<36;S++){let D=S/36*Math.PI*2+0.04,P=Math.cos(D),C=Math.sin(D),M=S%5===0;if(o.box(5,3.6,7.2,M?t.greebleWarm:t.greebleCool,[P*(ht.radius+17),12,C*(ht.radius+17)],[0,-D,0],0.7),o.box(5,3,6,t.greebleDeep,[P*(ht.radius+17),-12.4,C*(ht.radius+17)],[0,-D,0],0.7),S%2===0)o.box(3.2,0.5,5,t.cyanWindow,[P*(ht.radius+22),5.5,C*(ht.radius+22)],[0,-D,0],0.1)}o.build(r,{shadow:!0,receive:!0,cast:!0,name:"ringHull"});let f=Rt(1,1,1),d=Wt(f,t.cyanSoft,a.cyan,{colors:null,name:"ringCyanStrips"});if(d)d.frustumCulled=!1,r.add(d);let v=Wt(f,t.warmSoft,a.warm,{colors:null,name:"ringWarmStrips"});if(v)v.frustumCulled=!1,r.add(v);for(let S=0;S<6;S++){let D=S/6*Math.PI*2,P=new Ot(S%2?7853807:16764826,36,90,2);P.position.set(Math.cos(D)*(ht.radius+14),18,Math.sin(D)*(ht.radius+14)),r.add(P)}let m=new ct;m.name="longModule",m.position.set(zi.x,zi.y,zi.z),m.rotation.set(0.1,0.32,-0.18),i.add(m);let x=new Lt,p=[];x.cyl(8.5,10.5,206,t.hullDeep,[0,0,0],[Math.PI/2,0,0],28,!1),x.cyl(11,13.5,38,t.armor,[0,0,-80],[Math.PI/2,0,0],26,!0),x.cyl(10.5,12.5,42,t.armorBlue,[0,0,-18],[Math.PI/2,0,0],26,!0),x.cyl(12.5,9,38,t.armorGrey,[0,0,46],[Math.PI/2,0,0],26,!0),x.cyl(9.5,7.5,26,t.armorWarm,[0,0,88],[Math.PI/2,0,0],24,!0);for(let S=-5;S<=5;S++){let D=S*18.5;x.geo(pn(13.2,1.7,8,40),S%2?t.steelBright:t.hull,[0,0,D],[0,0,0]),x.box(17,4.2,6.8,S%3===0?t.greebleCool:t.greebleDeep,[0,0,D+2.5],[0,0,0.2],1),x.box(6,6,9,t.greebleWarm,[0,13.4,D],[0,0.2,0],0.8)}Zt(x,t.steel,[-17,0,-98],[-17,0,98],1.6,15,0.36,0.18,t.steelBright),Zt(x,t.steel,[17,0,-98],[17,0,98],1.6,15,0.36,0.18,t.steelBright),Zt(x,t.steel,[-17,7,-56],[-17,7,62],1.1,13,0.26,0.13,t.hull),Zt(x,t.steel,[17,7,-56],[17,7,62],1.1,13,0.26,0.13,t.hull);for(let S=-84;S<=84;S+=28)x.beam([-17,0,S],[-10,0,S+3],0.55,t.steelBright),x.beam([17,0,S],[10,0,S+3],0.55,t.steelBright),x.beam([-17,7,S],[-11,6,S+2],0.4,t.steel),x.beam([17,7,S],[11,6,S+2],0.4,t.steel);for(let S of[-1,1])for(let D of[-38,16,66]){let P=D>50?34:42;x.box(48,0.55,P,t.navy,[S*43,0,D],[0,0,S*0.06],0.2),x.box(49,0.2,1.1,t.cyanSoft,[S*43,1,D-P*0.5+1.2],[0,0,S*0.06],0),x.box(49,0.2,1.1,t.cyanSoft,[S*43,1,D+P*0.5-1.2],[0,0,S*0.06],0),x.box(1.2,1.6,5.2,t.steelBright,[S*19,0,D],[0,0,S*0.06],0.2)}for(let S of[-25,25])x.box(34,0.55,44,t.navy,[0,S,-12],[0.05,0,0],0.2),x.box(1.1,0.35,45,t.cyanSoft,[S>0?17:-17,S,-12],[0.05,0,0],0);let h=[0.4,1.75,2.9,4.2,5.4];for(let S of h){let D=Math.cos(S),P=Math.sin(S);for(let C of[-52,34])x.cyl(6.4,7.8,17,t.armorFine,[D*18,P*18,C],[0,0,0.3],18,!1),x.sphere(6,t.armorBlue,[D*19.5,P*19.5,C+8.5],1,18,12),x.box(1.4,0.4,4.5,S<2.5?t.cyanWindow:t.warmWindow,[D*24.6,P*24.6,C],[0,0,-S],0.1),x.geo(pn(7,0.8,8,32),t.steel,[D*18,P*18,C-8],[-Math.PI/2,0,S])}x.cyl(10,13,16,t.hull,[0,0,-105],[Math.PI/2,0,0],24,!1),x.cone(4.2,16,t.steelBright,[0,0,-122],[Math.PI/2,0,0],16),x.geo(pn(12.4,0.7,8,40),t.cyanGlow,[0,0,-112],[0,0,0]),x.cyl(8,12,16,t.hull,[0,0,105],[Math.PI/2,0,0],24,!1),x.geo(pn(12.4,0.7,8,40),t.whiteGlow,[0,0,114],[0,0,0]),x.box(18,8,4,t.armorBlue,[0,0,118],[0,0,0.2],1.2),x.cone(3,12,t.steel,[0,0,127],[Math.PI/2,0,0],12),x.dish(10,t.armorFine,[0,20,72],[0.2,0,0]),x.dish(7,t.armorGrey,[12,-16,-32],[0,0,0.8]),x.rod([-17,7,84],[-17,13,104],0.35,t.steelBright),x.rod([17,7,84],[17,13,104],0.35,t.steelBright),x.cone(2.4,10,t.greebleWarm,[-17,13,104],[0,0,0],12),x.cone(2.4,10,t.greebleWarm,[17,13,104],[0,0,0],12),x.box(8.2,5.4,2.6,t.creamPanel,[0,13.2,-12],[0.2,0,0],0.6),x.box(5,1.4,0.3,t.amberGlow,[0,13.2,-10.6],[0.2,0,0],0),x.build(m,{shadow:!0,receive:!0,cast:!0,name:"longModuleHull"});let _=Rt(1.3,0.28,2.2),w=[],E=[];for(let S=0;S<22;S++){let D=-88+S*8.2,P=S%5===3;for(let C of[10.8,-10.8]){let M={p:[S%2?3.5:-3.5,C,D],r:[C>0?0.2:-0.2,0,0],s:[1,1,1]};(P?E:w).push(M)}}let R=Wt(_,t.cyanWindow,w,{shadow:!1,colors:null,name:"longModuleCyanWindows"});if(R)R.frustumCulled=!1,m.add(R);let T=Wt(_,t.warmWindow,E,{shadow:!1,colors:null,name:"longModuleWarmWindows"});if(T)T.frustumCulled=!1,m.add(T);let g=Rt(1,0.55,3.2),y=[];for(let S=0;S<9;S++){let D=-80+S*20;for(let P of[-1,1])y.push({p:[P*17.4,0.3,D],r:[0,0,0],s:[1,1,1]})}let b=Wt(g,t.cyanGlow,y,{shadow:!1,colors:null,name:"modulePaceLights"});if(b)b.frustumCulled=!1,m.add(b);for(let S of[-70,0,70]){let D=new Ot(S===0?7001582:16764826,45,90,2);D.position.set(0,S===0?26:0,S===0?0:S+25),m.add(D)}let U=new Lt;return U.box(15,6.4,9,t.hull,[-29,6,4],[0,0,0.32],2.2),U.cone(3,8,t.steelBright,[-37,6.8,1],[0,0,Math.PI/2],12),U.box(4,2.2,4,t.glassBlue,[-25,9.5,4],[0,0,0.12],0.5),U.box(3.4,3.6,5,t.armorWarm,[-25,3.2,-5],[0,0,0.2],0.8),U.build(m,{shadow:!0,receive:!0,cast:!0,name:"moduleTender"}),{group:i,ringGroup:r,moduleGroup:m,RING:ht,LONG_MODULE:zi}}var wh=[[-352,206,-74,0,"smoke"],[-336,190,-128,0,"twin"],[-300,186,-76,0,"spire"],[330,222,-70,0,"smoke"],[366,178,-186,0,"twin"],[302,200,-120,0,"spire"],[212,154,-210,31,"hangar"],[-208,150,-196,0,"spire"],[-160,190,-196,0,"halo"],[160,206,-196,0,"halo"],[36,154,-182,0,"gate"],[-36,148,-182,0,"gate"],[-104,62,-470,0,"pylon"],[104,66,-470,0,"pylon"],[180,56,118,0,"port"],[-180,48,118,0,"port"],[420,120,-310,0,"far"],[-420,110,-310,0,"far"],[0,72,372,0,"port"],[0,72,-102,0,"gateCenter"]],mg=[[-352,154,-74],[-314,118,-118],[330,170,-70],[372,126,-186]],gg=new Set([2,5,9,12,14,17]);function Eh(e,n,t){let s=vt(4411),i=new ct;i.name="skylineTowers",e.add(i);let r=new Lt,o=[],a=[],l=[],c=[];function u(T,g,y,b,U,S,D){(D==="w"?a:D==="x"?l:o).push({p:[T,g,y],s:[b,U,S],r:[0,0,0]})}function f(T,g,y,b,U,S,D,P=2){let C=b*0.5+0.08,M=U*0.5+0.08;for(let L=0;L<P;L++){let O=((L+0.5)/P-0.5)*S*0.68,G=(L%2?0.22:-0.22)*Math.min(b,U),H=s()<D?"w":s()<0.15?"x":"c",Z=Math.max(0.9,Math.min(2.8,b*0.14)),ie=Math.max(0.55,Math.min(1.3,S*0.035));u(T+G,g+O,y+M,Z,ie,0.16,H),u(T-G,g+O,y-M,Z,ie,0.16,H),u(T+C,g+O,y+G,0.16,ie,Z,H),u(T-C,g+O,y-G,0.16,ie,Z,H)}}function d(T,g,y,b,U,S){let D=y-8;r.box(b*1.45,2.2,b*1.45,t.steel,[T,D,g],[0,0.2,0],0.7),r.box(b*1.12,2.4,b*1.12,t.armorBlue,[T,D+2.2,g],[0,0.2,0],0.7),r.geo(new It(b*0.92,0.32,8,36),t.cyanGlow,[T,D+3.6,g],[Math.PI/2,0,0]),r.geo(new It(b*0.55,0.22,8,28),U?t.amberGlow:t.whiteGlow,[T,D+4.5,g],[Math.PI/2,0,0]);for(let M=0;M<4;M++){let L=M*Math.PI/2+0.35;r.box(1.4,2.2,1.4,t.greebleCool,[T+Math.cos(L)*b*0.7,D+1.4,g+Math.sin(L)*b*0.7],[0,-L,0],0.3),r.box(0.5,0.7,0.7,U?t.amberGlow:t.cyanSoft,[T+Math.cos(L)*b*0.8,D+3.4,g+Math.sin(L)*b*0.8],[0,-L,0],0)}let P=D+4.5,C=Math.max(2.5,y-P-1.3);if(r.cyl(Math.max(0.9,b*0.1),Math.max(1.8,b*0.22),C,t.steel,[T,P+C*0.5,g],[0,0,0],14,!1),r.cyl(Math.max(0.4,b*0.05),Math.max(0.55,b*0.08),1,t.darkSteel,[T,P+C+0.3,g],[0,0,0],10,!1),r.box(b*0.8,0.34,0.34,t.steelBright,[T,P+C*0.72,g],[0,0.3,0],0),r.box(0.34,0.34,b*0.8,t.steelBright,[T,P+C*0.6,g],[0,0.3,0],0),c.push({p:[T,y,g],r:[0,0,0],s:[1,1,1]}),S==="halo")r.geo(new It(5.4,0.45,8,32),t.cyanGlow,[T,y-2,g],[Math.PI/2,0,0])}function v(T){let[g,y,b,U,S]=T,D=y-U,P=S==="far"?24:S==="gateCenter"?14:S==="hangar"?14:S==="port"?20:D>150?17:14,C=gg.has(Math.round(g+b))||S==="port"||S==="hangar",M=D>170?t.armor:D>100?t.armorGrey:t.hull,L=S==="far"||S==="port"?t.armorBlue:t.hullDeep;r.box(P*1.55,5,P*1.55,t.darkSteel,[g,U+2.5,b],[0,0.12,0],1),r.box(P*1.24,6,P*1.24,t.armorGrey,[g,U+8,b],[0,0.12,0],1.4);for(let ie=0;ie<4;ie++){let V=ie*Math.PI/2+0.42,J=g+Math.cos(V)*P*1.15,ae=b+Math.sin(V)*P*1.15;r.box(4.4,9.5,4.4,t.greebleCool,[J,U+5,ae],[0,-V,0],0.8),r.box(2.2,2,2.2,t.steelBright,[J,U+10.6,ae],[0,-V,0],0.4),r.beam([J,U+10.2,ae],[g+Math.cos(V)*P*0.45,U+18,b+Math.sin(V)*P*0.45],0.9,t.steel)}r.box(P*1.85,4.6,P*0.95,t.hull,[g+P*0.55,U+2.5,b],[0,0.12,0],1.1),r.box(P*0.55,2.8,4.6,t.greebleWarm,[g,U+3.2,b-P*0.9],[0,0.12,0],0.7);let N=U+11,O=y-12,G=Math.max(10,O-N),H=[[0.42,P,M],[0.3,P*0.78,L],[0.28,P*0.54,t.armorFine]],Z=N;for(let ie=0;ie<H.length;ie++){let[V,J,ae]=H[ie],le=G*V;r.box(J,le,J,ae,[g,Z+le*0.5,b],[0,0.12,0],Math.min(2.6,J*0.16)),r.geo(new It(J*0.68,0.55,8,36),t.steelBright,[g,Z+0.8,b],[Math.PI/2,0.12,0]),r.box(J*1.03,0.55,J*1.03,ie===1?t.cyanSoft:t.whiteSoft,[g,Z+le*0.18,b],[0,0.12,0],0.1);for(let se=0;se<4;se++){let oe=se*Math.PI/2,Ee=g+Math.sin(oe+0.12)*(J*0.5+0.45),Me=b+Math.cos(oe+0.12)*(J*0.5+0.45);r.box(se%2===0?1.1:0.8,le*0.94,se%2===0?0.9:1.2,t.greebleDeep,[Ee+Math.cos(oe)*0.1,Z+le*0.5,Me+Math.sin(oe)*0.1],[0,0.12,0],0.2)}if(f(g,Z+le*0.5,b,J,J,le,C?0.35:0.12,D>120?3:2),ie<H.length-1){let se=H[ie+1][1],oe=Math.max(J,se)*0.86;r.box(oe,1.2,oe,t.darkSteel,[g,Z+le+0.6,b],[0,0.12,0],0.4);for(let Ee=0;Ee<3;Ee++){let Me=Ee*Math.PI*2/3+ie;r.box(1.1,1.2,1.1,t.greebleWarm,[g+Math.cos(Me)*oe*0.42,Z+le+1.4,b+Math.sin(Me)*oe*0.42],[0,-Me,0],0.25)}}Z+=le}if(r.box(P*0.68,4.2,P*0.68,t.steel,[g,Z+2.4,b],[0,0.12,0],1),r.box(P*0.62,7,P*0.56,t.armorBlue,[g,Z+8.2,b],[0,0.12,0],1.2),r.box(P*0.48,2.2,P*0.48,t.glassBlue,[g,Z+13,b],[0,0.12,0],0.8),f(g,Z+10,b,P*0.56,P*0.56,5.5,C?0.5:0.2,2),d(g,b,y,P*0.62,C,S),S!=="hangar")Nt(r,t.steel,[g+P*0.6,U+2,b+P*0.35],[g+P*0.2,U+34,b+P*0.12],0.55,9,t.hull,8),Zt(r,t.steel,[g+P*0.85,U+3,b-P*0.8],[g+P*0.15,U+31,b-P*0.3],0.9,6.5,0.22,0.11,t.steelBright)}function m(T,g,y,b){r.box(22.5,4.2,22.5,t.darkSteel,[T,2.1,y],[0,0.25,0],0.9),r.box(16.25,9,16.25,t.hull,[T,8.2,y],[0,0.25,0],1.4);let S=g-12;r.cyl(4.6,6.6,S,t.hullDeep,[T,12+S*0.5,y],[0,0,0],20,!1);for(let D=0;D<6;D++){let P=14+D*(S-8)/5;if(r.geo(new It(5.6,0.42,8,28),D%2?t.steel:t.steelBright,[T,P,y],[Math.PI/2,0,0]),D===2||D===4)r.geo(new It(5.7,0.3,8,28),t.amberGlow,[T,P+1.6,y],[Math.PI/2,0,0])}for(let D=0;D<4;D++){let P=D*Math.PI/2+0.3;r.box(1,S*0.88,0.8,t.steel,[T+Math.cos(P)*6,12+S*0.44,y+Math.sin(P)*6],[0,-P,0],0.2)}if(r.cyl(7.4,5,2.2,t.steelBright,[T,g-2.9,y],[0,0,0],22,!1),r.cone(7.6,2.6,t.steelBright,[T,g-0.9,y],[Math.PI,0,0],22),r.geo(new It(5.9,0.55,8,30),t.amberGlow,[T,g-3.8,y],[Math.PI/2,0,0]),r.geo(new It(7.5,0.36,8,30),t.darkSteel,[T,g-1.1,y],[Math.PI/2,0,0]),b){let D=g,P=g+12,C=b;for(let M=0;M<3;M++){let L=M*Math.PI*2/3+0.2,N=Math.cos(L)*5.4,O=Math.sin(L)*5.4;Nt(r,t.steelBright,[T+N,D-6,y+O],[T+N*0.55,P,y+O*0.55],0.42,10,t.steel,8)}r.geo(new It(4.6,0.7,10,30),t.steelBright,[T,P-0.5,y],[Math.PI/2,0,0]),r.cyl(1.1,2.6,C-P-10,t.steel,[T,P+(C-P-10)*0.5,y],[0,0,0],16,!1),d(T,y,C,8.2,!0,"smoke")}}for(let T of wh){if(T[4]==="smoke"||T[4]==="gateCenter")continue;v(T)}{for(let g of[-31,31]){r.box(8.2,55,8.2,t.armorGrey,[g,27.5,-102],[0,0.08,0],1.8),r.box(6.2,8,6.2,t.armorBlue,[g,59,-102],[0,0.08,0],1.2),r.box(5,2.2,5,t.glassBlue,[g,64.2,-102],[0,0.08,0],0.7),r.geo(new It(4,0.35,8,28),t.cyanGlow,[g,50,-102],[Math.PI/2,0,0]);for(let y=0;y<6;y++)u(g+2,8+y*7.5,-97.8,1.7,1.1,0.16,y%3===0?"w":"c"),u(g-2,8+y*7.5,-106.2,1.7,1.1,0.16,y%3===0?"w":"c");Nt(r,t.steelBright,[g,40,-102],[g*1.55,5,-86],0.62,9,t.hull,8),Zt(r,t.steel,[g,50,-102],[g*1.2,60,-114],0.8,6,0.24,0.12,t.steelBright)}r.box(67,4.2,6.8,t.steel,[0,61.8,-102],[0,0,0],1.2),r.box(42,1.2,5,t.cyanSoft,[0,59.3,-102],[0,0,0],0.3),r.box(4.6,56,4.6,t.armor,[0,28,-102],[0,0,0],1),r.box(7.2,5.2,7.2,t.armorBlue,[0,60.8,-102],[0,0,0],1.3),r.box(5.4,2.2,5.4,t.glass,[0,65,-102],[0,0,0],0.6),r.geo(new It(4.6,0.4,8,28),t.cyanGlow,[0,67.6,-102],[Math.PI/2,0,0]),r.cyl(0.9,1.8,3.4,t.steelBright,[0,69.6,-102],[0,0,0],12,!1),c.push({p:[0,72,-102],r:[0,0,0],s:[1.2,1.2,1.2]});for(let g of[-18,18])r.box(4.2,2.4,3,t.greebleWarm,[g,64.2,-102],[0,0,0],0.5),r.box(2.6,1.1,1.4,t.warmGlow,[g,63.4,-100.3],[0,0,0],0.1);u(-18,56,-98.5,4.2,1.3,0.18,"c"),u(18,56,-98.5,4.2,1.3,0.18,"c")}m(-314,118,-118,0),m(372,126,-186,0),m(-352,154,-74,206),m(330,170,-70,222);let x=[[-240,88,20],[250,74,40],[-90,68,230],[95,82,250],[380,62,-235],[-380,70,-245],[0,96,180]];for(let[T,g,y]of x){r.cyl(0.7,1.5,g,t.steel,[T,g*0.5,y],[0,0,0],12,!1),r.box(5,1.2,5,t.armorGrey,[T,1,y],[0,0.2,0],0.5);for(let b=0;b<4;b++)r.box(6.5,0.35,0.35,t.steelBright,[T,12+b*(g-16)/4,y],[0,b*0.5,0],0);r.box(1.3,1.6,1.3,t.cyanGlow,[T,g-1.6,y],[0,0,0],0.2),r.rod([T,g],[T,g+4.5],0.25,t.steelBright)}r.build(i,{shadow:!0,receive:!0,cast:!0,name:"towerHulls"});let p=Rt(1,1,1),h=(T,g,y)=>{if(!g.length)return;let b=Wt(p,T,g,{shadow:!1,name:y});if(b)b.frustumCulled=!1,i.add(b)};h(t.cyanWindow,o,"towerCyanWindows"),h(t.warmWindow,a,"towerWarmWindows"),h(t.whiteWindow,l,"towerWhiteWindows");let _=new Mn(1.45,14,10),w=Wt(_,t.cyanGlow,c,{shadow:!1,name:"beaconCrownLamps"});if(w)w.frustumCulled=!1,i.add(w);let E=[[0,70,-102,5888239,120,135,2],[330,215,-70,9430527,145,160,2],[-352,200,-74,9430527,145,160,2],[36,150,-182,16764826,90,110,2],[-36,144,-182,16764826,90,110,2],[302,196,-120,8378604,110,150,2],[-300,182,-76,8378604,110,150,2],[366,174,-186,16761226,100,130,2],[-336,186,-128,16761226,100,130,2],[0,68,372,16761727,100,130,2],[180,54,118,8378604,70,100,2],[-180,46,118,8378604,70,100,2],[160,204,-196,8378604,100,130,2],[-160,188,-196,8378604,100,130,2],[212,150,-210,8378604,80,100,2]];for(let[T,g,y,b,U,S,D]of E){let P=new Ot(b,U,S,D);P.position.set(T,g,y),i.add(P)}let R=[[[-352,130,-74],[-336,132,-128]],[[330,152,-70],[302,156,-120]],[[-36,120,-182],[36,124,-182]],[[160,170,-196],[212,118,-210]],[[-160,156,-196],[-208,112,-196]]];for(let[T,g]of R)Zt(r,t.steel,T,g,0.9,8,0.26,0.12,t.steelBright),Nt(r,t.steel,[T[0],T[1]+1.2,T[2]],[g[0],g[1]+1.2,g[2]],0.3,8,t.hull,8);if(r.map.size)r.build(i,{shadow:!0,receive:!0,cast:!0,name:"towerLinks"});return{group:i,CROWN_TOPS:wh,STACK_TOPS:mg}}var nn={z0:-352,z1:-598,eye0:10,eye1:50.5,drop:1};function Th(e){let n=tn((nn.z0-e)/(nn.z0-nn.z1),0,1);return La(nn.eye0,nn.eye1,n)}function Xn(e){return Th(e)-nn.drop}function Rh(e,n,t){let s=new ct;s.name="rampBridges",e.add(s);let i=new Lt,r=[],o=12,a=(nn.z0-nn.z1)/o,l=[],c=[];for(let m=0;m<o;m++){let x=nn.z0-m*a,p=x-a,h=(x+p)*0.5,_=Xn(x),E=Xn(p)-_,R=p-x,T=Math.atan2(-E,R),g=a/Math.max(0.2,Math.abs(Math.cos(T))),y=Xn(h),b=y-0.6*Math.cos(T),U=h-0.6*Math.sin(T)+0.098;i.box(16.6,1.2,g,t.deck,[0,b,U],[T,0,0],0.08),i.box(15.2,0.55,g*0.99,t.concrete,[0,b-0.55,U],[T,0,0],0.04);for(let S of[-8.45,8.45])i.box(0.9,1.7,g,t.armorGrey,[S,b+0.28,U],[T,0,0],0.22),i.box(0.12,0.28,g*0.96,t.cyanSoft,[S-Math.sign(S)*0.48,b+0.92,U],[T,0,0],0),i.box(0.14,0.32,g*0.96,t.hazard,[S-Math.sign(S)*0.46,b-0.25,U],[T,0,0],0);for(let S of[-3.4,3.4])i.box(0.65,0.24,g*0.98,t.steelBright,[S,y+0.02,h],[T,0,0],0.03),i.box(0.12,0.1,g*0.94,t.cyanGlow,[S+Math.sign(S)*0.42,y+0.04,h],[T,0,0],0);i.box(0.42,0.16,g*0.98,t.darkSteel,[0,y+0.005,h],[T,0,0],0.02);for(let S=-4;S<=4;S++){let D=h+S*(a/10);r.push({p:[0,Xn(D)+0.06,D],r:[-Math.atan(0.16463414634146342),0,0],s:[2,0.05,0.42]})}i.box(17.4,0.5,0.7,t.steel,[0,b-0.55,U],[T,0,0],0.08),l.push([-7.85,Xn(x)+0.12,x]),c.push([7.85,Xn(x)+0.12,x])}l.push([-7.85,Xn(nn.z1)+0.12,nn.z1]),c.push([7.85,Xn(nn.z1)+0.12,nn.z1]),Ua(i,t.steelBright,t.steel,l,1.18,2.4,0.065,0.085),Ua(i,t.steelBright,t.steel,c,1.18,2.4,0.065,0.085);let u=[-382,-432,-482,-532,-582];for(let m of u){let x=Xn(m),p=Math.max(2,x-1.8);for(let _ of[-11.4,11.4])i.box(2.8,p,2.7,t.armorGrey,[_,p*0.5,m],[0,0,0],0.55),i.box(3.4,2.6,3.2,t.armorBlue,[_,p-1.2,m],[0,0,0],0.4),i.box(2.2,p*0.6,2.1,t.hullDeep,[_,p*0.3,m],[0,0,0],0.35),i.box(0.22,p*0.58,0.8,t.cyanSoft,[_+Math.sign(_)*1.5,p*0.42,m],[0,0,0],0),i.box(0.16,0.7,0.7,t.warmSoft,[_+Math.sign(_)*1.5,p*0.7,m],[0,0,0],0);i.box(26.4,1.5,3,t.steel,[0,x-1.55,m],[0,0,0],0.3);for(let _ of[-11.4,11.4])i.beam([_,p*0.74,m],[_*0.42,x-1.4,m],1,t.steel),i.beam([_,p*0.42,m],[_*0.78,x-1.4,m],0.55,t.steelBright);let h=x+10.6;for(let _ of[-11.4,11.4])i.box(2.5,10.6,2.3,t.armor,[_,x+5.3,m],[0,0,0],0.5),i.box(3.4,1.5,3,t.steel,[_,x+0.2,m],[0,0,0],0.35),i.box(1.4,2.4,1.8,t.glassBlue,[_,x+6.7,m],[0,0,0],0.3),i.box(0.16,5.4,0.8,t.cyanSoft,[_-Math.sign(_)*1.32,x+4.9,m],[0,0,0],0);i.beam([-11.4,x+8.3,m],[-4.5,x+9.6,m],1.4,t.steel),i.beam([-4.5,x+9.6,m],[4.5,x+9.6,m],1.4,t.steel),i.beam([4.5,x+9.6,m],[11.4,x+8.3,m],1.4,t.steel),i.box(23,0.6,1,t.cyanGlow,[0,x+8.35,m],[0,0,0],0),i.box(2.6,1.1,1.6,t.warmGlow,[0,x+10,m],[0,0,0],0.1);for(let _ of[-5.6,5.6])i.cyl(0.5,0.8,2.2,t.darkSteel,[_,x+7.2,m],[0,0,0],12,!1),i.box(1.2,0.55,1.6,t.whiteGlow,[_,x+6,m],[0,0,0],0.1),r.push({p:[_,x+5.6,m+0.3],r:[0,0,0],s:[1.8,0.14,2.2]});for(let _ of[-11.4,11.4])Nt(i,t.hull,[_-Math.sign(_)*1.1,x-0.6,m+0.8],[_,1.2,m+0.8],0.34,6,t.steel,8)}{for(let x of[-17.5,17.5]){i.box(3.6,31,3.6,t.armorGrey,[x,15.5,-250],[0,0.1,0],0.8),i.box(4.8,4.6,4.8,t.armorBlue,[x,33.8,-250],[0,0.1,0],0.7),i.box(3.2,2.1,3.2,t.glassBlue,[x,36.8,-250],[0,0.1,0],0.4),i.geo(new It(2.6,0.32,8,28),t.cyanGlow,[x,27.5,-250],[Math.PI/2,0,0]);for(let p=0;p<5;p++)i.box(0.22,1,1.2,t.cyanSoft,[x-Math.sign(x)*1.84,6+p*5.2,-249.6],[0,0,0],0),i.box(0.22,1,1.2,t.cyanSoft,[x-Math.sign(x)*1.84,6+p*5.2,-250.4],[0,0,0],0);Nt(i,t.hull,[x,2.2,-250],[x,28,-248.1],0.5,7,t.steel,8)}Zt(i,t.steel,[-17.5,30.5,-250],[17.5,30.5,-250],1.9,5.2,0.34,0.17,t.steelBright),Zt(i,t.steel,[-17.5,34.2,-250],[17.5,34.2,-250],1,5.2,0.22,0.11,t.hull);for(let x of[-7,7])i.cyl(0.7,1.3,6,t.darkSteel,[x,27.6,-250],[0,0,0],14,!1),i.box(2.8,2.4,3,t.armorBlue,[x,24,-250],[0,0,0],0.6),i.box(2,0.9,0.28,t.amberGlow,[x,23.4,-248.4],[0,0,0],0.05);for(let x of[-13.5,13.5])i.geo(new It(5.4,0.38,8,32),t.cyanGlow,[x,0.35,-250],[Math.PI/2,0,0]),i.box(4.2,0.5,9.2,t.hazard,[x,0.25,-250],[0,0,0],0.1)}{i.box(18,6.2,18,t.darkSteel,[-64,3.1,-432],[0,0.18,0],1.2),i.box(13,7,13,t.greebleCool,[-64,9,-432],[0,0.18,0],1),i.box(8.4,4.2,8.4,t.hull,[-64,13.8,-432],[0,0.18,0],0.8);let h=15.8,_=54.4;i.cyl(4.2,5.4,_-h,t.hullDeep,[-64,(_+h)*0.5,-432],[0,0,0],24,!1),i.cyl(6.4,4.8,1.2,t.steelBright,[-64,_-0.6,-432],[0,0,0],24,!1),i.cyl(7.2,6.4,1.6,t.steelBright,[-64,55.2,-432],[0,0,0],24,!1),i.geo(new It(6.9,0.5,8,32),t.amberGlow,[-64,54.3,-432],[Math.PI/2,0,0]),i.geo(new Mi(6.2,32),t.emissiveBlack,[-64,55.98,-432],[-Math.PI/2,0,0]);for(let E=0;E<4;E++){let R=E*Math.PI/2+Math.PI/4;Nt(i,t.steel,[-64+Math.cos(R)*5.8,17.5+E*1.2,-432+Math.sin(R)*5.8],[-64+Math.cos(R)*12.6,4.2,-432+Math.sin(R)*12.6],0.5,7,t.hull,8),i.box(1.2,7.5,1,t.greebleWarm,[-64+Math.cos(R)*6.4,26+E*6,-432+Math.sin(R)*6.4],[0,-R,0],0.22)}for(let E=23;E<52;E+=9.5)i.geo(new It(5,0.4,8,28),t.steel,[-64,E,-432],[Math.PI/2,0,0]);i.box(1.2,6,0.3,t.amberGlow,[-64,48.4,-427.7],[0,0,0],0.05);let w=new Ot(16758131,42,70,2);w.position.set(-64,54,-432),s.add(w)}let f=[{x0:-190,x1:-32,z:-240,y:38},{x0:32,x1:190,z:-240,y:38},{x0:-260,x1:-60,z:-30,y:44}];for(let m of f){Zt(i,t.steel,[m.x0,m.y,m.z],[m.x1,m.y,m.z],1.5,11,0.3,0.15,t.steelBright),i.box(Math.abs(m.x1-m.x0),1.4,5,t.armorGrey,[(m.x0+m.x1)*0.5,m.y+2.2,m.z],[0,0,0],0.35),i.box(Math.abs(m.x1-m.x0)*0.92,0.3,1,t.cyanSoft,[(m.x0+m.x1)*0.5,m.y+3.05,m.z],[0,0,0],0);for(let x of[m.x0,m.x1]){let p=m.y-0.8;i.box(2.6,p,2.6,t.armorGrey,[x,p*0.5,m.z],[0,0.1,0],0.6),i.box(3.8,3,3.8,t.armorBlue,[x,p-1.5,m.z],[0,0.1,0],0.5),i.box(1.4,2.2,1.4,t.glassBlue,[x,m.y+5.4,m.z],[0,0.1,0],0.3)}}i.build(s,{shadow:!0,receive:!0,cast:!0,name:"rampStructure"});let d=Rt(1,1,1),v=Wt(d,t.cyanGlow,r,{shadow:!1,name:"rampChevronGlows"});if(v)v.frustumCulled=!1,s.add(v);return{group:s,RAMP:nn,rampEyeY:Th,rampFloorY:Xn}}function Ah(e,n,t){let s=new ct;s.name="apron",e.add(s);let i=new Lt,r=[],o=[],a=[],l=[],c=vt(4107),u=35.92;for(let M=0;M<30;M++){let L=-522+M*36;for(let N=0;N<29;N++){let O=-602+N*36,G=(M*7+N*13)%5===0?t.deck:t.concrete;i.box(u,0.9,u,G,[L,-0.45,O],[0,0,0],0)}}let f=26,d=-340,m=(320-d)/f;for(let M=0;M<f;M++){let L=d+(M+0.5)*m,N=M%2?t.deck:t.deckFine;i.box(27.6,0.12,m-0.18,N,[0,-0.02,L],[0,0,0],0.04),i.box(26,0.06,0.24,t.darkSteel,[0,0.025,L+m*0.5],[0,0,0],0);for(let O=-3;O<=3;O++)i.box(0.26,0.05,2.4,t.whiteSoft,[0,0.055,L+O*(m/7)],[0,0,0],0);for(let O of[-13.3,13.3])i.box(0.34,0.07,m*0.9,t.cyanSoft,[O,0.04,L],[0,0,0],0)}for(let M of[-1,1]){let L=M<0?-130:14.4,N=115.6,O=M<0?-57.8:72.2;for(let G=0;G<10;G++){let H=-303.6+G*28.8;i.box(115.44999999999999,0.05,28.4,G%2?t.deckFine:t.deck,[O,-0.012,H],[0,0,0],0)}}function x(M,L,N,O,G,H,Z,ie){let V=N-L,J=(L+N)*0.5,ae=0.46;i.box(G,0.46,V,H,[M,O-0.23,J],[0,0,0],0.14);let le=Math.max(0.12,O-0.46);i.box(G*0.84,le,V*0.99,t.darkSteel,[M,le*0.5,J],[0,0,0],0.06);for(let Ee of[-1,1]){let Me=M+Ee*(G*0.5-0.28);i.box(0.34,0.09,V*0.985,Z,[Me,O+0.015,J],[0,0,0],0),i.box(0.22,0.16,V*0.985,t.steelBright,[Me+Ee*0.32,O-0.06,J],[0,0,0],0.03)}let se=Math.floor(V/12);for(let Ee=0;Ee<se;Ee++){let Me=L+6+Ee*12;i.box(0.36,0.06,3.6,ie,[M,O+0.025,Me],[0,0,0],0)}let oe=Math.floor(V/20);for(let Ee=0;Ee<=oe;Ee++){let Me=L+Ee*(V/Math.max(1,oe));i.box(G*1.16,0.34,2.2,t.armorGrey,[M,O-0.12,Me],[0,0,0],0.14),i.box(G*0.5,0.1,2.8,t.cyanSoft,[M,O-0.31,Me],[0,0,0],0);for(let Pe of[-1,1])r.push({p:[M+Pe*(G*0.5-0.28),O+0.09,Me],r:[0,0,0],s:[0.5,0.12,1.6]})}}x(-16.2,-330,420,0.88,4.4,t.deckFine,t.cyanGlow,t.cyanSoft),x(16.2,-330,420,0.88,4.4,t.deckFine,t.cyanGlow,t.cyanSoft),x(-62,-230,230,0.95,4.8,t.deck,t.amberGlow,t.warmSoft),x(62,-230,230,0.95,4.8,t.deck,t.amberGlow,t.warmSoft),x(-112,-260,240,0.92,4.6,t.deckFine,t.cyanGlow,t.whiteSoft),x(112,-260,240,0.92,4.6,t.deckFine,t.cyanGlow,t.whiteSoft);let p=[[-150,-60,13,"cyan"],[150,-60,13,"amber"],[-150,200,14,"amber"],[150,200,14,"cyan"],[-70,300,12,"cyan"],[70,300,12,"amber"]];for(let[M,L,N,O]of p){let G=O?t.warmGlow:t.cyanGlow,H=O?t.hazard:t.whiteSoft;i.cyl(N,N*1.03,0.14,t.armorGrey,[M,0.07,L],[0,0,0],28),i.geo(ar(N*0.78,32),t.deckPanel,[M,0.145,L],[-Math.PI/2,0,0]),i.torus(N-1.4,0.34,t.hazard,[M,0.14,L],[Math.PI/2,0,0],8,42),i.torus(N*0.5,0.16,G,[M,0.17,L],[Math.PI/2,0,0],8,36),i.torus(N*0.34,0.12,H,[M,0.17,L],[Math.PI/2,0,0],8,30);for(let Z=0;Z<12;Z++){let ie=Z/12*Math.PI*2;r.push({p:[M+Math.cos(ie)*(N-0.5),0.22,L+Math.sin(ie)*(N-0.5)],r:[0,-ie,0],s:[0.55,0.14,1.2]})}for(let Z of[-1,1])i.box(0.35,0.06,N*1,t.yellowPaint,[M+Z*N*0.38,0.16,L],[0,0,0],0);i.box(N*1.5,0.22,0.5,t.steel,[M,0.28,L+N*0.72],[0,0,0],0.1)}function h(M,L,N,O,G){let H=G?t.warmSoft:t.cyanSoft,Z=G?t.warmGlow:t.cyanGlow,ie=Math.max(0.28,N-0.55);i.cyl(O*1.06,O*1.18,0.34,t.armorGrey,[M,0.17,L],[0,0,0],20),i.cyl(O*0.86,O*0.98,ie,t.hull,[M,0.34+ie*0.5,L],[0,0,0],20),i.torus(O*0.92,0.26,t.steelBright,[M,N-0.22,L],[Math.PI/2,0,0],8,28),i.torus(O*0.97,0.14,Z,[M,N-0.1,L],[Math.PI/2,0,0],8,32),i.geo(ar(O*0.8,26),t.emissiveBlack,[M,N-0.02,L],[-Math.PI/2,0,0]);for(let V=-2;V<=2;V++){let J=Math.sqrt(Math.max(0.1,(O*0.8)**2-(V*0.34*O)**2))*2;i.box(J,0.1,0.24,t.darkSteel,[M,N+0.01,L+V*0.34*O],[0,0,0],0)}i.torus(O+1.7,0.24,t.hazard,[M,0.09,L],[Math.PI/2,0,0],6,36);for(let V=0;V<8;V++){let J=V/8*Math.PI*2+0.2;r.push({p:[M+Math.cos(J)*(O+0.9),0.24,L+Math.sin(J)*(O+0.9)],r:[0,-J,0],s:[0.4,0.12,0.9]})}for(let V=0;V<4;V++){let J=V*Math.PI/2+0.55,ae=Math.max(0.45,N-0.65);i.cyl(0.36,0.6,ae,t.steel,[M+Math.cos(J)*O*1.18,ae*0.5,L+Math.sin(J)*O*1.18],[0,0,0],10,!1),i.box(0.5,0.28,0.5,H,[M+Math.cos(J)*O*1.18,ae+0.1,L+Math.sin(J)*O*1.18],[0,0,0],0)}}h(42,60,1.5,4.4,!1),h(-18,128,1.2,3.8,!1),h(196,28,2.2,2.8,!0),h(126,146,2,3,!0),h(-150,96,3,3.4,!0);function _(M,L,N,O,G){let H=N-O,Z=H-O,ie=G===0?t.armorBlue:G===1?t.hull:t.armorGrey;i.geo(wn(O,32,22),ie,[M,H,L]),i.torus(O+0.1,0.55,t.steel,[M,H,L],[Math.PI/2,0,0],10,44);for(let ae of[-0.58,0.56]){let le=H+O*Math.sin(ae),se=O*Math.cos(ae);i.torus(se,0.36,t.steelBright,[M,le,L],[Math.PI/2,0,0],8,38)}i.torus(O*0.3,0.3,t.steelBright,[M,H+O*0.955,L],[Math.PI/2,0,0],8,28);let V=Math.max(1.6,Z+0.9);for(let ae=0;ae<6;ae++){let le=ae/6*Math.PI*2+Math.PI/6,se=M+Math.cos(le)*O*0.7,oe=L+Math.sin(le)*O*0.7;i.box(1.25,V,1.25,t.armorGrey,[se,V*0.5,oe],[0,-le,0],0.28),i.box(1.8,0.42,1.8,t.steel,[se,0.24,oe],[0,-le,0],0.12),i.box(0.2,V*0.55,0.6,t.cyanSoft,[se+Math.cos(le)*0.66,V*0.46,oe+Math.sin(le)*0.66],[0,-le,0],0),i.beam([se,V*0.55,oe],[M+Math.cos(le)*O*0.28,Z+0.5,L+Math.sin(le)*O*0.28],0.42,t.steelBright)}i.torus(O*0.72,0.42,t.steel,[M,Z+0.55,L],[Math.PI/2,0,0],8,34),i.cyl(O*0.55,O*0.66,1.2,t.hullDeep,[M,Z+0.25,L],[0,0,0],22,!1),i.torus(O*0.6,0.22,t.cyanSoft,[M,Z-0.2,L],[Math.PI/2,0,0],8,30),Nt(i,t.hull,[M+O*0.62,H-O*0.44,L+O*0.35],[M+O*1.05,Math.max(1,Z*0.5),L+O*1.2],0.42,6,t.steel,8),Nt(i,t.steel,[M-O*0.65,H-O*0.45,L+O*0.2],[M-O*1.12,1.1,L+O*0.7],0.36,5,t.steelBright,8),i.box(2.4,1,2.4,t.greebleCool,[M+O*1.05,0.5,L+O*1.2],[0,0.25,0],0.2);let J=[-0.42,0,0.38];for(let ae=0;ae<J.length;ae++){let le=J[ae],se=H+O*Math.sin(le),oe=O*Math.cos(le)+0.06,Ee=14;for(let Me=0;Me<14;Me++){if((Me+ae*3)%4===0)continue;let Pe=Me/14*Math.PI*2,rt=M+Math.cos(Pe)*oe,re=L+Math.sin(Pe)*oe,Ue={p:[rt,se,re],r:[0,Math.PI/2-Pe,0],s:[0.72,1.05,0.16]};if((Me+ae)%5===0)l.push(Ue);else a.push(Ue)}}i.box(O*0.8,0.55,0.3,t.hazard,[M,H+0.2,L+O*0.93],[0,0,0],0.05),r.push({p:[M,N-0.62,L],r:[0,0,0],s:[1.6,0.28,1.6]}),i.torus(1.9,0.24,t.whiteGlow,[M,N-0.42,L],[Math.PI/2,0,0],8,24),i.torus(O+2.1,0.2,G===1?t.cyanSoft:t.warmSoft,[M,0.1,L],[Math.PI/2,0,0],6,38)}_(-292,-52,22,7.8,0),_(-252,-86,26,8.2,1),_(-276,38,18,6.2,2),Nt(i,t.steel,[-292,9.2,-52],[-252,11.5,-86],0.5,7,t.hull,10),Nt(i,t.steel,[-252,13,-86],[-276,8.9,38],0.44,8,t.hull,10),Zt(i,t.steel,[-326,4.4,-126],[-326,4.4,72],1,6.2,0.2,0.1,t.steelBright),Nt(i,t.cyanSoft,[-326.4,4.4,-120],[-326.4,4.4,66],0.26,9,t.steel,8);let w=[];function E(M,L,N,O,G,H,Z=0,ie=!0){let V=new Ft(L,N),J=new He(V,M);if(J.position.set(O,G,H),J.rotation.y=Z,J.castShadow=!1,J.receiveShadow=!1,J.name="apronSign",s.add(J),w.push(J),ie){i.box(L+1.4,N+1.2,0.35,t.darkSteel,[O,G,H-0.24],[0,Z,0],0.12);for(let ae of[-L*0.36,L*0.36])i.box(0.4,0.34,0.5,t.cyanGlow,[O+ae,G+N*0.34,H+0.24],[0,Z,0],0),i.box(0.4,0.34,0.5,t.cyanGlow,[O+ae,G-N*0.34,H+0.24],[0,Z,0],0)}return J}let R=-380.4;E(t.signApron,13.2,4.2,0,19.1,R);for(let M of[-4.6,4.6])i.box(0.55,2.8,0.55,t.steel,[M,22,R-1.2],[0,0,0],0.12);for(let[M,L]of[[-11.4,66],[11.4,-128]])i.box(0.7,4.8,0.7,t.steel,[M,2.4,L],[0,0,0],0.15),i.box(1.8,0.5,1.6,t.armorGrey,[M,0.25,L],[0,0,0],0.12),i.box(4.6,0.8,0.4,t.steel,[M,4.6,L],[0,0,0],0.1),E(t.signApron,4.4,1.9,M,4.7,L+0.28,0,!1);let T=[[-188,38,12,5.4,6.8,27],[-160,112,10,4.8,5.6,18],[318,-108,14,5.6,7.4,12],[346,-72,12,4.6,6,22],[-208,206,13,5,6.4,16],[242,148,12,5.2,5.8,9]];for(let[M,L,N,O,G,H]of T){let Z=t.greebleWarm;i.box(N,O,G,Z,[M,O*0.5,L],[0,H,0],0.6),i.box(N*0.82,0.8,G*0.86,t.armorGrey,[M,O+0.2,L],[0,H,0],0.3),i.box(N*0.5,0.5,0.4,t.hazard,[M+Math.cos(H)*N*0.5,O*0.6,L-Math.sin(H)*G*0.5+0.4],[0,H,0],0.06),i.box(0.9,0.7,0.9,t.cyanSoft,[M-Math.sin(H)*G*0.46,1.6,L+Math.cos(H)*G*0.46],[0,H,0],0.1),r.push({p:[M-Math.sin(H)*G*0.5,2.4,L+Math.cos(H)*G*0.5],r:[0,H,0],s:[1.2,0.25,1.2]}),i.box(N*0.72,1.2,2.2,t.armorBlue,[M+Math.cos(H)*(N*0.55+2),0.7,L-Math.sin(H)*(N*0.55+2)],[0,H,0],0.3);for(let ie of[-1,1])i.cyl(0.55,0.55,0.42,t.rubber,[M+Math.cos(H)*(N*0.55+2)+ie*Math.sin(H)*1,0.55,L-Math.sin(H)*(N*0.55+2)+ie*Math.cos(H)*1],[Math.PI/2,0,H+Math.PI/2],12,!1)}for(let M=-330;M<=320;M+=24)for(let L of[-48.5,48.5])r.push({p:[L,0.36,M],r:[0,0,0],s:[0.55,0.34,0.55]}),i.box(0.34,1,0.34,t.steel,[L,0.5,M],[0,0,0],0.08);for(let M=-210;M<=40;M+=34)for(let L of[-92,92])i.box(0.42,1.25,0.42,t.steel,[L,0.625,M],[0,0,0],0.1),o.push({p:[L,1.3,M],r:[0,0,0],s:[0.8,0.32,0.8]});i.build(s,{shadow:!0,receive:!0,cast:!0,name:"apronHull"});let g=Rt(1,1,1),y=Wt(g,t.cyanGlow,r,{shadow:!1,name:"apronCyanPucks"});if(y)y.frustumCulled=!1,s.add(y);let b=Wt(g,t.amberGlow,o,{shadow:!1,name:"apronWarmPucks"});if(b)b.frustumCulled=!1,s.add(b);let U=Rt(1,1,1),S=Wt(U,t.cyanWindow,a,{shadow:!1,name:"tankCyanWindows"});if(S)S.frustumCulled=!1,s.add(S);let D=Wt(U,t.warmWindow,l,{shadow:!1,name:"tankWarmWindows"});if(D)D.frustumCulled=!1,s.add(D);let P=new Ot(5626096,55,80,2);P.position.set(-286,26,-30),s.add(P);let C=new Ot(16762254,36,45,2);return C.position.set(42,4.2,60),s.add(C),{group:s,guideways:{A:0.88,B:0.95,C:0.92},signs:w}}function Ch(e,n,t){let s=new ct;s.name="hangars",e.add(s);let i=new Lt,r=[],o=[],a=[],l=[],c=[],u=vt(5279);function f(y,b,U,S,D,P){let C=new He(new Ft(b,U),y);return C.position.set(S,D,P),C.name="hangarSign",C.castShadow=!1,C.receiveShadow=!1,s.add(C),c.push(C),C}function d(y,b,U,S,D){for(let P=0;P<U.length;P++)for(let C=y;C<=b;C+=3.6){let M={p:[C,U[P],S],r:[0,0,0],s:[1.5,0.75,0.16]};if(u()<0.24)o.push(M);else r.push(M)}}function v(y,b,U,S,D){for(let P=0;P<S.length;P++)for(let C=b;C<=U;C+=4.2){let M={p:[y+D*0.1,S[P],C],r:[0,Math.PI/2,0],s:[1.35,0.7,0.16]};if(u()<0.22)o.push(M);else r.push(M)}}function m(y,b,U,S,D,P){let C=S-U;i.cyl(D,D*1.16,C-0.45,t.greebleDeep,[y,U+(C-0.45)*0.5,b],[0,0,0],22,!0),i.cyl(D*1.2,D*1.3,0.55,t.steel,[y,U+0.28,b],[0,0,0],22,!1),i.geo(ar(D*0.92,22),t.emissiveBlack,[y,S-0.5,b],[-Math.PI/2,0,0]),i.torus(D*1.02,0.14,t.steelBright,[y,S-0.14,b],[Math.PI/2,0,0],8,30),i.torus(D*1.08,0.3,P,[y,S-0.48,b],[Math.PI/2,0,0],8,30);for(let M of[U+C*0.34,U+C*0.66])i.torus(D*1.18,0.26,t.steel,[y,M,b],[Math.PI/2,0,0],8,28);for(let M=0;M<4;M++){let L=M*Math.PI*0.5+Math.PI*0.25,N=y+Math.cos(L)*D*1.35,O=b+Math.sin(L)*D*1.35;i.box(2.4,2.8,1,t.armorGrey,[N,U+C*0.28,O],[0,-L+Math.PI*0.5,0],0.2),uo(i,t.steelBright,t.armorBlue,2,2.3,0.5,5,[N+Math.cos(L)*0.35,U+C*0.28,O+Math.sin(L)*0.35],[0,Math.PI*0.5-L,0],0.65)}Nt(i,t.hull,[y+D*1.15,U+0.9,b],[y+D*2.7,U-1.4,b+D*0.6],0.52,6,t.steel,10)}function x(y){let{cx:b,cz:U,w:S,d:D,wallH:P,upperH:C,topY:M,stackR:L,bandMat:N,doorW:O,doorH:G,doorY:H,doorLeaves:Z,signY:ie,signW:V,signH:J,openDoor:ae,tone:le}=y,se=U+D*0.5,oe=U-D*0.5,Ee=le===0?t.armorGrey:t.armorBlue,Me=le===0?t.armorBlue:t.armorGrey,Pe=le===0?t.steel:t.greebleCool;i.box(S+3.2,1,D+3.2,t.concrete,[b,0.35,U],[0,0,0],0.2),i.box(S+1.8,1.8,D+1.8,t.darkSteel,[b,1.2,U],[0,0,0],0.35),i.box(S,P,D,Ee,[b,1+P*0.5,U],[0,0,0],0.7),i.box(S+1,2.2,D+1,t.armorGrey,[b,1.9,U],[0,0,0],0.3);let rt=Math.max(4,Math.round(S/8.4));for(let B=0;B<=rt;B++){let ke=b-S*0.5+B/rt*S;for(let Le of[se,oe])i.box(1.35,P+0.6,1.1,Pe,[ke,1+P*0.5,Le+(Le===se?0.45:-0.45)],[0,0,0],0.25),i.box(0.34,P*0.72,0.34,t.cyanSoft,[ke+0.55,1+P*0.48,Le+(Le===se?1.06:-1.06)],[0,0,0],0)}let re=Math.max(4,Math.round(D/9.2));for(let B=0;B<=re;B++){let ke=U-D*0.5+B/re*D;for(let Le of[b-S*0.5,b+S*0.5]){let ot=Le<b?-1:1;i.box(1,P+1.2,1.35,Pe,[Le+ot*0.45,1+P*0.5,ke],[0,0,0],0.25),i.beam([Le+ot*0.95,2.2,ke-3],[Le+ot*0.95,2.2+P*0.75,ke+3],0.32,t.steelBright)}}for(let B of[1+P*0.38,1+P*0.78])i.box(S+0.8,0.7,D+0.8,Pe,[b,B,U],[0,0,0],0.16);for(let B of[-1,1])i.box(1.9,G+2.2,2,Pe,[b+B*(O*0.5+1.4),H,se+0.7],[0,0,0],0.32),i.box(0.45,G+1.2,0.45,t.hazard,[b+B*(O*0.5+0.55),H,se+1.55],[0,0,0],0.05);let Ue=H+G*0.5+1;if(i.box(O+5.2,1.5,2.2,t.steel,[b,Ue,se+0.65],[0,0,0],0.3),i.box(O+2,0.45,0.5,t.cyanGlow,[b,Ue+0.72,se+1.35],[0,0,0],0),i.box(O+1.6,0.42,2.4,t.hazard,[b,0.45,se+0.65],[0,0,0],0.12),Z===2){let B=O*0.5-1.2,ke=2.4;for(let Le of[-1,1]){let ot=b+Le*(B*0.5+1.2);i.box(B,G,0.65,t.armorBlue,[ot,H,se+0.35],[0,0,0],0.2),uo(i,t.steelBright,Le<0?t.armorGrey:t.armorFine,B-0.4,G-0.6,0.55,Math.max(6,Math.round(G*0.72)),[ot,H,se+0.78],[0,0,0],0.72),i.box(0.34,G*0.9,0.34,t.cyanGlow,[ot+Le*(B*0.5-0.4),H,se+1.05],[0,0,0],0),i.box(0.7,G*0.86,0.3,t.hazard,[ot-Le*(B*0.5-0.7),H,se+0.78],[0,0,0],0),i.box(B+1,0.32,0.42,t.steel,[ot,H+G*0.5+0.2,se+1.1],[0,0,0],0.08),a.push({p:[ot-Le*(B*0.5-1),H+G*0.5+0.5,se+1],r:[0,0,0],s:[0.9,0.4,0.6]})}i.box(3.4,G*0.9,0.3,t.greebleDeep,[b,H,se+0.05],[0,0,0],0);for(let Le=0;Le<6;Le++)l.push({p:[b+(Le<3?-0.65:0.65),2.2+Le*1.9,se+0.45],r:[0,0,0],s:[0.55,0.45,0.4]});i.box(1.5,G*0.74,1.6,t.armorWarm,[b,H,se-1.5],[0,0,0],0.2)}else{i.box(O,G,0.7,t.armorBlue,[b,H,se+0.35],[0,0,0],0.2),uo(i,t.steelBright,t.armorGrey,O-0.5,G-0.6,0.55,Math.max(7,Math.round(G*0.8)),[b,H,se+0.78],[0,0,0],0.55);for(let B of[-O*0.28,O*0.28])i.box(1,G*0.8,0.3,t.hazard,[b+B,H,se+0.82],[0,0,0],0);i.box(O*0.24,0.5,0.35,t.cyanGlow,[b,H+G*0.5-1.2,se+1.05],[0,0,0],0);for(let B of[-1,1])i.cyl(1,1,2.6,t.steel,[b+B*(O*0.5-0.2),Ue+0.9,se+1.1],[0,0,Math.PI/2],16,!1)}i.box(V+1.6,J+1.1,0.36,t.darkSteel,[b,ie,se+0.42],[0,0,0],0.14),i.box(V+0.2,0.26,0.24,t.cyanGlow,[b,ie+J*0.5+0.48,se+0.5],[0,0,0],0),f(t.signHangar,V,J,b,ie,se+0.68);let Ie=1+P+0.65;i.box(S+2.4,1.25,D+2.4,Me,[b,Ie,U],[0,0,0],0.45);let qe=9;for(let B=0;B<qe;B++){let ke=(B+0.5)/qe-0.5,Le=b+ke*(S+1),ot=(1-(ke*2)**2)*C*0.55,pe=-ke*0.72;i.box((S+1)/qe+0.12,1,D+1.8,Pe,[Le,Ie+0.7+ot*0.5+C*0.15,U],[0,0,pe],0.2),i.box(0.22,0.2,D+1.6,t.steelBright,[Le,Ie+1.25+ot*0.55+C*0.15,U],[0,0,pe],0)}let ut=1+P+C+1.15,Ze=S*0.36,tt=D*0.46;i.box(Ze,C*0.6,tt,Me,[b,ut-C*0.3,U],[0,0,0],0.42);for(let B of[-1,1])for(let ke of[-1,1])i.beam([b+B*Ze*0.5,Ie+0.9,U+ke*tt*0.5],[b+B*Ze*0.44,ut-0.2,U+ke*tt*0.42],0.55,t.steel),i.box(2.4,1.4,2.4,t.armorGrey,[b+B*(Ze*0.5+1.4),Ie+0.9,U+ke*(tt*0.5+1)],[0,0,0],0.25);Zt(i,t.steel,[b-S*0.42,Ie+1.6,se-4.2],[b+S*0.42,Ie+1.6,se-4.2],0.85,5.2,0.2,0.1,t.steelBright),Zt(i,t.steel,[b-S*0.42,Ie+1.6,oe+4.2],[b+S*0.42,Ie+1.6,oe+4.2],0.85,5.2,0.2,0.1,t.steelBright);let xt=Math.max(0.5,ut-(1+P+C*0.72));i.box(14,xt,14,t.armorGrey,[b,ut-xt*0.5,U],[0,0,0],0.55),i.box(15.6,0.5,15.6,t.steel,[b,ut+0.1,U],[0,0,0],0.2);for(let B=0;B<4;B++){let ke=B*Math.PI*0.5+Math.PI*0.25;i.box(1.2,xt+0.8,1.2,t.steelBright,[b+Math.cos(ke)*8.6,ut-xt*0.5,U+Math.sin(ke)*8.6],[0,0,0],0.25)}m(b,U,ut+0.35,M,L,N);for(let B of[-1,1]){let ke=U+B*D*0.32;i.box(3.2,0.34,D*0.26,t.steel,[b+S*0.5+2.2,1+P*0.58,ke],[0,0,0],0.1),p(b+S*0.5+3.6,1+P*0.58+0.2,ke-D*0.12,ke+D*0.12),Nt(i,t.steel,[b+S*0.5+2.2,1+P*0.58,ke],[b+S*0.5+0.4,1+P*0.58+2.4,ke],0.34,5,t.hull,8)}for(let B of[-1,1]){let ke=b+B*(S*0.5+2.6),Le=se+3.6;i.box(0.75,19,0.75,t.steel,[ke,9.5,Le],[0,0,0],0.16),i.box(2,0.6,2,t.armorGrey,[ke,0.3,Le],[0,0,0],0.14),i.box(2.4,0.55,2.4,t.steelBright,[ke,19.1,Le],[0,0,0],0.12),l.push({p:[ke,19.55,Le],r:[0,0,0],s:[1.05,0.55,1.05]}),Zt(i,t.steel,[ke,17,Le],[b+B*(S*0.5-4),1+P*0.7,se+0.8],0.75,4,0.2,0.1,t.steelBright)}d(b-S*0.5+3,b-O*0.5-2,[5.2,9,12.8,16].filter((B)=>B<1+P-1.4),se+0.32,-1),d(b+O*0.5+2,b+S*0.5-3,[5.2,9,12.8,16].filter((B)=>B<1+P-1.4),se+0.32,1),v(b-S*0.5-0.15,U-D*0.5+6,U+D*0.5-6,[5.2,9.2,13].filter((B)=>B<1+P-1.2),-1),v(b+S*0.5+0.15,U-D*0.5+6,U+D*0.5-6,[5.2,9.2,13].filter((B)=>B<1+P-1.2),1);for(let B of[-S*0.34,-S*0.12,S*0.12,S*0.34])for(let ke of[-D*0.34,D*0.34])a.push({p:[b+B,Ie+1.2,U+ke],r:[0,0,0],s:[0.85,0.42,0.85]});let Ct=b+S*0.28,zt=oe-4.2;i.box(13.5,7,10,t.greebleCool,[Ct,3.7,zt],[0,0,0],0.38),i.box(14.6,0.7,11,t.steel,[Ct,7.35,zt],[0,0,0],0.18);for(let B=0;B<3;B++)i.cyl(1.1,1.25,4.2,t.armorGrey,[Ct-4+B*4,9.4,zt+1.2],[0,0,0],14,!1),i.torus(1.2,0.2,t.cyanSoft,[Ct-4+B*4,11.4,zt+1.2],[Math.PI/2,0,0],8,20);Nt(i,t.hull,[Ct,7,zt+2.2],[b+Ze*0.3,1+P+1.8,U-tt*0.4],0.5,6,t.steel,10),a.push({p:[Ct,7.9,zt+5.4],r:[0,0,0],s:[0.8,0.35,0.7]})}function p(y,b,U,S){let D=Math.abs(S-U),P=Math.max(2,Math.round(D/2.4)+1),C=(U+S)*0.5;for(let M=0;M<P;M++){let L=U+M/(P-1)*(S-U);i.box(0.09,1.15,0.09,t.steelBright,[y,b+0.55,L],[0,0,0],0)}for(let M of[0.42,1.12])i.box(0.1,0.1,D,t.steelBright,[y,b+M,C],[0,0,0],0)}x({cx:214,cz:-190,w:64,d:68,wallH:17.8,upperH:4.2,topY:31,stackR:4.1,bandMat:t.warmSoft,doorW:35,doorH:13.2,doorY:7.6,doorLeaves:2,signY:17.3,signW:15.2,signH:2.8,openDoor:!0,tone:0}),x({cx:288,cz:-214,w:52,d:56,wallH:13.6,upperH:3,topY:24,stackR:3.2,bandMat:t.cyanSoft,doorW:30,doorH:8.8,doorY:5.2,doorLeaves:1,signY:12.95,signW:13.4,signH:2.3,openDoor:!1,tone:1}),Zt(i,t.steel,[246,14.6,-155.3],[262,13.2,-185.3],1,4.2,0.22,0.11,t.steelBright),Nt(i,t.hull,[244,13.8,-155.2],[261,12.6,-185.2],0.36,6,t.cyanSoft,10),Nt(i,t.steel,[248,4,-153],[262,4.6,-183],0.32,7,t.steelBright,8);for(let[y,b,U]of[[248,-150.5,10.2],[258,-168,12]])i.box(1,U*2,1,t.steel,[y,U,b],[0,0,0],0.2),i.box(2.4,0.5,2.4,t.armorGrey,[y,0.28,b],[0,0,0],0.12),a.push({p:[y,U*2+0.3,b],r:[0,0,0],s:[0.9,0.4,0.9]});i.box(8.2,0.14,58,t.hazard,[253,0.08,-96],[0,0,0],0);for(let y=0;y<5;y++)r.push({p:[253,0.2,-122+y*13],r:[Math.PI/2,0,0],s:[1.8,0.5,0.12]});i.build(s,{shadow:!0,receive:!0,cast:!0,name:"hangarHull"});let h=Rt(1,1,1),_=Wt(h,t.cyanGlow,a,{shadow:!1,name:"hangarCyanLamps"});if(_)_.frustumCulled=!1,s.add(_);let w=Wt(h,t.warmGlow,l,{shadow:!1,name:"hangarWarmLamps"});if(w)w.frustumCulled=!1,s.add(w);let E=Wt(h,t.cyanWindow,r,{shadow:!1,name:"hangarCyanWindows"});if(E)E.frustumCulled=!1,s.add(E);let R=Wt(h,t.warmWindow,o,{shadow:!1,name:"hangarWarmWindows"});if(R)R.frustumCulled=!1,s.add(R);let T=new Ot(16766880,44,46,2);T.position.set(214,8,-152.5),s.add(T);let g=new Ot(7266803,30,34,2);return g.position.set(288,10.4,-183),s.add(g),{group:s,doors:c,stacks:[[214,31,-190],[288,24,-214]]}}var Oa=[[-150,-60,"cyan"],[150,-60,"amber"],[-150,200,"amber"],[150,200,"cyan"],[-70,300,"cyan"],[70,300,"amber"]],ts=[[214,-130,0.06],[288,-161,-0.08]];function Ph(e,n,t){let s=new ct;s.name="ships",e.add(s);let i=new Lt,r=vt(9137);function o(f,d,v,m){let x=Math.cos(m),p=Math.sin(m);return(h,_,w)=>[f+h*x+w*p,d+_,v-h*p+w*x]}function a(f,d,v,m,x,p=1){let h=o(f,d,v,m),_=x?t.amberGlow:t.cyanGlow;i.box(3.6*p,1.05*p,6.6*p,t.hull,h(0,0.95*p,0),[0,m,0],0.24*p),i.box(2.4*p,0.72*p,2.4*p,t.armorFine,h(0,1.55*p,-1.3*p),[0,m,0],0.16*p),i.box(1.6*p,0.58*p,1.5*p,t.cyanWindow,h(0,1.78*p,0.75*p),[0,m,0],0.12*p),i.box(1.9*p,0.16*p,1.8*p,t.armorBlue,h(0,2.08*p,0.75*p),[0,m,0],0.05*p);for(let w of[-1,1])i.box(2.5*p,0.14*p,1.9*p,t.armorGrey,h(w*2.35*p,0.92*p,-0.55*p),[0,m,w*-0.16],0.04*p),i.box(0.8*p,0.46*p,1.3*p,t.hullDeep,h(w*3.15*p,0.8*p,0.25*p),[0,m,0],0.08*p),i.box(0.1*p,0.7*p,0.8*p,t.armorBlue,h(w*3.35*p,1.15*p,0.35*p),[0,m,w*0.3],0.02*p);for(let w of[-1,1])i.cyl(0.42*p,0.5*p,1.7*p,t.darkSteel,h(w*1.12*p,0.84*p,2.7*p),[Math.PI/2,m,0],12),i.geo(new Mi(0.38*p,14),_,h(w*1.12*p,0.84*p,3.56*p),[Math.PI/2,m,0]),i.cyl(0.5*p,0.42*p,0.35*p,t.steel,h(w*1.12*p,0.84*p,3.55*p),[Math.PI/2,m,0],12);i.box(0.16*p,1.3*p,1.05*p,t.armorBlue,h(0,1.7*p,2.25*p),[0.22,m,0],0.04*p);for(let[w,E]of[[-1.6,1.4],[1.6,1.4],[-1.4,-1.6],[1.4,-1.6]])i.rod(h(w*p,0.04*p,E*p),h(w*p,0.62*p,E*p),0.085*p,t.steel,8),i.cyl(0.34*p,0.42*p,0.12*p,t.armorGrey,h(w*p,0.08*p,E*p),[0,0,0],12);i.sphere(0.16*p,_,h(0,2.18*p,0.2*p),1,10,8),i.box(0.5*p,0.1*p,2.4*p,_,h(0,0.32*p,0),[0,m,0],0)}function l(f,d,v,m,x=1){let p=o(f,d,v,m);i.box(7.4*x,1.5*x,22*x,t.hullDeep,p(0,2.6*x,0),[0,m,0],0.4*x),i.box(9.2*x,0.7*x,20*x,t.hull,p(0,3.6*x,-0.5*x),[0,m,0],0.24*x),i.box(5.4*x,3*x,5.6*x,t.armorWarm,p(0,4.2*x,-11.6*x),[0,m,0],0.5*x),i.box(4.2*x,1.2*x,1.6*x,t.cyanWindow,p(0,5.1*x,-14.1*x),[0,m,0],0.16*x);for(let h=0;h<4;h++){let _=-5.5+h*5.2;i.box(6.2*x,3.4*x,4.4*x,t.armorFine,p(0,5.6*x,_),[0,m,0],0.3*x),i.box(6.4*x,0.22*x,0.5*x,t.steel,p(0,7.35*x,_+1.9*x),[0,m,0],0.04*x)}for(let h of[-1,1]){for(let _=0;_<3;_++){let w=-6+_*6;i.box(0.34*x,0.34*x,6*x,t.steel,p(h*3.9*x,3.1*x,w),[0,m,0],0.06*x),i.cyl(0.42*x,0.42*x,1.3*x,t.darkSteel,p(h*3.9*x,2.4*x,w-2.6*x),[0,0,0],10)}i.cyl(0.9*x,1.15*x,3.4*x,t.darkSteel,p(h*2.5*x,2.3*x,10.4*x),[Math.PI/2,m,0],14),i.geo(new Mi(0.9*x,16),t.amberGlow,p(h*2.5*x,2.3*x,12.14*x),[Math.PI/2,m,0])}for(let[h,_]of[[-3.6,-7.5],[3.6,-7.5],[-3.8,6.5],[3.8,6.5],[-3.2,10.5],[3.2,10.5]])i.rod(p(h*x,0.05*x,_*x),p(h*x,1.7*x,_*x),0.19*x,t.steel,10),i.cyl(0.7*x,0.85*x,0.2*x,t.armorGrey,p(h*x,0.1*x,_*x),[0,0,0],14);i.rod(p(0,7.4*x,8.6*x),p(0,10.8*x,8.6*x),0.11*x,t.steel,8),i.sphere(0.3*x,t.warmGlow,p(0,11*x,8.6*x),1,10,8)}for(let f=0;f<Oa.length;f++){let[d,v,m]=Oa[f],x=(f%2===0?0.12:Math.PI-0.1)+Ye(-0.28,0.28,r());a(d+Ye(-1.6,1.6,r()),0.18,v+Ye(-1.4,1.4,r()),x,m==="amber",1)}let c=[[-96,62,0.3,!1],[96,62,Math.PI-0.25,!0],[-62,236,0.2,!0],[62,236,Math.PI+0.1,!1],[-206,128,1.35,!0],[206,128,-1.42,!1]];for(let[f,d,v,m]of c)a(f,0.18,d,v,m,0.92);l(ts[0][0],0.18,ts[0][1],ts[0][2],1),l(ts[1][0],0.18,ts[1][1],ts[1][2],0.9);let u=i.build(s,{shadow:!0,receive:!0,cast:!0,name:"shipFleet"});return{group:s,meshes:u,pads:Oa,hangarFront:ts}}var ki=44.9,po=57.5,mo=4.4,is=7.7,go=1.7,Mt=-598,Uh=-622,kt=-790,Gi=-831,Ba=8,Ih=24,li=4.8,ns=55,Hi=ki,Lh=[[mo,ki],[is,ki+go],[is,po-go],[mo,po],[-mo,po],[-is,po-go],[-is,ki+go],[-mo,ki]];function xg(e){return e<0?0:e>1?1:e}function vg(e,n,t,s,i,r,o,a,l=0.05){let c=s-n,u=i-t,f=Math.hypot(c,u),d=Math.atan2(-u,c),v=(n+s)*0.5,m=(t+i)*0.5,x=v-0.5*o*Math.sin(d),p=m-0.5*o*Math.cos(d);return e.box(r,o,f,a,[0,p,x],[d,0,0],l),{zMid:v,yMid:m,len:f,theta:d}}function lr(e,n,t,s,i,r,o,a,l,c=0){let u=o-(0.5*i+c)*Math.sin(l),f=a-(0.5*i+c)*Math.cos(l);e.box(s,i,r,n,[t,f,u],[l,0,0],0)}function cr(e,n,t,s,i,r=0){for(let o=0;o<8;o++){let a=Lh[o],l=Lh[(o+1)%8],c=l[0]-a[0],u=l[1]-a[1],f=Math.hypot(c,u),d=Math.atan2(u,c);e.box(f+s*0.82,s,i,t,[(a[0]+l[0])*0.5,(a[1]+l[1])*0.5,n],[0,0,d],r)}}var Dh=Math.abs((nn.eye1-nn.eye0)/(nn.z1-nn.z0)),_g=1/Math.sqrt(1+Dh*Dh),Nh=Xn(Mt)+1.2*_g;function za(e){return Nh+(ki-Nh)*xg((Mt-e)/(Mt-Uh))}function Fh(e,n,t){let s=new ct;s.name="corridor",e.add(s);let i=new Lt;i.box(8.8,0.7,192,t.deck,[0,ki-0.35,(Mt+kt)*0.5],[0,0,0],0.08),i.box(9.6,0.55,192,t.hullDeep,[0,ki-0.94,(Mt+kt)*0.5],[0,0,0],0.1);let r=[-598,-604,-610,-616,-622],o=[15.2,13.2,11.2,8.8];for(let h=0;h<4;h++){let _=r[h],w=r[h+1],E=za(_),R=za(w),T=o[h],g=vg(i,_,E,w,R,T,0.62,t.deck,0.06),{zMid:y,yMid:b,len:U,theta:S}=g;i.box(T*0.9,0.42,U*0.98,t.concrete,[0,b-0.62*Math.cos(S)-0.2,y-0.62*Math.sin(S)],[S,0,0],0.04);for(let P of[-1,1]){let C=P*(T*0.5-0.3);lr(i,t.steelBright,C,0.4,0.32,U*0.995,y,b,S),lr(i,t.hazard,P*(T*0.5-0.56),0.16,0.1,U*0.98,y,b,S,0.32),lr(i,t.cyanGlow,P*(T*0.5-0.92),0.16,0.06,U*0.98,y,b,S,0.025),lr(i,t.whiteGlow,P*1.05,0.2,0.06,U*0.94,y,b,S,0.03)}let D=Math.max(2,Math.floor(U/1.7));for(let P=0;P<D;P++){let C=_-(U===0?0:_-w)*((P+0.5)/D);lr(i,t.whiteGlow,0,0.32,0.05,1,C,za(C),S,0.035)}}for(let h=1;h<Ih;h++){let _=Mt-h*Ba;cr(i,_,t.armorGrey,0.55,0.85,0),cr(i,_+0.32,t.hullDeep,0.28,0.42,0);for(let w of[-1,1])i.box(0.13,4.2,0.18,t.cyanSoft,[w*7.36,50.8,_]),i.box(1,0.12,0.2,t.whiteGlow,[w*6.05,56.56,_],[0,0,w>0?Math.PI-0.476:0.476]),i.box(1,0.12,0.2,t.cyanSoft,[w*6.05,45.9,_],[0,0,w>0?0.476:Math.PI-0.476]);i.box(1.35,0.16,0.22,t.whiteGlow,[0,57.28,_]);for(let w of[-1,1])for(let E of[-0.9,0.9])i.box(0.62,0.26,0.62,t.steelBright,[w*4.18,45.06,_+E],[0,0,0],0.05),i.box(0.2,0.08,0.2,t.cyanGlow,[w*4.18,45.2,_+E],[0,0,0],0)}for(let h=0;h<Ih;h++){let _=Mt-h*Ba,w=_-Ba,E=(_+w)*0.5,R=7.35,g=h%4===3?t.armorGrey:h%2===0?t.glassBlue:t.glass,y=h%2===0?t.glass:t.glassDeep;for(let b of[-1,1])i.box(0.18,9.2,7.35,g,[b*is,51.2,E]),i.box(0.5,0.26,7.3999999999999995,t.armorBlue,[b*is,55.92,E],[0,0,0],0.05),i.box(0.5,0.26,7.3999999999999995,t.armorBlue,[b*is,46.48,E],[0,0,0],0.05),i.box(3.68,0.2,7.35,t.glassBlue,[b*6.05,45.75,E],[0,0,b>0?0.475:Math.PI-0.475]),i.box(3.68,0.2,7.35,y,[b*6.05,56.65,E],[0,0,b>0?Math.PI-0.475:0.475]),i.box(0.12,0.14,7.055999999999999,t.whiteGlow,[b*6,56.38,E],[0,0,b>0?Math.PI-0.475:0.475]),i.box(0.06,0.16,6.762,t.cyanGlow,[b*7.58,53.4,E]);i.box(8.8,0.42,7.35,t.deck,[0,57.71,E],[0,0,0],0);for(let b of[-1,1])i.box(0.62,0.12,6.762,t.whiteGlow,[b*2.35,57.2,E]),i.box(0.3,0.1,6.762,t.cyanGlow,[b*3.78,57.22,E]);i.box(0.9,0.1,6.1739999999999995,t.cyanSoft,[0,57.22,E])}let a=Uh,l=kt-a,c=(a+kt)*0.5,u=Math.abs(l);for(let h of[-1,1])i.box(0.1,0.22,u-0.6,t.whiteGlow,[h*7.56,51.2,c]),i.box(0.08,0.14,u-0.6,t.cyanGlow,[h*7.56,54.2,c]),i.box(0.08,0.12,u-0.6,t.cyanSoft,[h*7.56,48.2,c]),i.box(0.3,0.07,u-0.4,t.cyanGlow,[h*3.98,44.95,c]),i.box(0.18,0.06,u-0.4,t.whiteGlow,[h*3.62,44.94,c]),i.box(0.42,0.24,u-0.4,t.steelBright,[h*4.33,45,c],[0,0,0],0.04);i.box(3.38,0.07,u-12,t.deckFine,[0,44.935,c],[0,0,0],0.03);for(let h of[-1,1])i.box(0.14,0.1,u-12,t.steelBright,[h*1.66,44.97,c],[0,0,0],0.03),i.box(0.1,0.04,u-12,t.cyanGlow,[h*1.5,44.99,c]);for(let h=-626;h>-786;h-=4.5)i.box(0.34,0.045,1.45,t.whiteGlow,[0,45,h]);cr(i,Mt,t.armorGrey,0.72,1.2,0.12),cr(i,Mt+0.48,t.armorBlue,0.35,0.5,0.06);for(let h of[-1,1])i.box(0.14,8,0.14,t.whiteGlow,[h*7.34,51.25,Mt+0.68]),i.box(0.12,0.5,0.16,t.cyanStrong,[h*7.3,47.05,Mt+0.68]),i.box(0.12,0.5,0.16,t.cyanStrong,[h*7.3,55.45,Mt+0.68]),i.box(2.65,0.13,0.16,t.whiteGlow,[h*6.05,56.57,Mt+0.68],[0,0,h>0?Math.PI-0.476:0.476]),i.box(2.65,0.13,0.16,t.whiteGlow,[h*6.05,45.72,Mt+0.68],[0,0,h>0?0.476:Math.PI-0.476]),i.box(0.13,2.65,0.16,t.whiteGlow,[h*5.72,48.13,Mt+0.68]);i.box(8.1,0.14,0.16,t.whiteGlow,[0,57.28,Mt+0.68]);for(let h of[-1,1]){let _=h*11.4;i.box(2.8,52,2.8,t.armorGrey,[_,26,Mt],[0,0,0],0.65),i.box(3.7,2.7,3.5,t.armorBlue,[_,53.2,Mt],[0,0,0],0.45),i.box(2.2,3.2,2.1,t.glassBlue,[_,56.1,Mt],[0,0,0],0.32),i.box(3,1,3,t.steel,[_,57.7,Mt],[0,0,0],0.3),i.box(0.22,31,0.82,t.cyanSoft,[_-h*1.35,19,Mt+0.5],[0,0,0],0.04),i.box(0.18,0.9,0.86,t.warmSoft,[_-h*1.35,41.5,Mt+0.5],[0,0,0],0.04),i.box(0.3,1.4,0.5,t.whiteGlow,[_,50.6,Mt+0.5])}i.box(23,1.35,1.6,t.steel,[0,58.2,Mt],[0,0,0],0.32),i.box(10.6,0.14,0.22,t.cyanGlow,[0,57.48,Mt+0.1]),i.box(2.9,1.1,1.8,t.warmGlow,[0,59.3,Mt],[0,0,0],0.08),i.box(0.34,0.9,0.36,t.steelBright,[-4.4,57.4,Mt],[0,0,0],0.04),i.box(0.34,0.9,0.36,t.steelBright,[4.4,57.4,Mt],[0,0,0],0.04),cr(i,kt,t.armorGrey,0.7,1.1,0.1);for(let h of[-1,1])i.box(2.9,12.6,0.9,t.armorBlue,[h*6.25,51.2,kt-0.18],[0,0,0],0.1),i.box(0.26,10,0.22,t.cyanSoft,[h*4.95,50.4,kt+0.42],[0,0,0],0.02);i.box(9.6,2.5,0.9,t.armorBlue,[0,56.25,kt-0.18],[0,0,0],0.1);for(let h of[-1,1])i.box(0.16,9.6,0.18,t.whiteGlow,[h*4.68,50.1,kt+0.4]),i.box(0.1,9.2,0.2,t.cyanGlow,[h*5.2,50.1,kt+0.4]);i.box(9.5,0.16,0.18,t.whiteGlow,[0,54.95,kt+0.4]),i.box(9.5,0.1,0.2,t.cyanGlow,[0,54.6,kt+0.4]);for(let h of[-1,1])i.box(0.12,7.6,0.16,t.whiteGlow,[h*7.3,51.2,kt+0.4]);i.box(8.4,0.12,0.16,t.whiteGlow,[0,57.25,kt+0.4]),i.box(6.2,1.65,0.26,t.darkSteel,[0,56.15,kt+0.78],[0,0,0],0.06);let f=new Ft(5.7,1.425),d=new He(f,t.signTunnel);d.position.set(0,56.15,kt+0.92),d.name="signTunnelInterior",s.add(d);for(let h of[-1,1])i.box(5.9,0.07,0.12,t.cyanGlow,[0,56.15+h*0.78,kt+0.94]);for(let h of[-1,1])for(let _=0;_<3;_++)i.box(0.85,0.22,0.16,t.steel,[h*3.1,56+(_-1)*0.36,kt+0.84],[0,0,0],0.02);for(let h of[-1,1])i.cyl(0.24,0.3,0.42,t.darkSteel,[h*5.9,55,kt+0.84],[0,0,0],12,!1),i.box(0.4,0.16,0.4,t.warmGlow,[h*5.9,55.28,kt+0.86],[0,0,0],0.04);let v=kt-Gi,m=(kt+Gi)*0.5;i.box(9.6,0.72,v+0.8,t.deck,[0,Hi-0.36,m],[0,0,0],0.06),i.box(9.6,0.5,v+0.8,t.deck,[0,ns+0.25,m],[0,0,0],0.04),i.box(9.2,0.14,v-2,t.deckFine,[0,Hi+0.06,m],[0,0,0],0.03);let x=[-790,-798,-806,-814,-822,-830];for(let h=0;h<x.length;h++){let _=x[h],w=h+1<x.length?x[h+1]:Gi,E=_-w-0.72,R=(_+w)*0.5;for(let T of[-1,1])i.box(0.17,ns-Hi,E,h%3===1?t.glass:t.glassBlue,[T*li,(ns+Hi)*0.5,R]);for(let T of[-1,1])i.box(0.56,10.7,0.56,t.armorGrey,[T*li,49.85,_],[0,0,0],0.09),i.box(0.1,8.2,0.12,t.whiteGlow,[T*(li-0.3),50.05,_+0.3]),i.box(0.12,0.8,0.13,t.cyanGlow,[T*(li-0.3),47.05,_+0.3]);i.box(9.6,0.5,0.56,t.armorGrey,[0,55.02,_],[0,0,0],0.08),i.box(9.6,0.34,0.56,t.steelBright,[0,45.06,_],[0,0,0],0.06)}for(let h=0;h<x.length;h++){let _=x[h],w=h+1<x.length?x[h+1]:Gi,E=_-w-0.9,R=(_+w)*0.5;for(let T of[-1,1])i.box(0.48,0.1,E,t.whiteGlow,[T*1.72,ns-0.1,R]),i.box(0.2,0.08,E,t.cyanGlow,[T*3.72,ns-0.11,R]);i.box(0.7,0.08,E*0.9,t.cyanSoft,[0,ns-0.1,R])}for(let h of[-1,1])i.box(0.08,0.2,v-1.6,t.whiteGlow,[h*(li-0.17),52.5,m]),i.box(0.07,0.15,v-1.6,t.cyanGlow,[h*(li-0.17),47.7,m]),i.box(0.26,0.06,v-1.4,t.cyanGlow,[h*3.86,Hi+0.08,m]),i.box(0.16,0.05,v-1.4,t.whiteGlow,[h*3.5,Hi+0.08,m]),i.box(0.34,0.2,v-1.4,t.steelBright,[h*4.28,Hi+0.1,m],[0,0,0],0.04);for(let h=-794;h>-829;h-=4.2)i.box(0.28,0.045,1.35,t.whiteGlow,[0,Hi+0.14,h]);i.box(2.6,0.08,v-2.4,t.cyanSoft,[0,ns-0.09,m]);for(let h=-798;h>=-830;h-=8)for(let _ of[-1,1]){i.box(0.18,0.55,2,t.darkSteel,[_*(li-0.11),49,h+3.5],[0,0,0],0.05);for(let w=0;w<4;w++)i.box(0.1,0.06,1.6,t.steel,[_*(li-0.23),48.68+w*0.17,h+3.5],[0,0,0],0.01)}for(let h of[-1,1])i.box(0.5,10.6,0.5,t.armorGrey,[h*(li-0.05),49.9,Gi-0.15],[0,0,0],0.08),i.box(0.1,7.8,0.14,t.whiteGlow,[h*(li-0.35),50,Gi-0.42]);i.box(9.5,0.48,0.5,t.armorGrey,[0,55.02,Gi-0.15],[0,0,0],0.07),i.box(9.2,0.3,0.5,t.steelBright,[0,45.06,Gi-0.15],[0,0,0],0.05);for(let h of[-634,-682,-730,-770])i.cyl(0.2,0.3,0.65,t.darkSteel,[0,57.15,h],[0,0,0],12,!1),i.box(0.55,0.16,0.55,t.whiteGlow,[0,56.8,h],[0,0,0],0.04);for(let h of[-1,1])for(let _ of[-628,-700,-744])i.box(0.72,0.62,1.9,t.greebleCool,[h*3.94,45.22,_],[0,0,0],0.09),i.box(0.5,0.1,1.5,t.darkSteel,[h*3.94,45.56,_],[0,0,0],0.03),i.box(0.18,0.09,0.9,t.cyanGlow,[h*3.94,45.62,_],[0,0,0],0);for(let h of[-1,1])for(let _=-640;_>-786;_-=12)i.cyl(0.12,0.16,0.72,t.steelBright,[h*3.72,45.26,_],[0,0,0],10,!1),i.box(0.34,0.12,0.34,t.whiteGlow,[h*3.72,45.64,_],[0,0,0],0.03);for(let h of[-1,1])for(let _=-606;_>-788;_-=8){i.box(0.14,0.4,5.6,t.darkSteel,[h*7.38,46.3,_-4]),i.box(0.07,0.1,5.2,t.cyanSoft,[h*7.3,46.52,_-4]);for(let w=-1;w<=1;w++)i.cyl(0.15,0.15,5.4,t.hull,[h*7.22,46.1+w*0.26,_-4],[Math.PI/2,0,0],8,!1)}for(let h=-606;h>-786;h-=4)for(let _ of[-1,1])i.box(0.1,3.6,0.06,t.cyanSoft,[_*7.6,49.7,h]);i.build(s,{shadow:!0,receive:!0,cast:!0,name:"corridorStructure"});let p=[{p:[0,53.2,-606],c:9428212,i:26,d:38},{p:[0,52.4,-650],c:11068159,i:32,d:52},{p:[0,52.4,-700],c:11068159,i:32,d:52},{p:[0,52.2,-750],c:13164031,i:34,d:50},{p:[0,51.6,-788],c:14020351,i:42,d:38},{p:[0,50.8,-810],c:14873343,i:28,d:38}];for(let h of p){let _=new Ot(h.c,h.i,h.d,2);_.position.set(h.p[0],h.p[1],h.p[2]),s.add(_)}return s}function Oh(){let e=[],n=[],t=[],s=[],i=[],r=[],o=[],a=[];for(let l of[-1,1])e.push(Ve(Yt(0.088,0.74,8),[l*0.125,0.44,0],[0,0,0],1)),e.push(Ve(Rt(0.17,0.1,0.3),[l*0.125,0.055,0.06],[0,0,0],1)),t.push(Ve(Yt(0.072,0.44,8),[l*0.3,1.18,0.02],[0,0,-l*0.1],1)),t.push(Ve(Yt(0.062,0.34,8),[l*0.35,0.82,0.12],[0.35,0,-l*0.24],1)),i.push(Ve(wn(0.055,10,8),[l*0.36,0.64,0.2],[0,0,0],1));return n.push(Ve(Yt(0.185,0.48,12),[0,1.16,0],[0,0,0],[1.05,1,0.86])),n.push(Ve(Yt(0.155,0.34,12),[0,1.4,0],[0,0,Math.PI/2],[1,1,0.9])),n.push(Ve(Rt(0.36,0.2,0.2),[0,0.92,0.02],[0,0,0],1)),i.push(Ve(wn(0.122,14,10),[0,1.67,0.028],[0,0,0],1)),s.push(Ve(Yt(0.158,0.1,12),[0,1.715,-0.035],[0,0,0],[1,1,0.92])),s.push(Ve(wn(0.164,12,8),[0,1.7,-0.05],[0,0,0],[0.92,0.94,0.7])),o.push(Ve(Rt(0.2,0.045,0.035),[0,1.68,0.145],[0.08,0,0],1)),a.push(Ve(Rt(0.28,0.34,0.13),[0,1.24,-0.205],[0,0,0],1)),a.push(Ve(Rt(0.13,0.16,0.07),[0.12,1.12,-0.275],[0,0,0],1)),{legs:e,torso:n,arms:t,hood:s,skin:i,metal:r,visor:o,backpack:a}}function Ga(e){let n=[],t=[],s=[],i=[],r=[],o=[],a=[],l=[];if(e==="stand")return Oh();if(e==="sit"){for(let f of[-1,1])t.push(Ve(Yt(0.085,0.28,8),[f*0.13,0.3,0.36],[0,0,0],1)),t.push(Ve(Yt(0.08,0.36,8),[f*0.13,0.19,0.49],[Math.PI/2,0,0],1)),t.push(Ve(Yt(0.085,0.28,8),[f*0.13,0.52,0.2],[Math.PI/2,0,0],1)),t.push(Ve(Rt(0.16,0.09,0.27),[f*0.13,0.045,0.58],[0,0,0],1)),n.push(Ve(Yt(0.07,0.36,8),[f*0.27,0.94,0.12],[0.85,0,-f*0.16],1)),n.push(Ve(Yt(0.06,0.3,8),[f*0.3,0.8,0.3],[1.15,0,-f*0.1],1)),r.push(Ve(wn(0.052,10,8),[f*0.3,0.7,0.46],[0,0,0],1));return s.push(Ve(Yt(0.18,0.43,12),[0,0.85,0.05],[-0.12,0,0],[1.05,1,0.86])),s.push(Ve(Yt(0.15,0.32,12),[0,1.04,0.03],[-0.12,0,Math.PI/2],[1,1,0.9])),r.push(Ve(wn(0.12,14,10),[0,1.31,0.02],[0,0,0],1)),i.push(Ve(Yt(0.156,0.1,12),[0,1.355,-0.04],[-0.1,0,0],[1,1,0.92])),i.push(Ve(wn(0.162,12,8),[0,1.34,-0.055],[-0.1,0,0],[0.92,0.94,0.7])),a.push(Ve(Rt(0.19,0.042,0.035),[0,1.32,0.125],[0.02,0,0],1)),l.push(Ve(Rt(0.24,0.3,0.12),[0,0.92,-0.17],[0,0,0],1)),{legs:t,torso:s,arms:n,hood:i,skin:r,metal:o,visor:a,backpack:l}}let c=Oh();s.push(Ve(Yt(0.18,0.45,12),[0,1.12,0.1],[0.18,0,0],[1.05,1,0.86])),s.push(Ve(Yt(0.15,0.33,12),[0,1.34,0.2],[0.18,0,Math.PI/2],[1,1,0.9])),s.push(Ve(Rt(0.36,0.2,0.2),[0,0.92,0.02],[0,0,0],1)),t.push(...c.legs);for(let f of[-1,1])n.push(Ve(Yt(0.07,0.4,8),[f*0.31,1.12,0.26],[0.85,0,-f*0.14],1)),n.push(Ve(Yt(0.06,0.33,8),[f*0.33,0.94,0.55],[1.2,0,-f*0.1],1)),r.push(Ve(wn(0.052,10,8),[f*0.33,0.85,0.7],[0,0,0],1));return r.push(Ve(wn(0.122,14,10),[0,1.555,0.29],[0,0,0],1)),i.push(Ve(Yt(0.158,0.1,12),[0,1.6,0.235],[0.14,0,0],[1,1,0.92])),i.push(Ve(wn(0.164,12,8),[0,1.585,0.22],[0,0,0],[0.92,0.94,0.7])),a.push(Ve(Rt(0.2,0.045,0.035),[0,1.555,0.405],[0.16,0,0],1)),l.push(Ve(Rt(0.27,0.32,0.13),[0,1.13,-0.12],[0.14,0,0],1)),{legs:c.legs.slice(0),torso:s,arms:n,hood:i,skin:r,metal:o,visor:a,backpack:l}}function xo(e,n,t){let s=e.filter(Boolean);if(!s.length)return null;return ho(s.map((r)=>r.index?r.toNonIndexed():r),!1)}var vo=null;function yg(){if(vo)return vo;let e={};for(let n of["stand","sit","lean"]){let t=n==="lean"?Ga("lean"):n==="sit"?Ga("sit"):Ga("stand"),s=[...t.torso,...t.arms,...t.hood,...t.legs];e[n]={coat:xo(s),skin:xo(t.skin),visor:xo(t.visor),backpack:xo(t.backpack)}}return vo=e,vo}var Sg=[2372679,3099235,5663360,9213604,3165020,4085099,1845044,7175050,8492200,2305853],bg=[14273458,14865856,13154462,12099458],Bh=[14202266,13081724,14794915,11108963,15256238],zh=[6609138,10152447,6079200,16760952,8112094];function hr(e,n,t,s={}){let i=yg(),r=new ct;r.name=s.name||"people";let o={stand:[],sit:[],lean:[]};for(let l of t){let c=l.pose||"stand";if(!o[c])o[c]=[];o[c].push(l)}let a={coat:n.uniform||n.steel,skin:n.skin||n.creamPanel,visor:n.visor||n.cyanGlow,pack:n.rubber||n.darkSteel};for(let l of Object.keys(o)){let c=o[l];if(!c.length)continue;let u=i[l],f=new On(u.coat,a.coat,c.length),d=new On(u.skin,a.skin,c.length),v=new On(u.visor,a.visor,c.length),m=new On(u.backpack,a.pack,c.length);f.castShadow=!0,f.receiveShadow=!0,d.castShadow=!0,d.receiveShadow=!0;let x=new Ke,p=new Ce;for(let h=0;h<c.length;h++){let _=c[h],w=(_.scale||1)*(_.height||1),E=(_.width||1)*(l==="sit"?0.95:1),R=_.p||_;x.compose(new z(R[0],R[1],R[2]),new fn().setFromEuler(new Fn(0,_.rot||0,0)),new z(E*w,w,E*w)),f.setMatrixAt(h,x),d.setMatrixAt(h,x),v.setMatrixAt(h,x),m.setMatrixAt(h,x);let g=(_.warm!=null?_.warm:_.index!=null?_.index%7===0:h%6===0)?bg:Sg,y=_.coat!=null?_.coat:Math.floor(Math.abs(Math.sin(h*12.9898+(_.seed||s.seed||3)))*43758.5453%1*g.length);p.setHex(g[y%g.length]),f.setColorAt(h,p),p.setHex(Bh[(h+(_.seed||0))%Bh.length]),d.setColorAt(h,p);let b=_.visor!=null?_.visor:zh[(h*3+(_.seed||0))%zh.length];v.setColorAt(h,p.setHex(b).multiplyScalar(1.35))}for(let h of[f,d,v,m]){if(h.instanceMatrix.needsUpdate=!0,h.instanceColor)h.instanceColor.needsUpdate=!0;h.frustumCulled=!1,r.add(h)}}return e.add(r),r}function Gh(e,n){let t=vt(7711),s=[];for(let i=0;i<34;i++){let r=i%2?1:-1;s.push({p:[r*Ye(20,27,t()),0.4,Ye(-190,240,t())],rot:r>0?Math.PI*0.5+Ye(-0.4,0.4,t()):-Math.PI*0.5+Ye(-0.4,0.4,t()),pose:t()<0.15?"lean":"stand",scale:Ye(0.9,1.08,t())})}for(let i=0;i<18;i++){let r=i%2?1:-1;s.push({p:[r*Ye(31,44,t()),0.5,Ye(-130,80,t())],rot:Ye(0,6.28,t()),pose:"stand",scale:Ye(0.9,1.05,t())})}for(let i=0;i<12;i++)s.push({p:[Ye(-120,120,t()),Ye(0.6,25,t())*0,Ye(-300,-110,t())],rot:Ye(0,6.28,t()),pose:"stand",scale:Ye(0.9,1.05,t())});for(let i=0;i<10;i++)s.push({p:[Ye(190,250,t()),0.5,Ye(-120,40,t())],rot:Ye(0,6.28,t()),pose:t()<0.35?"lean":"stand",scale:Ye(0.9,1.06,t())});for(let i=0;i<10;i++)s.push({p:[Ye(-320,-240,t()),0.5,Ye(-90,60,t())],rot:Ye(0,6.28,t()),pose:"stand",scale:Ye(0.9,1.06,t())});return hr(e,n,s,{name:"apronCrowd",seed:19})}var Xe=44.9,En=57.5,sn=-10,un=8,Jt=-831,yn=-1016,nt=-1012,ss=0.4;function Ha(e,n,t,s,i,r,o,a,l,c=0.06){let u=(t+s)*0.5,f=r-i,d=(i+r)*0.5;e.box(a,f,l,o,[t-a*0.5,d,n],[0,0,0],c),e.box(a,f,l,o,[s+a*0.5,d,n],[0,0,0],c),e.box(s-t+a*2,a,l,o,[u,r+a*0.5,n],[0,0,0],c)}function Hh(e,n,t,s){e.box(0.64,0.16,0.6,n.whiteSeat,[t,45.22,s],[0,0,0],0.05),e.box(0.54,0.26,0.54,n.darkSteel,[t,45.03,s+0.02],[0,0,0],0.04),e.box(0.64,0.66,0.12,n.whiteSeat,[t,45.66,s+0.31],[-0.1,0,0],0.06),e.box(0.52,0.15,0.1,n.whiteSeat,[t,46,s+0.38],[-0.1,0,0],0.04);for(let i of[-1,1])e.box(0.1,0.45,0.55,n.whiteSeat,[t+i*0.36,45.5,s+0.03],[0,0,0],0.035),e.box(0.06,0.06,0.46,n.cyanGlow,[t+i*0.36,45.24,s+0.03],[0,0,0],0.01);e.box(0.28,0.1,0.2,n.darkSteel,[t,45.13,s+0.3],[-0.1,0,0],0.02)}function kh(e,n,t){let s=new ct;s.name="controlRoom",e.add(s);let i=new Lt,r=un-sn,o=Jt-yn,a=(sn+un)*0.5,l=(Jt+yn)*0.5;i.box(r+0.4,0.7,o+0.4,t.deck,[a,Xe-0.35,l],[0,0,0],0.08),i.box(r+0.8,0.52,o+0.4,t.hullDeep,[a,Xe-0.96,l],[0,0,0],0.06);for(let M of[-6.6,-1,4.6])i.box(0.42,0.7,o-6,t.steel,[M,Xe-1.55,l],[0,0,0],0.05);i.box(r+0.4,0.46,o+0.4,t.deck,[a,En+0.23,l],[0,0,0],0.04),i.box(r+0.2,0.3,o,t.hullDeep,[a,En+0.62,l],[0,0,0],0.05),i.box(3.2,0.08,o-2,t.deckFine,[ss,Xe+0.04,l],[0,0,0],0.03);for(let M of[-1,1])i.box(0.22,0.05,o-2.4,t.cyanGlow,[ss+M*1.72,Xe+0.075,l]),i.box(0.14,0.045,o-2.4,t.whiteGlow,[ss+M*1.42,Xe+0.07,l]),i.box(0.44,0.025,o-2.4,t.steelBright,[ss+M*1.86,Xe+0.06,l],[0,0,0],0.03);for(let M=-838;M>-1010;M-=5.2)i.box(0.24,0.05,1.2,t.whiteGlow,[ss,Xe+0.095,M]);i.box(0.26,0.06,o-4,t.cyanGlow,[un-0.72,Xe+0.03,l]),i.box(0.24,0.06,o-4,t.cyanGlow,[sn+0.72,Xe+0.03,l]),i.box(9,0.06,1.1,t.deckFine,[0,Xe+0.03,-832],[0,0,0],0.03),i.box(8.8,0.07,0.3,t.whiteGlow,[0,Xe+0.07,-832.55]),i.box(6.8,0.06,0.35,t.whiteGlow,[0,Xe+0.05,-1015.55]);for(let M=-839;M>-1008;M-=8)i.box(r-0.8,0.48,0.46,t.armorGrey,[a,En-0.2,M],[0,0,0],0.06),i.box(0.16,0.1,0.24,t.cyanSoft,[a-4.3,En-0.42,M]),i.box(0.16,0.1,0.24,t.cyanSoft,[a+3.9,En-0.42,M]);let c=[[-7.6,0.5,t.whiteGlow],[-3.4,0.24,t.cyanGlow],[1.6,0.24,t.cyanGlow],[5.8,0.5,t.whiteGlow]];for(let[M,L,N]of c)i.box(L,0.12,o-6,N,[M,En-0.06,l]),i.box(L+0.28,0.1,o-6.4,t.steelBright,[M,En-0.01,l],[0,0,0],0.02);i.box(0.36,0.16,o-12,t.darkSteel,[ss,En-0.1,l]),i.box(0.14,0.07,o-12,t.cyanStrong,[ss,En-0.22,l]);let u=[-1,57.26,-930];i.torus(6.4,0.22,t.whiteGlow,u,[Math.PI/2,0,0],12,64),i.torus(6.86,0.1,t.cyanGlow,[u[0],u[1],u[2]],[Math.PI/2,0,0],8,64),i.torus(5.96,0.1,t.cyanSoft,[u[0],u[1],u[2]],[Math.PI/2,0,0],8,64);for(let M=0;M<8;M++){let L=M/8*Math.PI*2+Math.PI/8,N=0.95,O=6.4,G=3.6750000000000003,H=Math.cos(L),Z=Math.sin(L);i.box(5.45,0.13,0.3,t.whiteGlow,[u[0]+H*3.6750000000000003,57.38,u[2]+Z*3.6750000000000003],[0,-L,0])}i.cyl(1.15,1.35,0.34,t.whitePanel,[u[0],En-0.18,u[2]],[0,0,0],24,!1),i.cyl(0.82,0.82,0.14,t.darkSteel,[u[0],En-0.4,u[2]],[0,0,0],24,!1),i.torus(0.86,0.07,t.cyanGlow,[u[0],En-0.46,u[2]],[Math.PI/2,0,0],6,28);for(let M=0;M<4;M++){let L=M*Math.PI*0.5+Math.PI*0.25,N=u[0]+Math.cos(L)*4.2,O=u[2]+Math.sin(L)*4.2;i.cyl(0.2,0.26,0.55,t.darkSteel,[N,57.2,O],[0,0,0],12,!1),i.box(0.46,0.14,0.46,t.whiteGlow,[N,56.94,O],[0,0,0],0.04)}let f=[-4.8,57.3,-972];i.torus(3.4,0.2,t.cyanGlow,f,[Math.PI/2,0,0],10,48),i.torus(3.76,0.09,t.whiteGlow,f,[Math.PI/2,0,0],8,48);for(let M=0;M<6;M++){let L=M/6*Math.PI*2+Math.PI/6,N=0.65,O=3.4,G=2.025;i.box(2.75,0.12,0.26,t.whiteGlow,[f[0]+Math.cos(L)*2.025,57.43,f[2]+Math.sin(L)*2.025],[0,-L,0])}i.cyl(0.8,0.95,0.28,t.whitePanel,[f[0],En-0.16,f[2]],[0,0,0],20,!1),i.torus(0.6,0.06,t.whiteGlow,[f[0],En-0.36,f[2]],[Math.PI/2,0,0],6,24),i.box(0.66,12.6,o+0.6,t.hullDeep,[sn-0.33,51.2,l],[0,0,0],0.04);for(let M=0;M<23;M++){let L=-835-M*8;i.box(0.7,12.2,0.52,t.armorGrey,[sn+0.24,51.2,L],[0,0,0],0.09);let N=L-4,O=M%3===0?t.armorBlue:M%3===1?t.armorGrey:t.armorWarm;i.box(0.26,4.1,6.4,O,[sn+0.13,48.5,N],[0,0,0],0.06),i.box(0.14,0.5,2.2,t.darkSteel,[sn+0.29,48.5,N],[0,0,0],0.04),i.box(0.09,7.6,0.13,t.whiteGlow,[sn+0.62,50.7,L]),i.box(0.1,0.9,0.16,t.cyanGlow,[sn+0.62,46.75,L]),i.box(0.16,3,6.1,M%2===0?t.glassBlue:t.glass,[sn+0.07,53.9,N]),i.box(0.28,0.22,6.4,t.armorBlue,[sn+0.14,55.44,N],[0,0,0],0.04),i.box(0.28,0.22,6.4,t.armorBlue,[sn+0.14,52.36,N],[0,0,0],0.04)}i.box(0.08,0.2,o-4,t.whiteGlow,[sn+0.7,51.2,l]),i.box(0.08,0.14,o-4,t.cyanGlow,[sn+0.7,54.35,l]),i.box(0.08,0.12,o-4,t.cyanSoft,[sn+0.7,47.4,l]);for(let M=-856;M>-1000;M-=16){i.box(0.14,0.5,5.6,t.darkSteel,[sn+0.8,45.9,M]);for(let L=-1;L<=1;L++)i.cyl(0.13,0.13,5.2,t.hull,[sn+0.96,45.7+L*0.24,M],[Math.PI/2,0,0],8,!1);i.box(0.07,0.1,4.8,t.cyanSoft,[sn+0.86,46.2,M])}i.box(0.5,1.5,o+0.4,t.armorGrey,[un+0.25,Xe+0.75,l],[0,0,0],0.05),i.box(0.6,1.9,o+0.4,t.hullDeep,[un+0.3,En-0.95,l],[0,0,0],0.05);let d=-834;for(let M=0;M<30;M++){let L=d-M*6;i.box(0.48,12.6,0.46,t.armorGrey,[un+0.16,51.2,L],[0,0,0],0.08),i.box(0.08,6.8,0.12,t.whiteGlow,[un-0.1,50.9,L]);let N=L-2.75,O=M%3===1?t.glass:t.glassBlue;i.box(0.15,9.2,5.4,O,[un+0.05,51,N]),i.box(0.3,0.22,5.32,t.armorGrey,[un+0.06,52.1,N],[0,0,0],0.04),i.box(0.12,0.08,5.3,t.cyanGlow,[un-0.12,46.52,N]),i.box(0.12,0.08,5.3,t.whiteGlow,[un-0.12,55.46,N])}i.box(0.09,0.14,o-4,t.cyanGlow,[un-0.14,46.5,l]),i.box(0.09,0.16,o-4,t.whiteGlow,[un-0.14,55.5,l]);for(let M of[-870,-930,-990])i.box(0.5,0.26,3.2,t.whitePanel,[un-0.28,Xe+0.14,M],[0,0,0],0.05),i.box(0.28,0.05,2.8,t.cyanGlow,[un-0.3,Xe+0.29,M]);i.box(5.2,12.6,0.7,t.armorBlue,[(sn-4.8)*0.5,51.2,Jt-0.35],[0,0,0],0.06),i.box(3.2,12.6,0.7,t.armorBlue,[(un+4.8)*0.5,51.2,Jt-0.35],[0,0,0],0.06),i.box(9.6,2.5,0.7,t.hullDeep,[0,56.25,Jt-0.35],[0,0,0],0.05),Ha(i,Jt-0.05,-4.8,4.8,Xe,55,t.armorGrey,0.62,0.85,0.08);for(let M of[-1,1])i.box(0.14,9.3,0.16,t.whiteGlow,[M*4.74,50.1,Jt+0.44]),i.box(0.12,0.7,0.18,t.cyanStrong,[M*4.72,46,Jt+0.44]),i.box(0.12,0.7,0.18,t.cyanStrong,[M*4.72,54.1,Jt+0.44]),i.box(0.14,9.3,0.16,t.cyanGlow,[M*5.24,50.1,Jt+0.42]),i.box(0.36,0.7,0.3,t.whiteGlow,[M*5,53.9,Jt+0.38],[0,0,0],0.08),i.box(0.3,0.6,0.28,t.warmSoft,[M*5,47.3,Jt+0.38],[0,0,0],0.06);i.box(9.3,0.15,0.17,t.whiteGlow,[0,54.74,Jt+0.44]),i.box(9.3,0.08,0.16,t.cyanGlow,[0,54.46,Jt+0.44]),i.box(5.6,1.45,0.24,t.darkSteel,[0,56.25,Jt+0.04],[0,0,0],0.05);let v=new Ft(5.2,1.3),m=new He(v,t.signControl);m.position.set(0,56.25,Jt+0.17),m.name="signControlRoom",s.add(m);for(let M of[-1,1])i.box(5.4,0.06,0.1,t.cyanGlow,[0,56.25+M*0.71,Jt+0.19]);for(let M of[-1,1]){let L=M<0?-7.4:6.4;i.box(2.6,1.1,0.2,t.armorGrey,[L,51,Jt-0.68],[0,0,0],0.04),i.box(1.2,0.14,0.22,t.cyanGlow,[L,51,Jt-0.56]),i.box(0.55,0.55,0.3,t.warmGlow,[L,48.5,Jt-0.66],[0,0,0],0.08)}i.box(6.4,12.6,0.7,t.hullDeep,[-6.8,51.2,nt],[0,0,0],0.04),i.box(4.4,12.6,0.7,t.hullDeep,[5.8,51.2,nt],[0,0,0],0.04),i.box(7.2,2.5,0.7,t.armorBlue,[0,56.25,nt],[0,0,0],0.06),Ha(i,nt+0.3,-3.6,3.6,Xe,55,t.armorGrey,0.56,0.75,0.07);for(let M of[-1,1])i.box(0.13,9.3,0.15,t.whiteGlow,[M*3.56,50.1,nt+0.72]),i.box(0.11,0.6,0.17,t.cyanStrong,[M*3.54,46.6,nt+0.72]),i.box(0.11,0.6,0.17,t.cyanStrong,[M*3.54,53.7,nt+0.72]);i.box(7,0.14,0.15,t.whiteGlow,[0,54.76,nt+0.72]),i.box(7,0.08,0.15,t.cyanGlow,[0,54.5,nt+0.72]),i.box(3.74,1.94,0.2,t.darkSteel,[-6.05,48.9,nt+0.45],[0,0,0],0.06),i.box(3.74,1.94,0.2,t.darkSteel,[-6.05,52.3,nt+0.45],[0,0,0],0.06);let x=new Ft(3.6,1.8),p=new He(x,t.screenNH12);p.position.set(-6.05,48.9,nt+0.62),p.name="screenNH12",s.add(p);let h=new Ft(3.6,1.8),_=new He(h,t.screenHorizon);_.position.set(-6.05,52.3,nt+0.62),_.name="screenHorizon",s.add(_);for(let M of[-1,1])i.box(0.1,1.9,0.14,t.whiteGlow,[-6.05+M*1.83,48.9,nt+0.66]),i.box(0.1,1.9,0.14,t.cyanSoft,[-6.05+M*1.83,52.3,nt+0.66]);for(let M of[-1,1])i.box(3.6,0.09,0.14,t.whiteGlow,[-6.05,48.9+M*0.95,nt+0.66]),i.box(3.6,0.08,0.14,t.cyanGlow,[-6.05,52.3+M*0.95,nt+0.66]);i.box(3.6,0.13,0.18,t.cyanGlow,[-6.05,50.6,nt+0.52]),i.box(3.6,0.4,0.14,t.steelBright,[-6.05,54.55,nt+0.52],[0,0,0],0.04),i.box(3.6,0.12,0.16,t.whiteGlow,[-6.05,54.34,nt+0.52]);for(let M of[-1,1]){let L=-6.05+M*1.62;for(let N=0;N<4;N++)i.box(0.42,0.1,0.16,t.steel,[L,46+N*0.32,nt+0.5],[0,0,0],0.02),i.box(0.42,0.1,0.16,t.steel,[L,55.1+N*0.32,nt+0.5],[0,0,0],0.02)}i.box(0.22,0.6,0.24,t.warmGlow,[-7.88,50.8,nt+0.52],[0,0,0],0.05),i.box(0.22,0.6,0.24,t.warmGlow,[-4.3,50.8,nt+0.52],[0,0,0],0.05),i.box(3.94,2,0.2,t.darkSteel,[5.8,48.9,nt+0.45],[0,0,0],0.05),i.box(3.56,1.76,0.2,t.darkSteel,[5.85,51.95,nt+0.45],[0,0,0],0.05);let w=new Ft(3.6,1.8),E=new He(w,t.screenStatus);E.position.set(5.8,48.9,nt+0.62),E.name="screenStatus",s.add(E);let R=new Ft(3.2,1.6),T=new He(R,t.screenTelemetry);T.position.set(5.85,51.95,nt+0.62),T.name="screenTelemetry",s.add(T);for(let M of[-1,1])i.box(0.08,1.9,0.12,t.whiteGlow,[5.8+M*1.86,48.9,nt+0.66]),i.box(0.08,1.7,0.12,t.cyanSoft,[5.85+M*1.66,51.95,nt+0.66]);i.box(3.8,0.08,0.12,t.whiteGlow,[5.8,47.96,nt+0.66]),i.box(3.8,0.08,0.12,t.whiteGlow,[5.8,49.839999999999996,nt+0.66]),i.box(3.4,0.08,0.12,t.cyanGlow,[5.85,51.11,nt+0.66]),i.box(3.4,0.08,0.12,t.cyanGlow,[5.85,52.790000000000006,nt+0.66]),i.box(3.6,0.1,0.14,t.cyanGlow,[5.82,50.45,nt+0.5]),i.box(3.6,0.9,0.28,t.armorBlue,[5.85,53.85,nt+0.42],[0,0,0],0.06),i.box(2.6,0.14,0.12,t.whiteGlow,[5.85,53.85,nt+0.58]),i.box(0.2,1,0.22,t.warmGlow,[7.45,50.9,nt+0.5],[0,0,0],0.05),i.box(6.4,12.6,0.7,t.armorBlue,[-6.8,51.2,yn-0.35],[0,0,0],0.06),i.box(4.4,12.6,0.7,t.armorBlue,[5.8,51.2,yn-0.35],[0,0,0],0.06),i.box(7.2,2.5,0.7,t.armorBlue,[0,56.25,yn-0.35],[0,0,0],0.06),Ha(i,yn+0.15,-3.6,3.6,Xe,55,t.armorGrey,0.62,0.85,0.08);for(let M of[-1,1])i.box(0.14,9.3,0.16,t.whiteGlow,[M*3.54,50.1,yn+0.64]),i.box(0.12,0.7,0.18,t.cyanStrong,[M*3.52,46.1,yn+0.64]),i.box(0.12,0.7,0.18,t.cyanStrong,[M*3.52,54,yn+0.64]),i.box(0.14,9.3,0.16,t.cyanGlow,[M*4.08,50.1,yn+0.62]);i.box(7,0.15,0.17,t.whiteGlow,[0,54.74,yn+0.64]),i.box(7,0.08,0.16,t.cyanGlow,[0,54.46,yn+0.64]);for(let M of[-1,1]){let L=M<0?-4.5:4.4;i.box(0.6,0.6,0.26,t.warmGlow,[L,50.4,yn+0],[0,0,0],0.08),i.box(0.74,0.74,0.16,t.darkSteel,[L,50.4,yn-0.12],[0,0,0],0.04)}for(let M of[-1,1]){let L=M<0?-7.5:6.4;i.box(2.6,1.2,0.2,t.armorGrey,[L,50.9,yn-0.72],[0,0,0],0.04),i.box(1,0.14,0.22,t.cyanGlow,[L,50.9,yn-0.6])}let g=[-4.8,-972];i.cyl(2.85,2.85,0.1,t.deckFine,[g[0],Xe+0.05,g[1]],[0,0,0],48,!1),i.torus(2.9,0.07,t.cyanGlow,[g[0],Xe+0.12,g[1]],[Math.PI/2,0,0],8,48),i.cyl(2.05,2.4,0.5,t.darkSteel,[g[0],Xe+0.36,g[1]],[0,0,0],40,!1),i.cyl(1.9,2.05,0.85,t.whitePanel,[g[0],Xe+0.98,g[1]],[0,0,0],40,!1),i.torus(2.02,0.11,t.chrome,[g[0],Xe+1.42,g[1]],[Math.PI/2,0,0],10,48),i.torus(1.7,0.1,t.cyanGlow,[g[0],Xe+1.5,g[1]],[Math.PI/2,0,0],8,40);for(let M=0;M<12;M++){let L=M/12*Math.PI*2,N=g[0]+Math.cos(L)*1.55,O=g[1]+Math.sin(L)*1.55;i.box(0.34,0.07,0.24,t.cyanSoft,[N,Xe+1.53,O],[0,-L+Math.PI/2,0])}i.cyl(1.55,1.85,0.24,t.whiteGloss,[g[0],Xe+1.52,g[1]],[0,0,0],36,!1),i.torus(1.3,0.07,t.cyanGlow,[g[0],Xe+1.7,g[1]],[Math.PI/2,0,0],8,32),i.cyl(0.32,0.5,0.9,t.darkSteel,[g[0],Xe+2,g[1]],[0,0,0],20,!1),i.cyl(0.55,0.55,0.12,t.cyanStrong,[g[0],Xe+2.5,g[1]],[0,0,0],22,!1);let y=new Ft(5.2,2.6),b=new He(y,t.holo);b.position.set(g[0],Xe+3.05,g[1]-0.25),b.rotation.x=-0.42,b.name="consoleHolo",s.add(b);for(let M of[-1,1]){let L=new Ft(2.2,1.1),N=new He(L,t.holo);N.position.set(g[0]+M*1.15,Xe+2.25,g[1]-0.4),N.rotation.y=M*0.55,N.rotation.x=-0.35,N.name="consoleHoloAux",s.add(N)}for(let M=0;M<6;M++){let L=-0.55+M*0.22,N=g[0]+Math.cos(L)*1.9,O=g[1]+Math.sin(L)*1.9;i.box(0.2,0.16,0.3,t.steelBright,[N,Xe+1.42,O],[0,-L,0],0.04),i.box(0.1,0.08,0.12,t.whiteGlow,[N,Xe+1.55,O],[0,-L,0])}for(let M of[-1,1])i.box(1.7,0.1,0.34,t.hazard,[g[0]+M*2.5,Xe+0.08,g[1]+1.4],[0,M*0.35,0],0.02);let U=[-988,[-8.3,-6.9,-5.5,-4.1]],S=[-992.5,[-8.4,-7,-5.6,-4.2]];for(let M of U[1])Hh(i,t,M,U[0]);for(let M of S[1])Hh(i,t,M,S[0]);for(let M=0;M<3;M++)i.box(0.32,0.06,3.9,t.whitePanel,[-8.3+M*1.4+1.4,45.02,-990.15],[0,0,0],0.02);for(let M of[-956,-974]){i.box(1.6,1,1.2,t.whitePanel,[6.85,Xe+0.5,M],[0,0,0],0.08),i.box(0.36,0.1,0.86,t.cyanGlow,[6.85,Xe+1.06,M],[0,0,0],0.04),i.box(0.5,0.34,0.2,t.darkSteel,[6.85,Xe+1.2,M+0.3],[0,0,0],0.04);let L=new Ft(1.1,0.55),N=new He(L,t.screenTelemetry);N.position.set(6.5,Xe+1.28,M+0.4),N.rotation.y=-0.5,N.name="kioskScreen",s.add(N)}for(let[M,L,N,O,G,H]of[[-962,49.5,t.screenNH12,"briefNH12",6.6,3.3],[-978,52.2,t.screenHorizon,"briefHorizon",6,3]]){let Z=new Ft(G,H),ie=new He(Z,N);ie.position.set(un-0.35,L,M),ie.rotation.y=-Math.PI/2,ie.name=O,s.add(ie),i.box(0.12,H+0.5,G+0.5,t.darkSteel,[un-0.22,L,M],[0,0,0],0.05)}let D=i.build(s,{shadow:!0,receive:!0,cast:!0,name:"controlRoomShell"});hr(s,t,[{p:[-8.3,Xe,-988],rot:Math.PI,pose:"sit",scale:1,coat:14083052,index:1},{p:[-5.5,Xe,-988],rot:Math.PI,pose:"sit",scale:0.97,warm:!0,coat:15721163,index:3,visor:!1},{p:[-4.1,Xe,-988],rot:Math.PI,pose:"sit",scale:0.95,coat:12572392,index:5,visor:!0},{p:[-7,Xe,-992.5],rot:Math.PI,pose:"sit",scale:1.01,coat:13097961,index:2},{p:[-4.2,Xe,-992.5],rot:Math.PI,pose:"sit",scale:0.93,warm:!0,coat:15589575,index:6,visor:!1},{p:[-2.55,Xe,-966.4],rot:-1.83,pose:"stand",scale:1.02,coat:14937588,index:4,visor:!0},{p:[-6.75,Xe,-974.6],rot:0.54,pose:"stand",scale:0.96,warm:!0,coat:15786956,index:8},{p:[6.1,Xe,-904],rot:-1.45,pose:"lean",scale:1,coat:13820138,index:7,visor:!1},{p:[5.5,Xe,-973.5],rot:-1.95,pose:"stand",scale:0.99,coat:12900584,index:9,visor:!0}],{name:"controlRoomPeople",seed:4107});let C=[{p:[-7,54.6,-1002],c:12577023,i:16,d:40},{p:[-6.2,54,-966],c:13692159,i:12,d:46},{p:[-4.8,53.2,-930],c:13625087,i:10,d:54},{p:[0.6,53.8,-886],c:9428212,i:9,d:56},{p:[4.2,53.6,-950],c:10475775,i:11,d:52},{p:[0,53.2,-830],c:16767398,i:7,d:34},{p:[0,53.6,-1006],c:13035007,i:10,d:36}];for(let M of C){let L=new Ot(M.c,M.i,M.d,2);L.position.set(M.p[0],M.p[1],M.p[2]),s.add(L)}return s}var Et=-1016,At=-1262,Tn=44.9,Ln=48.2,yt=8,rs=9.8;function Wi(e){let n=Math.max(0,Math.min(1,(Et-e)/(Et-At)));return Tn+(Ln-Tn)*n}function ur(e){return Wi(e)+rs}function Wh(e,n,t,s,i,r,o,a,l=0.06){let c=s-n,u=i-t,f=Math.hypot(c,u),d=Math.atan2(-u,c),v=(n+s)*0.5,m=(t+i)*0.5,x=v-0.5*o*Math.sin(d),p=m-0.5*o*Math.cos(d);return e.box(r,o,f,a,[0,p,x],[d,0,0],l),{len:f,theta:d,zMid:v,yMid:m}}function Mg(e,n,t,s,i,r=1){let o=r;e.box(0.92*o,0.12*o,0.92*o,n.darkSteel,[t,s+0.06*o,i],[0,0,0],0.04*o),e.cyl(0.12*o,0.16*o,0.42*o,n.steel,[t,s+0.26*o,i],[0,0,0],10),e.box(1.02*o,0.14*o,1.02*o,n.whiteSeat,[t,s+0.52*o,i],[0,0,0],0.06*o),e.box(1.02*o,0.92*o,0.16*o,n.whiteSeat,[t,s+0.98*o,i+0.42*o],[-0.16,0,0],0.05*o),e.box(1.02*o,0.1*o,0.16*o,n.whiteSoft,[t,s+1.46*o,i+0.52*o],[-0.16,0,0],0.04*o);for(let a of[-1,1])e.box(0.1*o,0.1*o,0.86*o,n.whiteSoft,[t+a*0.56*o,s+0.78*o,i],[0,0,0],0.03*o),e.box(0.1*o,0.26*o,0.1*o,n.darkSteel,[t+a*0.56*o,s+0.66*o,i-0.38*o],[0,0,0],0.02*o);e.cyl(0.55*o,0.55*o,0.05*o,n.warmGlow,[t,s+0.03*o,i],[0,0,0],16)}function Vh(e,n,t){let s=new ct;s.name="terrace",e.add(s);let i=new Lt,r=vt(5219),o=Wh(i,Et,Tn,At,Ln,yt*2+0.6,0.9,t.deck,0.08),a=Wh(i,Et,Tn-0.9,At,Ln-0.9,yt*2-1.2,0.55,t.hullDeep,0.1);for(let P of[-2.6,2.6]){let C=o.len,M=(Tn+Ln)*0.5+0.02;i.box(0.26,0.05,C,t.cyanGlow,[P,M,(Et+At)*0.5],[o.theta,0,0],0)}for(let P of[-5.6,5.6])i.box(0.34,0.06,o.len,t.yellowPaint,[P,(Tn+Ln)*0.5+0.03,(Et+At)*0.5],[o.theta,0,0],0);let{len:l,theta:c}=o,u=6.4,f=(Tn+Ln)*0.5+u*0.5;i.box(0.24,u,l-1.2,t.glassBlue,[-yt-0.2,f,(Et+At)*0.5],[c,0,0],0),i.box(0.34,0.42,l,t.armorFine,[-yt-0.2,(Tn+Ln)*0.5+0.21,(Et+At)*0.5],[c,0,0],0.05),i.box(0.34,0.38,l,t.armorFine,[-yt-0.2,(Tn+Ln)*0.5+u-0.19,(Et+At)*0.5],[c,0,0],0.05);for(let P=Et-2;P>=At+1;P-=8){let C=Wi(P);i.box(0.42,u+0.9,0.42,t.armorGrey,[-yt-0.15,C+(u+0.9)*0.5,P],[0,0,0],0.06),i.box(0.1,0.55,0.55,t.warmGlow,[-yt+0.12,C+3,P+2],[0,0,0],0),i.box(0.62,0.34,0.62,t.armorBlue,[-yt-0.15,C+u+0.95,P],[0,0,0],0.08)}let d=1.28,v=(Tn+Ln)*0.5+d*0.5;i.box(0.16,d,l,t.glassBlue,[yt+0.05,v,(Et+At)*0.5],[c,0,0],0),i.box(0.36,0.18,l,t.whiteSoft,[yt+0.05,v+d*0.5-0.09,(Et+At)*0.5],[c,0,0],0.04),i.box(0.28,0.26,l,t.armorFine,[yt+0.05,v-d*0.5+0.13,(Et+At)*0.5],[c,0,0],0.04);for(let P=Et-3;P>=At+1;P-=6){let C=Wi(P);i.box(0.22,d+0.2,0.22,t.whiteSoft,[yt+0.05,C+(d+0.2)*0.5,P],[0,0,0],0.05),i.sphere(0.1,t.cyanGlow,[yt+0.05,C+d+0.28,P],1,8,6)}let m=ur(Et),x=ur(At),p=o.len,h=(m+x)*0.5;i.box(yt*2+1.4,0.55,p,t.armorGrey,[0,h+0.28,(Et+At)*0.5],[o.theta,0,0],0.08),i.box(yt*2-2.4,0.24,p,t.whitePanel,[0,h-0.12,(Et+At)*0.5],[o.theta,0,0],0.04);for(let P=Et;P>=At;P-=12){let C=Wi(P),M=ur(P),L=M-C;i.box(0.52,L,0.52,t.armorFine,[-yt-0.4,C+L*0.5,P],[0,0,0],0.08),i.box(0.52,L,0.52,t.armorFine,[yt+0.4,C+L*0.5,P],[0,0,0],0.08),i.box(yt*2+1.4,0.5,0.55,t.armorFine,[0,M-0.3,P],[0,0,0],0.08),i.beam([-yt+0.4,M-1.1,P],[-yt-0.35,M-2.6,P],0.24,t.armorBlue),i.beam([yt-0.4,M-1.1,P],[yt+0.35,M-2.6,P],0.24,t.armorBlue),i.box(0.9,0.14,0.9,t.cyanGlow,[0,M-0.62,P],[0,0,0],0)}let _=(m+x)*0.5-0.55;for(let[P,C,M]of[[-3.6,t.whiteGlow,0.34],[3.6,t.whiteGlow,0.34],[0,t.cyanGlow,0.22]])i.box(M,0.08,p-2,C,[P,_,(Et+At)*0.5],[o.theta,0,0],0);for(let P of[-1108,-1164,-1220]){let C=ur(P);i.torus(6.2,0.3,t.whiteGlow,[0,C-0.95,P],[Math.PI/2,0,0],10,56),i.torus(6.2,0.11,t.cyanGlow,[0,C-0.95,P],[Math.PI/2,0,0],8,56),i.torus(3.1,0.16,t.warmSoft,[0,C-0.85,P],[Math.PI/2,0,0],8,40);for(let M=0;M<6;M++){let L=M/6*Math.PI*2+0.26,N=Math.cos(L)*6.2,O=Math.sin(L)*6.2;i.rod([N,C-0.95,P+O],[N*0.72,C+0.05,P+O*0.72],0.055,t.steel,6)}}let w=[];for(let P=Et-74;P>=At+8;P-=5.4){let C=Wi(P);for(let M of[-1,1]){let L=M*6.25;Mg(i,t,L,C,P,1),w.push({x:L,y:C,z:P,side:M})}}for(let P of[-1,1]){let C=P*5.05,M=o.len-12,L=(Tn+Ln)*0.5+0.32;i.box(0.42,0.64,M,t.armorFine,[C,L,(Et+At)*0.5],[o.theta,0,0],0.08),i.box(0.16,0.06,M,t.warmGlow,[C,L+0.35,(Et+At)*0.5],[o.theta,0,0],0)}i.box(0.7,rs+0.6,0.7,t.armorFine,[-yt-0.4,Tn+(rs+0.6)*0.5,Et],[0,0,0],0.1),i.box(0.7,rs+0.6,0.7,t.armorFine,[yt+0.4,Tn+(rs+0.6)*0.5,Et],[0,0,0],0.1),i.box(yt*2+2.2,0.7,0.7,t.armorFine,[0,Tn+rs+0.25,Et],[0,0,0],0.1),i.box(0.6,0.12,0.6,t.whiteGlow,[0,Tn+rs-0.25,Et],[0,0,0],0);let E=1.15;i.box(yt*2+0.6,0.14,0.32,t.whiteSoft,[0,Ln+E,At-1.2],[0,0,0],0.04),i.box(yt*2+0.6,E-0.2,0.12,t.glassBlue,[0,Ln+(E-0.2)*0.5,At-1.2],[0,0,0],0);for(let P=-yt;P<=yt;P+=2.6)i.box(0.18,E+0.1,0.18,t.whiteSoft,[P,Ln+(E+0.1)*0.5,At-1.2],[0,0,0],0.04);i.box(yt*2+1.2,0.3,2.4,t.armorGrey,[0,Ln-0.15,At-2.4],[0,0,0],0.06);let R=[],T=4207,g=[[-6.25,-1112.6,1],[-6.25,-1129,2],[6.25,-1118,3],[-6.25,-1161.8,4],[6.25,-1151,5],[6.25,-1183,6],[-6.25,-1216.6,7],[6.25,-1166.4,13],[-6.25,-1174,14],[6.25,-1196,15],[-6.25,-1190.2,16],[6.25,-1208,17],[-6.25,-1200.6,18],[6.25,-1224,19],[-6.25,-1232.4,20],[6.25,-1240,21],[-6.25,-1119.6,22],[6.25,-1132.4,23],[-6.25,-1148,24]];for(let[P,C,M]of g)R.push({p:[P,Wi(C)+0.52,C-0.06],rot:Math.PI,pose:"sit",scale:1.02,warm:!0,seed:T+M*17,index:M});let y=[[4.85,-1104,0.15,8],[-4.85,-1142,Math.PI-0.1,9],[7.2,-1192,-0.35,10],[-7.15,-1236,0.1,11],[4.85,-1248,Math.PI+0.2,12]];for(let[P,C,M,L]of y)R.push({p:[P,Wi(C)+0.05,C],rot:M,pose:"stand",scale:0.95,warm:L%4===0,seed:T+L*13,index:L});let b=hr(s,t,R,{name:"terracePeople",seed:T}),U=i.build(s,{shadow:!0,receive:!0,cast:!0,name:"terraceShell"}),S=new Lt,D=[[40,-1245,64,9],[78,-1290,78,11],[112,-1225,66,9],[55,-1350,68,8]];for(let[P,C,M,L]of D)S.box(L*2,M,L*2,t.armorGrey,[P,M*0.5,C],[0,0,0],0.12),S.box(L*1.72,M*0.5,L*1.72,t.whitePanel,[P,M*0.75,C],[0,0,0],0.1),S.box(L*1.8,3,L*1.8,t.cyanGlow,[P,M-9,C],[0,0,0],0),S.box(L*1.25,4.6,L*1.25,t.warmGlow,[P,M*0.64,C],[0,0,0],0),S.box(L*1.62,2.8,L*1.62,t.whiteSoft,[P,M+1.2,C],[0,0,0],0.06),S.box(1.8,M*0.14,1.8,t.armorFine,[P,M+2.4,C],[0,0,0],0.04),S.cyl(1.2,1.6,2.4,t.cyanStrong,[P,M+3.8,C],[0,0,0],12),S.box(0.7,M*0.44,0.7,t.cyanGlow,[P-L*0.9,M*0.72,C+L],[0,0,0],0),S.box(0.7,M*0.44,0.7,t.cyanGlow,[P+L*0.9,M*0.72,C+L],[0,0,0],0);S.box(40,4.2,5.2,t.armorBlue,[59,58,-1268],[0,0,0],0.1),S.box(40,3.8,5,t.armorGrey,[95,60,-1258],[0,0,0],0.1),S.box(40,0.8,1.6,t.cyanGlow,[59,60.5,-1268],[0,0,0],0),S.box(40,0.8,1.6,t.cyanGlow,[95,62.4,-1258],[0,0,0],0);for(let P of[44,52,60,68,76])S.beam([P,55.6,-1268],[P+2.4,53.2,-1268],0.35,t.steel);S.box(34,1.7,0.5,t.warmGlow,[59,57.4,-1265],[0,0,0],0),S.box(44,1.4,36,t.deck,[64,40,-1232],[0,0,0],0.1),S.box(44,0.5,1.2,t.cyanGlow,[64,40.9,-1214.4],[0,0,0],0),S.box(44,0.5,1.2,t.warmGlow,[64,40.9,-1249.6],[0,0,0],0),S.box(26,14,24,t.armorGrey,[64,47.8,-1232],[0,0,0],0.1),S.box(28,3,26,t.whitePanel,[64,56.3,-1232],[0,0,0],0.08),S.box(26.5,1.6,6,t.warmGlow,[64,49.4,-1219.6],[0,0,0],0),S.box(22.5,9.6,0.8,t.darkSteel,[64,49.4,-1219.7],[0,0,0],0.04),S.box(20,7.4,0.5,t.warmGlow,[64,49.2,-1219.15],[0,0,0],0),S.box(20,0.5,0.5,t.cyanGlow,[64,53.2,-1219.15],[0,0,0],0);for(let P=-8;P<=8;P+=4)S.box(0.4,7,0.5,t.armorBlue,[64+P,49.2,-1218.9],[0,0,0],0.02);return S.cyl(1.4,2,40,t.steel,[44,19.8,-1232],[0,0,0],10),S.cyl(1.4,2,40,t.steel,[84,19.8,-1232],[0,0,0],10),S.box(10,0.6,200,t.hullDeep,[12,5,-1340],[0,0,0],0.1),S.box(0.6,0.4,200,t.cyanGlow,[6.8,5.5,-1340],[0,0,0],0),S.box(0.6,0.4,200,t.warmGlow,[17.2,5.5,-1340],[0,0,0],0),S.build(s,{shadow:!0,receive:!0,cast:!0,name:"terraceVista"}),{group:s,meshes:U,people:b,floorY:Wi,ceilY:ur,rows:w,range:{zA:Et,zB:At}}}function Xh(e,n,t){let s=Fh(e,n,t),i=kh(e,n,t),r=Vh(e,n,t);return{corridor:s,control:i,terrace:r}}var wg=`
attribute float aSize;
attribute float aAlpha;
varying float vAlpha;
varying float vPhase;
uniform float uTime;
void main() {
  vAlpha = aAlpha;
  vPhase = fract(aSize * 7.31 + position.x * 0.013 + position.z * 0.017);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * (320.0 / max(1.0, -mv.z));
  gl_Position = projectionMatrix * mv;
}`,Eg=`
precision highp float;
uniform sampler2D uMap;
uniform vec3 uColor;
uniform float uTime;
varying float vAlpha;
varying float vPhase;
void main() {
  vec4 tex = texture2D(uMap, gl_PointCoord);
  float a = tex.a * vAlpha;
  if (a < 0.004) discard;
  vec3 col = tex.rgb * uColor;
  gl_FragColor = vec4(col, a * 0.62);
}`;function qh(e,n,t,s,i){let r=new Float32Array(t*3),o=new Float32Array(t),a=new Float32Array(t),l=[];for(let d=0;d<t;d++){let v=s[Math.floor(i()*s.length)],m=i()*Math.PI*2,x=Math.pow(i(),0.6)*v.r,p=v.x+Math.cos(m)*x,h=v.z+Math.sin(m)*x,_=v.y+i()*v.h;r[d*3]=p,r[d*3+1]=_,r[d*3+2]=h,o[d]=Ye(28,96,i())*(v.size||1),a[d]=Ye(0.16,0.46,i()),l.push({bx:p,by:_,bz:h,vx:v.dx+(i()-0.5)*v.spread,vy:v.dy*Ye(0.7,1.35,i()),vz:v.dz+(i()-0.5)*v.spread,life:Ye(0,1,i()),period:Ye(v.period*0.7,v.period*1.3,i()),baseAlpha:a[d],size0:o[d]})}let c=new mt;c.setAttribute("position",new Qt(r,3)),c.setAttribute("aSize",new Qt(o,1)),c.setAttribute("aAlpha",new Qt(a,1));let u=new ft({uniforms:{uMap:{value:e.puff},uColor:{value:new Ce(n)},uTime:{value:0}},vertexShader:wg,fragmentShader:Eg,transparent:!0,depthWrite:!1,blending:sc,toneMapped:!1}),f=new zn(c,u);return f.frustumCulled=!1,f.renderOrder=4,f.name="vapourPlume",{pts:f,geo:c,mat:u,data:l}}function Yh(e,n,t){let s=vt(4242),i=new ct;i.name="fxLayer",e.add(i);let o=qh(n,12573155,380,[{x:-292,y:22,z:-52,r:7,h:4,dx:-1.8,dy:6.2,dz:0.6,spread:1.6,period:11,size:1.3},{x:-252,y:26,z:-86,r:5,h:3,dx:2.4,dy:5,dz:-1.2,spread:1.2,period:9,size:1.1},{x:-276,y:18,z:38,r:6,h:3,dx:0.4,dy:8,dz:2.2,spread:1.4,period:12,size:1},{x:214,y:31,z:-190,r:8,h:5,dx:-1.5,dy:6.8,dz:-1,spread:1.6,period:13,size:1.35},{x:288,y:24,z:-214,r:5,h:4,dx:2,dy:5.6,dz:1.4,spread:1.3,period:10,size:1},{x:-352,y:154,z:-74,r:4,h:5,dx:1,dy:5.4,dz:1.6,spread:1.1,period:8,size:1.25},{x:-314,y:118,z:-118,r:3.5,h:4,dx:-1.3,dy:4.8,dz:0.9,spread:1,period:7.5,size:1.1},{x:330,y:170,z:-70,r:4,h:5,dx:-0.8,dy:5.8,dz:-1.2,spread:1.2,period:8.4,size:1.2},{x:372,y:126,z:-186,r:4,h:4,dx:0.6,dy:4.6,dz:1.1,spread:1.1,period:9.2,size:1.05},{x:-64,y:56,z:-432,r:4,h:4,dx:1.5,dy:3.8,dz:-1,spread:0.9,period:10,size:1},{x:42,y:1.5,z:60,r:3,h:1,dx:0,dy:3.6,dz:2.2,spread:0.7,period:8,size:0.9},{x:-18,y:1.2,z:128,r:2.5,h:1,dx:1.2,dy:2.8,dz:2.8,spread:0.7,period:7,size:0.75}],s);o.pts.name="steamCool",i.add(o.pts);let l=qh(n,16765604,110,[{x:196,y:2.2,z:28,r:3,h:1,dx:0.5,dy:3.2,dz:2.4,spread:0.6,period:7,size:0.8},{x:126,y:2,z:146,r:4,h:1,dx:1.3,dy:3,dz:2,spread:0.7,period:8,size:0.9},{x:-150,y:3,z:96,r:3,h:1,dx:-0.8,dy:3.4,dz:2.6,spread:0.6,period:7,size:0.85}],s);l.pts.name="steamWarm",i.add(l.pts);let c=new Mn(0.42,8,6),u=new Pn({color:10154751,toneMapped:!1,transparent:!0,opacity:1});u.color.multiplyScalar(2.6);let f=180,d=new On(c,u,f);d.name="guidewayBeads",d.instanceMatrix.setUsage(yc),d.frustumCulled=!1,i.add(d);let v=[],m=[{x:-16.2,z0:-330,z1:420,dir:-1,speed:34},{x:-16.2,z0:-330,z1:420,dir:1,speed:28},{x:16.2,z0:-330,z1:420,dir:-1,speed:30},{x:16.2,z0:-330,z1:420,dir:1,speed:38},{x:-62,z0:-230,z1:230,dir:-1,speed:25},{x:62,z0:-230,z1:230,dir:1,speed:22},{x:-112,z0:-260,z1:240,dir:1,speed:20},{x:112,z0:-260,z1:240,dir:-1,speed:23}],x=new Ke,p=new fn,h=new z(1,1,1),_=new Ce;for(let re=0;re<f;re++){let Ue=re%m.length,Ie=m[Ue];v.push({lane:Ie,phase:s(),speedMul:Ye(0.8,1.2,s())}),_.setHex(re%3===0?7923967:re%3===1?12121343:15779955).multiplyScalar(2),d.setColorAt(re,_)}d.instanceColor.needsUpdate=!0;let w=[],E=[[-352,206,-74],[-336,190,-128],[-300,186,-76],[330,222,-70],[366,178,-186],[302,200,-120],[212,154,-210],[-208,150,-196],[-104,62,-470],[104,66,-470],[36,154,-182],[-36,148,-182],[180,56,118],[-180,48,118],[0,72,372],[0,72,-102],[420,120,-310],[-420,110,-310]];for(let re of E)w.push({x:re[0],y:re[1],z:re[2],phase:s()*6.28,rate:Ye(1.6,2.8,s()),col:s()<0.3?16751196:8382975});let R=new mt,T=new Float32Array(w.length*3),g=new Float32Array(w.length*3);for(let re=0;re<w.length;re++){T[re*3]=w[re].x,T[re*3+1]=w[re].y,T[re*3+2]=w[re].z;let Ue=new Ce(w[re].col);g[re*3]=Ue.r,g[re*3+1]=Ue.g,g[re*3+2]=Ue.b}R.setAttribute("position",new Qt(T,3)),R.setAttribute("color",new Qt(g,3));let y=new Bn({size:18,map:n.glow,vertexColors:!0,transparent:!0,opacity:0.95,blending:qt,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1}),b=new zn(R,y);b.name="trafficBeacons",b.frustumCulled=!1,b.renderOrder=3,i.add(b);let U=new Mn(2.4,10,6),S=new Pn({color:4904174,transparent:!0,opacity:0.2,blending:qt,depthWrite:!1,toneMapped:!1}),D=new On(U,S,22);D.name="beaconHalos",D.frustumCulled=!1;let P=[[-352,206,-74,1],[330,222,-70,1],[36,154,-182,0.8],[-36,148,-182,0.8],[-104,62,-470,0.75],[104,66,-470,0.75],[0,72,-102,0.8],[0,72,372,0.8],[-208,150,-196,0.8],[212,154,-210,0.8],[180,56,118,0.7],[-180,48,118,0.7],[-336,190,-128,0.85],[-300,186,-76,0.85],[366,178,-186,0.85],[302,200,-120,0.85],[420,120,-310,0.8],[-420,110,-310,0.8],[160,206,-196,0.8],[-160,190,-196,0.8],[ht.x+ht.radius*0.74,ht.y+8,ht.z-70,1.4],[zi.x-40,zi.y+22,zi.z,1.2]],C=new Ke;for(let re=0;re<P.length;re++){let Ue=P[re];C.makeScale(Ue[3],Ue[3]*0.55,Ue[3]),C.setPosition(Ue[0],Ue[1],Ue[2]),D.setMatrixAt(re,C)}D.instanceMatrix.needsUpdate=!0,i.add(D);let M=new ct;M.position.set(ht.x,ht.y,ht.z),M.quaternion.setFromUnitVectors(new z(0,1,0),ht.normal.clone().normalize()),e.add(M);let L=new Pn({color:6279400,transparent:!0,opacity:0.28,blending:qt,depthWrite:!1,toneMapped:!1,side:Hn});L.color.multiplyScalar(1.6);let N=new It(ht.radius+15,0.45,6,128),O=new He(N,L);O.name="ringHaloArc",M.add(O);let G=new He(new It(ht.radius+26,0.3,6,128),L.clone());G.material.opacity=0.18,G.material.color.multiplyScalar(1.3),M.add(G);let H=new He(new It(ht.radius-20,0.25,6,128),L.clone());H.material.opacity=0.22,H.material.color.setHex(16763021).multiplyScalar(1.2),M.add(H);let Z=[[198,42,-174],[238,30,-140],[-282,34,-102],[-176,24,-62],[-112,40,-398],[74,4,74]],ie=160,V=new mt,J=new Float32Array(ie*3),ae=new Float32Array(ie*3),le=[];for(let re=0;re<ie;re++){let Ue=Z[re%Z.length];le.push({cx:Ue[0],cy:Ue[1],cz:Ue[2],phase:s(),period:Ye(1.4,4.2,s()),ax:s()*Math.PI*2,ay:Ye(0.4,2,s()),ar:Ye(0.6,3.2,s())}),J[re*3]=Ue[0],J[re*3+1]=Ue[1],J[re*3+2]=Ue[2],ae[re*3]=1,ae[re*3+1]=0.7+s()*0.15,ae[re*3+2]=0.38}V.setAttribute("position",new Qt(J,3)),V.setAttribute("color",new Qt(ae,3));let se=new Bn({size:8,map:n.glow,vertexColors:!0,transparent:!0,opacity:0.85,blending:qt,depthWrite:!1,sizeAttenuation:!1,toneMapped:!1}),oe=new zn(V,se);oe.name="weldSparks",oe.frustumCulled=!1,oe.renderOrder=2,i.add(oe);let Ee=[t.screenNH12,t.screenHorizon,t.screenTS31,t.screenTelemetry,t.screenHologram||t.screenOrbit].filter(Boolean),Me=Ee.map((re)=>re.emissiveIntensity||1),Pe=new Ht;function rt(re){for(let Ie of[o,l]){let qe=Ie.geo.attributes.position.array,ut=Ie.data;for(let Ze=0;Ze<ut.length;Ze++){let tt=ut[Ze],xt=(re/tt.period+tt.life)%1;qe[Ze*3]=tt.bx+tt.vx*xt*tt.period*0.55+Math.sin(re*0.7+Ze)*0.6*xt,qe[Ze*3+1]=tt.by+tt.vy*xt+Math.sin(xt*Math.PI)*1.2,qe[Ze*3+2]=tt.bz+tt.vz*xt*tt.period*0.42+Math.cos(re*0.5+Ze*0.7)*0.5*xt}Ie.geo.attributes.position.needsUpdate=!0,Ie.mat.uniforms.uTime.value=re}for(let Ie=0;Ie<f;Ie++){let qe=v[Ie],ut=qe.lane.z1-qe.lane.z0,Ze=(re*qe.lane.speed*qe.speedMul+qe.phase*ut)%ut,tt=qe.lane.dir>0?qe.lane.z0+Ze:qe.lane.z1-Ze;Pe.position.set(qe.lane.x,0.95,tt),Pe.scale.setScalar(0.8+0.2*Math.sin(re*3+Ie)),Pe.updateMatrix(),d.setMatrixAt(Ie,Pe.matrix)}d.instanceMatrix.needsUpdate=!0,y.opacity=0.74+0.24*Math.sin(re*1.9),S.opacity=0.16+0.08*Math.sin(re*1.4),O.rotation.z=re*0.11,G.rotation.z=-re*0.075,H.rotation.z=re*0.05,O.material.opacity=0.2+0.12*Math.sin(re*0.8),G.material.opacity=0.12+0.08*Math.sin(re*0.6+1.4),H.material.opacity=0.17+0.07*Math.sin(re*0.9+2.1);let Ue=V.attributes.position.array;for(let Ie=0;Ie<le.length;Ie++){let qe=le[Ie],ut=(re/qe.period+qe.phase)%1,Ze=Math.pow(Math.max(0,Math.sin(ut*Math.PI*4)),6);Ue[Ie*3]=qe.cx+Math.cos(qe.ax+re*5)*qe.ar*(0.4+0.6*Ze)*0.6,Ue[Ie*3+1]=qe.cy+Math.sin(re*8+Ie)*qe.ay*0.5*Ze,Ue[Ie*3+2]=qe.cz+Math.sin(qe.ax+re*3)*qe.ar*0.4*(0.5+0.5*Ze)}V.attributes.position.needsUpdate=!0,se.opacity=0.6+0.3*Math.sin(re*2.3);for(let Ie=0;Ie<Ee.length;Ie++)Ee[Ie].emissiveIntensity=Me[Ie]*(0.97+0.05*Math.sin(re*0.44+Ie*1.7))}return{group:i,update:rt,ringFxGroup:M,beads:d,beacon:b}}var Ei=64,Tg=[[0,400,235,385,-40,72,-260,44],[1.6,375,275,300,-15,86,-390,45],[3.2,250,330,300,18,96,-480,48],[4.6,165,295,235,24,80,-440,47],[6,112,135,140,0,30,-340,45],[7.4,58,95,15,0,20,-330,42],[8.8,22,62,-82,0,12,-350,39],[10.2,7,33,-150,0,8,-370,37],[11.4,2,13,-180,0,6,-390,36],[12.2,0,9,-198,0,6,-400,36],[13.5,0,7.2,-250,0,6.4,-390,36],[14.6,0,7,-278,0,7,-415,37],[15.6,0,7,-312,0,8.4,-455,38],[16.4,0,7.6,-328,0,11,-450,39],[17,0,10.5,-352,0,17,-470,40],[18.2,0,20.4,-410,0,25,-505,40],[19.4,0,30.5,-470,0,35,-560,40],[20.6,0,41.2,-530,0,46,-620,40],[21.8,0,48.8,-575,0,51,-670,42],[22.7,0,50.5,-598,0,51,-720,42],[23.6,0,51,-623,0,51,-735,42],[25.2,0,51,-666,0,51,-770,42],[27,0,51,-735,0,51,-840,42],[28,0,50.7,-790,0,49,-900,42],[29.4,0.6,49.4,-831,-4,45.6,-970,44],[30.8,1,48.9,-930,-5.2,48.2,-1011,44],[31.6,0.4,48.9,-972,-6.4,48.9,-1011,42],[32.6,-1.2,48.9,-992,-6.05,50.6,-1011.4,44],[33.6,-2.2,49,-1002,-6.05,50.6,-1011.4,52],[34.1,-1,49,-1016,0,48.8,-1100,42],[35.3,-1.5,49.5,-1075,2,47,-1100,45],[36.5,-3,50,-1112,3,47,-1140,45],[37.6,-2.5,50.4,-1146,8,46.5,-1180,46],[38.7,0,51.2,-1184,7,45.5,-1215,46],[39.6,2,52,-1224,-1,44.5,-1285,46],[40.2,3.6,53.5,-1262,-15,44,-1330,44],[41.4,26,92,-1200,20,38,-960,47],[42.8,80,151,-1060,40,25,-780,50],[44,150,200,-840,20,30,-460,50],[45.2,215,221,-640,-10,30,-240,49],[46.2,250,228,-480,-40,35,-300,48],[47.2,242,241,-360,-60,70,-660,46],[48.8,180,276,-480,-125,140,-940,44],[50.3,95,302,-640,-235,225,-1140,42],[51.6,10,282,-760,-225,205,-1280,43],[52.8,-58,243,-722,-205,175,-1270,44],[54,-130,214,-560,-110,150,-1410,46],[55.5,-188,238,-400,15,150,-1510,48],[57,-232,288,-220,55,175,-1570,50],[59,-244,324,20,35,150,-1420,48],[61,-188,302,185,-28,105,-1170,47],[62.5,-136,272,235,-42,88,-880,46],[64,-68,238,262,-48,82,-680,44]],_o=Tg.map((e)=>({t:e[0],pos:new z(e[1],e[2],e[3]),target:new z(e[4],e[5],e[6]),fov:e[7]})),Zh=[{t:0,name:"Orbit overview",tr:"Yörünge bakışı"},{t:6,name:"Gas giant approach",tr:"Gaz devi yaklaşması"},{t:12,name:"Apron run",tr:"Apron koşusu"},{t:17,name:"Ramp corridor",tr:"Köprü koridoru"},{t:22,name:"Hex tunnel",tr:"Altıgen tünel"},{t:28,name:"Control room",tr:"Kontrol salonu"},{t:34,name:"Terrace",tr:"Teras"},{t:40,name:"Port panorama",tr:"Liman panoraması"},{t:47,name:"Ring station",tr:"Halka istasyon"},{t:53,name:"High orbit",tr:"Yüksek yörünge"}];function ka(e,n,t){let s=Math.max(0,t-1),i=Math.min(e.length-1,t+1),r=new z;if(t===0)r.copy(e[1]).sub(e[0]).multiplyScalar(1/Math.max(0.0001,n[1]-n[0]));else if(t===e.length-1)r.copy(e[t]).sub(e[t-1]).multiplyScalar(1/Math.max(0.0001,n[t]-n[t-1]));else{let o=n[t]-n[t-1],a=n[t+1]-n[t],l=new z().copy(e[t]).sub(e[t-1]).multiplyScalar(1/o),c=new z().copy(e[t+1]).sub(e[t]).multiplyScalar(1/a);r.copy(l).multiplyScalar(a/(o+a)).add(c.clone().multiplyScalar(o/(o+a)))}return r}function dr(e,n,t,s,i,r){let o=r*r,a=o*r,l=2*a-3*o+1,c=a-2*o+r,u=-2*a+3*o,f=a-o,d=new z;return d.x=l*e.x+c*i*n.x+u*t.x+f*i*s.x,d.y=l*e.y+c*i*n.y+u*t.y+f*i*s.y,d.z=l*e.z+c*i*n.z+u*t.z+f*i*s.z,d}var Rg=(()=>{let e=_o.map((a)=>a.t),n=_o.map((a)=>a.pos),t=_o.map((a)=>a.target),s=_o.map((a)=>new z(a.fov,0,0)),i=n.map((a,l)=>ka(n,e,l)),r=t.map((a,l)=>ka(t,e,l)),o=s.map((a,l)=>ka(s,e,l));return{ts:e,P:n,G:t,F:s,mp:i,mg:r,mf:o}})();function Wa(e,n){n=tn(n,e[0],e[e.length-1]);let t=0,s=e.length-1;while(s-t>1){let i=t+s>>1;if(e[i]<=n)t=i;else s=i}return t}function Va(e){let{ts:n,P:t,G:s,F:i,mp:r,mg:o,mf:a}=Rg;e=tn(e,0,Ei);let l=Wa(n,e),c=Math.min(n.length-1,l+1),u=n[c]-n[l]||0.00001,f=tn((e-n[l])/u,0,1),d=dr(t[l],r[l],t[c],r[c],u,f),v=dr(s[l],o[l],s[c],o[c],u,f),m=dr(i[l],a[l],i[c],a[c],u,f).x,x=0.15,p=Math.min(Ei,e+x),h=Math.max(0,e-x),_=Wa(n,p),w=Math.min(n.length-1,_+1),E=n[w]-n[_]||0.00001,R=tn((p-n[_])/E,0,1),T=dr(s[_],o[_],s[w],o[w],E,R),g=Wa(n,h),y=Math.min(n.length-1,g+1),b=n[y]-n[g]||0.00001,U=tn((h-n[g])/b,0,1),S=dr(s[g],o[g],s[y],o[y],b,U);return{pos:d,target:v,fov:m,targetDelta:T.clone().sub(S)}}function Xa(e){let n=Zh[0];for(let t of Zh)if(e>=t.t)n=t;return n}function Jh(e){e.near=0.35,e.far=16000,e.fov=44,e.updateProjectionMatrix();let n={bank:0,shakePhase:0};function t(i,r){let o=Va(i);e.position.copy(o.pos);let a=i<17?0.08:i<28?0.025:i<40?0.02:0.07;e.position.x+=Math.sin(i*0.37)*a,e.position.y+=Math.sin(i*0.29+1.7)*a*0.6,e.up.set(0,1,0),e.lookAt(o.target);let l=0;if(i>=40){let u=o.target.x-o.pos.x,f=o.target.z-o.pos.z,d=Math.atan2(u,-f);n.shakePhase=d,l=tn(-Math.sin(d)*0.035,-0.09,0.09)}if(i>40&&i<46)l=tn(-0.09*Math.sin((i-40)*0.45),-0.09,0.09);n.bank+=(l-n.bank)*0.07,e.rotateZ(n.bank);let c=o.fov;if(Math.abs(e.fov-c)>0.001){if(e.fov+=(c-e.fov)*0.25,Math.abs(e.fov-c)<0.002)e.fov=c}if(r&&e.aspect!==r)e.aspect=r,e.updateProjectionMatrix();else e.updateProjectionMatrix();return o}function s(i,r){let o=Va(i);if(e.position.copy(o.pos),e.up.set(0,1,0),e.lookAt(o.target),e.fov=o.fov,n.bank=0,r)e.aspect=r;return e.updateProjectionMatrix(),o}return{apply:t,snap:s,sample:Va,chapterAt:Xa,state:n,duration:Ei}}function Kh(e){let n=e?e.querySelector("span"):null,t="",s=-1,i=null,r=0,o=!1;function a(u,f){if(!n)return;let d=Math.floor(u),v=Xa(u);if(v.name!==t||d!==s||f!==i)t=v.name,s=d,i=f,n.textContent=`t ${String(d).padStart(2,"0")} / 64 · ${v.tr}`+(f?" · DURAKLATILDI":"")+" · Boşluk: duraklat · R ya da tıklama: baştan · ← → : 2 sn · sürükle: serbest bakış";if(r+=0.016666666666666666,!o&&r>7)o=!0,e.style.opacity="0.62"}function l(){if(r=0,o=!1,e)e.style.opacity="1"}function c(u){if(e)e.style.opacity=u?"1":"0"}if(e)e.style.opacity="1";return n.textContent="t 00 / 64 · Yörünge bakışı · Boşluk: duraklat · R ya da tıklama: baştan · ← → : 2 sn · sürükle: serbest bakış",{setText:a,wake:l,setVisible:c,el:e,span:n}}window.__errs=window.__errs||[];window.addEventListener("error",(e)=>{window.__errs.push(String(e.message||e))});window.addEventListener("unhandledrejection",(e)=>{window.__errs.push(String(e.reason||e))});var Ti=document.getElementById("stage"),ni=new Sa({canvas:Ti,antialias:!1,powerPreference:"high-performance",stencil:!1});ni.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ni.setSize(window.innerWidth,window.innerHeight);ni.outputColorSpace=Zr;ni.toneMapping=qr;ni.toneMappingExposure=1.02;ni.shadowMap.enabled=!0;ni.shadowMap.type=ic;var Kt=new Zs;Kt.background=new Ce(264207);Kt.fog=new Kr(1716294,0.000012);var ii=vh(),hi=_h(ii),Qh=new Es(ni),Ag=Qh.fromScene(new ba,0.04).texture;Kt.environment=Ag;Kt.environmentIntensity=0.42;Qh.dispose();var Dn=new js(14480127,2.75);Dn.position.set(520,900,340);Dn.castShadow=!0;Dn.shadow.mapSize.set(4096,4096);Dn.shadow.camera.near=80;Dn.shadow.camera.far=2600;Dn.shadow.camera.left=-760;Dn.shadow.camera.right=760;Dn.shadow.camera.top=760;Dn.shadow.camera.bottom=-760;Dn.shadow.bias=-0.0004;Dn.shadow.normalBias=0.06;Kt.add(Dn,Dn.target);Dn.target.position.set(0,0,-520);var Cg=new ma(9421020,1582642,0.68);Kt.add(Cg);var Ai=new An(44,window.innerWidth/window.innerHeight,0.35,16000),qa=Jh(Ai),$h=Sh(Kt,ii),eu=yh(Kt,ii,hi),Pg=Mh(Kt,ii,hi),Ig=Eh(Kt,ii,hi),Lg=Rh(Kt,ii,hi),Dg=Ah(Kt,ii,hi),Ng=Ch(Kt,ii,hi),Ug=Ph(Kt,ii,hi),Fg=Xh(Kt,ii,hi),Og=Gh(Kt,hi),tu=Yh(Kt,ii,hi),Bg=new Pt(window.innerWidth,window.innerHeight,{type:Cn,samples:4,colorSpace:vc}),ci=new Ea(ni,Bg);ci.addPass(new Ta(Kt,Ai));var pr=new Wn(Kt,Ai,window.innerWidth,window.innerHeight);pr.output=Wn.OUTPUT.Default;pr.blendIntensity=1;pr.updateGtaoMaterial({radius:3.4,distanceExponent:1.5,thickness:1.4,scale:1.1,samples:16,distanceFallOff:1,screenSpaceRadius:!1});pr.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,radiusExponent:1,rings:2,samples:16});ci.addPass(pr);var zg=new es(new we(window.innerWidth,window.innerHeight),0.17,0.36,1.55);ci.addPass(zg);ci.addPass(new Ca);var Gg=new Pa;ci.addPass(Gg);var Rn=0,Ri=!0,jh=performance.now(),fr=0,Ns=0,Ya=0,Za=0,Ja=!1,yo=0,Hg=document.getElementById("hud"),Vi=Kh(Hg);function nu(){return window.innerWidth/Math.max(1,window.innerHeight)}function iu(e){if(qa.apply(e,nu()),fr!==0||Ns!==0)Ai.rotateOnWorldAxis(new z(0,1,0),fr),Ai.rotateX(Ns)}function Ka(e){$h.update(e,Ai),eu.update(e),tu.update(e)}function su(e){requestAnimationFrame(su);let n=Math.min(0.1,(e-jh)/1000);if(jh=e,Ri)Rn+=n;if(Rn>=Ei)Rn=Ei,Ri=!1;iu(Rn),Ka(Rn),ci.render(),Vi.setText(Rn,!Ri)}function ru(){Rn=0,Ri=!0,fr=0,Ns=0,Vi.wake()}window.addEventListener("keydown",(e)=>{if(e.code==="Space")Ri=!Ri,Vi.wake(),e.preventDefault();else if(e.code==="KeyR")ru();else if(e.code==="ArrowLeft")Rn=Math.max(0,Rn-2),Ri=!1,Vi.wake();else if(e.code==="ArrowRight")Rn=Math.min(Ei,Rn+2),Ri=!1,Vi.wake()});Ti.addEventListener("pointerdown",(e)=>{if(Ja=!0,yo=0,Ya=e.clientX,Za=e.clientY,Vi.wake(),e.isTrusted)Ti.setPointerCapture(e.pointerId)});Ti.addEventListener("pointermove",(e)=>{if(!Ja)return;let n=e.clientX-Ya,t=e.clientY-Za;Ya=e.clientX,Za=e.clientY,yo+=Math.abs(n)+Math.abs(t),fr-=n*0.0035,Ns=Math.max(-0.85,Math.min(0.85,Ns-t*0.0035))});Ti.addEventListener("pointerup",(e)=>{if(Ja=!1,Ti.hasPointerCapture&&Ti.hasPointerCapture(e.pointerId))Ti.releasePointerCapture(e.pointerId)});Ti.addEventListener("click",()=>{if(yo>6){yo=0;return}ru()});window.addEventListener("resize",()=>{let{innerWidth:e,innerHeight:n}=window;ni.setSize(e,n),ci.setSize(e,n),Ai.aspect=e/Math.max(1,n),Ai.updateProjectionMatrix()});iu(0);Ka(0);Vi.setText(0,!1);ci.render();requestAnimationFrame(su);window.__spaceport={camera:Ai,scene:Kt,composer:ci,renderer:ni,cam:qa,sky:$h,planet:eu,station:Pg,towers:Ig,bridges:Lg,apron:Dg,hangars:Ng,ships:Ug,interiors:Fg,crowd:Og,fx:tu,duration:Ei,setTime(e){Rn=Math.max(0,Math.min(Ei,e)),Ri=!1,fr=0,Ns=0,qa.snap(Rn,nu()),Ka(Rn),ci.render(),Vi.setText(Rn,!0)}};})();
