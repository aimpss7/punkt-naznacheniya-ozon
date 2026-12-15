var Ql=0,Lo=1,Ol=2;var Dr=1,kl=2,Oi=3,vt=0,Je=1,ze=2,Nt=0,Qn=1,Uo=2,No=3,Qo=4,Gl=5;var _n=100,zl=101,Hl=102,Vl=103,Wl=104,Yl=200,Jl=201,ql=202,Kl=203,Ms=204,_s=205,jl=206,Zl=207,Xl=208,$l=209,Ah=210,eh=211,th=212,nh=213,ih=214,ys=0,Es=1,Bs=2,On=3,Cs=4,Ss=5,Ps=6,Ts=7,Oo=0,rh=1,sh=2,_t=0,ko=1,Go=2,zo=3,Ir=4,Ho=5,Vo=6,Wo=7,wo="attached",ah="detached",Yo=300,Bn=301,Yn=302,Ks=303,js=304,Fr=306,wt=1e3,ht=1001,bi=1002,Ce=1003,Zs=1004;var Jn=1005;var we=1006,ki=1007;var yt=1008;var At=1009,Jo=1010,qo=1011,Gi=1012,Xs=1013,Et=1014,st=1015,Qt=1016,$s=1017,Aa=1018,zi=1020,Ko=35902,jo=35899,Zo=1021,Xo=1022,at=1023,Rt=1026,Cn=1027,Hi=1028,ea=1029,Sn=1030,ta=1031;var na=1033,Lr=33776,Ur=33777,Nr=33778,Qr=33779,ia=35840,ra=35841,sa=35842,aa=35843,oa=36196,ca=37492,la=37496,ha=37488,ua=37489,Or=37490,da=37491,fa=37808,pa=37809,ga=37810,ma=37811,xa=37812,ba=37813,va=37814,wa=37815,Ma=37816,_a=37817,ya=37818,Ea=37819,Ba=37820,Ca=37821,Sa=36492,Pa=36494,Ta=36495,Ra=36283,Da=36284,kr=36285,Ia=36286;var kn=2300,Gn=2301,ws=2302,Mo=2303,_o=2400,yo=2401,Eo=2402,oh=2500;var $o=0,Gr=1,Vi=2,ch=3200;var Fa=0,lh=1,hn="",Be="srgb",We="srgb-linear",or="linear",re="srgb";var Un=7680;var Bo=519,hh=512,uh=513,dh=514,La=515,fh=516,ph=517,Ua=518,gh=519,Rs=35044,Ac=35048;var ec="300 es",xt=2e3,vi=2001;function fu(n){for(let A=n.length-1;A>=0;--A)if(n[A]>=65535)return!0;return!1}function pu(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wi(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mh(){let n=wi("canvas");return n.style.display="block",n}var $c={},Mi=null;function cr(...n){let A="THREE."+n.shift();Mi?Mi("log",A,...n):console.log(A,...n)}function xh(n){let A=n[0];if(typeof A=="string"&&A.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function SA(...n){n=xh(n);let A="THREE."+n.shift();if(Mi)Mi("warn",A,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(A)):console.warn(A,...n)}}function NA(...n){n=xh(n);let A="THREE."+n.shift();if(Mi)Mi("error",A,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(A)):console.error(A,...n)}}function Nn(...n){let A=n.join(" ");A in $c||($c[A]=!0,SA(...n))}function bh(n,A,e){return new Promise(function(t,i){function r(){switch(n.clientWaitSync(A,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:t()}}setTimeout(r,e)})}var vh={[ys]:Es,[Bs]:Ps,[Cs]:Ts,[On]:Ss,[Es]:ys,[Ps]:Bs,[Ts]:Cs,[Ss]:On},Dt=class{addEventListener(A,e){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[A]===void 0&&(t[A]=[]),t[A].indexOf(e)===-1&&t[A].push(e)}hasEventListener(A,e){let t=this._listeners;return t===void 0?!1:t[A]!==void 0&&t[A].indexOf(e)!==-1}removeEventListener(A,e){let t=this._listeners;if(t===void 0)return;let i=t[A];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(A){let e=this._listeners;if(e===void 0)return;let t=e[A.type];if(t!==void 0){A.target=this;let i=t.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,A);A.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Al=1234567,sr=Math.PI/180,zn=180/Math.PI;function bt(){let n=Math.random()*4294967295|0,A=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]+"-"+Oe[A&255]+Oe[A>>8&255]+"-"+Oe[A>>16&15|64]+Oe[A>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[t&255]+Oe[t>>8&255]+Oe[t>>16&255]+Oe[t>>24&255]).toLowerCase()}function ee(n,A,e){return Math.max(A,Math.min(e,n))}function tc(n,A){return(n%A+A)%A}function gu(n,A,e,t,i){return t+(n-A)*(i-t)/(e-A)}function mu(n,A,e){return n!==A?(e-n)/(A-n):0}function ar(n,A,e){return(1-e)*n+e*A}function xu(n,A,e,t){return ar(n,A,1-Math.exp(-e*t))}function bu(n,A=1){return A-Math.abs(tc(n,A*2)-A)}function vu(n,A,e){return n<=A?0:n>=e?1:(n=(n-A)/(e-A),n*n*(3-2*n))}function wu(n,A,e){return n<=A?0:n>=e?1:(n=(n-A)/(e-A),n*n*n*(n*(n*6-15)+10))}function Mu(n,A){return n+Math.floor(Math.random()*(A-n+1))}function _u(n,A){return n+Math.random()*(A-n)}function yu(n){return n*(.5-Math.random())}function Eu(n){n!==void 0&&(Al=n);let A=Al+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function Bu(n){return n*sr}function Cu(n){return n*zn}function Su(n){return(n&n-1)===0&&n!==0}function Pu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Tu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ru(n,A,e,t,i){let r=Math.cos,s=Math.sin,a=r(e/2),c=s(e/2),o=r((A+t)/2),l=s((A+t)/2),h=r((A-t)/2),u=s((A-t)/2),f=r((t-A)/2),m=s((t-A)/2);switch(i){case"XYX":n.set(a*l,c*h,c*u,a*o);break;case"YZY":n.set(c*u,a*l,c*h,a*o);break;case"ZXZ":n.set(c*h,c*u,a*l,a*o);break;case"XZX":n.set(a*l,c*m,c*f,a*o);break;case"YXY":n.set(c*f,a*l,c*m,a*o);break;case"ZYZ":n.set(c*m,c*f,a*l,a*o);break;default:SA("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function mt(n,A){switch(A.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function oe(n,A){switch(A.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ot={DEG2RAD:sr,RAD2DEG:zn,generateUUID:bt,clamp:ee,euclideanModulo:tc,mapLinear:gu,inverseLerp:mu,lerp:ar,damp:xu,pingpong:bu,smoothstep:vu,smootherstep:wu,randInt:Mu,randFloat:_u,randFloatSpread:yu,seededRandom:Eu,degToRad:Bu,radToDeg:Cu,isPowerOfTwo:Su,ceilPowerOfTwo:Pu,floorPowerOfTwo:Tu,setQuaternionFromProperEuler:Ru,normalize:oe,denormalize:mt},kA=class n{static{n.prototype.isVector2=!0}constructor(A=0,e=0){this.x=A,this.y=e}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,e){return this.x=A,this.y=e,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let e=this.x,t=this.y,i=A.elements;return this.x=i[0]*e+i[3]*t+i[6],this.y=i[1]*e+i[4]*t+i[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,e){return this.x=ee(this.x,A.x,e.x),this.y=ee(this.y,A.y,e.y),this}clampScalar(A,e){return this.x=ee(this.x,A,e),this.y=ee(this.y,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(ee(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(ee(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y;return e*e+t*t}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this}rotateAround(A,e){let t=Math.cos(e),i=Math.sin(e),r=this.x-A.x,s=this.y-A.y;return this.x=r*t-s*i+A.x,this.y=r*i+s*t+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class{constructor(A=0,e=0,t=0,i=1){this.isQuaternion=!0,this._x=A,this._y=e,this._z=t,this._w=i}static slerpFlat(A,e,t,i,r,s,a){let c=t[i+0],o=t[i+1],l=t[i+2],h=t[i+3],u=r[s+0],f=r[s+1],m=r[s+2],w=r[s+3];if(h!==w||c!==u||o!==f||l!==m){let p=c*u+o*f+l*m+h*w;p<0&&(u=-u,f=-f,m=-m,w=-w,p=-p);let d=1-a;if(p<.9995){let M=Math.acos(p),E=Math.sin(M);d=Math.sin(d*M)/E,a=Math.sin(a*M)/E,c=c*d+u*a,o=o*d+f*a,l=l*d+m*a,h=h*d+w*a}else{c=c*d+u*a,o=o*d+f*a,l=l*d+m*a,h=h*d+w*a;let M=1/Math.sqrt(c*c+o*o+l*l+h*h);c*=M,o*=M,l*=M,h*=M}}A[e]=c,A[e+1]=o,A[e+2]=l,A[e+3]=h}static multiplyQuaternionsFlat(A,e,t,i,r,s){let a=t[i],c=t[i+1],o=t[i+2],l=t[i+3],h=r[s],u=r[s+1],f=r[s+2],m=r[s+3];return A[e]=a*m+l*h+c*f-o*u,A[e+1]=c*m+l*u+o*h-a*f,A[e+2]=o*m+l*f+a*u-c*h,A[e+3]=l*m-a*h-c*u-o*f,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,e,t,i){return this._x=A,this._y=e,this._z=t,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,e=!0){let t=A._x,i=A._y,r=A._z,s=A._order,a=Math.cos,c=Math.sin,o=a(t/2),l=a(i/2),h=a(r/2),u=c(t/2),f=c(i/2),m=c(r/2);switch(s){case"XYZ":this._x=u*l*h+o*f*m,this._y=o*f*h-u*l*m,this._z=o*l*m+u*f*h,this._w=o*l*h-u*f*m;break;case"YXZ":this._x=u*l*h+o*f*m,this._y=o*f*h-u*l*m,this._z=o*l*m-u*f*h,this._w=o*l*h+u*f*m;break;case"ZXY":this._x=u*l*h-o*f*m,this._y=o*f*h+u*l*m,this._z=o*l*m+u*f*h,this._w=o*l*h-u*f*m;break;case"ZYX":this._x=u*l*h-o*f*m,this._y=o*f*h+u*l*m,this._z=o*l*m-u*f*h,this._w=o*l*h+u*f*m;break;case"YZX":this._x=u*l*h+o*f*m,this._y=o*f*h+u*l*m,this._z=o*l*m-u*f*h,this._w=o*l*h-u*f*m;break;case"XZY":this._x=u*l*h-o*f*m,this._y=o*f*h-u*l*m,this._z=o*l*m+u*f*h,this._w=o*l*h+u*f*m;break;default:SA("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,e){let t=e/2,i=Math.sin(t);return this._x=A.x*i,this._y=A.y*i,this._z=A.z*i,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(A){let e=A.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],c=e[9],o=e[2],l=e[6],h=e[10],u=t+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-o)*f,this._z=(s-i)*f}else if(t>a&&t>h){let f=2*Math.sqrt(1+t-a-h);this._w=(l-c)/f,this._x=.25*f,this._y=(i+s)/f,this._z=(r+o)/f}else if(a>h){let f=2*Math.sqrt(1+a-t-h);this._w=(r-o)/f,this._x=(i+s)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+h-t-a);this._w=(s-i)/f,this._x=(r+o)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(A,e){let t=A.dot(e)+1;return t<1e-8?(t=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=t):(this._x=0,this._y=-A.z,this._z=A.y,this._w=t)):(this._x=A.y*e.z-A.z*e.y,this._y=A.z*e.x-A.x*e.z,this._z=A.x*e.y-A.y*e.x,this._w=t),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(ee(this.dot(A),-1,1)))}rotateTowards(A,e){let t=this.angleTo(A);if(t===0)return this;let i=Math.min(1,e/t);return this.slerp(A,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,e){let t=A._x,i=A._y,r=A._z,s=A._w,a=e._x,c=e._y,o=e._z,l=e._w;return this._x=t*l+s*a+i*o-r*c,this._y=i*l+s*c+r*a-t*o,this._z=r*l+s*o+t*c-i*a,this._w=s*l-t*a-i*c-r*o,this._onChangeCallback(),this}slerp(A,e){let t=A._x,i=A._y,r=A._z,s=A._w,a=this.dot(A);a<0&&(t=-t,i=-i,r=-r,s=-s,a=-a);let c=1-e;if(a<.9995){let o=Math.acos(a),l=Math.sin(o);c=Math.sin(c*o)/l,e=Math.sin(e*o)/l,this._x=this._x*c+t*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+s*e,this._onChangeCallback()}else this._x=this._x*c+t*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+s*e,this.normalize();return this}slerpQuaternions(A,e,t){return this.copy(A).slerp(e,t)}random(){let A=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),t=Math.random(),i=Math.sqrt(1-t),r=Math.sqrt(t);return this.set(i*Math.sin(A),i*Math.cos(A),r*Math.sin(e),r*Math.cos(e))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,e=0){return this._x=A[e],this._y=A[e+1],this._z=A[e+2],this._w=A[e+3],this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._w,A}fromBufferAttribute(A,e){return this._x=A.getX(e),this._y=A.getY(e),this._z=A.getZ(e),this._w=A.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{static{n.prototype.isVector3=!0}constructor(A=0,e=0,t=0){this.x=A,this.y=e,this.z=t}set(A,e,t){return t===void 0&&(t=this.z),this.x=A,this.y=e,this.z=t,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,e){return this.x=A.x*e.x,this.y=A.y*e.y,this.z=A.z*e.z,this}applyEuler(A){return this.applyQuaternion(el.setFromEuler(A))}applyAxisAngle(A,e){return this.applyQuaternion(el.setFromAxisAngle(A,e))}applyMatrix3(A){let e=this.x,t=this.y,i=this.z,r=A.elements;return this.x=r[0]*e+r[3]*t+r[6]*i,this.y=r[1]*e+r[4]*t+r[7]*i,this.z=r[2]*e+r[5]*t+r[8]*i,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let e=this.x,t=this.y,i=this.z,r=A.elements,s=1/(r[3]*e+r[7]*t+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*t+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*t+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*t+r[10]*i+r[14])*s,this}applyQuaternion(A){let e=this.x,t=this.y,i=this.z,r=A.x,s=A.y,a=A.z,c=A.w,o=2*(s*i-a*t),l=2*(a*e-r*i),h=2*(r*t-s*e);return this.x=e+c*o+s*h-a*l,this.y=t+c*l+a*o-r*h,this.z=i+c*h+r*l-s*o,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let e=this.x,t=this.y,i=this.z,r=A.elements;return this.x=r[0]*e+r[4]*t+r[8]*i,this.y=r[1]*e+r[5]*t+r[9]*i,this.z=r[2]*e+r[6]*t+r[10]*i,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,e){return this.x=ee(this.x,A.x,e.x),this.y=ee(this.y,A.y,e.y),this.z=ee(this.z,A.z,e.z),this}clampScalar(A,e){return this.x=ee(this.x,A,e),this.y=ee(this.y,A,e),this.z=ee(this.z,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(ee(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,e){let t=A.x,i=A.y,r=A.z,s=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*s-t*c,this.z=t*a-i*s,this}projectOnVector(A){let e=A.lengthSq();if(e===0)return this.set(0,0,0);let t=A.dot(this)/e;return this.copy(A).multiplyScalar(t)}projectOnPlane(A){return qa.copy(this).projectOnVector(A),this.sub(qa)}reflect(A){return this.sub(qa.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(ee(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y,i=this.z-A.z;return e*e+t*t+i*i}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,e,t){let i=Math.sin(e)*A;return this.x=i*Math.sin(t),this.y=Math.cos(e)*A,this.z=i*Math.cos(t),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,e,t){return this.x=A*Math.sin(e),this.y=t,this.z=A*Math.cos(e),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(A){let e=this.setFromMatrixColumn(A,0).length(),t=this.setFromMatrixColumn(A,1).length(),i=this.setFromMatrixColumn(A,2).length();return this.x=e,this.y=t,this.z=i,this}setFromMatrixColumn(A,e){return this.fromArray(A.elements,e*4)}setFromMatrix3Column(A,e){return this.fromArray(A.elements,e*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,e=Math.random()*2-1,t=Math.sqrt(1-e*e);return this.x=t*Math.cos(A),this.y=e,this.z=t*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qa=new R,el=new Ge,zA=class n{static{n.prototype.isMatrix3=!0}constructor(A,e,t,i,r,s,a,c,o){this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,e,t,i,r,s,a,c,o)}set(A,e,t,i,r,s,a,c,o){let l=this.elements;return l[0]=A,l[1]=i,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=t,l[7]=s,l[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],this}extractBasis(A,e,t){return A.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let e=A.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,i=e.elements,r=this.elements,s=t[0],a=t[3],c=t[6],o=t[1],l=t[4],h=t[7],u=t[2],f=t[5],m=t[8],w=i[0],p=i[3],d=i[6],M=i[1],E=i[4],b=i[7],y=i[2],_=i[5],S=i[8];return r[0]=s*w+a*M+c*y,r[3]=s*p+a*E+c*_,r[6]=s*d+a*b+c*S,r[1]=o*w+l*M+h*y,r[4]=o*p+l*E+h*_,r[7]=o*d+l*b+h*S,r[2]=u*w+f*M+m*y,r[5]=u*p+f*E+m*_,r[8]=u*d+f*b+m*S,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[3]*=A,e[6]*=A,e[1]*=A,e[4]*=A,e[7]*=A,e[2]*=A,e[5]*=A,e[8]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[1],i=A[2],r=A[3],s=A[4],a=A[5],c=A[6],o=A[7],l=A[8];return e*s*l-e*a*o-t*r*l+t*a*c+i*r*o-i*s*c}invert(){let A=this.elements,e=A[0],t=A[1],i=A[2],r=A[3],s=A[4],a=A[5],c=A[6],o=A[7],l=A[8],h=l*s-a*o,u=a*c-l*r,f=o*r-s*c,m=e*h+t*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/m;return A[0]=h*w,A[1]=(i*o-l*t)*w,A[2]=(a*t-i*s)*w,A[3]=u*w,A[4]=(l*e-i*c)*w,A[5]=(i*r-a*e)*w,A[6]=f*w,A[7]=(t*c-o*e)*w,A[8]=(s*e-t*r)*w,this}transpose(){let A,e=this.elements;return A=e[1],e[1]=e[3],e[3]=A,A=e[2],e[2]=e[6],e[6]=A,A=e[5],e[5]=e[7],e[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let e=this.elements;return A[0]=e[0],A[1]=e[3],A[2]=e[6],A[3]=e[1],A[4]=e[4],A[5]=e[7],A[6]=e[2],A[7]=e[5],A[8]=e[8],this}setUvTransform(A,e,t,i,r,s,a){let c=Math.cos(r),o=Math.sin(r);return this.set(t*c,t*o,-t*(c*s+o*a)+s+A,-i*o,i*c,-i*(-o*s+c*a)+a+e,0,0,1),this}scale(A,e){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ka.makeScale(A,e)),this}rotate(A){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ka.makeRotation(-A)),this}translate(A,e){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ka.makeTranslation(A,e)),this}makeTranslation(A,e){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,e,0,0,1),this}makeRotation(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,t,e,0,0,0,1),this}makeScale(A,e){return this.set(A,0,0,0,e,0,0,0,1),this}equals(A){let e=this.elements,t=A.elements;for(let i=0;i<9;i++)if(e[i]!==t[i])return!1;return!0}fromArray(A,e=0){for(let t=0;t<9;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new zA,tl=new zA().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nl=new zA().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Du(){let n={enabled:!0,workingColorSpace:We,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===re&&(i.r=An(i.r),i.g=An(i.g),i.b=An(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===re&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hn?or:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Nn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Nn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,r)}},A=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],t=[.3127,.329];return n.define({[We]:{primaries:A,whitePoint:t,transfer:or,toXYZ:tl,fromXYZ:nl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:A,whitePoint:t,transfer:re,toXYZ:tl,fromXYZ:nl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),n}var KA=Du();function An(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ii,Ds=class{static getDataURL(A,e="image/png"){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let t;if(A instanceof HTMLCanvasElement)t=A;else{ii===void 0&&(ii=wi("canvas")),ii.width=A.width,ii.height=A.height;let i=ii.getContext("2d");A instanceof ImageData?i.putImageData(A,0,0):i.drawImage(A,0,0,A.width,A.height),t=ii}return t.toDataURL(e)}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let e=wi("canvas");e.width=A.width,e.height=A.height;let t=e.getContext("2d");t.drawImage(A,0,0,A.width,A.height);let i=t.getImageData(0,0,A.width,A.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=An(r[s]/255)*255;return t.putImageData(i,0,0),e}else if(A.data){let e=A.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(An(e[t]/255)*255):e[t]=An(e[t]);return{data:e,width:A.width,height:A.height}}else return SA("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},Iu=0,_i=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=bt(),this.data=A,this.dataReady=!0,this.version=0}getSize(A){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?A.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?A.set(e.displayWidth,e.displayHeight,0):e!==null?A.set(e.width,e.height,e.depth||0):A.set(0,0,0),A}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let t={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,a=i.length;s<a;s++)i[s].isDataTexture?r.push(ja(i[s].image)):r.push(ja(i[s]))}else r=ja(i);t.url=r}return e||(A.images[this.uuid]=t),t}};function ja(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ds.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(SA("Texture: Unable to serialize Texture."),{})}var Fu=0,Za=new R,De=class n extends Dt{constructor(A=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,t=ht,i=ht,r=we,s=yt,a=at,c=At,o=n.DEFAULT_ANISOTROPY,l=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=bt(),this.name="",this.source=new _i(A),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=t,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=o,this.format=a,this.internalFormat=null,this.type=c,this.offset=new kA(0,0),this.repeat=new kA(1,1),this.center=new kA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zA,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(A&&A.depth&&A.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Za).x}get height(){return this.source.getSize(Za).y}get depth(){return this.source.getSize(Za).z}get image(){return this.source.data}set image(A){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.normalized=A.normalized,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.renderTarget=A.renderTarget,this.isRenderTargetTexture=A.isRenderTargetTexture,this.isArrayTexture=A.isArrayTexture,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}setValues(A){for(let e in A){let t=A[e];if(t===void 0){SA(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){SA(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&t&&i.isVector2&&t.isVector2||i&&t&&i.isVector3&&t.isVector3||i&&t&&i.isMatrix3&&t.isMatrix3?i.copy(t):this[e]=t}}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let t={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),e||(A.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==Yo)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case wt:A.x=A.x-Math.floor(A.x);break;case ht:A.x=A.x<0?0:1;break;case bi:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case wt:A.y=A.y-Math.floor(A.y);break;case ht:A.y=A.y<0?0:1;break;case bi:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Yo;De.DEFAULT_ANISOTROPY=1;var le=class n{static{n.prototype.isVector4=!0}constructor(A=0,e=0,t=0,i=1){this.x=A,this.y=e,this.z=t,this.w=i}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,e,t,i){return this.x=A,this.y=e,this.z=t,this.w=i,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this.w=A.w+e.w,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this.w+=A.w*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this.w=A.w-e.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let e=this.x,t=this.y,i=this.z,r=this.w,s=A.elements;return this.x=s[0]*e+s[4]*t+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*t+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*t+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*t+s[11]*i+s[15]*r,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let e=Math.sqrt(1-A.w*A.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let e,t,i,r,c=A.elements,o=c[0],l=c[4],h=c[8],u=c[1],f=c[5],m=c[9],w=c[2],p=c[6],d=c[10];if(Math.abs(l-u)<.01&&Math.abs(h-w)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+w)<.1&&Math.abs(m+p)<.1&&Math.abs(o+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(o+1)/2,b=(f+1)/2,y=(d+1)/2,_=(l+u)/4,S=(h+w)/4,x=(m+p)/4;return E>b&&E>y?E<.01?(t=0,i=.707106781,r=.707106781):(t=Math.sqrt(E),i=_/t,r=S/t):b>y?b<.01?(t=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),t=_/i,r=x/i):y<.01?(t=.707106781,i=.707106781,r=0):(r=Math.sqrt(y),t=S/r,i=x/r),this.set(t,i,r,e),this}let M=Math.sqrt((p-m)*(p-m)+(h-w)*(h-w)+(u-l)*(u-l));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(h-w)/M,this.z=(u-l)/M,this.w=Math.acos((o+f+d-1)/2),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,e){return this.x=ee(this.x,A.x,e.x),this.y=ee(this.y,A.y,e.y),this.z=ee(this.z,A.z,e.z),this.w=ee(this.w,A.w,e.w),this}clampScalar(A,e){return this.x=ee(this.x,A,e),this.y=ee(this.y,A,e),this.z=ee(this.z,A,e),this.w=ee(this.w,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(ee(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this.w+=(A.w-this.w)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this.w=A.w+(e.w-A.w)*t,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this.w=A[e+3],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A[e+3]=this.w,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this.w=A.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Is=class extends Dt{constructor(A=1,e=1,t={}){super(),t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:we,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},t),this.isRenderTarget=!0,this.width=A,this.height=e,this.depth=t.depth,this.scissor=new le(0,0,A,e),this.scissorTest=!1,this.viewport=new le(0,0,A,e),this.textures=[];let i={width:A,height:e,depth:t.depth},r=new De(i),s=t.count;for(let a=0;a<s;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(t),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=t.depthTexture,this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture}_setTextureOptions(A={}){let e={minFilter:we,generateMipmaps:!1,flipY:!1,internalFormat:null};A.mapping!==void 0&&(e.mapping=A.mapping),A.wrapS!==void 0&&(e.wrapS=A.wrapS),A.wrapT!==void 0&&(e.wrapT=A.wrapT),A.wrapR!==void 0&&(e.wrapR=A.wrapR),A.magFilter!==void 0&&(e.magFilter=A.magFilter),A.minFilter!==void 0&&(e.minFilter=A.minFilter),A.format!==void 0&&(e.format=A.format),A.type!==void 0&&(e.type=A.type),A.anisotropy!==void 0&&(e.anisotropy=A.anisotropy),A.colorSpace!==void 0&&(e.colorSpace=A.colorSpace),A.flipY!==void 0&&(e.flipY=A.flipY),A.generateMipmaps!==void 0&&(e.generateMipmaps=A.generateMipmaps),A.internalFormat!==void 0&&(e.internalFormat=A.internalFormat);for(let t=0;t<this.textures.length;t++)this.textures[t].setValues(e)}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}set depthTexture(A){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),A!==null&&(A.renderTarget=this),this._depthTexture=A}get depthTexture(){return this._depthTexture}setSize(A,e,t=1){if(this.width!==A||this.height!==e||this.depth!==t){this.width=A,this.height=e,this.depth=t;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=A,this.textures[i].image.height=e,this.textures[i].image.depth=t,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,A,e),this.scissor.set(0,0,A,e)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let e=0,t=A.textures.length;e<t;e++){this.textures[e]=A.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},A.textures[e].image);this.textures[e].source=new _i(i)}return this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this.multiview=A.multiview,this.useArrayDepthTexture=A.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rt=class extends Is{constructor(A=1,e=1,t={}){super(A,e,t),this.isWebGLRenderTarget=!0}},lr=class extends De{constructor(A=null,e=1,t=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:e,height:t,depth:i},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var yi=class extends De{constructor(A=null,e=1,t=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:e,height:t,depth:i},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var QA=class n{static{n.prototype.isMatrix4=!0}constructor(A,e,t,i,r,s,a,c,o,l,h,u,f,m,w,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,e,t,i,r,s,a,c,o,l,h,u,f,m,w,p)}set(A,e,t,i,r,s,a,c,o,l,h,u,f,m,w,p){let d=this.elements;return d[0]=A,d[4]=e,d[8]=t,d[12]=i,d[1]=r,d[5]=s,d[9]=a,d[13]=c,d[2]=o,d[6]=l,d[10]=h,d[14]=u,d[3]=f,d[7]=m,d[11]=w,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],this}copyPosition(A){let e=this.elements,t=A.elements;return e[12]=t[12],e[13]=t[13],e[14]=t[14],this}setFromMatrix3(A){let e=A.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(A,e,t){return this.determinantAffine()===0?(A.set(1,0,0),e.set(0,1,0),t.set(0,0,1),this):(A.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this)}makeBasis(A,e,t){return this.set(A.x,e.x,t.x,0,A.y,e.y,t.y,0,A.z,e.z,t.z,0,0,0,0,1),this}extractRotation(A){if(A.determinantAffine()===0)return this.identity();let e=this.elements,t=A.elements,i=1/ri.setFromMatrixColumn(A,0).length(),r=1/ri.setFromMatrixColumn(A,1).length(),s=1/ri.setFromMatrixColumn(A,2).length();return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=0,e[4]=t[4]*r,e[5]=t[5]*r,e[6]=t[6]*r,e[7]=0,e[8]=t[8]*s,e[9]=t[9]*s,e[10]=t[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(A){let e=this.elements,t=A.x,i=A.y,r=A.z,s=Math.cos(t),a=Math.sin(t),c=Math.cos(i),o=Math.sin(i),l=Math.cos(r),h=Math.sin(r);if(A.order==="XYZ"){let u=s*l,f=s*h,m=a*l,w=a*h;e[0]=c*l,e[4]=-c*h,e[8]=o,e[1]=f+m*o,e[5]=u-w*o,e[9]=-a*c,e[2]=w-u*o,e[6]=m+f*o,e[10]=s*c}else if(A.order==="YXZ"){let u=c*l,f=c*h,m=o*l,w=o*h;e[0]=u+w*a,e[4]=m*a-f,e[8]=s*o,e[1]=s*h,e[5]=s*l,e[9]=-a,e[2]=f*a-m,e[6]=w+u*a,e[10]=s*c}else if(A.order==="ZXY"){let u=c*l,f=c*h,m=o*l,w=o*h;e[0]=u-w*a,e[4]=-s*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=s*l,e[9]=w-u*a,e[2]=-s*o,e[6]=a,e[10]=s*c}else if(A.order==="ZYX"){let u=s*l,f=s*h,m=a*l,w=a*h;e[0]=c*l,e[4]=m*o-f,e[8]=u*o+w,e[1]=c*h,e[5]=w*o+u,e[9]=f*o-m,e[2]=-o,e[6]=a*c,e[10]=s*c}else if(A.order==="YZX"){let u=s*c,f=s*o,m=a*c,w=a*o;e[0]=c*l,e[4]=w-u*h,e[8]=m*h+f,e[1]=h,e[5]=s*l,e[9]=-a*l,e[2]=-o*l,e[6]=f*h+m,e[10]=u-w*h}else if(A.order==="XZY"){let u=s*c,f=s*o,m=a*c,w=a*o;e[0]=c*l,e[4]=-h,e[8]=o*l,e[1]=u*h+w,e[5]=s*l,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*l,e[10]=w*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(A){return this.compose(Lu,A,Uu)}lookAt(A,e,t){let i=this.elements;return nt.subVectors(A,e),nt.lengthSq()===0&&(nt.z=1),nt.normalize(),gn.crossVectors(t,nt),gn.lengthSq()===0&&(Math.abs(t.z)===1?nt.x+=1e-4:nt.z+=1e-4,nt.normalize(),gn.crossVectors(t,nt)),gn.normalize(),Kr.crossVectors(nt,gn),i[0]=gn.x,i[4]=Kr.x,i[8]=nt.x,i[1]=gn.y,i[5]=Kr.y,i[9]=nt.y,i[2]=gn.z,i[6]=Kr.z,i[10]=nt.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,i=e.elements,r=this.elements,s=t[0],a=t[4],c=t[8],o=t[12],l=t[1],h=t[5],u=t[9],f=t[13],m=t[2],w=t[6],p=t[10],d=t[14],M=t[3],E=t[7],b=t[11],y=t[15],_=i[0],S=i[4],x=i[8],C=i[12],P=i[1],T=i[5],F=i[9],z=i[13],q=i[2],N=i[6],W=i[10],H=i[14],$=i[3],tA=i[7],iA=i[11],uA=i[15];return r[0]=s*_+a*P+c*q+o*$,r[4]=s*S+a*T+c*N+o*tA,r[8]=s*x+a*F+c*W+o*iA,r[12]=s*C+a*z+c*H+o*uA,r[1]=l*_+h*P+u*q+f*$,r[5]=l*S+h*T+u*N+f*tA,r[9]=l*x+h*F+u*W+f*iA,r[13]=l*C+h*z+u*H+f*uA,r[2]=m*_+w*P+p*q+d*$,r[6]=m*S+w*T+p*N+d*tA,r[10]=m*x+w*F+p*W+d*iA,r[14]=m*C+w*z+p*H+d*uA,r[3]=M*_+E*P+b*q+y*$,r[7]=M*S+E*T+b*N+y*tA,r[11]=M*x+E*F+b*W+y*iA,r[15]=M*C+E*z+b*H+y*uA,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[4]*=A,e[8]*=A,e[12]*=A,e[1]*=A,e[5]*=A,e[9]*=A,e[13]*=A,e[2]*=A,e[6]*=A,e[10]*=A,e[14]*=A,e[3]*=A,e[7]*=A,e[11]*=A,e[15]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[4],i=A[8],r=A[12],s=A[1],a=A[5],c=A[9],o=A[13],l=A[2],h=A[6],u=A[10],f=A[14],m=A[3],w=A[7],p=A[11],d=A[15],M=c*f-o*u,E=a*f-o*h,b=a*u-c*h,y=s*f-o*l,_=s*u-c*l,S=s*h-a*l;return e*(w*M-p*E+d*b)-t*(m*M-p*y+d*_)+i*(m*E-w*y+d*S)-r*(m*b-w*_+p*S)}determinantAffine(){let A=this.elements,e=A[0],t=A[4],i=A[8],r=A[1],s=A[5],a=A[9],c=A[2],o=A[6],l=A[10];return e*(s*l-a*o)-t*(r*l-a*c)+i*(r*o-s*c)}transpose(){let A=this.elements,e;return e=A[1],A[1]=A[4],A[4]=e,e=A[2],A[2]=A[8],A[8]=e,e=A[6],A[6]=A[9],A[9]=e,e=A[3],A[3]=A[12],A[12]=e,e=A[7],A[7]=A[13],A[13]=e,e=A[11],A[11]=A[14],A[14]=e,this}setPosition(A,e,t){let i=this.elements;return A.isVector3?(i[12]=A.x,i[13]=A.y,i[14]=A.z):(i[12]=A,i[13]=e,i[14]=t),this}invert(){let A=this.elements,e=A[0],t=A[1],i=A[2],r=A[3],s=A[4],a=A[5],c=A[6],o=A[7],l=A[8],h=A[9],u=A[10],f=A[11],m=A[12],w=A[13],p=A[14],d=A[15],M=e*a-t*s,E=e*c-i*s,b=e*o-r*s,y=t*c-i*a,_=t*o-r*a,S=i*o-r*c,x=l*w-h*m,C=l*p-u*m,P=l*d-f*m,T=h*p-u*w,F=h*d-f*w,z=u*d-f*p,q=M*z-E*F+b*T+y*P-_*C+S*x;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/q;return A[0]=(a*z-c*F+o*T)*N,A[1]=(i*F-t*z-r*T)*N,A[2]=(w*S-p*_+d*y)*N,A[3]=(u*_-h*S-f*y)*N,A[4]=(c*P-s*z-o*C)*N,A[5]=(e*z-i*P+r*C)*N,A[6]=(p*b-m*S-d*E)*N,A[7]=(l*S-u*b+f*E)*N,A[8]=(s*F-a*P+o*x)*N,A[9]=(t*P-e*F-r*x)*N,A[10]=(m*_-w*b+d*M)*N,A[11]=(h*b-l*_-f*M)*N,A[12]=(a*C-s*T-c*x)*N,A[13]=(e*T-t*C+i*x)*N,A[14]=(w*E-m*y-p*M)*N,A[15]=(l*y-h*E+u*M)*N,this}scale(A){let e=this.elements,t=A.x,i=A.y,r=A.z;return e[0]*=t,e[4]*=i,e[8]*=r,e[1]*=t,e[5]*=i,e[9]*=r,e[2]*=t,e[6]*=i,e[10]*=r,e[3]*=t,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let A=this.elements,e=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],t=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],i=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(e,t,i))}makeTranslation(A,e,t){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,e,0,0,1,t,0,0,0,1),this}makeRotationX(A){let e=Math.cos(A),t=Math.sin(A);return this.set(1,0,0,0,0,e,-t,0,0,t,e,0,0,0,0,1),this}makeRotationY(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,0,t,0,0,1,0,0,-t,0,e,0,0,0,0,1),this}makeRotationZ(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,0,t,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,e){let t=Math.cos(e),i=Math.sin(e),r=1-t,s=A.x,a=A.y,c=A.z,o=r*s,l=r*a;return this.set(o*s+t,o*a-i*c,o*c+i*a,0,o*a+i*c,l*a+t,l*c-i*s,0,o*c-i*a,l*c+i*s,r*c*c+t,0,0,0,0,1),this}makeScale(A,e,t){return this.set(A,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1),this}makeShear(A,e,t,i,r,s){return this.set(1,t,r,0,A,1,s,0,e,i,1,0,0,0,0,1),this}compose(A,e,t){let i=this.elements,r=e._x,s=e._y,a=e._z,c=e._w,o=r+r,l=s+s,h=a+a,u=r*o,f=r*l,m=r*h,w=s*l,p=s*h,d=a*h,M=c*o,E=c*l,b=c*h,y=t.x,_=t.y,S=t.z;return i[0]=(1-(w+d))*y,i[1]=(f+b)*y,i[2]=(m-E)*y,i[3]=0,i[4]=(f-b)*_,i[5]=(1-(u+d))*_,i[6]=(p+M)*_,i[7]=0,i[8]=(m+E)*S,i[9]=(p-M)*S,i[10]=(1-(u+w))*S,i[11]=0,i[12]=A.x,i[13]=A.y,i[14]=A.z,i[15]=1,this}decompose(A,e,t){let i=this.elements;A.x=i[12],A.y=i[13],A.z=i[14];let r=this.determinantAffine();if(r===0)return t.set(1,1,1),e.identity(),this;let s=ri.set(i[0],i[1],i[2]).length(),a=ri.set(i[4],i[5],i[6]).length(),c=ri.set(i[8],i[9],i[10]).length();r<0&&(s=-s),ft.copy(this);let o=1/s,l=1/a,h=1/c;return ft.elements[0]*=o,ft.elements[1]*=o,ft.elements[2]*=o,ft.elements[4]*=l,ft.elements[5]*=l,ft.elements[6]*=l,ft.elements[8]*=h,ft.elements[9]*=h,ft.elements[10]*=h,e.setFromRotationMatrix(ft),t.x=s,t.y=a,t.z=c,this}makePerspective(A,e,t,i,r,s,a=xt,c=!1){let o=this.elements,l=2*r/(e-A),h=2*r/(t-i),u=(e+A)/(e-A),f=(t+i)/(t-i),m,w;if(c)m=r/(s-r),w=s*r/(s-r);else if(a===xt)m=-(s+r)/(s-r),w=-2*s*r/(s-r);else if(a===vi)m=-s/(s-r),w=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=l,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=h,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=w,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(A,e,t,i,r,s,a=xt,c=!1){let o=this.elements,l=2/(e-A),h=2/(t-i),u=-(e+A)/(e-A),f=-(t+i)/(t-i),m,w;if(c)m=1/(s-r),w=s/(s-r);else if(a===xt)m=-2/(s-r),w=-(s+r)/(s-r);else if(a===vi)m=-1/(s-r),w=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=l,o[4]=0,o[8]=0,o[12]=u,o[1]=0,o[5]=h,o[9]=0,o[13]=f,o[2]=0,o[6]=0,o[10]=m,o[14]=w,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(A){let e=this.elements,t=A.elements;for(let i=0;i<16;i++)if(e[i]!==t[i])return!1;return!0}fromArray(A,e=0){for(let t=0;t<16;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A[e+9]=t[9],A[e+10]=t[10],A[e+11]=t[11],A[e+12]=t[12],A[e+13]=t[13],A[e+14]=t[14],A[e+15]=t[15],A}},ri=new R,ft=new QA,Lu=new R(0,0,0),Uu=new R(1,1,1),gn=new R,Kr=new R,nt=new R,il=new QA,rl=new Ge,en=class n{constructor(A=0,e=0,t=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=e,this._z=t,this._order=i}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,e,t,i=this._order){return this._x=A,this._y=e,this._z=t,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,e=this._order,t=!0){let i=A.elements,r=i[0],s=i[4],a=i[8],c=i[1],o=i[5],l=i[9],h=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,o),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-s,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,o));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,o),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,o),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:SA("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,t===!0&&this._onChangeCallback(),this}setFromQuaternion(A,e,t){return il.makeRotationFromQuaternion(A),this.setFromRotationMatrix(il,e,t)}setFromVector3(A,e=this._order){return this.set(A.x,A.y,A.z,e)}reorder(A){return rl.setFromEuler(this),this.setFromQuaternion(rl,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var Ei=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},Nu=0,sl=new R,si=new Ge,qt=new QA,jr=new R,Xi=new R,Qu=new R,Ou=new Ge,al=new R(1,0,0),ol=new R(0,1,0),cl=new R(0,0,1),ll={type:"added"},ku={type:"removed"},ai={type:"childadded",child:null},Xa={type:"childremoved",child:null},ve=class n extends Dt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=bt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let A=new R,e=new en,t=new Ge,i=new R(1,1,1);function r(){t.setFromEuler(e,!1)}function s(){e.setFromQuaternion(t,void 0,!1)}e._onChange(r),t._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new QA},normalMatrix:{value:new zA}}),this.matrix=new QA,this.matrixWorld=new QA,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,e){this.quaternion.setFromAxisAngle(A,e)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,e){return si.setFromAxisAngle(A,e),this.quaternion.multiply(si),this}rotateOnWorldAxis(A,e){return si.setFromAxisAngle(A,e),this.quaternion.premultiply(si),this}rotateX(A){return this.rotateOnAxis(al,A)}rotateY(A){return this.rotateOnAxis(ol,A)}rotateZ(A){return this.rotateOnAxis(cl,A)}translateOnAxis(A,e){return sl.copy(A).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(e)),this}translateX(A){return this.translateOnAxis(al,A)}translateY(A){return this.translateOnAxis(ol,A)}translateZ(A){return this.translateOnAxis(cl,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(qt.copy(this.matrixWorld).invert())}lookAt(A,e,t){A.isVector3?jr.copy(A):jr.set(A,e,t);let i=this.parent;this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qt.lookAt(Xi,jr,this.up):qt.lookAt(jr,Xi,this.up),this.quaternion.setFromRotationMatrix(qt),i&&(qt.extractRotation(i.matrixWorld),si.setFromRotationMatrix(qt),this.quaternion.premultiply(si.invert()))}add(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return A===this?(NA("Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(ll),ai.child=A,this.dispatchEvent(ai),ai.child=null):NA("Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let e=this.children.indexOf(A);return e!==-1&&(A.parent=null,this.children.splice(e,1),A.dispatchEvent(ku),Xa.child=A,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),qt.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),qt.multiply(A.parent.matrixWorld)),A.applyMatrix4(qt),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(ll),ai.child=A,this.dispatchEvent(ai),ai.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,e){if(this[A]===e)return this;for(let t=0,i=this.children.length;t<i;t++){let s=this.children[t].getObjectByProperty(A,e);if(s!==void 0)return s}}getObjectsByProperty(A,e,t=[]){this[A]===e&&t.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(A,e,t);return t}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,A,Qu),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,Ou,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return A.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(A){A(this);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].traverseVisible(A)}traverseAncestors(A){let e=this.parent;e!==null&&(A(e),e.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let A=this.pivot;if(A!==null){let e=A.x,t=A.y,i=A.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*t-r[8]*i,r[13]+=t-r[1]*e-r[5]*t-r[9]*i,r[14]+=i-r[2]*e-r[6]*t-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].updateMatrixWorld(A)}updateWorldMatrix(A,e,t=!1){let i=this.parent;if(A===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0,t)}}toJSON(A){let e=A===void 0||typeof A=="string",t={};e&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(A),i.indirectTexture=this._indirectTexture.toJSON(A),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(A)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(A.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let o=0,l=c.length;o<l;o++){let h=c[o];r(A.shapes,h)}else r(A.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(A.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,o=this.material.length;c<o;c++)a.push(r(A.materials,this.material[c]));i.material=a}else i.material=r(A.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(A).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(A.animations,c))}}if(e){let a=s(A.geometries),c=s(A.materials),o=s(A.textures),l=s(A.images),h=s(A.shapes),u=s(A.skeletons),f=s(A.animations),m=s(A.nodes);a.length>0&&(t.geometries=a),c.length>0&&(t.materials=c),o.length>0&&(t.textures=o),l.length>0&&(t.images=l),h.length>0&&(t.shapes=h),u.length>0&&(t.skeletons=u),f.length>0&&(t.animations=f),m.length>0&&(t.nodes=m)}return t.object=i,t;function s(a){let c=[];for(let o in a){let l=a[o];delete l.metadata,c.push(l)}return c}}clone(A){return new this.constructor().copy(this,A)}copy(A,e=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.pivot=A.pivot!==null?A.pivot.clone():null,this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.static=A.static,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),e===!0)for(let t=0;t<A.children.length;t++){let i=A.children[t];this.add(i.clone())}return this}};ve.DEFAULT_UP=new R(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ke=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gu={type:"move"},Bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){let e=this._hand;if(e)for(let t of A.hand.values())this._getHandJoint(e,t)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,e,t){let i=null,r=null,s=null,a=this._targetRay,c=this._grip,o=this._hand;if(A&&e.session.visibilityState!=="visible-blurred"){if(o&&A.hand){s=!0;for(let w of A.hand.values()){let p=e.getJointPose(w,t),d=this._getHandJoint(o,w);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let l=o.joints["index-finger-tip"],h=o.joints["thumb-tip"],u=l.position.distanceTo(h.position),f=.02,m=.005;o.inputState.pinching&&u>f+m?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!o.inputState.pinching&&u<=f-m&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else c!==null&&A.gripSpace&&(r=e.getPose(A.gripSpace,t),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:A,target:this})));a!==null&&(i=e.getPose(A.targetRaySpace,t),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gu)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=s!==null),this}_getHandJoint(A,e){if(A.joints[e.jointName]===void 0){let t=new Ke;t.matrixAutoUpdate=!1,t.visible=!1,A.joints[e.jointName]=t,A.add(t)}return A.joints[e.jointName]}},wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function $a(n,A,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(A-n)*6*e:e<1/2?A:e<2/3?n+(A-n)*6*(2/3-e):n}var DA=class{constructor(A,e,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,e,t)}set(A,e,t){if(e===void 0&&t===void 0){let i=A;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(A,e,t);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,e=Be){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,KA.colorSpaceToWorking(this,e),this}setRGB(A,e,t,i=KA.workingColorSpace){return this.r=A,this.g=e,this.b=t,KA.colorSpaceToWorking(this,i),this}setHSL(A,e,t,i=KA.workingColorSpace){if(A=tc(A,1),e=ee(e,0,1),t=ee(t,0,1),e===0)this.r=this.g=this.b=t;else{let r=t<=.5?t*(1+e):t+e-t*e,s=2*t-r;this.r=$a(s,r,A+1/3),this.g=$a(s,r,A),this.b=$a(s,r,A-1/3)}return KA.colorSpaceToWorking(this,i),this}setStyle(A,e=Be){function t(r){r!==void 0&&parseFloat(r)<1&&SA("Color: Alpha component of "+A+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(A)){let r,s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return t(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return t(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return t(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:SA("Color: Unknown color model "+A)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(A)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);SA("Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,e);return this}setColorName(A,e=Be){let t=wh[A.toLowerCase()];return t!==void 0?this.setHex(t,e):SA("Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=An(A.r),this.g=An(A.g),this.b=An(A.b),this}copyLinearToSRGB(A){return this.r=xi(A.r),this.g=xi(A.g),this.b=xi(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=Be){return KA.workingToColorSpace(ke.copy(this),A),Math.round(ee(ke.r*255,0,255))*65536+Math.round(ee(ke.g*255,0,255))*256+Math.round(ee(ke.b*255,0,255))}getHexString(A=Be){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,e=KA.workingColorSpace){KA.workingToColorSpace(ke.copy(this),e);let t=ke.r,i=ke.g,r=ke.b,s=Math.max(t,i,r),a=Math.min(t,i,r),c,o,l=(a+s)/2;if(a===s)c=0,o=0;else{let h=s-a;switch(o=l<=.5?h/(s+a):h/(2-s-a),s){case t:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-t)/h+2;break;case r:c=(t-i)/h+4;break}c/=6}return A.h=c,A.s=o,A.l=l,A}getRGB(A,e=KA.workingColorSpace){return KA.workingToColorSpace(ke.copy(this),e),A.r=ke.r,A.g=ke.g,A.b=ke.b,A}getStyle(A=Be){KA.workingToColorSpace(ke.copy(this),A);let e=ke.r,t=ke.g,i=ke.b;return A!==Be?`color(${A} ${e.toFixed(3)} ${t.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(t*255)},${Math.round(i*255)})`}offsetHSL(A,e,t){return this.getHSL(mn),this.setHSL(mn.h+A,mn.s+e,mn.l+t)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,e){return this.r=A.r+e.r,this.g=A.g+e.g,this.b=A.b+e.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,e){return this.r+=(A.r-this.r)*e,this.g+=(A.g-this.g)*e,this.b+=(A.b-this.b)*e,this}lerpColors(A,e,t){return this.r=A.r+(e.r-A.r)*t,this.g=A.g+(e.g-A.g)*t,this.b=A.b+(e.b-A.b)*t,this}lerpHSL(A,e){this.getHSL(mn),A.getHSL(Zr);let t=ar(mn.h,Zr.h,e),i=ar(mn.s,Zr.s,e),r=ar(mn.l,Zr.l,e);return this.setHSL(t,i,r),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let e=this.r,t=this.g,i=this.b,r=A.elements;return this.r=r[0]*e+r[3]*t+r[6]*i,this.g=r[1]*e+r[4]*t+r[7]*i,this.b=r[2]*e+r[5]*t+r[8]*i,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,e=0){return this.r=A[e],this.g=A[e+1],this.b=A[e+2],this}toArray(A=[],e=0){return A[e]=this.r,A[e+1]=this.g,A[e+2]=this.b,A}fromBufferAttribute(A,e){return this.r=A.getX(e),this.g=A.getY(e),this.b=A.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new DA;DA.NAMES=wh;var hr=class n{constructor(A,e=1,t=1e3){this.isFog=!0,this.name="",this.color=new DA(A),this.near=e,this.far=t}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ci=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,e){return super.copy(A,e),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let e=super.toJSON(A);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},pt=new R,Kt=new R,Ao=new R,jt=new R,oi=new R,ci=new R,hl=new R,eo=new R,to=new R,no=new R,io=new le,ro=new le,so=new le,Mn=class n{constructor(A=new R,e=new R,t=new R){this.a=A,this.b=e,this.c=t}static getNormal(A,e,t,i){i.subVectors(t,e),pt.subVectors(A,e),i.cross(pt);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(A,e,t,i,r){pt.subVectors(i,e),Kt.subVectors(t,e),Ao.subVectors(A,e);let s=pt.dot(pt),a=pt.dot(Kt),c=pt.dot(Ao),o=Kt.dot(Kt),l=Kt.dot(Ao),h=s*o-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(o*c-a*l)*u,m=(s*l-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(A,e,t,i){return this.getBarycoord(A,e,t,i,jt)===null?!1:jt.x>=0&&jt.y>=0&&jt.x+jt.y<=1}static getInterpolation(A,e,t,i,r,s,a,c){return this.getBarycoord(A,e,t,i,jt)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jt.x),c.addScaledVector(s,jt.y),c.addScaledVector(a,jt.z),c)}static getInterpolatedAttribute(A,e,t,i,r,s){return io.setScalar(0),ro.setScalar(0),so.setScalar(0),io.fromBufferAttribute(A,e),ro.fromBufferAttribute(A,t),so.fromBufferAttribute(A,i),s.setScalar(0),s.addScaledVector(io,r.x),s.addScaledVector(ro,r.y),s.addScaledVector(so,r.z),s}static isFrontFacing(A,e,t,i){return pt.subVectors(t,e),Kt.subVectors(A,e),pt.cross(Kt).dot(i)<0}set(A,e,t){return this.a.copy(A),this.b.copy(e),this.c.copy(t),this}setFromPointsAndIndices(A,e,t,i){return this.a.copy(A[e]),this.b.copy(A[t]),this.c.copy(A[i]),this}setFromAttributeAndIndices(A,e,t,i){return this.a.fromBufferAttribute(A,e),this.b.fromBufferAttribute(A,t),this.c.fromBufferAttribute(A,i),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return pt.subVectors(this.c,this.b),Kt.subVectors(this.a,this.b),pt.cross(Kt).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return n.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,e){return n.getBarycoord(A,this.a,this.b,this.c,e)}getInterpolation(A,e,t,i,r){return n.getInterpolation(A,this.a,this.b,this.c,e,t,i,r)}containsPoint(A){return n.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return n.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,e){let t=this.a,i=this.b,r=this.c,s,a;oi.subVectors(i,t),ci.subVectors(r,t),eo.subVectors(A,t);let c=oi.dot(eo),o=ci.dot(eo);if(c<=0&&o<=0)return e.copy(t);to.subVectors(A,i);let l=oi.dot(to),h=ci.dot(to);if(l>=0&&h<=l)return e.copy(i);let u=c*h-l*o;if(u<=0&&c>=0&&l<=0)return s=c/(c-l),e.copy(t).addScaledVector(oi,s);no.subVectors(A,r);let f=oi.dot(no),m=ci.dot(no);if(m>=0&&f<=m)return e.copy(r);let w=f*o-c*m;if(w<=0&&o>=0&&m<=0)return a=o/(o-m),e.copy(t).addScaledVector(ci,a);let p=l*m-f*h;if(p<=0&&h-l>=0&&f-m>=0)return hl.subVectors(r,i),a=(h-l)/(h-l+(f-m)),e.copy(i).addScaledVector(hl,a);let d=1/(p+w+u);return s=w*d,a=u*d,e.copy(t).addScaledVector(oi,s).addScaledVector(ci,a)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},Me=class{constructor(A=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromArray(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e+=3)this.expandByPoint(gt.fromArray(A,e));return this}setFromBufferAttribute(A){this.makeEmpty();for(let e=0,t=A.count;e<t;e++)this.expandByPoint(gt.fromBufferAttribute(A,e));return this}setFromPoints(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let t=gt.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(t),this.max.copy(A).add(t),this}setFromObject(A,e=!1){return this.makeEmpty(),this.expandByObject(A,e)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,e=!1){A.updateWorldMatrix(!1,!1);let t=A.geometry;if(t!==void 0){let r=t.getAttribute("position");if(e===!0&&r!==void 0&&A.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)A.isMesh===!0?A.getVertexPosition(s,gt):gt.fromBufferAttribute(r,s),gt.applyMatrix4(A.matrixWorld),this.expandByPoint(gt);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),Xr.copy(A.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)),Xr.applyMatrix4(A.matrixWorld),this.union(Xr)}let i=A.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],e);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,e){return e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,gt),gt.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let e,t;return A.normal.x>0?(e=A.normal.x*this.min.x,t=A.normal.x*this.max.x):(e=A.normal.x*this.max.x,t=A.normal.x*this.min.x),A.normal.y>0?(e+=A.normal.y*this.min.y,t+=A.normal.y*this.max.y):(e+=A.normal.y*this.max.y,t+=A.normal.y*this.min.y),A.normal.z>0?(e+=A.normal.z*this.min.z,t+=A.normal.z*this.max.z):(e+=A.normal.z*this.max.z,t+=A.normal.z*this.min.z),e<=-A.constant&&t>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter($i),$r.subVectors(this.max,$i),li.subVectors(A.a,$i),hi.subVectors(A.b,$i),ui.subVectors(A.c,$i),xn.subVectors(hi,li),bn.subVectors(ui,hi),Dn.subVectors(li,ui);let e=[0,-xn.z,xn.y,0,-bn.z,bn.y,0,-Dn.z,Dn.y,xn.z,0,-xn.x,bn.z,0,-bn.x,Dn.z,0,-Dn.x,-xn.y,xn.x,0,-bn.y,bn.x,0,-Dn.y,Dn.x,0];return!ao(e,li,hi,ui,$r)||(e=[1,0,0,0,1,0,0,0,1],!ao(e,li,hi,ui,$r))?!1:(As.crossVectors(xn,bn),e=[As.x,As.y,As.z],ao(e,li,hi,ui,$r))}clampPoint(A,e){return e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,gt).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(gt).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(Zt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),Zt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),Zt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),Zt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),Zt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),Zt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),Zt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),Zt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(Zt),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(A){return this.min.fromArray(A.min),this.max.fromArray(A.max),this}},Zt=[new R,new R,new R,new R,new R,new R,new R,new R],gt=new R,Xr=new Me,li=new R,hi=new R,ui=new R,xn=new R,bn=new R,Dn=new R,$i=new R,$r=new R,As=new R,In=new R;function ao(n,A,e,t,i){for(let r=0,s=n.length-3;r<=s;r+=3){In.fromArray(n,r);let a=i.x*Math.abs(In.x)+i.y*Math.abs(In.y)+i.z*Math.abs(In.z),c=A.dot(In),o=e.dot(In),l=t.dot(In);if(Math.max(-Math.max(c,o,l),Math.min(c,o,l))>a)return!1}return!0}var Pe=new R,es=new kA,zu=0,be=class extends Dt{constructor(A,e,t=!1){if(super(),Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zu++}),this.name="",this.array=A,this.itemSize=e,this.count=A!==void 0?A.length/e:0,this.normalized=t,this.usage=Rs,this.updateRanges=[],this.gpuType=st,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,e,t){A*=this.itemSize,t*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[A+i]=e.array[t+i];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let e=0,t=this.count;e<t;e++)es.fromBufferAttribute(this,e),es.applyMatrix3(A),this.setXY(e,es.x,es.y);else if(this.itemSize===3)for(let e=0,t=this.count;e<t;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(A),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(A){for(let e=0,t=this.count;e<t;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(A),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(A),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(A),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(A,e=0){return this.array.set(A,e),this}getComponent(A,e){let t=this.array[A*this.itemSize+e];return this.normalized&&(t=mt(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=oe(t,this.array)),this.array[A*this.itemSize+e]=t,this}getX(A){let e=this.array[A*this.itemSize];return this.normalized&&(e=mt(e,this.array)),e}setX(A,e){return this.normalized&&(e=oe(e,this.array)),this.array[A*this.itemSize]=e,this}getY(A){let e=this.array[A*this.itemSize+1];return this.normalized&&(e=mt(e,this.array)),e}setY(A,e){return this.normalized&&(e=oe(e,this.array)),this.array[A*this.itemSize+1]=e,this}getZ(A){let e=this.array[A*this.itemSize+2];return this.normalized&&(e=mt(e,this.array)),e}setZ(A,e){return this.normalized&&(e=oe(e,this.array)),this.array[A*this.itemSize+2]=e,this}getW(A){let e=this.array[A*this.itemSize+3];return this.normalized&&(e=mt(e,this.array)),e}setW(A,e){return this.normalized&&(e=oe(e,this.array)),this.array[A*this.itemSize+3]=e,this}setXY(A,e,t){return A*=this.itemSize,this.normalized&&(e=oe(e,this.array),t=oe(t,this.array)),this.array[A+0]=e,this.array[A+1]=t,this}setXYZ(A,e,t,i){return A*=this.itemSize,this.normalized&&(e=oe(e,this.array),t=oe(t,this.array),i=oe(i,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=i,this}setXYZW(A,e,t,i,r){return A*=this.itemSize,this.normalized&&(e=oe(e,this.array),t=oe(t,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=i,this.array[A+3]=r,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==Rs&&(A.usage=this.usage),A}dispose(){this.dispatchEvent({type:"dispose"})}};var ur=class extends be{constructor(A,e,t){super(new Uint16Array(A),e,t)}};var dr=class extends be{constructor(A,e,t){super(new Uint32Array(A),e,t)}};var Re=class extends be{constructor(A,e,t){super(new Float32Array(A),e,t)}},Hu=new Me,Ar=new R,oo=new R,je=class{constructor(A=new R,e=-1){this.isSphere=!0,this.center=A,this.radius=e}set(A,e){return this.center.copy(A),this.radius=e,this}setFromPoints(A,e){let t=this.center;e!==void 0?t.copy(e):Hu.setFromPoints(A).getCenter(t);let i=0;for(let r=0,s=A.length;r<s;r++)i=Math.max(i,t.distanceToSquared(A[r]));return this.radius=Math.sqrt(i),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let e=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=e*e}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,e){let t=this.center.distanceToSquared(A);return e.copy(A),t>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;Ar.subVectors(A,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let t=Math.sqrt(e),i=(t-this.radius)*.5;this.center.addScaledVector(Ar,i/t),this.radius+=i}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(oo.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(Ar.copy(A.center).add(oo)),this.expandByPoint(Ar.copy(A.center).sub(oo))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(A){return this.radius=A.radius,this.center.fromArray(A.center),this}},Vu=0,lt=new QA,co=new ve,di=new R,it=new Me,er=new Me,Ue=new R,Ie=class n extends Dt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=bt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(fu(A)?dr:ur)(A,1):this.index=A,this}setIndirect(A,e=0){return this.indirect=A,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,e){return this.attributes[A]=e,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,e,t=0){this.groups.push({start:A,count:e,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(A,e){this.drawRange.start=A,this.drawRange.count=e}applyMatrix4(A){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(A),e.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let r=new zA().getNormalMatrix(A);t.applyNormalMatrix(r),t.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(A),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(A){return lt.makeRotationFromQuaternion(A),this.applyMatrix4(lt),this}rotateX(A){return lt.makeRotationX(A),this.applyMatrix4(lt),this}rotateY(A){return lt.makeRotationY(A),this.applyMatrix4(lt),this}rotateZ(A){return lt.makeRotationZ(A),this.applyMatrix4(lt),this}translate(A,e,t){return lt.makeTranslation(A,e,t),this.applyMatrix4(lt),this}scale(A,e,t){return lt.makeScale(A,e,t),this.applyMatrix4(lt),this}lookAt(A){return co.lookAt(A),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(A){let e=this.getAttribute("position");if(e===void 0){let t=[];for(let i=0,r=A.length;i<r;i++){let s=A[i];t.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Re(t,3))}else{let t=Math.min(A.length,e.count);for(let i=0;i<t;i++){let r=A[i];e.setXYZ(i,r.x,r.y,r.z||0)}A.length>e.count&&SA("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Me);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){NA("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),e)for(let t=0,i=e.length;t<i;t++){let r=e[t];it.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,it.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,it.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(it.min),this.boundingBox.expandByPoint(it.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&NA('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new je);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){NA("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(A){let t=this.boundingSphere.center;if(it.setFromBufferAttribute(A),e)for(let r=0,s=e.length;r<s;r++){let a=e[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(it.min,er.min),it.expandByPoint(Ue),Ue.addVectors(it.max,er.max),it.expandByPoint(Ue)):(it.expandByPoint(er.min),it.expandByPoint(er.max))}it.getCenter(t);let i=0;for(let r=0,s=A.count;r<s;r++)Ue.fromBufferAttribute(A,r),i=Math.max(i,t.distanceToSquared(Ue));if(e)for(let r=0,s=e.length;r<s;r++){let a=e[r],c=this.morphTargetsRelative;for(let o=0,l=a.count;o<l;o++)Ue.fromBufferAttribute(a,o),c&&(di.fromBufferAttribute(A,o),Ue.add(di)),i=Math.max(i,t.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&NA('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,e=this.attributes;if(A===null||e.position===void 0||e.normal===void 0||e.uv===void 0){NA("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=e.position,i=e.normal,r=e.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==t.count)&&(s=new be(new Float32Array(4*t.count),4),this.setAttribute("tangent",s));let a=[],c=[];for(let x=0;x<t.count;x++)a[x]=new R,c[x]=new R;let o=new R,l=new R,h=new R,u=new kA,f=new kA,m=new kA,w=new R,p=new R;function d(x,C,P){o.fromBufferAttribute(t,x),l.fromBufferAttribute(t,C),h.fromBufferAttribute(t,P),u.fromBufferAttribute(r,x),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,P),l.sub(o),h.sub(o),f.sub(u),m.sub(u);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(w.copy(l).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(T),p.copy(h).multiplyScalar(f.x).addScaledVector(l,-m.x).multiplyScalar(T),a[x].add(w),a[C].add(w),a[P].add(w),c[x].add(p),c[C].add(p),c[P].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:A.count}]);for(let x=0,C=M.length;x<C;++x){let P=M[x],T=P.start,F=P.count;for(let z=T,q=T+F;z<q;z+=3)d(A.getX(z+0),A.getX(z+1),A.getX(z+2))}let E=new R,b=new R,y=new R,_=new R;function S(x){y.fromBufferAttribute(i,x),_.copy(y);let C=a[x];E.copy(C),E.sub(y.multiplyScalar(y.dot(C))).normalize(),b.crossVectors(_,C);let T=b.dot(c[x])<0?-1:1;s.setXYZW(x,E.x,E.y,E.z,T)}for(let x=0,C=M.length;x<C;++x){let P=M[x],T=P.start,F=P.count;for(let z=T,q=T+F;z<q;z+=3)S(A.getX(z+0)),S(A.getX(z+1)),S(A.getX(z+2))}this._transformed=!0}computeVertexNormals(){let A=this.index,e=this.getAttribute("position");if(e!==void 0){let t=this.getAttribute("normal");if(t===void 0||t.count!==e.count)t=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",t);else for(let u=0,f=t.count;u<f;u++)t.setXYZ(u,0,0,0);let i=new R,r=new R,s=new R,a=new R,c=new R,o=new R,l=new R,h=new R;if(A)for(let u=0,f=A.count;u<f;u+=3){let m=A.getX(u+0),w=A.getX(u+1),p=A.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,w),s.fromBufferAttribute(e,p),l.subVectors(s,r),h.subVectors(i,r),l.cross(h),a.fromBufferAttribute(t,m),c.fromBufferAttribute(t,w),o.fromBufferAttribute(t,p),a.add(l),c.add(l),o.add(l),t.setXYZ(m,a.x,a.y,a.z),t.setXYZ(w,c.x,c.y,c.z),t.setXYZ(p,o.x,o.y,o.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),s.fromBufferAttribute(e,u+2),l.subVectors(s,r),h.subVectors(i,r),l.cross(h),t.setXYZ(u+0,l.x,l.y,l.z),t.setXYZ(u+1,l.x,l.y,l.z),t.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let e=0,t=A.count;e<t;e++)Ue.fromBufferAttribute(A,e),Ue.normalize(),A.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function A(a,c){let o=a.array,l=a.itemSize,h=a.normalized,u=new o.constructor(c.length*l),f=0,m=0;for(let w=0,p=c.length;w<p;w++){a.isInterleavedBufferAttribute?f=c[w]*a.data.stride+a.offset:f=c[w]*l;for(let d=0;d<l;d++)u[m++]=o[f++]}return new be(u,l,h)}if(this.index===null)return SA("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,t=this.index.array,i=this.attributes;for(let a in i){let c=i[a],o=A(c,t);e.setAttribute(a,o)}let r=this.morphAttributes;for(let a in r){let c=[],o=r[a];for(let l=0,h=o.length;l<h;l++){let u=o[l],f=A(u,t);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,c=s.length;a<c;a++){let o=s[a];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let A={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(A[o]=c[o]);return A}A.data={attributes:{}};let e=this.index;e!==null&&(A.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let t=this.attributes;for(let c in t){let o=t[c];A.data.attributes[c]=o.toJSON(A.data)}let i={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],l=[];for(let h=0,u=o.length;h<u;h++){let f=o[h];l.push(f.toJSON(A.data))}l.length>0&&(i[c]=l,r=!0)}r&&(A.data.morphAttributes=i,A.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(A.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(A.data.boundingSphere=a.toJSON()),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=A.name;let t=A.index;t!==null&&this.setIndex(t.clone());let i=A.attributes;for(let o in i){let l=i[o];this.setAttribute(o,l.clone(e))}let r=A.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,f=h.length;u<f;u++)l.push(h[u].clone(e));this.morphAttributes[o]=l}this.morphTargetsRelative=A.morphTargetsRelative;let s=A.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];this.addGroup(h.start,h.count,h.materialIndex)}let a=A.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=A.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this._transformed=A._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class{constructor(A,e){this.isInterleavedBuffer=!0,this.array=A,this.stride=e,this.count=A!==void 0?A.length/e:0,this.usage=Rs,this.updateRanges=[],this.version=0,this.uuid=bt()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,e,t){A*=this.stride,t*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[A+i]=e.array[t+i];return this}set(A,e=0){return this.array.set(A,e),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bt()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(e,this.stride);return t.setUsage(this.usage),t}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bt()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ve=new R,Pi=class n{constructor(A,e,t,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=e,this.offset=t,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let e=0,t=this.data.count;e<t;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(A),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(A),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(A),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(A,e){let t=this.array[A*this.data.stride+this.offset+e];return this.normalized&&(t=mt(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=oe(t,this.array)),this.data.array[A*this.data.stride+this.offset+e]=t,this}setX(A,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[A*this.data.stride+this.offset]=e,this}setY(A,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[A*this.data.stride+this.offset+1]=e,this}setZ(A,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[A*this.data.stride+this.offset+2]=e,this}setW(A,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[A*this.data.stride+this.offset+3]=e,this}getX(A){let e=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(e=mt(e,this.array)),e}getY(A){let e=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(e=mt(e,this.array)),e}getZ(A){let e=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(e=mt(e,this.array)),e}getW(A){let e=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(e=mt(e,this.array)),e}setXY(A,e,t){return A=A*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),t=oe(t,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this}setXYZ(A,e,t,i){return A=A*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),t=oe(t,this.array),i=oe(i,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=i,this}setXYZW(A,e,t,i,r){return A=A*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),t=oe(t,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=i,this.data.array[A+3]=r,this}clone(A){if(A===void 0){cr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new n(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){cr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wu=0,Ze=class extends Dt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=bt(),this.name="",this.type="Material",this.blending=Qn,this.side=vt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ms,this.blendDst=_s,this.blendEquation=_n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new DA(0,0,0),this.blendAlpha=0,this.depthFunc=On,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Un,this.stencilZFail=Un,this.stencilZPass=Un,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let e in A){let t=A[e];if(t===void 0){SA(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){SA(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(t):i&&i.isVector2&&t&&t.isVector2||i&&i.isEuler&&t&&t.isEuler||i&&i.isVector3&&t&&t.isVector3?i.copy(t):this[e]=t}}toJSON(A){let e=A===void 0||typeof A=="string";e&&(A={textures:{},images:{}});let t={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(t.sheenColorMap=this.sheenColorMap.toJSON(A).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(t.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(A).uuid),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(A).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(A).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(A).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(A).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(A).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==Qn&&(t.blending=this.blending),this.side!==vt&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==Ms&&(t.blendSrc=this.blendSrc),this.blendDst!==_s&&(t.blendDst=this.blendDst),this.blendEquation!==_n&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==On&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bo&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Un&&(t.stencilFail=this.stencilFail),this.stencilZFail!==Un&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==Un&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.allowOverride===!1&&(t.allowOverride=!1),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function i(r){let s=[];for(let a in r){let c=r[a];delete c.metadata,s.push(c)}return s}if(e){let r=i(A.textures),s=i(A.images);r.length>0&&(t.textures=r),s.length>0&&(t.images=s)}return t}fromJSON(A,e){if(A.uuid!==void 0&&(this.uuid=A.uuid),A.name!==void 0&&(this.name=A.name),A.color!==void 0&&this.color!==void 0&&this.color.setHex(A.color),A.roughness!==void 0&&(this.roughness=A.roughness),A.metalness!==void 0&&(this.metalness=A.metalness),A.sheen!==void 0&&(this.sheen=A.sheen),A.sheenColor!==void 0&&(this.sheenColor=new DA().setHex(A.sheenColor)),A.sheenRoughness!==void 0&&(this.sheenRoughness=A.sheenRoughness),A.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(A.emissive),A.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(A.specular),A.specularIntensity!==void 0&&(this.specularIntensity=A.specularIntensity),A.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(A.specularColor),A.shininess!==void 0&&(this.shininess=A.shininess),A.clearcoat!==void 0&&(this.clearcoat=A.clearcoat),A.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=A.clearcoatRoughness),A.dispersion!==void 0&&(this.dispersion=A.dispersion),A.iridescence!==void 0&&(this.iridescence=A.iridescence),A.iridescenceIOR!==void 0&&(this.iridescenceIOR=A.iridescenceIOR),A.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=A.iridescenceThicknessRange),A.transmission!==void 0&&(this.transmission=A.transmission),A.thickness!==void 0&&(this.thickness=A.thickness),A.attenuationDistance!==void 0&&(this.attenuationDistance=A.attenuationDistance),A.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(A.attenuationColor),A.anisotropy!==void 0&&(this.anisotropy=A.anisotropy),A.anisotropyRotation!==void 0&&(this.anisotropyRotation=A.anisotropyRotation),A.fog!==void 0&&(this.fog=A.fog),A.flatShading!==void 0&&(this.flatShading=A.flatShading),A.blending!==void 0&&(this.blending=A.blending),A.combine!==void 0&&(this.combine=A.combine),A.side!==void 0&&(this.side=A.side),A.shadowSide!==void 0&&(this.shadowSide=A.shadowSide),A.opacity!==void 0&&(this.opacity=A.opacity),A.transparent!==void 0&&(this.transparent=A.transparent),A.alphaTest!==void 0&&(this.alphaTest=A.alphaTest),A.alphaHash!==void 0&&(this.alphaHash=A.alphaHash),A.depthFunc!==void 0&&(this.depthFunc=A.depthFunc),A.depthTest!==void 0&&(this.depthTest=A.depthTest),A.depthWrite!==void 0&&(this.depthWrite=A.depthWrite),A.colorWrite!==void 0&&(this.colorWrite=A.colorWrite),A.blendSrc!==void 0&&(this.blendSrc=A.blendSrc),A.blendDst!==void 0&&(this.blendDst=A.blendDst),A.blendEquation!==void 0&&(this.blendEquation=A.blendEquation),A.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=A.blendSrcAlpha),A.blendDstAlpha!==void 0&&(this.blendDstAlpha=A.blendDstAlpha),A.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=A.blendEquationAlpha),A.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(A.blendColor),A.blendAlpha!==void 0&&(this.blendAlpha=A.blendAlpha),A.stencilWriteMask!==void 0&&(this.stencilWriteMask=A.stencilWriteMask),A.stencilFunc!==void 0&&(this.stencilFunc=A.stencilFunc),A.stencilRef!==void 0&&(this.stencilRef=A.stencilRef),A.stencilFuncMask!==void 0&&(this.stencilFuncMask=A.stencilFuncMask),A.stencilFail!==void 0&&(this.stencilFail=A.stencilFail),A.stencilZFail!==void 0&&(this.stencilZFail=A.stencilZFail),A.stencilZPass!==void 0&&(this.stencilZPass=A.stencilZPass),A.stencilWrite!==void 0&&(this.stencilWrite=A.stencilWrite),A.wireframe!==void 0&&(this.wireframe=A.wireframe),A.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=A.wireframeLinewidth),A.wireframeLinecap!==void 0&&(this.wireframeLinecap=A.wireframeLinecap),A.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=A.wireframeLinejoin),A.rotation!==void 0&&(this.rotation=A.rotation),A.linewidth!==void 0&&(this.linewidth=A.linewidth),A.dashSize!==void 0&&(this.dashSize=A.dashSize),A.gapSize!==void 0&&(this.gapSize=A.gapSize),A.scale!==void 0&&(this.scale=A.scale),A.polygonOffset!==void 0&&(this.polygonOffset=A.polygonOffset),A.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=A.polygonOffsetFactor),A.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=A.polygonOffsetUnits),A.dithering!==void 0&&(this.dithering=A.dithering),A.alphaToCoverage!==void 0&&(this.alphaToCoverage=A.alphaToCoverage),A.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=A.premultipliedAlpha),A.forceSinglePass!==void 0&&(this.forceSinglePass=A.forceSinglePass),A.allowOverride!==void 0&&(this.allowOverride=A.allowOverride),A.visible!==void 0&&(this.visible=A.visible),A.toneMapped!==void 0&&(this.toneMapped=A.toneMapped),A.userData!==void 0&&(this.userData=A.userData),A.vertexColors!==void 0&&(typeof A.vertexColors=="number"?this.vertexColors=A.vertexColors>0:this.vertexColors=A.vertexColors),A.size!==void 0&&(this.size=A.size),A.sizeAttenuation!==void 0&&(this.sizeAttenuation=A.sizeAttenuation),A.map!==void 0&&(this.map=e[A.map]||null),A.matcap!==void 0&&(this.matcap=e[A.matcap]||null),A.alphaMap!==void 0&&(this.alphaMap=e[A.alphaMap]||null),A.bumpMap!==void 0&&(this.bumpMap=e[A.bumpMap]||null),A.bumpScale!==void 0&&(this.bumpScale=A.bumpScale),A.normalMap!==void 0&&(this.normalMap=e[A.normalMap]||null),A.normalMapType!==void 0&&(this.normalMapType=A.normalMapType),A.normalScale!==void 0){let t=A.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new kA().fromArray(t)}return A.displacementMap!==void 0&&(this.displacementMap=e[A.displacementMap]||null),A.displacementScale!==void 0&&(this.displacementScale=A.displacementScale),A.displacementBias!==void 0&&(this.displacementBias=A.displacementBias),A.roughnessMap!==void 0&&(this.roughnessMap=e[A.roughnessMap]||null),A.metalnessMap!==void 0&&(this.metalnessMap=e[A.metalnessMap]||null),A.emissiveMap!==void 0&&(this.emissiveMap=e[A.emissiveMap]||null),A.emissiveIntensity!==void 0&&(this.emissiveIntensity=A.emissiveIntensity),A.specularMap!==void 0&&(this.specularMap=e[A.specularMap]||null),A.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[A.specularIntensityMap]||null),A.specularColorMap!==void 0&&(this.specularColorMap=e[A.specularColorMap]||null),A.envMap!==void 0&&(this.envMap=e[A.envMap]||null),A.envMapRotation!==void 0&&this.envMapRotation.fromArray(A.envMapRotation),A.envMapIntensity!==void 0&&(this.envMapIntensity=A.envMapIntensity),A.reflectivity!==void 0&&(this.reflectivity=A.reflectivity),A.refractionRatio!==void 0&&(this.refractionRatio=A.refractionRatio),A.lightMap!==void 0&&(this.lightMap=e[A.lightMap]||null),A.lightMapIntensity!==void 0&&(this.lightMapIntensity=A.lightMapIntensity),A.aoMap!==void 0&&(this.aoMap=e[A.aoMap]||null),A.aoMapIntensity!==void 0&&(this.aoMapIntensity=A.aoMapIntensity),A.gradientMap!==void 0&&(this.gradientMap=e[A.gradientMap]||null),A.clearcoatMap!==void 0&&(this.clearcoatMap=e[A.clearcoatMap]||null),A.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[A.clearcoatRoughnessMap]||null),A.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[A.clearcoatNormalMap]||null),A.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kA().fromArray(A.clearcoatNormalScale)),A.iridescenceMap!==void 0&&(this.iridescenceMap=e[A.iridescenceMap]||null),A.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[A.iridescenceThicknessMap]||null),A.transmissionMap!==void 0&&(this.transmissionMap=e[A.transmissionMap]||null),A.thicknessMap!==void 0&&(this.thicknessMap=e[A.thicknessMap]||null),A.anisotropyMap!==void 0&&(this.anisotropyMap=e[A.anisotropyMap]||null),A.sheenColorMap!==void 0&&(this.sheenColorMap=e[A.sheenColorMap]||null),A.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[A.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let e=A.clippingPlanes,t=null;if(e!==null){let i=e.length;t=new Array(i);for(let r=0;r!==i;++r)t[r]=e[r].clone()}return this.clippingPlanes=t,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.allowOverride=A.allowOverride,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}};var Xt=new R,lo=new R,ts=new R,vn=new R,ho=new R,ns=new R,uo=new R,yn=class{constructor(A=new R,e=new R(0,0,-1)){this.origin=A,this.direction=e}set(A,e){return this.origin.copy(A),this.direction.copy(e),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,e){return e.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,Xt)),this}closestPointToPoint(A,e){e.subVectors(A,this.origin);let t=e.dot(this.direction);return t<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let e=Xt.subVectors(A,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(A):(Xt.copy(this.origin).addScaledVector(this.direction,e),Xt.distanceToSquared(A))}distanceSqToSegment(A,e,t,i){lo.copy(A).add(e).multiplyScalar(.5),ts.copy(e).sub(A).normalize(),vn.copy(this.origin).sub(lo);let r=A.distanceTo(e)*.5,s=-this.direction.dot(ts),a=vn.dot(this.direction),c=-vn.dot(ts),o=vn.lengthSq(),l=Math.abs(1-s*s),h,u,f,m;if(l>0)if(h=s*c-a,u=s*a-c,m=r*l,h>=0)if(u>=-m)if(u<=m){let w=1/l;h*=w,u*=w,f=h*(h+s*u+2*a)+u*(s*h+u+2*c)+o}else u=r,h=Math.max(0,-(s*u+a)),f=-h*h+u*(u+2*c)+o;else u=-r,h=Math.max(0,-(s*u+a)),f=-h*h+u*(u+2*c)+o;else u<=-m?(h=Math.max(0,-(-s*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+o):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+o):(h=Math.max(0,-(s*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+o);else u=s>0?-r:r,h=Math.max(0,-(s*u+a)),f=-h*h+u*(u+2*c)+o;return t&&t.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(lo).addScaledVector(ts,u),f}intersectSphere(A,e){Xt.subVectors(A.center,this.origin);let t=Xt.dot(this.direction),i=Xt.dot(Xt)-t*t,r=A.radius*A.radius;if(i>r)return null;let s=Math.sqrt(r-i),a=t-s,c=t+s;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(A){return A.radius<0?!1:this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let e=A.normal.dot(this.direction);if(e===0)return A.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(A.normal)+A.constant)/e;return t>=0?t:null}intersectPlane(A,e){let t=this.distanceToPlane(A);return t===null?null:this.at(t,e)}intersectsPlane(A){let e=A.distanceToPoint(this.origin);return e===0||A.normal.dot(this.direction)*e<0}intersectBox(A,e){let t,i,r,s,a,c,o=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return o>=0?(t=(A.min.x-u.x)*o,i=(A.max.x-u.x)*o):(t=(A.max.x-u.x)*o,i=(A.min.x-u.x)*o),l>=0?(r=(A.min.y-u.y)*l,s=(A.max.y-u.y)*l):(r=(A.max.y-u.y)*l,s=(A.min.y-u.y)*l),t>s||r>i||((r>t||isNaN(t))&&(t=r),(s<i||isNaN(i))&&(i=s),h>=0?(a=(A.min.z-u.z)*h,c=(A.max.z-u.z)*h):(a=(A.max.z-u.z)*h,c=(A.min.z-u.z)*h),t>c||a>i)||((a>t||t!==t)&&(t=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(t>=0?t:i,e)}intersectsBox(A){return this.intersectBox(A,Xt)!==null}intersectTriangle(A,e,t,i,r){ho.subVectors(e,A),ns.subVectors(t,A),uo.crossVectors(ho,ns);let s=this.direction.dot(uo),a;if(s>0){if(i)return null;a=1}else if(s<0)a=-1,s=-s;else return null;vn.subVectors(this.origin,A);let c=a*this.direction.dot(ns.crossVectors(vn,ns));if(c<0)return null;let o=a*this.direction.dot(ho.cross(vn));if(o<0||c+o>s)return null;let l=-a*vn.dot(uo);return l<0?null:this.at(l/s,r)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class extends Ze{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new DA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}},ul=new QA,Fn=new yn,is=new je,dl=new R,rs=new R,ss=new R,as=new R,fo=new R,os=new R,fl=new R,cs=new R,he=class extends ve{constructor(A=new Ie,e=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(A,e){let t=this.geometry,i=t.attributes.position,r=t.morphAttributes.position,s=t.morphTargetsRelative;e.fromBufferAttribute(i,A);let a=this.morphTargetInfluences;if(r&&a){os.set(0,0,0);for(let c=0,o=r.length;c<o;c++){let l=a[c],h=r[c];l!==0&&(fo.fromBufferAttribute(h,A),s?os.addScaledVector(fo,l):os.addScaledVector(fo.sub(e),l))}e.add(os)}return e}raycast(A,e){let t=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere),is.applyMatrix4(r),Fn.copy(A.ray).recast(A.near),!(is.containsPoint(Fn.origin)===!1&&(Fn.intersectSphere(is,dl)===null||Fn.origin.distanceToSquared(dl)>(A.far-A.near)**2))&&(ul.copy(r).invert(),Fn.copy(A.ray).applyMatrix4(ul),!(t.boundingBox!==null&&Fn.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(A,e,Fn)))}_computeIntersections(A,e,t){let i,r=this.geometry,s=this.material,a=r.index,c=r.attributes.position,o=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(s))for(let m=0,w=u.length;m<w;m++){let p=u[m],d=s[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=M,y=E;b<y;b+=3){let _=a.getX(b),S=a.getX(b+1),x=a.getX(b+2);i=ls(this,d,A,t,o,l,h,_,S,x),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),w=Math.min(a.count,f.start+f.count);for(let p=m,d=w;p<d;p+=3){let M=a.getX(p),E=a.getX(p+1),b=a.getX(p+2);i=ls(this,s,A,t,o,l,h,M,E,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(s))for(let m=0,w=u.length;m<w;m++){let p=u[m],d=s[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=M,y=E;b<y;b+=3){let _=b,S=b+1,x=b+2;i=ls(this,d,A,t,o,l,h,_,S,x),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),w=Math.min(c.count,f.start+f.count);for(let p=m,d=w;p<d;p+=3){let M=p,E=p+1,b=p+2;i=ls(this,s,A,t,o,l,h,M,E,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Yu(n,A,e,t,i,r,s,a){let c;if(A.side===Je?c=t.intersectTriangle(s,r,i,!0,a):c=t.intersectTriangle(i,r,s,A.side===vt,a),c===null)return null;cs.copy(a),cs.applyMatrix4(n.matrixWorld);let o=e.ray.origin.distanceTo(cs);return o<e.near||o>e.far?null:{distance:o,point:cs.clone(),object:n}}function ls(n,A,e,t,i,r,s,a,c,o){n.getVertexPosition(a,rs),n.getVertexPosition(c,ss),n.getVertexPosition(o,as);let l=Yu(n,A,e,t,rs,ss,as,fl);if(l){let h=new R;Mn.getBarycoord(fl,rs,ss,as,h),i&&(l.uv=Mn.getInterpolatedAttribute(i,a,c,o,h,new kA)),r&&(l.uv1=Mn.getInterpolatedAttribute(r,a,c,o,h,new kA)),s&&(l.normal=Mn.getInterpolatedAttribute(s,a,c,o,h,new R),l.normal.dot(t.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:c,c:o,normal:new R,materialIndex:0};Mn.getNormal(rs,ss,as,u.normal),l.face=u,l.barycoord=h}return l}var tr=new le,pl=new le,gl=new le,Ju=new le,ml=new QA,hs=new R,po=new je,xl=new QA,go=new yn,fr=class extends he{constructor(A,e){super(A,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wo,this.bindMatrix=new QA,this.bindMatrixInverse=new QA,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new Me),this.boundingBox.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,hs),this.boundingBox.expandByPoint(hs)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new je),this.boundingSphere.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,hs),this.boundingSphere.expandByPoint(hs)}copy(A,e){return super.copy(A,e),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}raycast(A,e){let t=this.material,i=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(i),A.ray.intersectsSphere(po)!==!1&&(xl.copy(i).invert(),go.copy(A.ray).applyMatrix4(xl),!(this.boundingBox!==null&&go.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,e,go)))}getVertexPosition(A,e){return super.getVertexPosition(A,e),this.applyBoneTransform(A,e),e}bind(A,e){this.skeleton=A,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new le,e=this.geometry.attributes.skinWeight;for(let t=0,i=e.count;t<i;t++){A.fromBufferAttribute(e,t);let r=1/A.manhattanLength();r!==1/0?A.multiplyScalar(r):A.set(1,0,0,0),e.setXYZW(t,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===wo?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ah?this.bindMatrixInverse.copy(this.bindMatrix).invert():SA("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,e){let t=this.skeleton,i=this.geometry;pl.fromBufferAttribute(i.attributes.skinIndex,A),gl.fromBufferAttribute(i.attributes.skinWeight,A),e.isVector4?(tr.copy(e),e.set(0,0,0,0)):(tr.set(...e,1),e.set(0,0,0)),tr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let s=gl.getComponent(r);if(s!==0){let a=pl.getComponent(r);ml.multiplyMatrices(t.bones[a].matrixWorld,t.boneInverses[a]),e.addScaledVector(Ju.copy(tr).applyMatrix4(ml),s)}}return e.isVector4&&(e.w=tr.w),e.applyMatrix4(this.bindMatrixInverse)}},Ti=class extends ve{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ri=class extends De{constructor(A=null,e=1,t=1,i,r,s,a,c,o=Ce,l=Ce,h,u){super(null,s,a,c,o,l,i,r,h,u),this.isDataTexture=!0,this.image={data:A,width:e,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bl=new QA,qu=new QA,pr=class n{constructor(A=[],e=[]){this.uuid=bt(),this.bones=A.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let A=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),e.length===0)this.calculateInverses();else if(A.length!==e.length){SA("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,i=this.bones.length;t<i;t++)this.boneInverses.push(new QA)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,e=this.bones.length;A<e;A++){let t=new QA;this.bones[A]&&t.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&t.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let A=this.bones,e=this.boneInverses,t=this.boneMatrices,i=this.boneTexture;for(let r=0,s=A.length;r<s;r++){let a=A[r]?A[r].matrixWorld:qu;bl.multiplyMatrices(a,e[r]),bl.toArray(t,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let e=new Float32Array(A*A*4);e.set(this.boneMatrices);let t=new Ri(e,A,A,at,st);return t.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=t,this}getBoneByName(A){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];if(i.name===A)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(A,e){this.uuid=A.uuid;for(let t=0,i=A.bones.length;t<i;t++){let r=A.bones[t],s=e[r];s===void 0&&(SA("Skeleton: No bone found with UUID:",r),s=new Ti),this.bones.push(s),this.boneInverses.push(new QA().fromArray(A.boneInverses[t]))}return this.init(),this}toJSON(){let A={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let e=this.bones,t=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let s=e[i];A.bones.push(s.uuid);let a=t[i];A.boneInverses.push(a.toArray())}return A}},It=class extends be{constructor(A,e,t,i=1){super(A,e,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},fi=new QA,vl=new QA,us=[],wl=new Me,Ku=new QA,nr=new he,ir=new je,Hn=class extends he{constructor(A,e,t){super(A,e),this.isInstancedMesh=!0,this.instanceMatrix=new It(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<t;i++)this.setMatrixAt(i,Ku)}computeBoundingBox(){let A=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Me),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,fi),wl.copy(A.boundingBox).applyMatrix4(fi),this.boundingBox.union(wl)}computeBoundingSphere(){let A=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new je),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,fi),ir.copy(A.boundingSphere).applyMatrix4(fi),this.boundingSphere.union(ir)}copy(A,e){return super.copy(A,e),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,e){return e.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,e){let t=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=t.length+1,s=A*r+1;for(let a=0;a<t.length;a++)t[a]=i[s+a]}raycast(A,e){let t=this.matrixWorld,i=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(t),A.ray.intersectsSphere(ir)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,fi),vl.multiplyMatrices(t,fi),nr.matrixWorld=vl,nr.raycast(A,us);for(let s=0,a=us.length;s<a;s++){let c=us[s];c.instanceId=r,c.object=this,e.push(c)}us.length=0}}setColorAt(A,e){return this.instanceColor===null&&(this.instanceColor=new It(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,A*3),this}setMatrixAt(A,e){return e.toArray(this.instanceMatrix.array,A*16),this}setMorphAt(A,e){let t=e.morphTargetInfluences,i=t.length+1;this.morphTexture===null&&(this.morphTexture=new Ri(new Float32Array(i*this.count),i,this.count,Hi,st));let r=this.morphTexture.source.data.data,s=0;for(let o=0;o<t.length;o++)s+=t[o];let a=this.geometry.morphTargetsRelative?1:1-s,c=i*A;return r[c]=a,r.set(t,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mo=new R,ju=new R,Zu=new zA,Pt=class{constructor(A=new R(1,0,0),e=0){this.isPlane=!0,this.normal=A,this.constant=e}set(A,e){return this.normal.copy(A),this.constant=e,this}setComponents(A,e,t,i){return this.normal.set(A,e,t),this.constant=i,this}setFromNormalAndCoplanarPoint(A,e){return this.normal.copy(A),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(A,e,t){let i=mo.subVectors(t,e).cross(ju.subVectors(A,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,e){return e.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,e,t=!0){let i=A.delta(mo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(A.start)===0?e.copy(A.start):null;let s=-(A.start.dot(this.normal)+this.constant)/r;return t===!0&&(s<0||s>1)?null:e.copy(A.start).addScaledVector(i,s)}intersectsLine(A){let e=this.distanceToPoint(A.start),t=this.distanceToPoint(A.end);return e<0&&t>0||t<0&&e>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,e){let t=e||Zu.getNormalMatrix(A),i=this.coplanarPoint(mo).applyMatrix4(A),r=this.normal.applyMatrix3(t).normalize();return this.constant=-i.dot(r),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ln=new je,Xu=new kA(.5,.5),ds=new R,Di=class{constructor(A=new Pt,e=new Pt,t=new Pt,i=new Pt,r=new Pt,s=new Pt){this.planes=[A,e,t,i,r,s]}set(A,e,t,i,r,s){let a=this.planes;return a[0].copy(A),a[1].copy(e),a[2].copy(t),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(A){let e=this.planes;for(let t=0;t<6;t++)e[t].copy(A.planes[t]);return this}setFromProjectionMatrix(A,e=xt,t=!1){let i=this.planes,r=A.elements,s=r[0],a=r[1],c=r[2],o=r[3],l=r[4],h=r[5],u=r[6],f=r[7],m=r[8],w=r[9],p=r[10],d=r[11],M=r[12],E=r[13],b=r[14],y=r[15];if(i[0].setComponents(o-s,f-l,d-m,y-M).normalize(),i[1].setComponents(o+s,f+l,d+m,y+M).normalize(),i[2].setComponents(o+a,f+h,d+w,y+E).normalize(),i[3].setComponents(o-a,f-h,d-w,y-E).normalize(),t)i[4].setComponents(c,u,p,b).normalize(),i[5].setComponents(o-c,f-u,d-p,y-b).normalize();else if(i[4].setComponents(o-c,f-u,d-p,y-b).normalize(),e===xt)i[5].setComponents(o+c,f+u,d+p,y+b).normalize();else if(e===vi)i[5].setComponents(c,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),Ln.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let e=A.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ln.copy(e.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(Ln)}intersectsSprite(A){Ln.center.set(0,0,0);let e=Xu.distanceTo(A.center);return Ln.radius=.7071067811865476+e,Ln.applyMatrix4(A.matrixWorld),this.intersectsSphere(Ln)}intersectsSphere(A){let e=this.planes,t=A.center,i=-A.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<i)return!1;return!0}intersectsBox(A){let e=this.planes;for(let t=0;t<6;t++){let i=e[t];if(ds.x=i.normal.x>0?A.max.x:A.min.x,ds.y=i.normal.y>0?A.max.y:A.min.y,ds.z=i.normal.z>0?A.max.z:A.min.z,i.distanceToPoint(ds)<0)return!1}return!0}containsPoint(A){let e=this.planes;for(let t=0;t<6;t++)if(e[t].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ii=class extends Ze{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new DA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},Fs=new R,Ls=new R,Ml=new QA,rr=new yn,fs=new je,xo=new R,_l=new R,Vn=class extends ve{constructor(A=new Ie,e=new Ii){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[0];for(let i=1,r=e.count;i<r;i++)Fs.fromBufferAttribute(e,i-1),Ls.fromBufferAttribute(e,i),t[i]=t[i-1],t[i]+=Fs.distanceTo(Ls);A.setAttribute("lineDistance",new Re(t,1))}else SA("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(A,e){let t=this.geometry,i=this.matrixWorld,r=A.params.Line.threshold,s=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere),fs.applyMatrix4(i),fs.radius+=r,A.ray.intersectsSphere(fs)===!1)return;Ml.copy(i).invert(),rr.copy(A.ray).applyMatrix4(Ml);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,o=this.isLineSegments?2:1,l=t.index,u=t.attributes.position;if(l!==null){let f=Math.max(0,s.start),m=Math.min(l.count,s.start+s.count);for(let w=f,p=m-1;w<p;w+=o){let d=l.getX(w),M=l.getX(w+1),E=ps(this,A,rr,c,d,M,w);E&&e.push(E)}if(this.isLineLoop){let w=l.getX(m-1),p=l.getX(f),d=ps(this,A,rr,c,w,p,m-1);d&&e.push(d)}}else{let f=Math.max(0,s.start),m=Math.min(u.count,s.start+s.count);for(let w=f,p=m-1;w<p;w+=o){let d=ps(this,A,rr,c,w,w+1,w);d&&e.push(d)}if(this.isLineLoop){let w=ps(this,A,rr,c,m-1,f,m-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ps(n,A,e,t,i,r,s){let a=n.geometry.attributes.position;if(Fs.fromBufferAttribute(a,i),Ls.fromBufferAttribute(a,r),e.distanceSqToSegment(Fs,Ls,xo,_l)>t)return;xo.applyMatrix4(n.matrixWorld);let o=A.ray.origin.distanceTo(xo);if(!(o<A.near||o>A.far))return{distance:o,point:_l.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var yl=new R,El=new R,gr=class extends Vn{constructor(A,e){super(A,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[];for(let i=0,r=e.count;i<r;i+=2)yl.fromBufferAttribute(e,i),El.fromBufferAttribute(e,i+1),t[i]=i===0?0:t[i-1],t[i+1]=t[i]+yl.distanceTo(El);A.setAttribute("lineDistance",new Re(t,1))}else SA("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},mr=class extends Vn{constructor(A,e){super(A,e),this.isLineLoop=!0,this.type="LineLoop"}},Fi=class extends Ze{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new DA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Bl=new QA,Co=new yn,gs=new je,ms=new R,xr=class extends ve{constructor(A=new Ie,e=new Fi){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}raycast(A,e){let t=this.geometry,i=this.matrixWorld,r=A.params.Points.threshold,s=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere),gs.applyMatrix4(i),gs.radius+=r,A.ray.intersectsSphere(gs)===!1)return;Bl.copy(i).invert(),Co.copy(A.ray).applyMatrix4(Bl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,o=t.index,h=t.attributes.position;if(o!==null){let u=Math.max(0,s.start),f=Math.min(o.count,s.start+s.count);for(let m=u,w=f;m<w;m++){let p=o.getX(m);ms.fromBufferAttribute(h,p),Cl(ms,p,c,i,A,e,this)}}else{let u=Math.max(0,s.start),f=Math.min(h.count,s.start+s.count);for(let m=u,w=f;m<w;m++)ms.fromBufferAttribute(h,m),Cl(ms,m,c,i,A,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cl(n,A,e,t,i,r,s){let a=Co.distanceSqToPoint(n);if(a<e){let c=new R;Co.closestPointToPoint(n,c),c.applyMatrix4(t);let o=i.ray.origin.distanceTo(c);if(o<i.near||o>i.far)return;r.push({distance:o,distanceToRay:Math.sqrt(a),point:c,index:A,face:null,faceIndex:null,barycoord:null,object:s})}}var br=class extends De{constructor(A=[],e=Bn,t,i,r,s,a,c,o,l){super(A,e,t,i,r,s,a,c,o,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},Li=class extends De{constructor(A,e,t,i,r,s,a,c,o){super(A,e,t,i,r,s,a,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var tn=class extends De{constructor(A,e,t=Et,i,r,s,a=Ce,c=Ce,o,l=Rt,h=1){if(l!==Rt&&l!==Cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:A,height:e,depth:h};super(u,i,r,s,a,c,l,t,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.source=new _i(Object.assign({},A.image)),this.compareFunction=A.compareFunction,this}toJSON(A){let e=super.toJSON(A);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Us=class extends tn{constructor(A,e=Et,t=Bn,i,r,s=Ce,a=Ce,c,o=Rt){let l={width:A,height:A,depth:1},h=[l,l,l,l,l,l];super(A,A,e,t,i,r,s,a,c,o),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(A){this.image=A}},vr=class extends De{constructor(A=null){super(),this.sourceTexture=A,this.isExternalTexture=!0}copy(A){return super.copy(A),this.sourceTexture=A.sourceTexture,this}},Mt=class n extends Ie{constructor(A=1,e=1,t=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:e,depth:t,widthSegments:i,heightSegments:r,depthSegments:s};let a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let c=[],o=[],l=[],h=[],u=0,f=0;m("z","y","x",-1,-1,t,e,A,s,r,0),m("z","y","x",1,-1,t,e,-A,s,r,1),m("x","z","y",1,1,A,t,e,i,s,2),m("x","z","y",1,-1,A,t,-e,i,s,3),m("x","y","z",1,-1,A,e,t,i,r,4),m("x","y","z",-1,-1,A,e,-t,i,r,5),this.setIndex(c),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(h,2));function m(w,p,d,M,E,b,y,_,S,x,C){let P=b/S,T=y/x,F=b/2,z=y/2,q=_/2,N=S+1,W=x+1,H=0,$=0,tA=new R;for(let iA=0;iA<W;iA++){let uA=iA*T-z;for(let mA=0;mA<N;mA++){let XA=mA*P-F;tA[w]=XA*M,tA[p]=uA*E,tA[d]=q,o.push(tA.x,tA.y,tA.z),tA[w]=0,tA[p]=0,tA[d]=_>0?1:-1,l.push(tA.x,tA.y,tA.z),h.push(mA/S),h.push(1-iA/x),H+=1}}for(let iA=0;iA<x;iA++)for(let uA=0;uA<S;uA++){let mA=u+uA+N*iA,XA=u+uA+N*(iA+1),se=u+(uA+1)+N*(iA+1),jA=u+(uA+1)+N*iA;c.push(mA,XA,jA),c.push(XA,se,jA),$+=6}a.addGroup(f,$,C),f+=$,u+=H}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};var wr=class n extends Ie{constructor(A=1,e=1,t=1,i=32,r=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:c};let o=this;i=Math.floor(i),r=Math.floor(r);let l=[],h=[],u=[],f=[],m=0,w=[],p=t/2,d=0;M(),s===!1&&(A>0&&E(!0),e>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(f,2));function M(){let b=new R,y=new R,_=0,S=(e-A)/t;for(let x=0;x<=r;x++){let C=[],P=x/r,T=P*(e-A)+A;for(let F=0;F<=i;F++){let z=F/i,q=z*c+a,N=Math.sin(q),W=Math.cos(q);y.x=T*N,y.y=-P*t+p,y.z=T*W,h.push(y.x,y.y,y.z),b.set(N,S,W).normalize(),u.push(b.x,b.y,b.z),f.push(z,1-P),C.push(m++)}w.push(C)}for(let x=0;x<i;x++)for(let C=0;C<r;C++){let P=w[C][x],T=w[C+1][x],F=w[C+1][x+1],z=w[C][x+1];(A>0||C!==0)&&(l.push(P,T,z),_+=3),(e>0||C!==r-1)&&(l.push(T,F,z),_+=3)}o.addGroup(d,_,0),d+=_}function E(b){let y=m,_=new kA,S=new R,x=0,C=b===!0?A:e,P=b===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,p*P,0),u.push(0,P,0),f.push(.5,.5),m++;let T=m;for(let F=0;F<=i;F++){let q=F/i*c+a,N=Math.cos(q),W=Math.sin(q);S.x=C*W,S.y=p*P,S.z=C*N,h.push(S.x,S.y,S.z),u.push(0,P,0),_.x=N*.5+.5,_.y=W*.5*P+.5,f.push(_.x,_.y),m++}for(let F=0;F<i;F++){let z=y+F,q=T+F;b===!0?l.push(q,q+1,z):l.push(q+1,q,z),x+=3}o.addGroup(d,x,b===!0?1:2),d+=x}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}};var nn=class n extends Ie{constructor(A=1,e=1,t=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:e,widthSegments:t,heightSegments:i};let r=A/2,s=e/2,a=Math.floor(t),c=Math.floor(i),o=a+1,l=c+1,h=A/a,u=e/c,f=[],m=[],w=[],p=[];for(let d=0;d<l;d++){let M=d*u-s;for(let E=0;E<o;E++){let b=E*h-r;m.push(b,-M,0),w.push(0,0,1),p.push(E/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<a;M++){let E=M+o*d,b=M+o*(d+1),y=M+1+o*(d+1),_=M+1+o*d;f.push(E,b,_),f.push(b,y,_)}this.setIndex(f),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(w,3)),this.setAttribute("uv",new Re(p,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.widthSegments,A.heightSegments)}};function qn(n){let A={};for(let e in n){A[e]={};for(let t in n[e]){let i=n[e][t];if(Sl(i))i.isRenderTargetTexture?(SA("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[e][t]=null):A[e][t]=i.clone();else if(Array.isArray(i))if(Sl(i[0])){let r=[];for(let s=0,a=i.length;s<a;s++)r[s]=i[s].clone();A[e][t]=r}else A[e][t]=i.slice();else A[e][t]=i}}return A}function He(n){let A={};for(let e=0;e<n.length;e++){let t=qn(n[e]);for(let i in t)A[i]=t[i]}return A}function Sl(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $u(n){let A=[];for(let e=0;e<n.length;e++)A.push(n[e].clone());return A}function nc(n){let A=n.getRenderTarget();return A===null?n.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:KA.workingColorSpace}var Mh={clone:qn,merge:He},Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends Ze{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=qn(A.uniforms),this.uniformsGroups=$u(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this.defaultAttributeValues=Object.assign({},A.defaultAttributeValues),this.index0AttributeName=A.index0AttributeName,this.uniformsNeedUpdate=A.uniformsNeedUpdate,this}toJSON(A){let e=super.toJSON(A);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(A).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let t={};for(let i in this.extensions)this.extensions[i]===!0&&(t[i]=!0);return Object.keys(t).length>0&&(e.extensions=t),e}fromJSON(A,e){if(super.fromJSON(A,e),A.uniforms!==void 0)for(let t in A.uniforms){let i=A.uniforms[t];switch(this.uniforms[t]={},i.type){case"t":this.uniforms[t].value=e[i.value]||null;break;case"c":this.uniforms[t].value=new DA().setHex(i.value);break;case"v2":this.uniforms[t].value=new kA().fromArray(i.value);break;case"v3":this.uniforms[t].value=new R().fromArray(i.value);break;case"v4":this.uniforms[t].value=new le().fromArray(i.value);break;case"m3":this.uniforms[t].value=new zA().fromArray(i.value);break;case"m4":this.uniforms[t].value=new QA().fromArray(i.value);break;default:this.uniforms[t].value=i.value}}if(A.defines!==void 0&&(this.defines=A.defines),A.vertexShader!==void 0&&(this.vertexShader=A.vertexShader),A.fragmentShader!==void 0&&(this.fragmentShader=A.fragmentShader),A.glslVersion!==void 0&&(this.glslVersion=A.glslVersion),A.extensions!==void 0)for(let t in A.extensions)this.extensions[t]=A.extensions[t];return A.lights!==void 0&&(this.lights=A.lights),A.clipping!==void 0&&(this.clipping=A.clipping),this}},Ns=class extends Ye{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ne=class extends Ze{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new DA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new DA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new kA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},Xe=class extends Ne{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kA(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new DA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new DA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new DA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessRange=[...A.iridescenceThicknessRange],this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}};var Qs=class extends Ze{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},Os=class extends Ze{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function xs(n,A){return!n||n.constructor===A?n:typeof A.BYTES_PER_ELEMENT=="number"?new A(n):Array.prototype.slice.call(n)}function td(n){function A(i,r){return n[i]-n[r]}let e=n.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort(A),t}function Pl(n,A,e){let t=n.length,i=new n.constructor(t);for(let r=0,s=0;s!==t;++r){let a=e[r]*A;for(let c=0;c!==A;++c)i[s++]=n[a+c]}return i}function nd(n,A,e,t){let i=1,r=n[0];for(;r!==void 0&&r[t]===void 0;)r=n[i++];if(r===void 0)return;let s=r[t];if(s!==void 0)if(Array.isArray(s))do s=r[t],s!==void 0&&(A.push(r.time),e.push(...s)),r=n[i++];while(r!==void 0);else if(s.toArray!==void 0)do s=r[t],s!==void 0&&(A.push(r.time),s.toArray(e,e.length)),r=n[i++];while(r!==void 0);else do s=r[t],s!==void 0&&(A.push(r.time),e.push(s)),r=n[i++];while(r!==void 0)}var Ft=class{constructor(A,e,t,i){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(t),this.sampleValues=e,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(A){let e=this.parameterPositions,t=this._cachedIndex,i=e[t],r=e[t-1];t:{A:{let s;e:{n:if(!(A<i)){for(let a=t+2;;){if(i===void 0){if(A<r)break n;return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===a)break;if(r=i,i=e[++t],A<i)break A}s=e.length;break e}if(!(A>=r)){let a=e[1];A<a&&(t=2,r=a);for(let c=t-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===c)break;if(i=r,r=e[--t-1],A>=r)break A}s=t,t=0;break e}break t}for(;t<s;){let a=t+s>>>1;A<e[a]?s=a:t=a+1}if(i=e[t],r=e[t-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,r,i)}return this.interpolate_(t,r,A,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let e=this.resultBuffer,t=this.sampleValues,i=this.valueSize,r=A*i;for(let s=0;s!==i;++s)e[s]=t[r+s];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ks=class extends Ft{constructor(A,e,t,i){super(A,e,t,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_o,endingEnd:_o}}intervalChanged_(A,e,t){let i=this.parameterPositions,r=A-2,s=A+1,a=i[r],c=i[s];if(a===void 0)switch(this.getSettings_().endingStart){case yo:r=A,a=2*e-t;break;case Eo:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=A,a=t}if(c===void 0)switch(this.getSettings_().endingEnd){case yo:s=A,c=2*t-e;break;case Eo:s=1,c=t+i[1]-i[0];break;default:s=A-1,c=e}let o=(t-e)*.5,l=this.valueSize;this._weightPrev=o/(e-a),this._weightNext=o/(c-t),this._offsetPrev=r*l,this._offsetNext=s*l}interpolate_(A,e,t,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=A*a,o=c-a,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(t-e)/(i-e),w=m*m,p=w*m,d=-u*p+2*u*w-u*m,M=(1+u)*p+(-1.5-2*u)*w+(-.5+u)*m+1,E=(-1-f)*p+(1.5+f)*w+.5*m,b=f*p-f*w;for(let y=0;y!==a;++y)r[y]=d*s[l+y]+M*s[o+y]+E*s[c+y]+b*s[h+y];return r}},Gs=class extends Ft{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A,e,t,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=A*a,o=c-a,l=(t-e)/(i-e),h=1-l;for(let u=0;u!==a;++u)r[u]=s[o+u]*h+s[c+u]*l;return r}},zs=class extends Ft{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A){return this.copySampleValue_(A-1)}},Hs=class extends Ft{interpolate_(A,e,t,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=A*a,o=c-a,l=this.inTangents,h=this.outTangents;if(!l||!h){let m=(t-e)/(i-e),w=1-m;for(let p=0;p!==a;++p)r[p]=s[o+p]*w+s[c+p]*m;return r}let u=a*2,f=A-1;for(let m=0;m!==a;++m){let w=s[o+m],p=s[c+m],d=f*u+m*2,M=h[d],E=h[d+1],b=A*u+m*2,y=l[b],_=l[b+1],S=(t-e)/(i-e),x,C,P,T,F;for(let z=0;z<8;z++){x=S*S,C=x*S,P=1-S,T=P*P,F=T*P;let N=F*e+3*T*S*M+3*P*x*y+C*i-t;if(Math.abs(N)<1e-10)break;let W=3*T*(M-e)+6*P*S*(y-M)+3*x*(i-y);if(Math.abs(W)<1e-10)break;S=S-N/W,S=Math.max(0,Math.min(1,S))}r[m]=F*w+3*T*S*E+3*P*x*_+C*p}return r}},$e=class{constructor(A,e,t,i){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=xs(e,this.TimeBufferType),this.values=xs(t,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(A){let e=A.constructor,t;if(e.toJSON!==this.toJSON)t=e.toJSON(A);else{t={name:A.name,times:xs(A.times,Array),values:xs(A.values,Array)};let i=A.getInterpolation();i!==A.DefaultInterpolation&&(t.interpolation=i)}return t.type=A.ValueTypeName,t}InterpolantFactoryMethodDiscrete(A){return new zs(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new Gs(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new ks(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodBezier(A){let e=new Hs(this.times,this.values,this.getValueSize(),A);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(A){let e;switch(A){case kn:e=this.InterpolantFactoryMethodDiscrete;break;case Gn:e=this.InterpolantFactoryMethodLinear;break;case ws:e=this.InterpolantFactoryMethodSmooth;break;case Mo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return SA("KeyframeTrack:",t),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kn;case this.InterpolantFactoryMethodLinear:return Gn;case this.InterpolantFactoryMethodSmooth:return ws;case this.InterpolantFactoryMethodBezier:return Mo}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let e=this.times;for(let t=0,i=e.length;t!==i;++t)e[t]+=A}return this}scale(A){if(A!==1){let e=this.times;for(let t=0,i=e.length;t!==i;++t)e[t]*=A}return this}trim(A,e){let t=this.times,i=t.length,r=0,s=i-1;for(;r!==i&&t[r]<A;)++r;for(;s!==-1&&t[s]>e;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let a=this.getValueSize();this.times=t.slice(r,s),this.values=this.values.slice(r*a,s*a)}return this}validate(){let A=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(NA("KeyframeTrack: Invalid value size in track.",this),A=!1);let t=this.times,i=this.values,r=t.length;r===0&&(NA("KeyframeTrack: Track is empty.",this),A=!1);let s=null;for(let a=0;a!==r;a++){let c=t[a];if(typeof c=="number"&&isNaN(c)){NA("KeyframeTrack: Time is not a valid number.",this,a,c),A=!1;break}if(s!==null&&s>c){NA("KeyframeTrack: Out of order keys.",this,a,c,s),A=!1;break}s=c}if(i!==void 0&&pu(i))for(let a=0,c=i.length;a!==c;++a){let o=i[a];if(isNaN(o)){NA("KeyframeTrack: Value is not a valid number.",this,a,o),A=!1;break}}return A}optimize(){let A=this.times.slice(),e=this.values.slice(),t=this.getValueSize(),i=this.getInterpolation()===ws,r=A.length-1,s=1;for(let a=1;a<r;++a){let c=!1,o=A[a],l=A[a+1];if(o!==l&&(a!==1||o!==A[0]))if(i)c=!0;else{let h=a*t,u=h-t,f=h+t;for(let m=0;m!==t;++m){let w=e[h+m];if(w!==e[u+m]||w!==e[f+m]){c=!0;break}}}if(c){if(a!==s){A[s]=A[a];let h=a*t,u=s*t;for(let f=0;f!==t;++f)e[u+f]=e[h+f]}++s}}if(r>0){A[s]=A[r];for(let a=r*t,c=s*t,o=0;o!==t;++o)e[c+o]=e[a+o];++s}return s!==A.length?(this.times=A.slice(0,s),this.values=e.slice(0,s*t)):(this.times=A,this.values=e),this}clone(){let A=this.times.slice(),e=this.values.slice(),t=this.constructor,i=new t(this.name,A,e);return i.createInterpolant=this.createInterpolant,i}};$e.prototype.ValueTypeName="";$e.prototype.TimeBufferType=Float32Array;$e.prototype.ValueBufferType=Float32Array;$e.prototype.DefaultInterpolation=Gn;var rn=class extends $e{constructor(A,e,t){super(A,e,t)}};rn.prototype.ValueTypeName="bool";rn.prototype.ValueBufferType=Array;rn.prototype.DefaultInterpolation=kn;rn.prototype.InterpolantFactoryMethodLinear=void 0;rn.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends $e{constructor(A,e,t,i){super(A,e,t,i)}};Mr.prototype.ValueTypeName="color";var sn=class extends $e{constructor(A,e,t,i){super(A,e,t,i)}};sn.prototype.ValueTypeName="number";var Vs=class extends Ft{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A,e,t,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=(t-e)/(i-e),o=A*a;for(let l=o+a;o!==l;o+=4)Ge.slerpFlat(r,0,s,o-a,s,o,c);return r}},Lt=class extends $e{constructor(A,e,t,i){super(A,e,t,i)}InterpolantFactoryMethodLinear(A){return new Vs(this.times,this.values,this.getValueSize(),A)}};Lt.prototype.ValueTypeName="quaternion";Lt.prototype.InterpolantFactoryMethodSmooth=void 0;var an=class extends $e{constructor(A,e,t){super(A,e,t)}};an.prototype.ValueTypeName="string";an.prototype.ValueBufferType=Array;an.prototype.DefaultInterpolation=kn;an.prototype.InterpolantFactoryMethodLinear=void 0;an.prototype.InterpolantFactoryMethodSmooth=void 0;var on=class extends $e{constructor(A,e,t,i){super(A,e,t,i)}};on.prototype.ValueTypeName="vector";var Ui=class{constructor(A="",e=-1,t=[],i=oh){this.name=A,this.tracks=t,this.duration=e,this.blendMode=i,this.uuid=bt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(A){let e=[],t=A.tracks,i=1/(A.fps||1);for(let s=0,a=t.length;s!==a;++s)e.push(rd(t[s]).scale(i));let r=new this(A.name,A.duration,e,A.blendMode);return r.uuid=A.uuid,r.userData=JSON.parse(A.userData||"{}"),r}static toJSON(A){let e=[],t=A.tracks,i={name:A.name,duration:A.duration,tracks:e,uuid:A.uuid,blendMode:A.blendMode,userData:JSON.stringify(A.userData)};for(let r=0,s=t.length;r!==s;++r)e.push($e.toJSON(t[r]));return i}static CreateFromMorphTargetSequence(A,e,t,i){let r=e.length,s=[];for(let a=0;a<r;a++){let c=[],o=[];c.push((a+r-1)%r,a,(a+1)%r),o.push(0,1,0);let l=td(c);c=Pl(c,1,l),o=Pl(o,1,l),!i&&c[0]===0&&(c.push(r),o.push(o[0])),s.push(new sn(".morphTargetInfluences["+e[a].name+"]",c,o).scale(1/t))}return new this(A,-1,s)}static findByName(A,e){let t=A;if(!Array.isArray(A)){let i=A;t=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<t.length;i++)if(t[i].name===e)return t[i];return null}static CreateClipsFromMorphTargetSequences(A,e,t){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=A.length;a<c;a++){let o=A[a],l=o.name.match(r);if(l&&l.length>1){let h=l[1],u=i[h];u||(i[h]=u=[]),u.push(o)}}let s=[];for(let a in i)s.push(this.CreateFromMorphTargetSequence(a,i[a],e,t));return s}resetDuration(){let A=this.tracks,e=0;for(let t=0,i=A.length;t!==i;++t){let r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let e=0;e<this.tracks.length;e++)A=A&&this.tracks[e].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let t=0;t<this.tracks.length;t++)A.push(this.tracks[t].clone());let e=new this.constructor(this.name,this.duration,A,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function id(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return sn;case"vector":case"vector2":case"vector3":case"vector4":return on;case"color":return Mr;case"quaternion":return Lt;case"bool":case"boolean":return rn;case"string":return an}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function rd(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=id(n.type);if(n.times===void 0){let e=[],t=[];nd(n.keys,e,t,"value"),n.times=e,n.values=t}return A.parse!==void 0?A.parse(n):new A(n.name,n.times,n.values,n.interpolation)}var Tt={enabled:!1,files:{},add:function(n,A){this.enabled!==!1&&(Tl(n)||(this.files[n]=A))},get:function(n){if(this.enabled!==!1&&!Tl(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Tl(n){try{let A=n.slice(n.indexOf(":")+1);return new URL(A).protocol==="blob:"}catch{return!1}}var Ws=class{constructor(A,e,t){let i=this,r=!1,s=0,a=0,c,o=[];this.onStart=void 0,this.onLoad=A,this.onProgress=e,this.onError=t,this._abortController=null,this.itemStart=function(l){a++,r===!1&&i.onStart!==void 0&&i.onStart(l,s,a),r=!0},this.itemEnd=function(l){s++,i.onProgress!==void 0&&i.onProgress(l,s,a),s===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return o.push(l,h),this},this.removeHandler=function(l){let h=o.indexOf(l);return h!==-1&&o.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=o.length;h<u;h+=2){let f=o[h],m=o[h+1];if(f.global&&(f.lastIndex=0),f.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_h=new Ws,Ut=class{constructor(A){this.manager=A!==void 0?A:_h,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(A,e){let t=this;return new Promise(function(i,r){t.load(A,i,e,r)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}abort(){return this}};Ut.DEFAULT_MATERIAL_NAME="__DEFAULT";var $t={},So=class extends Error{constructor(A,e){super(A),this.response=e}},Ni=class extends Ut{constructor(A){super(A),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(A,e,t,i){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let r=Tt.get(`file:${A}`);if(r!==void 0){this.manager.itemStart(A),setTimeout(()=>{e&&e(r),this.manager.itemEnd(A)},0);return}if($t[A]!==void 0){$t[A].push({onLoad:e,onProgress:t,onError:i});return}$t[A]=[],$t[A].push({onLoad:e,onProgress:t,onError:i});let s=new Request(A,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(s).then(o=>{if(o.status===200||o.status===0){if(o.status===0&&SA("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let l=$t[A],h=o.body.getReader(),u=o.headers.get("X-File-Size")||o.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0,w=0,p=new ReadableStream({start(d){M();function M(){h.read().then(({done:E,value:b})=>{if(E)d.close();else{w+=b.byteLength;let y=new ProgressEvent("progress",{lengthComputable:m,loaded:w,total:f});for(let _=0,S=l.length;_<S;_++){let x=l[_];x.onProgress&&x.onProgress(y)}d.enqueue(b),M()}},E=>{d.error(E)})}}});return new Response(p)}else throw new So(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)}).then(o=>{switch(c){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then(l=>new DOMParser().parseFromString(l,a));case"json":return o.json();default:if(a==="")return o.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return o.arrayBuffer().then(m=>f.decode(m))}}}).then(o=>{Tt.add(`file:${A}`,o);let l=$t[A];delete $t[A];for(let h=0,u=l.length;h<u;h++){let f=l[h];f.onLoad&&f.onLoad(o)}}).catch(o=>{let l=$t[A];if(l===void 0)throw this.manager.itemError(A),o;delete $t[A];for(let h=0,u=l.length;h<u;h++){let f=l[h];f.onError&&f.onError(o)}this.manager.itemError(A)}).finally(()=>{this.manager.itemEnd(A)}),this.manager.itemStart(A)}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pi=new WeakMap,Ys=class extends Ut{constructor(A){super(A)}load(A,e,t,i){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let r=this,s=Tt.get(`image:${A}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(A),setTimeout(function(){e&&e(s),r.manager.itemEnd(A)},0);else{let h=pi.get(s);h===void 0&&(h=[],pi.set(s,h)),h.push({onLoad:e,onError:i})}return s}let a=wi("img");function c(){l(),e&&e(this);let h=pi.get(this)||[];for(let u=0;u<h.length;u++){let f=h[u];f.onLoad&&f.onLoad(this)}pi.delete(this),r.manager.itemEnd(A)}function o(h){l(),i&&i(h),Tt.remove(`image:${A}`);let u=pi.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(h)}pi.delete(this),r.manager.itemError(A),r.manager.itemEnd(A)}function l(){a.removeEventListener("load",c,!1),a.removeEventListener("error",o,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",o,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Tt.add(`image:${A}`,a),r.manager.itemStart(A),a.src=A,a}};var _r=class extends Ut{constructor(A){super(A)}load(A,e,t,i){let r=new De,s=new Ys(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(A,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},t,i),r}},Wn=class extends ve{constructor(A,e=1){super(),this.isLight=!0,this.type="Light",this.color=new DA(A),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(A,e){return super.copy(A,e),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let e=super.toJSON(A);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},yr=class extends Wn{constructor(A,e,t){super(A,t),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new DA(e)}copy(A,e){return super.copy(A,e),this.groundColor.copy(A.groundColor),this}toJSON(A){let e=super.toJSON(A);return e.object.groundColor=this.groundColor.getHex(),e}},bo=new QA,Rl=new R,Dl=new R,Er=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kA(512,512),this.mapType=At,this.map=null,this.mapPass=null,this.matrix=new QA,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new kA(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let e=this.camera,t=this.matrix;Rl.setFromMatrixPosition(A.matrixWorld),e.position.copy(Rl),Dl.setFromMatrixPosition(A.target.matrixWorld),e.lookAt(Dl),e.updateMatrixWorld(),bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bo,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===vi||e.reversedDepth?t.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(bo)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.autoUpdate=A.autoUpdate,this.needsUpdate=A.needsUpdate,this.normalBias=A.normalBias,this.blurSamples=A.blurSamples,this.mapSize.copy(A.mapSize),this.biasNode=A.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},bs=new R,vs=new Ge,St=new R,Br=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new QA,this.projectionMatrix=new QA,this.projectionMatrixInverse=new QA,this.coordinateSystem=xt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(A,e){return super.copy(A,e),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorld.decompose(bs,vs,St),St.x===1&&St.y===1&&St.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bs,vs,St.set(1,1,1)).invert()}updateWorldMatrix(A,e,t=!1){super.updateWorldMatrix(A,e,t),this.matrixWorld.decompose(bs,vs,St),St.x===1&&St.y===1&&St.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bs,vs,St.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wn=new R,Il=new kA,Fl=new kA,Te=class extends Br{constructor(A=50,e=1,t=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=t,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let e=.5*this.getFilmHeight()/A;this.fov=zn*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return zn*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,e,t){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wn.x,wn.y).multiplyScalar(-A/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wn.x,wn.y).multiplyScalar(-A/wn.z)}getViewSize(A,e){return this.getViewBounds(A,Il,Fl),e.subVectors(Fl,Il)}setViewOffset(A,e,t,i,r,s){this.aspect=A/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,e=A*Math.tan(sr*.5*this.fov)/this.zoom,t=2*e,i=this.aspect*t,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,o=s.fullHeight;r+=s.offsetX*i/c,e-=s.offsetY*t/o,i*=s.width/c,t*=s.height/o}let a=this.filmOffset;a!==0&&(r+=A*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-t,A,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Po=class extends Er{constructor(){super(new Te(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(A){let e=this.camera,t=zn*2*A.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=A.distance||e.far;(t!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=t,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this}},Cr=class extends Wn{constructor(A,e,t=0,i=Math.PI/3,r=0,s=2){super(A,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=t,this.angle=i,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new Po}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.map=A.map,this.shadow=A.shadow.clone(),this}toJSON(A){let e=super.toJSON(A);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(A).uuid),e.object.shadow=this.shadow.toJSON(),e}},To=class extends Er{constructor(){super(new Te(90,1,.5,500)),this.isPointLightShadow=!0}},Sr=class extends Wn{constructor(A,e,t=0,i=2){super(A,e),this.isPointLight=!0,this.type="PointLight",this.distance=t,this.decay=i,this.shadow=new To}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}toJSON(A){let e=super.toJSON(A);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},En=class extends Br{constructor(A=-1,e=1,t=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=e,this.top=t,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,e,t,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=t-A,s=t+A,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,s=r+o*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ro=class extends Er{constructor(){super(new En(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cn=class extends Wn{constructor(A,e){super(A,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new Ro}dispose(){super.dispose(),this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}toJSON(A){let e=super.toJSON(A);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ln=class{static extractUrlBase(A){let e=A.lastIndexOf("/");return e===-1?"./":A.slice(0,e+1)}static resolveURL(A,e){return typeof A!="string"||A===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(A)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(A)||/^data:.*,.*$/i.test(A)||/^blob:.*$/i.test(A)?A:e+A)}},Pr=class extends Ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(A){return super.copy(A),this.instanceCount=A.instanceCount,this}toJSON(){let A=super.toJSON();return A.instanceCount=this.instanceCount,A.isInstancedBufferGeometry=!0,A}};var vo=new WeakMap,Tr=class extends Ut{constructor(A){super(A),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&SA("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&SA("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(A){return this.options=A,this}load(A,e,t,i){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let r=this,s=Tt.get(`image-bitmap:${A}`);if(s!==void 0){if(r.manager.itemStart(A),s.then){s.then(o=>{vo.has(s)===!0?(i&&i(vo.get(s)),r.manager.itemError(A),r.manager.itemEnd(A)):(e&&e(o),r.manager.itemEnd(A))});return}setTimeout(function(){e&&e(s),r.manager.itemEnd(A)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(A,a).then(function(o){return o.blob()}).then(function(o){return createImageBitmap(o,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(o){Tt.add(`image-bitmap:${A}`,o),e&&e(o),r.manager.itemEnd(A)}).catch(function(o){i&&i(o),vo.set(c,o),Tt.remove(`image-bitmap:${A}`),r.manager.itemError(A),r.manager.itemEnd(A)});Tt.add(`image-bitmap:${A}`,c),r.manager.itemStart(A)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var gi=-90,mi=1,Js=class extends ve{constructor(A,e,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Te(gi,mi,A,e);i.layers=this.layers,this.add(i);let r=new Te(gi,mi,A,e);r.layers=this.layers,this.add(r);let s=new Te(gi,mi,A,e);s.layers=this.layers,this.add(s);let a=new Te(gi,mi,A,e);a.layers=this.layers,this.add(a);let c=new Te(gi,mi,A,e);c.layers=this.layers,this.add(c);let o=new Te(gi,mi,A,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let A=this.coordinateSystem,e=this.children.concat(),[t,i,r,s,a,c]=e;for(let o of e)this.remove(o);if(A===xt)t.up.set(0,1,0),t.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(A===vi)t.up.set(0,-1,0),t.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let o of e)this.add(o),o.updateMatrixWorld()}update(A,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:i}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[r,s,a,c,o,l]=this.children,h=A.getRenderTarget(),u=A.getActiveCubeFace(),f=A.getActiveMipmapLevel(),m=A.xr.enabled;A.xr.enabled=!1;let w=t.texture.generateMipmaps;t.texture.generateMipmaps=!1;let p=!1;A.isWebGLRenderer===!0?p=A.state.buffers.depth.getReversed():p=A.reversedDepthBuffer,A.setRenderTarget(t,0,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(e,r),A.setRenderTarget(t,1,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(e,s),A.setRenderTarget(t,2,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(e,a),A.setRenderTarget(t,3,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(e,c),A.setRenderTarget(t,4,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(e,o),t.texture.generateMipmaps=w,A.setRenderTarget(t,5,i),p&&A.autoClear===!1&&A.clearDepth(),A.render(e,l),A.setRenderTarget(h,u,f),A.xr.enabled=m,t.texture.needsPMREMUpdate=!0}},qs=class extends Te{constructor(A=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=A}};var ic="\\[\\]\\.:\\/",sd=new RegExp("["+ic+"]","g"),rc="[^"+ic+"]",ad="[^"+ic.replace("\\.","")+"]",od=/((?:WC+[\/:])*)/.source.replace("WC",rc),cd=/(WCOD+)?/.source.replace("WCOD",ad),ld=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),hd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),ud=new RegExp("^"+od+cd+ld+hd+"$"),dd=["material","materials","bones","map"],Do=class{constructor(A,e,t){let i=t||ce.parseTrackName(e);this._targetGroup=A,this._bindings=A.subscribe_(e,i)}getValue(A,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(A,e)}setValue(A,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(A,e)}bind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].bind()}unbind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].unbind()}},ce=class n{constructor(A,e,t){this.path=e,this.parsedPath=t||n.parseTrackName(e),this.node=n.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,e,t){return A&&A.isAnimationObjectGroup?new n.Composite(A,e,t):new n(A,e,t)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(sd,"")}static parseTrackName(A){let e=ud.exec(A);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+A);let t={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=t.nodeName&&t.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=t.nodeName.substring(i+1);dd.indexOf(r)!==-1&&(t.nodeName=t.nodeName.substring(0,i),t.objectName=r)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+A);return t}static findNode(A,e){if(e===void 0||e===""||e==="."||e===-1||e===A.name||e===A.uuid)return A;if(A.skeleton){let t=A.skeleton.getBoneByName(e);if(t!==void 0)return t}if(A.children){let t=function(r){for(let s=0;s<r.length;s++){let a=r[s];if(a.name===e||a.uuid===e)return a;let c=t(a.children);if(c)return c}return null},i=t(A.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,e){A[e]=this.targetObject[this.propertyName]}_getValue_array(A,e){let t=this.resolvedProperty;for(let i=0,r=t.length;i!==r;++i)A[e++]=t[i]}_getValue_arrayElement(A,e){A[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,e){this.resolvedProperty.toArray(A,e)}_setValue_direct(A,e){this.targetObject[this.propertyName]=A[e]}_setValue_direct_setNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,e){let t=this.resolvedProperty;for(let i=0,r=t.length;i!==r;++i)t[i]=A[e++]}_setValue_array_setNeedsUpdate(A,e){let t=this.resolvedProperty;for(let i=0,r=t.length;i!==r;++i)t[i]=A[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,e){let t=this.resolvedProperty;for(let i=0,r=t.length;i!==r;++i)t[i]=A[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,e){this.resolvedProperty[this.propertyIndex]=A[e]}_setValue_arrayElement_setNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,e){this.resolvedProperty.fromArray(A,e)}_setValue_fromArray_setNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,e){this.bind(),this.getValue(A,e)}_setValue_unbound(A,e){this.bind(),this.setValue(A,e)}bind(){let A=this.node,e=this.parsedPath,t=e.objectName,i=e.propertyName,r=e.propertyIndex;if(A||(A=n.findNode(this.rootNode,e.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){SA("PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let o=e.objectIndex;switch(t){case"materials":if(!A.material){NA("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){NA("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){NA("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let l=0;l<A.length;l++)if(A[l].name===o){o=l;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){NA("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){NA("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[t]===void 0){NA("PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[t]}if(o!==void 0){if(A[o]===void 0){NA("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[o]}}let s=A[i];if(s===void 0){let o=e.nodeName;NA("PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",A);return}let a=this.Versioning.None;this.targetObject=A,A.isMaterial===!0?a=this.Versioning.NeedsUpdate:A.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!A.geometry){NA("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){NA("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[r]!==void 0&&(r=A.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=Do;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xx=new Float32Array(1);var Ll=new QA,Qi=class{constructor(A,e,t=0,i=1/0){this.ray=new yn(A,e),this.near=t,this.far=i,this.camera=null,this.layers=new Ei,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,e){this.ray.set(A,e)}setFromCamera(A,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):NA("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(A){return Ll.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ll),this}intersectObject(A,e=!0,t=[]){return Io(A,this,t,e),t.sort(Ul),t}intersectObjects(A,e=!0,t=[]){for(let i=0,r=A.length;i<r;i++)Io(A[i],this,t,e);return t.sort(Ul),t}};function Ul(n,A){return n.distance-A.distance}function Io(n,A,e,t){let i=!0;if(n.layers.test(A.layers)&&n.raycast(A,e)===!1&&(i=!1),i===!0&&t===!0){let r=n.children;for(let s=0,a=r.length;s<a;s++)Io(r[s],A,e,!0)}}var Fo=class n{static{n.prototype.isMatrix2=!0}constructor(A,e,t,i){this.elements=[1,0,0,1],A!==void 0&&this.set(A,e,t,i)}identity(){return this.set(1,0,0,1),this}fromArray(A,e=0){for(let t=0;t<4;t++)this.elements[t]=A[t+e];return this}set(A,e,t,i){let r=this.elements;return r[0]=A,r[2]=e,r[1]=t,r[3]=i,this}},Nl=new kA,Rr=class{constructor(A=new kA(1/0,1/0),e=new kA(-1/0,-1/0)){this.isBox2=!0,this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromPoints(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let t=Nl.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(t),this.max.copy(A).add(t),this}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(A){return this.isEmpty()?A.set(0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y}getParameter(A,e){return e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y}clampPoint(A,e){return e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,Nl).distanceTo(A)}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}};function sc(n,A,e,t){let i=fd(t);switch(e){case Zo:return n*A;case Hi:return n*A/i.components*i.byteLength;case ea:return n*A/i.components*i.byteLength;case Sn:return n*A*2/i.components*i.byteLength;case ta:return n*A*2/i.components*i.byteLength;case Xo:return n*A*3/i.components*i.byteLength;case at:return n*A*4/i.components*i.byteLength;case na:return n*A*4/i.components*i.byteLength;case Lr:case Ur:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case Nr:case Qr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case ra:case aa:return Math.max(n,16)*Math.max(A,8)/4;case ia:case sa:return Math.max(n,8)*Math.max(A,8)/2;case oa:case ca:case ha:case ua:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case la:case Or:case da:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case fa:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case pa:return Math.floor((n+4)/5)*Math.floor((A+3)/4)*16;case ga:return Math.floor((n+4)/5)*Math.floor((A+4)/5)*16;case ma:return Math.floor((n+5)/6)*Math.floor((A+4)/5)*16;case xa:return Math.floor((n+5)/6)*Math.floor((A+5)/6)*16;case ba:return Math.floor((n+7)/8)*Math.floor((A+4)/5)*16;case va:return Math.floor((n+7)/8)*Math.floor((A+5)/6)*16;case wa:return Math.floor((n+7)/8)*Math.floor((A+7)/8)*16;case Ma:return Math.floor((n+9)/10)*Math.floor((A+4)/5)*16;case _a:return Math.floor((n+9)/10)*Math.floor((A+5)/6)*16;case ya:return Math.floor((n+9)/10)*Math.floor((A+7)/8)*16;case Ea:return Math.floor((n+9)/10)*Math.floor((A+9)/10)*16;case Ba:return Math.floor((n+11)/12)*Math.floor((A+9)/10)*16;case Ca:return Math.floor((n+11)/12)*Math.floor((A+11)/12)*16;case Sa:case Pa:case Ta:return Math.ceil(n/4)*Math.ceil(A/4)*16;case Ra:case Da:return Math.ceil(n/4)*Math.ceil(A/4)*8;case kr:case Ia:return Math.ceil(n/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fd(n){switch(n){case At:case Jo:return{byteLength:1,components:1};case Gi:case qo:case Qt:return{byteLength:2,components:1};case $s:case Aa:return{byteLength:2,components:4};case Et:case Xs:case st:return{byteLength:4,components:1};case Ko:case jo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?SA("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function Yh(){let n=null,A=!1,e=null,t=null;function i(r,s){e(r,s),t=n.requestAnimationFrame(i)}return{start:function(){A!==!0&&e!==null&&n!==null&&(t=n.requestAnimationFrame(i),A=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(t),A=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xd(n){let A=new WeakMap;function e(a,c){let o=a.array,l=a.usage,h=o.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,o,l),a.onUploadCallback();let f;if(o instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)f=n.HALF_FLOAT;else if(o instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(o instanceof Int16Array)f=n.SHORT;else if(o instanceof Uint32Array)f=n.UNSIGNED_INT;else if(o instanceof Int32Array)f=n.INT;else if(o instanceof Int8Array)f=n.BYTE;else if(o instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:u,type:f,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:h}}function t(a,c,o){let l=c.array,h=c.updateRanges;if(n.bindBuffer(o,a),h.length===0)n.bufferSubData(o,0,l);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],w=h[f];w.start<=m.start+m.count+1?m.count=Math.max(m.count,w.start+w.count-m.start):(++u,h[u]=w)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let w=h[f];n.bufferSubData(o,w.start*l.BYTES_PER_ELEMENT,l,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),A.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=A.get(a);c&&(n.deleteBuffer(c.buffer),A.delete(a))}function s(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=A.get(a);(!l||l.version<a.version)&&A.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let o=A.get(a);if(o===void 0)A.set(a,e(a,c));else if(o.version<a.version){if(o.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(o.buffer,a,c),o.version=a.version}}return{get:i,remove:r,update:s}}var bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_d=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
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
#endif`,Bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cd=`#ifdef USE_BATCHING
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
#endif`,Sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Id=`#ifdef USE_BUMPMAP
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zd=`#define PI 3.141592653589793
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
} // validated`,Hd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,af=`#ifdef USE_GRADIENTMAP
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
}`,of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,uf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,xf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,bf=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mf=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,_f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ef=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tf=`#if defined( USE_POINTS_UV )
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
#endif`,Rf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Df=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,If=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`#ifdef USE_MORPHTARGETS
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
#endif`,Nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Of=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hf=`#ifdef USE_NORMALMAP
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
#endif`,Vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,rp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wp=`uniform sampler2D t2D;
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bp=`#include <common>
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
}`,Cp=`#if DEPTH_PACKING == 3200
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
}`,Sp=`#define DISTANCE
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
}`,Pp=`#define DISTANCE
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`uniform float scale;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Up=`#define LAMBERT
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
}`,Np=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Qp=`#define MATCAP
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
}`,Op=`#define MATCAP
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
}`,kp=`#define NORMAL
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
}`,Gp=`#define NORMAL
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
}`,zp=`#define PHONG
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
}`,Hp=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Vp=`#define STANDARD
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
}`,Wp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,Yp=`#define TOON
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
}`,Jp=`#define TOON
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
}`,qp=`uniform float size;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,Zp=`uniform vec3 color;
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
}`,Xp=`uniform float rotation;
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
}`,$p=`uniform vec3 diffuse;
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
}`,JA={alphahash_fragment:bd,alphahash_pars_fragment:vd,alphamap_fragment:wd,alphamap_pars_fragment:Md,alphatest_fragment:_d,alphatest_pars_fragment:yd,aomap_fragment:Ed,aomap_pars_fragment:Bd,batching_pars_vertex:Cd,batching_vertex:Sd,begin_vertex:Pd,beginnormal_vertex:Td,bsdfs:Rd,iridescence_fragment:Dd,bumpmap_pars_fragment:Id,clipping_planes_fragment:Fd,clipping_planes_pars_fragment:Ld,clipping_planes_pars_vertex:Ud,clipping_planes_vertex:Nd,color_fragment:Qd,color_pars_fragment:Od,color_pars_vertex:kd,color_vertex:Gd,common:zd,cube_uv_reflection_fragment:Hd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Yd,emissivemap_fragment:Jd,emissivemap_pars_fragment:qd,colorspace_fragment:Kd,colorspace_pars_fragment:jd,envmap_fragment:Zd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:$d,envmap_pars_vertex:Af,envmap_physical_pars_fragment:uf,envmap_vertex:ef,fog_vertex:tf,fog_pars_vertex:nf,fog_fragment:rf,fog_pars_fragment:sf,gradientmap_pars_fragment:af,lightmap_pars_fragment:of,lights_lambert_fragment:cf,lights_lambert_pars_fragment:lf,lights_pars_begin:hf,lights_toon_fragment:df,lights_toon_pars_fragment:ff,lights_phong_fragment:pf,lights_phong_pars_fragment:gf,lights_physical_fragment:mf,lights_physical_pars_fragment:xf,lights_fragment_begin:bf,lights_fragment_maps:vf,lights_fragment_end:wf,lightprobes_pars_fragment:Mf,logdepthbuf_fragment:_f,logdepthbuf_pars_fragment:yf,logdepthbuf_pars_vertex:Ef,logdepthbuf_vertex:Bf,map_fragment:Cf,map_pars_fragment:Sf,map_particle_fragment:Pf,map_particle_pars_fragment:Tf,metalnessmap_fragment:Rf,metalnessmap_pars_fragment:Df,morphinstance_vertex:If,morphcolor_vertex:Ff,morphnormal_vertex:Lf,morphtarget_pars_vertex:Uf,morphtarget_vertex:Nf,normal_fragment_begin:Qf,normal_fragment_maps:Of,normal_pars_fragment:kf,normal_pars_vertex:Gf,normal_vertex:zf,normalmap_pars_fragment:Hf,clearcoat_normal_fragment_begin:Vf,clearcoat_normal_fragment_maps:Wf,clearcoat_pars_fragment:Yf,iridescence_pars_fragment:Jf,opaque_fragment:qf,packing:Kf,premultiplied_alpha_fragment:jf,project_vertex:Zf,dithering_fragment:Xf,dithering_pars_fragment:$f,roughnessmap_fragment:Ap,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:np,shadowmap_vertex:ip,shadowmask_pars_fragment:rp,skinbase_vertex:sp,skinning_pars_vertex:ap,skinning_vertex:op,skinnormal_vertex:cp,specularmap_fragment:lp,specularmap_pars_fragment:hp,tonemapping_fragment:up,tonemapping_pars_fragment:dp,transmission_fragment:fp,transmission_pars_fragment:pp,uv_pars_fragment:gp,uv_pars_vertex:mp,uv_vertex:xp,worldpos_vertex:bp,background_vert:vp,background_frag:wp,backgroundCube_vert:Mp,backgroundCube_frag:_p,cube_vert:yp,cube_frag:Ep,depth_vert:Bp,depth_frag:Cp,distance_vert:Sp,distance_frag:Pp,equirect_vert:Tp,equirect_frag:Rp,linedashed_vert:Dp,linedashed_frag:Ip,meshbasic_vert:Fp,meshbasic_frag:Lp,meshlambert_vert:Up,meshlambert_frag:Np,meshmatcap_vert:Qp,meshmatcap_frag:Op,meshnormal_vert:kp,meshnormal_frag:Gp,meshphong_vert:zp,meshphong_frag:Hp,meshphysical_vert:Vp,meshphysical_frag:Wp,meshtoon_vert:Yp,meshtoon_frag:Jp,points_vert:qp,points_frag:Kp,shadow_vert:jp,shadow_frag:Zp,sprite_vert:Xp,sprite_frag:$p},fA={common:{diffuse:{value:new DA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zA},alphaMap:{value:null},alphaMapTransform:{value:new zA},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zA}},envmap:{envMap:{value:null},envMapRotation:{value:new zA},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zA}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zA}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zA},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zA},normalScale:{value:new kA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zA},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zA}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zA}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zA}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new DA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new R},probesMax:{value:new R},probesResolution:{value:new R}},points:{diffuse:{value:new DA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zA},alphaTest:{value:0},uvTransform:{value:new zA}},sprite:{diffuse:{value:new DA(16777215)},opacity:{value:1},center:{value:new kA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zA},alphaMap:{value:null},alphaMapTransform:{value:new zA},alphaTest:{value:0}}},Gt={basic:{uniforms:He([fA.common,fA.specularmap,fA.envmap,fA.aomap,fA.lightmap,fA.fog]),vertexShader:JA.meshbasic_vert,fragmentShader:JA.meshbasic_frag},lambert:{uniforms:He([fA.common,fA.specularmap,fA.envmap,fA.aomap,fA.lightmap,fA.emissivemap,fA.bumpmap,fA.normalmap,fA.displacementmap,fA.fog,fA.lights,{emissive:{value:new DA(0)},envMapIntensity:{value:1}}]),vertexShader:JA.meshlambert_vert,fragmentShader:JA.meshlambert_frag},phong:{uniforms:He([fA.common,fA.specularmap,fA.envmap,fA.aomap,fA.lightmap,fA.emissivemap,fA.bumpmap,fA.normalmap,fA.displacementmap,fA.fog,fA.lights,{emissive:{value:new DA(0)},specular:{value:new DA(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:JA.meshphong_vert,fragmentShader:JA.meshphong_frag},standard:{uniforms:He([fA.common,fA.envmap,fA.aomap,fA.lightmap,fA.emissivemap,fA.bumpmap,fA.normalmap,fA.displacementmap,fA.roughnessmap,fA.metalnessmap,fA.fog,fA.lights,{emissive:{value:new DA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:JA.meshphysical_vert,fragmentShader:JA.meshphysical_frag},toon:{uniforms:He([fA.common,fA.aomap,fA.lightmap,fA.emissivemap,fA.bumpmap,fA.normalmap,fA.displacementmap,fA.gradientmap,fA.fog,fA.lights,{emissive:{value:new DA(0)}}]),vertexShader:JA.meshtoon_vert,fragmentShader:JA.meshtoon_frag},matcap:{uniforms:He([fA.common,fA.bumpmap,fA.normalmap,fA.displacementmap,fA.fog,{matcap:{value:null}}]),vertexShader:JA.meshmatcap_vert,fragmentShader:JA.meshmatcap_frag},points:{uniforms:He([fA.points,fA.fog]),vertexShader:JA.points_vert,fragmentShader:JA.points_frag},dashed:{uniforms:He([fA.common,fA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:JA.linedashed_vert,fragmentShader:JA.linedashed_frag},depth:{uniforms:He([fA.common,fA.displacementmap]),vertexShader:JA.depth_vert,fragmentShader:JA.depth_frag},normal:{uniforms:He([fA.common,fA.bumpmap,fA.normalmap,fA.displacementmap,{opacity:{value:1}}]),vertexShader:JA.meshnormal_vert,fragmentShader:JA.meshnormal_frag},sprite:{uniforms:He([fA.sprite,fA.fog]),vertexShader:JA.sprite_vert,fragmentShader:JA.sprite_frag},background:{uniforms:{uvTransform:{value:new zA},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:JA.background_vert,fragmentShader:JA.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zA}},vertexShader:JA.backgroundCube_vert,fragmentShader:JA.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:JA.cube_vert,fragmentShader:JA.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:JA.equirect_vert,fragmentShader:JA.equirect_frag},distance:{uniforms:He([fA.common,fA.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:JA.distance_vert,fragmentShader:JA.distance_frag},shadow:{uniforms:He([fA.lights,fA.fog,{color:{value:new DA(0)},opacity:{value:1}}]),vertexShader:JA.shadow_vert,fragmentShader:JA.shadow_frag}};Gt.physical={uniforms:He([Gt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zA},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zA},clearcoatNormalScale:{value:new kA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zA},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zA},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zA},sheen:{value:0},sheenColor:{value:new DA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zA},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zA},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zA},transmissionSamplerSize:{value:new kA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zA},attenuationDistance:{value:0},attenuationColor:{value:new DA(0)},specularColor:{value:new DA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zA},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zA},anisotropyVector:{value:new kA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zA}}]),vertexShader:JA.meshphysical_vert,fragmentShader:JA.meshphysical_frag};var Na={r:0,b:0,g:0},Ag=new QA,Jh=new zA;Jh.set(-1,0,0,0,1,0,0,0,1);function eg(n,A,e,t,i,r){let s=new DA(0),a=i===!0?0:1,c,o,l=null,h=0,u=null;function f(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let b=M.backgroundBlurriness>0;E=A.get(E,b)}return E}function m(M){let E=!1,b=f(M);b===null?p(s,a):b&&b.isColor&&(p(b,1),E=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(M,E){let b=f(E);b&&(b.isCubeTexture||b.mapping===Fr)?(o===void 0&&(o=new he(new Mt(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:qn(Gt.backgroundCube.uniforms),vertexShader:Gt.backgroundCube.vertexShader,fragmentShader:Gt.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(y,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),t.update(o)),o.material.uniforms.envMap.value=b,o.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Jh),o.material.toneMapped=KA.getTransfer(b.colorSpace)!==re,(l!==b||h!==b.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,l=b,h=b.version,u=n.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new he(new nn(2,2),new Ye({name:"BackgroundMaterial",uniforms:qn(Gt.background.uniforms),vertexShader:Gt.background.vertexShader,fragmentShader:Gt.background.fragmentShader,side:vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),t.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=KA.getTransfer(b.colorSpace)!==re,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(l!==b||h!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,l=b,h=b.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,E){M.getRGB(Na,nc(n)),e.buffers.color.setClear(Na.r,Na.g,Na.b,E,r)}function d(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(M,E=1){s.set(M),a=E,p(s,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,p(s,a)},render:m,addToRenderList:w,dispose:d}}function tg(n,A){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),t={},i=u(null),r=i,s=!1;function a(T,F,z,q,N){let W=!1,H=h(T,q,z,F);r!==H&&(r=H,o(r.object)),W=f(T,q,z,N),W&&m(T,q,z,N),N!==null&&A.update(N,n.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,b(T,F,z,q),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,A.get(N).buffer))}function c(){return n.createVertexArray()}function o(T){return n.bindVertexArray(T)}function l(T){return n.deleteVertexArray(T)}function h(T,F,z,q){let N=q.wireframe===!0,W=t[F.id];W===void 0&&(W={},t[F.id]=W);let H=T.isInstancedMesh===!0?T.id:0,$=W[H];$===void 0&&($={},W[H]=$);let tA=$[z.id];tA===void 0&&(tA={},$[z.id]=tA);let iA=tA[N];return iA===void 0&&(iA=u(c()),tA[N]=iA),iA}function u(T){let F=[],z=[],q=[];for(let N=0;N<e;N++)F[N]=0,z[N]=0,q[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:q,object:T,attributes:{},index:null}}function f(T,F,z,q){let N=r.attributes,W=F.attributes,H=0,$=z.getAttributes();for(let tA in $)if($[tA].location>=0){let uA=N[tA],mA=W[tA];if(mA===void 0&&(tA==="instanceMatrix"&&T.instanceMatrix&&(mA=T.instanceMatrix),tA==="instanceColor"&&T.instanceColor&&(mA=T.instanceColor)),uA===void 0||uA.attribute!==mA||mA&&uA.data!==mA.data)return!0;H++}return r.attributesNum!==H||r.index!==q}function m(T,F,z,q){let N={},W=F.attributes,H=0,$=z.getAttributes();for(let tA in $)if($[tA].location>=0){let uA=W[tA];uA===void 0&&(tA==="instanceMatrix"&&T.instanceMatrix&&(uA=T.instanceMatrix),tA==="instanceColor"&&T.instanceColor&&(uA=T.instanceColor));let mA={};mA.attribute=uA,uA&&uA.data&&(mA.data=uA.data),N[tA]=mA,H++}r.attributes=N,r.attributesNum=H,r.index=q}function w(){let T=r.newAttributes;for(let F=0,z=T.length;F<z;F++)T[F]=0}function p(T){d(T,0)}function d(T,F){let z=r.newAttributes,q=r.enabledAttributes,N=r.attributeDivisors;z[T]=1,q[T]===0&&(n.enableVertexAttribArray(T),q[T]=1),N[T]!==F&&(n.vertexAttribDivisor(T,F),N[T]=F)}function M(){let T=r.newAttributes,F=r.enabledAttributes;for(let z=0,q=F.length;z<q;z++)F[z]!==T[z]&&(n.disableVertexAttribArray(z),F[z]=0)}function E(T,F,z,q,N,W,H){H===!0?n.vertexAttribIPointer(T,F,z,N,W):n.vertexAttribPointer(T,F,z,q,N,W)}function b(T,F,z,q){w();let N=q.attributes,W=z.getAttributes(),H=F.defaultAttributeValues;for(let $ in W){let tA=W[$];if(tA.location>=0){let iA=N[$];if(iA===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(iA=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(iA=T.instanceColor)),iA!==void 0){let uA=iA.normalized,mA=iA.itemSize,XA=A.get(iA);if(XA===void 0)continue;let se=XA.buffer,jA=XA.type,K=XA.bytesPerElement,rA=jA===n.INT||jA===n.UNSIGNED_INT||iA.gpuType===Xs;if(iA.isInterleavedBufferAttribute){let AA=iA.data,bA=AA.stride,BA=iA.offset;if(AA.isInstancedInterleavedBuffer){for(let yA=0;yA<tA.locationSize;yA++)d(tA.location+yA,AA.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=AA.meshPerAttribute*AA.count)}else for(let yA=0;yA<tA.locationSize;yA++)p(tA.location+yA);n.bindBuffer(n.ARRAY_BUFFER,se);for(let yA=0;yA<tA.locationSize;yA++)E(tA.location+yA,mA/tA.locationSize,jA,uA,bA*K,(BA+mA/tA.locationSize*yA)*K,rA)}else{if(iA.isInstancedBufferAttribute){for(let AA=0;AA<tA.locationSize;AA++)d(tA.location+AA,iA.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=iA.meshPerAttribute*iA.count)}else for(let AA=0;AA<tA.locationSize;AA++)p(tA.location+AA);n.bindBuffer(n.ARRAY_BUFFER,se);for(let AA=0;AA<tA.locationSize;AA++)E(tA.location+AA,mA/tA.locationSize,jA,uA,mA*K,mA/tA.locationSize*AA*K,rA)}}else if(H!==void 0){let uA=H[$];if(uA!==void 0)switch(uA.length){case 2:n.vertexAttrib2fv(tA.location,uA);break;case 3:n.vertexAttrib3fv(tA.location,uA);break;case 4:n.vertexAttrib4fv(tA.location,uA);break;default:n.vertexAttrib1fv(tA.location,uA)}}}}M()}function y(){C();for(let T in t){let F=t[T];for(let z in F){let q=F[z];for(let N in q){let W=q[N];for(let H in W)l(W[H].object),delete W[H];delete q[N]}}delete t[T]}}function _(T){if(t[T.id]===void 0)return;let F=t[T.id];for(let z in F){let q=F[z];for(let N in q){let W=q[N];for(let H in W)l(W[H].object),delete W[H];delete q[N]}}delete t[T.id]}function S(T){for(let F in t){let z=t[F];for(let q in z){let N=z[q];if(N[T.id]===void 0)continue;let W=N[T.id];for(let H in W)l(W[H].object),delete W[H];delete N[T.id]}}}function x(T){for(let F in t){let z=t[F],q=T.isInstancedMesh===!0?T.id:0,N=z[q];if(N!==void 0){for(let W in N){let H=N[W];for(let $ in H)l(H[$].object),delete H[$];delete N[W]}delete z[q],Object.keys(z).length===0&&delete t[F]}}}function C(){P(),s=!0,r!==i&&(r=i,o(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:P,dispose:y,releaseStatesOfGeometry:_,releaseStatesOfObject:x,releaseStatesOfProgram:S,initAttributes:w,enableAttribute:p,disableUnusedAttributes:M}}function ng(n,A,e){let t;function i(c){t=c}function r(c,o){n.drawArrays(t,c,o),e.update(o,t,1)}function s(c,o,l){l!==0&&(n.drawArraysInstanced(t,c,o,l),e.update(o,t,l))}function a(c,o,l){if(l===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,c,0,o,0,l);let u=0;for(let f=0;f<l;f++)u+=o[f];e.update(u,t,1)}this.setMode=i,this.render=r,this.renderInstances=s,this.renderMultiDraw=a}function ig(n,A,e,t){let i;function r(){if(i!==void 0)return i;if(A.has("EXT_texture_filter_anisotropic")===!0){let S=A.get("EXT_texture_filter_anisotropic");i=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(S){return!(S!==at&&t.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let x=S===Qt&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(S!==At&&t.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==st&&!x)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",l=c(o);l!==o&&(SA("WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&A.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&SA("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:a,precision:o,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:w,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:b,maxSamples:y,samples:_}}function rg(n){let A=this,e=null,t=0,i=!1,r=!1,s=new Pt,a=new zA,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||t!==0||i;return i=u,t=h.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=l(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,w=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!i||m===null||m.length===0||r&&!p)r?l(null):o();else{let M=r?0:t,E=M*4,b=d.clippingState||null;c.value=b,b=l(m,u,E,f);for(let y=0;y!==E;++y)b[y]=e[y];d.clippingState=b,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=M}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=t>0),A.numPlanes=t,A.numIntersection=0}function l(h,u,f,m){let w=h!==null?h.length:0,p=null;if(w!==0){if(p=c.value,m!==!0||p===null){let d=f+w*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let E=0,b=f;E!==w;++E,b+=4)s.copy(h[E]).applyMatrix4(M,a),s.normal.toArray(p,b),p[b+3]=s.constant}c.value=p,c.needsUpdate=!0}return A.numPlanes=w,A.numIntersection=0,p}}var Pn=4,yh=[.125,.215,.35,.446,.526,.582],Kn=20,sg=256,zr=new En,Eh=new DA,ac=null,oc=0,cc=0,lc=!1,ag=new R,Wr=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(A,e=0,t=.1,i=100,r={}){let{size:s=256,position:a=ag}=r;ac=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(A,t,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(A,e=null){return this._fromTexture(A,e)}fromCubemap(A,e=null){return this._fromTexture(A,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodMeshes.length;A++)this._lodMeshes[A].geometry.dispose()}_cleanup(A){this._renderer.setRenderTarget(ac,oc,cc),this._renderer.xr.enabled=lc,A.scissorTest=!1,Wi(A,0,0,A.width,A.height)}_fromTexture(A,e){A.mapping===Bn||A.mapping===Yn?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),ac=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=e||this._allocateTargets();return this._textureToCubeUV(A,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,t={magFilter:we,minFilter:we,generateMipmaps:!1,type:Qt,format:at,colorSpace:We,depthBuffer:!1},i=Bh(A,e,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bh(A,e,t);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=og(r)),this._blurMaterial=lg(r,A,e),this._ggxMaterial=cg(r,A,e)}return i}_compileMaterial(A){let e=new he(new Ie,A);this._renderer.compile(e,zr)}_sceneToCubeUV(A,e,t,i,r){let c=new Te(90,1,e,t),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Eh),h.toneMapping=_t,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new he(new Mt,new ut({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1})));let w=this._backgroundBox,p=w.material,d=!1,M=A.background;M?M.isColor&&(p.color.copy(M),A.background=null,d=!0):(p.color.copy(Eh),d=!0);for(let E=0;E<6;E++){let b=E%3;b===0?(c.up.set(0,o[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[E],r.y,r.z)):b===1?(c.up.set(0,0,o[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[E],r.z)):(c.up.set(0,o[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[E]));let y=this._cubeSize;Wi(i,b*y,E>2?y:0,y,y),h.setRenderTarget(i),d&&h.render(w,c),h.render(A,c)}h.toneMapping=f,h.autoClear=u,A.background=M}_textureToCubeUV(A,e){let t=this._renderer,i=A.mapping===Bn||A.mapping===Yn;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ch());let r=i?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=r;let a=r.uniforms;a.envMap.value=A;let c=this._cubeSize;Wi(e,0,0,3*c,2*c),t.setRenderTarget(e),t.render(s,zr)}_applyPMREM(A){let e=this._renderer,t=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(A,r-1,r);e.autoClear=t}_applyGGXFilter(A,e,t){let i=this._renderer,r=this._pingPongRenderTarget,s=this._ggxMaterial,a=this._lodMeshes[t];a.material=s;let c=s.uniforms,o=t/(this._lodMeshes.length-1),l=e/(this._lodMeshes.length-1),h=Math.sqrt(o*o-l*l),u=0+o*1.25,f=h*u,{_lodMax:m}=this,w=this._sizeLods[t],p=3*w*(t>m-Pn?t-m+Pn:0),d=4*(this._cubeSize-w);c.envMap.value=A.texture,c.roughness.value=f,c.mipInt.value=m-e,Wi(r,p,d,3*w,2*w),i.setRenderTarget(r),i.render(a,zr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-t,Wi(A,p,d,3*w,2*w),i.setRenderTarget(A),i.render(a,zr)}_blur(A,e,t,i,r){let s=this._pingPongRenderTarget;this._halfBlur(A,s,e,t,i,"latitudinal",r),this._halfBlur(s,A,t,t,i,"longitudinal",r)}_halfBlur(A,e,t,i,r,s,a){let c=this._renderer,o=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&NA("blur direction must be either latitudinal or longitudinal!");let l=3,h=this._lodMeshes[i];h.material=o;let u=o.uniforms,f=this._sizeLods[t]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Kn-1),w=r/m,p=isFinite(r)?1+Math.floor(l*w):Kn;p>Kn&&SA(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Kn}`);let d=[],M=0;for(let S=0;S<Kn;++S){let x=S/w,C=Math.exp(-x*x/2);d.push(C),S===0?M+=C:S<p&&(M+=2*C)}for(let S=0;S<d.length;S++)d[S]=d[S]/M;u.envMap.value=A.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=s==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:E}=this;u.dTheta.value=m,u.mipInt.value=E-t;let b=this._sizeLods[i],y=3*b*(i>E-Pn?i-E+Pn:0),_=4*(this._cubeSize-b);Wi(e,y,_,3*b,2*b),c.setRenderTarget(e),c.render(h,zr)}};function og(n){let A=[],e=[],t=[],i=n,r=n-Pn+1+yh.length;for(let s=0;s<r;s++){let a=Math.pow(2,i);A.push(a);let c=1/a;s>n-Pn?c=yh[s-n+Pn-1]:s===0&&(c=0),e.push(c);let o=1/(a-2),l=-o,h=1+o,u=[l,l,h,l,h,h,l,l,h,h,l,h],f=6,m=6,w=3,p=2,d=1,M=new Float32Array(w*m*f),E=new Float32Array(p*m*f),b=new Float32Array(d*m*f);for(let _=0;_<f;_++){let S=_%3*2/3-1,x=_>2?0:-1,C=[S,x,0,S+2/3,x,0,S+2/3,x+1,0,S,x,0,S+2/3,x+1,0,S,x+1,0];M.set(C,w*m*_),E.set(u,p*m*_);let P=[_,_,_,_,_,_];b.set(P,d*m*_)}let y=new Ie;y.setAttribute("position",new be(M,w)),y.setAttribute("uv",new be(E,p)),y.setAttribute("faceIndex",new be(b,d)),t.push(new he(y,null)),i>Pn&&i--}return{lodMeshes:t,sizeLods:A,sigmas:e}}function Bh(n,A,e){let t=new rt(n,A,e);return t.texture.mapping=Fr,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function Wi(n,A,e,t,i){n.viewport.set(A,e,t,i),n.scissor.set(A,e,t,i)}function cg(n,A,e){return new Ye({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:sg,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ga(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function lg(n,A,e){let t=new Float32Array(Kn),i=new R(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function Ch(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function Sh(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nt,depthTest:!1,depthWrite:!1})}function Ga(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Oa=class extends rt{constructor(A=1,e={}){super(A,A,e),this.isWebGLCubeRenderTarget=!0;let t={width:A,height:A,depth:1},i=[t,t,t,t,t,t];this.texture=new br(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(A,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Mt(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:qn(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Je,blending:Nt});r.uniforms.tEquirect.value=e;let s=new he(i,r),a=e.minFilter;return e.minFilter===yt&&(e.minFilter=we),new Js(1,10,this).update(A,s),e.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(A,e=!0,t=!0,i=!0){let r=A.getRenderTarget();for(let s=0;s<6;s++)A.setRenderTarget(this,s),A.clear(e,t,i);A.setRenderTarget(r)}};function hg(n){let A=new WeakMap,e=new WeakMap,t=null;function i(u,f=!1){return u==null?null:f?s(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ks||f===js)if(A.has(u)){let m=A.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let w=new Oa(m.height);return w.fromEquirectangularTexture(n,u),A.set(u,w),u.addEventListener("dispose",o),a(w.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){let f=u.mapping,m=f===Ks||f===js,w=f===Bn||f===Yn;if(m||w){let p=e.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return t===null&&(t=new Wr(n)),p=m?t.fromEquirectangular(u,p):t.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return m&&M&&M.height>0||w&&M&&c(M)?(t===null&&(t=new Wr(n)),p=m?t.fromEquirectangular(u):t.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",l),p.texture):null}}}return u}function a(u,f){return f===Ks?u.mapping=Bn:f===js&&(u.mapping=Yn),u}function c(u){let f=0,m=6;for(let w=0;w<m;w++)u[w]!==void 0&&f++;return f===m}function o(u){let f=u.target;f.removeEventListener("dispose",o);let m=A.get(f);m!==void 0&&(A.delete(f),m.dispose())}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){A=new WeakMap,e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:h}}function ug(n){let A={};function e(t){if(A[t]!==void 0)return A[t];let i=n.getExtension(t);return A[t]=i,i}return{has:function(t){return e(t)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(t){let i=e(t);return i===null&&Nn("WebGLRenderer: "+t+" extension not supported."),i}}}function dg(n,A,e,t){let i={},r=new WeakMap;function s(h){let u=h.target;u.index!==null&&A.remove(u.index);for(let m in u.attributes)A.remove(u.attributes[m]);u.removeEventListener("dispose",s),delete i[u.id];let f=r.get(u);f&&(A.remove(f),r.delete(u)),t.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return i[u.id]===!0||(u.addEventListener("dispose",s),i[u.id]=!0,e.memory.geometries++),u}function c(h){let u=h.attributes;for(let f in u)A.update(u[f],n.ARRAY_BUFFER)}function o(h){let u=[],f=h.index,m=h.attributes.position,w=0;if(m===void 0)return;if(f!==null){let M=f.array;w=f.version;for(let E=0,b=M.length;E<b;E+=3){let y=M[E+0],_=M[E+1],S=M[E+2];u.push(y,_,_,S,S,y)}}else{let M=m.array;w=m.version;for(let E=0,b=M.length/3-1;E<b;E+=3){let y=E+0,_=E+1,S=E+2;u.push(y,_,_,S,S,y)}}let p=new(m.count>=65535?dr:ur)(u,1);p.version=w;let d=r.get(h);d&&A.remove(d),r.set(h,p)}function l(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&o(h)}else o(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:l}}function fg(n,A,e){let t;function i(h){t=h}let r,s;function a(h){r=h.type,s=h.bytesPerElement}function c(h,u){n.drawElements(t,u,r,h*s),e.update(u,t,1)}function o(h,u,f){f!==0&&(n.drawElementsInstanced(t,u,r,h*s,f),e.update(u,t,f))}function l(h,u,f){if(f===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,u,0,r,h,0,f);let w=0;for(let p=0;p<f;p++)w+=u[p];e.update(w,t,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=o,this.renderMultiDraw=l}function pg(n){let A={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function t(r,s,a){switch(e.calls++,s){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:NA("WebGLInfo: Unknown draw mode:",s);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:A,render:e,programs:null,autoReset:!0,reset:i,update:t}}function gg(n,A,e){let t=new WeakMap,i=new le;function r(s,a,c){let o=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=t.get(a);if(u===void 0||u.count!==h){let C=function(){S.dispose(),t.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),w===!0&&(E=3);let b=a.attributes.position.count*E,y=1;b>A.maxTextureSize&&(y=Math.ceil(b/A.maxTextureSize),b=A.maxTextureSize);let _=new Float32Array(b*y*4*h),S=new lr(_,b,y,h);S.type=st,S.needsUpdate=!0;let x=E*4;for(let P=0;P<h;P++){let T=p[P],F=d[P],z=M[P],q=b*y*4*P;for(let N=0;N<T.count;N++){let W=N*x;f===!0&&(i.fromBufferAttribute(T,N),_[q+W+0]=i.x,_[q+W+1]=i.y,_[q+W+2]=i.z,_[q+W+3]=0),m===!0&&(i.fromBufferAttribute(F,N),_[q+W+4]=i.x,_[q+W+5]=i.y,_[q+W+6]=i.z,_[q+W+7]=0),w===!0&&(i.fromBufferAttribute(z,N),_[q+W+8]=i.x,_[q+W+9]=i.y,_[q+W+10]=i.z,_[q+W+11]=z.itemSize===4?i.w:1)}}u={count:h,texture:S,size:new kA(b,y)},t.set(a,u),a.addEventListener("dispose",C)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,e);else{let f=0;for(let w=0;w<o.length;w++)f+=o[w];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",o)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function mg(n,A,e,t,i){let r=new WeakMap;function s(o){let l=i.render.frame,h=o.geometry,u=A.get(o,h);if(r.get(u)!==l&&(A.update(u),r.set(u,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==l&&(e.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,n.ARRAY_BUFFER),r.set(o,l))),o.isSkinnedMesh){let f=o.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function a(){r=new WeakMap}function c(o){let l=o.target;l.removeEventListener("dispose",c),t.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}var xg={[ko]:"LINEAR_TONE_MAPPING",[Go]:"REINHARD_TONE_MAPPING",[zo]:"CINEON_TONE_MAPPING",[Ir]:"ACES_FILMIC_TONE_MAPPING",[Vo]:"AGX_TONE_MAPPING",[Wo]:"NEUTRAL_TONE_MAPPING",[Ho]:"CUSTOM_TONE_MAPPING"};function bg(n,A,e,t,i,r){let s=new rt(A,e,{type:n,depthBuffer:i,stencilBuffer:r,samples:t?4:0,depthTexture:i?new tn(A,e):void 0}),a=new rt(A,e,{type:Qt,depthBuffer:!1,stencilBuffer:!1}),c=new Ie;c.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Re([0,2,0,0,2,0],2));let o=new Ns({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new he(c,o),h=new En(-1,1,1,-1,0,1),u=null,f=null,m=!1,w,p=null,d=[],M=!1;this.setSize=function(E,b){s.setSize(E,b),a.setSize(E,b);for(let y=0;y<d.length;y++){let _=d[y];_.setSize&&_.setSize(E,b)}},this.setEffects=function(E){d=E,M=d.length>0&&d[0].isRenderPass===!0;let b=s.width,y=s.height;for(let _=0;_<d.length;_++){let S=d[_];S.setSize&&S.setSize(b,y)}},this.begin=function(E,b){if(m||E.toneMapping===_t&&d.length===0)return!1;if(p=b,b!==null){let y=b.width,_=b.height;(s.width!==y||s.height!==_)&&this.setSize(y,_)}return M===!1&&E.setRenderTarget(s),w=E.toneMapping,E.toneMapping=_t,!0},this.hasRenderPass=function(){return M},this.end=function(E,b){E.toneMapping=w,m=!0;let y=s,_=a;for(let S=0;S<d.length;S++){let x=d[S];if(x.enabled!==!1&&(x.render(E,_,y,b),x.needsSwap!==!1)){let C=y;y=_,_=C}}if(u!==E.outputColorSpace||f!==E.toneMapping){u=E.outputColorSpace,f=E.toneMapping,o.defines={},KA.getTransfer(u)===re&&(o.defines.SRGB_TRANSFER="");let S=xg[f];S&&(o.defines[S]=""),o.needsUpdate=!0}o.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(p),E.render(l,h),p=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),a.dispose(),c.dispose(),o.dispose()}}var qh=new De,dc=new tn(1,1),Kh=new lr,jh=new yi,Zh=new br,Ph=[],Th=[],Rh=new Float32Array(16),Dh=new Float32Array(9),Ih=new Float32Array(4);function Ji(n,A,e){let t=n[0];if(t<=0||t>0)return n;let i=A*e,r=Ph[i];if(r===void 0&&(r=new Float32Array(i),Ph[i]=r),A!==0){t.toArray(r,0);for(let s=1,a=0;s!==A;++s)a+=e,n[s].toArray(r,a)}return r}function Fe(n,A){if(n.length!==A.length)return!1;for(let e=0,t=n.length;e<t;e++)if(n[e]!==A[e])return!1;return!0}function Le(n,A){for(let e=0,t=A.length;e<t;e++)n[e]=A[e]}function za(n,A){let e=Th[A];e===void 0&&(e=new Int32Array(A),Th[A]=e);for(let t=0;t!==A;++t)e[t]=n.allocateTextureUnit();return e}function vg(n,A){let e=this.cache;e[0]!==A&&(n.uniform1f(this.addr,A),e[0]=A)}function wg(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(n.uniform2f(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(Fe(e,A))return;n.uniform2fv(this.addr,A),Le(e,A)}}function Mg(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(n.uniform3f(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else if(A.r!==void 0)(e[0]!==A.r||e[1]!==A.g||e[2]!==A.b)&&(n.uniform3f(this.addr,A.r,A.g,A.b),e[0]=A.r,e[1]=A.g,e[2]=A.b);else{if(Fe(e,A))return;n.uniform3fv(this.addr,A),Le(e,A)}}function _g(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(n.uniform4f(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(Fe(e,A))return;n.uniform4fv(this.addr,A),Le(e,A)}}function yg(n,A){let e=this.cache,t=A.elements;if(t===void 0){if(Fe(e,A))return;n.uniformMatrix2fv(this.addr,!1,A),Le(e,A)}else{if(Fe(e,t))return;Ih.set(t),n.uniformMatrix2fv(this.addr,!1,Ih),Le(e,t)}}function Eg(n,A){let e=this.cache,t=A.elements;if(t===void 0){if(Fe(e,A))return;n.uniformMatrix3fv(this.addr,!1,A),Le(e,A)}else{if(Fe(e,t))return;Dh.set(t),n.uniformMatrix3fv(this.addr,!1,Dh),Le(e,t)}}function Bg(n,A){let e=this.cache,t=A.elements;if(t===void 0){if(Fe(e,A))return;n.uniformMatrix4fv(this.addr,!1,A),Le(e,A)}else{if(Fe(e,t))return;Rh.set(t),n.uniformMatrix4fv(this.addr,!1,Rh),Le(e,t)}}function Cg(n,A){let e=this.cache;e[0]!==A&&(n.uniform1i(this.addr,A),e[0]=A)}function Sg(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(n.uniform2i(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(Fe(e,A))return;n.uniform2iv(this.addr,A),Le(e,A)}}function Pg(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(n.uniform3i(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(Fe(e,A))return;n.uniform3iv(this.addr,A),Le(e,A)}}function Tg(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(n.uniform4i(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(Fe(e,A))return;n.uniform4iv(this.addr,A),Le(e,A)}}function Rg(n,A){let e=this.cache;e[0]!==A&&(n.uniform1ui(this.addr,A),e[0]=A)}function Dg(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(n.uniform2ui(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(Fe(e,A))return;n.uniform2uiv(this.addr,A),Le(e,A)}}function Ig(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(n.uniform3ui(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(Fe(e,A))return;n.uniform3uiv(this.addr,A),Le(e,A)}}function Fg(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(n.uniform4ui(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(Fe(e,A))return;n.uniform4uiv(this.addr,A),Le(e,A)}}function Lg(n,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i);let r;this.type===n.SAMPLER_2D_SHADOW?(dc.compareFunction=e.isReversedDepthBuffer()?Ua:La,r=dc):r=qh,e.setTexture2D(A||r,i)}function Ug(n,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),e.setTexture3D(A||jh,i)}function Ng(n,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),e.setTextureCube(A||Zh,i)}function Qg(n,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),e.setTexture2DArray(A||Kh,i)}function Og(n){switch(n){case 5126:return vg;case 35664:return wg;case 35665:return Mg;case 35666:return _g;case 35674:return yg;case 35675:return Eg;case 35676:return Bg;case 5124:case 35670:return Cg;case 35667:case 35671:return Sg;case 35668:case 35672:return Pg;case 35669:case 35673:return Tg;case 5125:return Rg;case 36294:return Dg;case 36295:return Ig;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Qg}}function kg(n,A){n.uniform1fv(this.addr,A)}function Gg(n,A){let e=Ji(A,this.size,2);n.uniform2fv(this.addr,e)}function zg(n,A){let e=Ji(A,this.size,3);n.uniform3fv(this.addr,e)}function Hg(n,A){let e=Ji(A,this.size,4);n.uniform4fv(this.addr,e)}function Vg(n,A){let e=Ji(A,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Wg(n,A){let e=Ji(A,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Yg(n,A){let e=Ji(A,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Jg(n,A){n.uniform1iv(this.addr,A)}function qg(n,A){n.uniform2iv(this.addr,A)}function Kg(n,A){n.uniform3iv(this.addr,A)}function jg(n,A){n.uniform4iv(this.addr,A)}function Zg(n,A){n.uniform1uiv(this.addr,A)}function Xg(n,A){n.uniform2uiv(this.addr,A)}function $g(n,A){n.uniform3uiv(this.addr,A)}function Am(n,A){n.uniform4uiv(this.addr,A)}function em(n,A,e){let t=this.cache,i=A.length,r=za(e,i);Fe(t,r)||(n.uniform1iv(this.addr,r),Le(t,r));let s;this.type===n.SAMPLER_2D_SHADOW?s=dc:s=qh;for(let a=0;a!==i;++a)e.setTexture2D(A[a]||s,r[a])}function tm(n,A,e){let t=this.cache,i=A.length,r=za(e,i);Fe(t,r)||(n.uniform1iv(this.addr,r),Le(t,r));for(let s=0;s!==i;++s)e.setTexture3D(A[s]||jh,r[s])}function nm(n,A,e){let t=this.cache,i=A.length,r=za(e,i);Fe(t,r)||(n.uniform1iv(this.addr,r),Le(t,r));for(let s=0;s!==i;++s)e.setTextureCube(A[s]||Zh,r[s])}function im(n,A,e){let t=this.cache,i=A.length,r=za(e,i);Fe(t,r)||(n.uniform1iv(this.addr,r),Le(t,r));for(let s=0;s!==i;++s)e.setTexture2DArray(A[s]||Kh,r[s])}function rm(n){switch(n){case 5126:return kg;case 35664:return Gg;case 35665:return zg;case 35666:return Hg;case 35674:return Vg;case 35675:return Wg;case 35676:return Yg;case 5124:case 35670:return Jg;case 35667:case 35671:return qg;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Zg;case 36294:return Xg;case 36295:return $g;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return tm;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return im}}var fc=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.setValue=Og(e.type)}},pc=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rm(e.type)}},gc=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,e,t){let i=this.seq;for(let r=0,s=i.length;r!==s;++r){let a=i[r];a.setValue(A,e[a.id],t)}}},hc=/(\w+)(\])?(\[|\.)?/g;function Fh(n,A){n.seq.push(A),n.map[A.id]=A}function sm(n,A,e){let t=n.name,i=t.length;for(hc.lastIndex=0;;){let r=hc.exec(t),s=hc.lastIndex,a=r[1],c=r[2]==="]",o=r[3];if(c&&(a=a|0),o===void 0||o==="["&&s+2===i){Fh(e,o===void 0?new fc(a,n,A):new pc(a,n,A));break}else{let h=e.map[a];h===void 0&&(h=new gc(a),Fh(e,h)),e=h}}}var Yi=class{constructor(A,e){this.seq=[],this.map={};let t=A.getProgramParameter(e,A.ACTIVE_UNIFORMS);for(let s=0;s<t;++s){let a=A.getActiveUniform(e,s),c=A.getUniformLocation(e,a.name);sm(a,c,this)}let i=[],r=[];for(let s of this.seq)s.type===A.SAMPLER_2D_SHADOW||s.type===A.SAMPLER_CUBE_SHADOW||s.type===A.SAMPLER_2D_ARRAY_SHADOW?i.push(s):r.push(s);i.length>0&&(this.seq=i.concat(r))}setValue(A,e,t,i){let r=this.map[e];r!==void 0&&r.setValue(A,t,i)}setOptional(A,e,t){let i=e[t];i!==void 0&&this.setValue(A,t,i)}static upload(A,e,t,i){for(let r=0,s=e.length;r!==s;++r){let a=e[r],c=t[a.id];c.needsUpdate!==!1&&a.setValue(A,c.value,i)}}static seqWithValue(A,e){let t=[];for(let i=0,r=A.length;i!==r;++i){let s=A[i];s.id in e&&t.push(s)}return t}};function Lh(n,A,e){let t=n.createShader(A);return n.shaderSource(t,e),n.compileShader(t),t}var am=37297,om=0;function cm(n,A){let e=n.split(`
`),t=[],i=Math.max(A-6,0),r=Math.min(A+6,e.length);for(let s=i;s<r;s++){let a=s+1;t.push(`${a===A?">":" "} ${a}: ${e[s]}`)}return t.join(`
`)}var Uh=new zA;function lm(n){KA._getMatrix(Uh,KA.workingColorSpace,n);let A=`mat3( ${Uh.elements.map(e=>e.toFixed(4))} )`;switch(KA.getTransfer(n)){case or:return[A,"LinearTransferOETF"];case re:return[A,"sRGBTransferOETF"];default:return SA("WebGLProgram: Unsupported color space: ",n),[A,"LinearTransferOETF"]}}function Nh(n,A,e){let t=n.getShaderParameter(A,n.COMPILE_STATUS),r=(n.getShaderInfoLog(A)||"").trim();if(t&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+cm(n.getShaderSource(A),a)}else return r}function hm(n,A){let e=lm(A);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var um={[ko]:"Linear",[Go]:"Reinhard",[zo]:"Cineon",[Ir]:"ACESFilmic",[Vo]:"AgX",[Wo]:"Neutral",[Ho]:"Custom"};function dm(n,A){let e=um[A];return e===void 0?(SA("WebGLProgram: Unsupported toneMapping:",A),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qa=new R;function fm(){KA.getLuminanceCoefficients(Qa);let n=Qa.x.toFixed(4),A=Qa.y.toFixed(4),e=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${A}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function gm(n){let A=[];for(let e in n){let t=n[e];t!==!1&&A.push("#define "+e+" "+t)}return A.join(`
`)}function mm(n,A){let e={},t=n.getProgramParameter(A,n.ACTIVE_ATTRIBUTES);for(let i=0;i<t;i++){let r=n.getActiveAttrib(A,i),s=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[s]={type:r.type,location:n.getAttribLocation(A,s),locationSize:a}}return e}function Vr(n){return n!==""}function Qh(n,A){let e=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function Oh(n,A){return n.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(n){return n.replace(xm,vm)}var bm=new Map;function vm(n,A){let e=JA[A];if(e===void 0){let t=bm.get(A);if(t!==void 0)e=JA[t],SA('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,t);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+A+">")}return mc(e)}var wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(n){return n.replace(wm,Mm)}function Mm(n,A,e,t){let i="";for(let r=parseInt(A);r<parseInt(e);r++)i+=t.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Gh(n){let A=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?A+=`
#define HIGH_PRECISION`:n.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}var _m={[Dr]:"SHADOWMAP_TYPE_PCF",[Oi]:"SHADOWMAP_TYPE_VSM"};function ym(n){return _m[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Em={[Bn]:"ENVMAP_TYPE_CUBE",[Yn]:"ENVMAP_TYPE_CUBE",[Fr]:"ENVMAP_TYPE_CUBE_UV"};function Bm(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Em[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Cm={[Yn]:"ENVMAP_MODE_REFRACTION"};function Sm(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Cm[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pm={[Oo]:"ENVMAP_BLENDING_MULTIPLY",[rh]:"ENVMAP_BLENDING_MIX",[sh]:"ENVMAP_BLENDING_ADD"};function Tm(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Pm[n.combine]||"ENVMAP_BLENDING_NONE"}function Rm(n){let A=n.envMapCubeUVHeight;if(A===null)return null;let e=Math.log2(A)-2,t=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:t,maxMip:e}}function Dm(n,A,e,t){let i=n.getContext(),r=e.defines,s=e.vertexShader,a=e.fragmentShader,c=ym(e),o=Bm(e),l=Sm(e),h=Tm(e),u=Rm(e),f=pm(e),m=gm(r),w=i.createProgram(),p,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Vr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Vr).join(`
`),d.length>0&&(d+=`
`)):(p=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),d=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_t?"#define TONE_MAPPING":"",e.toneMapping!==_t?JA.tonemapping_pars_fragment:"",e.toneMapping!==_t?dm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",JA.colorspace_pars_fragment,hm("linearToOutputTexel",e.outputColorSpace),fm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),s=mc(s),s=Qh(s,e),s=Oh(s,e),a=mc(a),a=Qh(a,e),a=Oh(a,e),s=kh(s),a=kh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=M+p+s,b=M+d+a,y=Lh(i,i.VERTEX_SHADER,E),_=Lh(i,i.FRAGMENT_SHADER,b);i.attachShader(w,y),i.attachShader(w,_),e.index0AttributeName!==void 0?i.bindAttribLocation(w,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(w,0,"position"),i.linkProgram(w);function S(T){if(n.debug.checkShaderErrors){let F=i.getProgramInfoLog(w)||"",z=i.getShaderInfoLog(y)||"",q=i.getShaderInfoLog(_)||"",N=F.trim(),W=z.trim(),H=q.trim(),$=!0,tA=!0;if(i.getProgramParameter(w,i.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,w,y,_);else{let iA=Nh(i,y,"vertex"),uA=Nh(i,_,"fragment");NA("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(w,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+iA+`
`+uA)}else N!==""?SA("WebGLProgram: Program Info Log:",N):(W===""||H==="")&&(tA=!1);tA&&(T.diagnostics={runnable:$,programLog:N,vertexShader:{log:W,prefix:p},fragmentShader:{log:H,prefix:d}})}i.deleteShader(y),i.deleteShader(_),x=new Yi(i,w),C=mm(i,w)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let C;this.getAttributes=function(){return C===void 0&&S(this),C};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(w,am)),P},this.destroy=function(){t.releaseStatesOfProgram(this),i.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=om++,this.cacheKey=A,this.usedTimes=1,this.program=w,this.vertexShader=y,this.fragmentShader=_,this}var Im=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A,e,t){let i=this._getShaderCacheForMaterial(A);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(t)===!1&&(i.add(t),t.usedTimes++),this}remove(A){let e=this.materialCache.get(A);for(let t of e)t.usedTimes--,t.usedTimes===0&&this.shaderCache.delete(t.code);return this.materialCache.delete(A),this}getVertexShaderStage(A){return this._getShaderStage(A.vertexShader)}getFragmentShaderStage(A){return this._getShaderStage(A.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let e=this.materialCache,t=e.get(A);return t===void 0&&(t=new Set,e.set(A,t)),t}_getShaderStage(A){let e=this.shaderCache,t=e.get(A);return t===void 0&&(t=new bc(A),e.set(A,t)),t}},bc=class{constructor(A){this.id=Im++,this.code=A,this.usedTimes=0}};function Fm(n){return n===Sn||n===Or||n===kr}function Lm(n,A,e,t,i,r){let s=new Ei,a=new xc,c=new Set,o=[],l=new Map,h=t.logarithmicDepthBuffer,u=t.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function w(x,C,P,T,F,z){let q=T.fog,N=F.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=A.get(x.envMap||W,H),tA=$&&$.mapping===Fr?$.image.height:null,iA=f[x.type];x.precision!==null&&(u=t.getMaxPrecision(x.precision),u!==x.precision&&SA("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let uA=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,mA=uA!==void 0?uA.length:0,XA=0;N.morphAttributes.position!==void 0&&(XA=1),N.morphAttributes.normal!==void 0&&(XA=2),N.morphAttributes.color!==void 0&&(XA=3);let se,jA,K,rA;if(iA){let X=Gt[iA];se=X.vertexShader,jA=X.fragmentShader}else{se=x.vertexShader,jA=x.fragmentShader;let X=a.getVertexShaderStage(x),xA=a.getFragmentShaderStage(x);a.update(x,X,xA),K=X.id,rA=xA.id}let AA=n.getRenderTarget(),bA=n.state.buffers.depth.getReversed(),BA=F.isInstancedMesh===!0,yA=F.isBatchedMesh===!0,te=!!x.map,LA=!!x.matcap,_A=!!$,GA=!!x.aoMap,OA=!!x.lightMap,WA=!!x.bumpMap&&x.wireframe===!1,$A=!!x.normalMap,ie=!!x.displacementMap,Ae=!!x.emissiveMap,IA=!!x.metalnessMap,UA=!!x.roughnessMap,I=x.anisotropy>0,ue=x.clearcoat>0,YA=x.dispersion>0,B=x.iridescence>0,g=x.sheen>0,U=x.transmission>0,O=I&&!!x.anisotropyMap,Y=ue&&!!x.clearcoatMap,nA=ue&&!!x.clearcoatNormalMap,aA=ue&&!!x.clearcoatRoughnessMap,J=B&&!!x.iridescenceMap,j=B&&!!x.iridescenceThicknessMap,sA=g&&!!x.sheenColorMap,wA=g&&!!x.sheenRoughnessMap,oA=!!x.specularMap,hA=!!x.specularColorMap,PA=!!x.specularIntensityMap,FA=U&&!!x.transmissionMap,HA=U&&!!x.thicknessMap,D=!!x.gradientMap,cA=!!x.alphaMap,Z=x.alphaTest>0,lA=!!x.alphaHash,dA=!!x.extensions,eA=_t;x.toneMapped&&(AA===null||AA.isXRRenderTarget===!0)&&(eA=n.toneMapping);let Q={shaderID:iA,shaderType:x.type,shaderName:x.name,vertexShader:se,fragmentShader:jA,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:rA,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:yA,batchingColor:yA&&F._colorsTexture!==null,instancing:BA,instancingColor:BA&&F.instanceColor!==null,instancingMorph:BA&&F.morphTexture!==null,outputColorSpace:AA===null?n.outputColorSpace:AA.isXRRenderTarget===!0?AA.texture.colorSpace:KA.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:te,matcap:LA,envMap:_A,envMapMode:_A&&$.mapping,envMapCubeUVHeight:tA,aoMap:GA,lightMap:OA,bumpMap:WA,normalMap:$A,displacementMap:ie,emissiveMap:Ae,normalMapObjectSpace:$A&&x.normalMapType===lh,normalMapTangentSpace:$A&&x.normalMapType===Fa,packedNormalMap:$A&&x.normalMapType===Fa&&Fm(x.normalMap.format),metalnessMap:IA,roughnessMap:UA,anisotropy:I,anisotropyMap:O,clearcoat:ue,clearcoatMap:Y,clearcoatNormalMap:nA,clearcoatRoughnessMap:aA,dispersion:YA,iridescence:B,iridescenceMap:J,iridescenceThicknessMap:j,sheen:g,sheenColorMap:sA,sheenRoughnessMap:wA,specularMap:oA,specularColorMap:hA,specularIntensityMap:PA,transmission:U,transmissionMap:FA,thicknessMap:HA,gradientMap:D,opaque:x.transparent===!1&&x.blending===Qn&&x.alphaToCoverage===!1,alphaMap:cA,alphaTest:Z,alphaHash:lA,combine:x.combine,mapUv:te&&m(x.map.channel),aoMapUv:GA&&m(x.aoMap.channel),lightMapUv:OA&&m(x.lightMap.channel),bumpMapUv:WA&&m(x.bumpMap.channel),normalMapUv:$A&&m(x.normalMap.channel),displacementMapUv:ie&&m(x.displacementMap.channel),emissiveMapUv:Ae&&m(x.emissiveMap.channel),metalnessMapUv:IA&&m(x.metalnessMap.channel),roughnessMapUv:UA&&m(x.roughnessMap.channel),anisotropyMapUv:O&&m(x.anisotropyMap.channel),clearcoatMapUv:Y&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:nA&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:aA&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:j&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:sA&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:wA&&m(x.sheenRoughnessMap.channel),specularMapUv:oA&&m(x.specularMap.channel),specularColorMapUv:hA&&m(x.specularColorMap.channel),specularIntensityMapUv:PA&&m(x.specularIntensityMap.channel),transmissionMapUv:FA&&m(x.transmissionMap.channel),thicknessMapUv:HA&&m(x.thicknessMap.channel),alphaMapUv:cA&&m(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&($A||I),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(te||cA),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&$A===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:bA,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:mA,morphTextureStride:XA,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:eA,decodeVideoTexture:te&&x.map.isVideoTexture===!0&&KA.getTransfer(x.map.colorSpace)===re,decodeVideoTextureEmissive:Ae&&x.emissiveMap.isVideoTexture===!0&&KA.getTransfer(x.emissiveMap.colorSpace)===re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ze,flipSided:x.side===Je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:dA&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dA&&x.extensions.multiDraw===!0||yA)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Q.vertexUv1s=c.has(1),Q.vertexUv2s=c.has(2),Q.vertexUv3s=c.has(3),c.clear(),Q}function p(x){let C=[];if(x.shaderID?C.push(x.shaderID):(C.push(x.customVertexShaderID),C.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)C.push(P),C.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(d(C,x),M(C,x),C.push(n.outputColorSpace)),C.push(x.customProgramCacheKey),C.join()}function d(x,C){x.push(C.precision),x.push(C.outputColorSpace),x.push(C.envMapMode),x.push(C.envMapCubeUVHeight),x.push(C.mapUv),x.push(C.alphaMapUv),x.push(C.lightMapUv),x.push(C.aoMapUv),x.push(C.bumpMapUv),x.push(C.normalMapUv),x.push(C.displacementMapUv),x.push(C.emissiveMapUv),x.push(C.metalnessMapUv),x.push(C.roughnessMapUv),x.push(C.anisotropyMapUv),x.push(C.clearcoatMapUv),x.push(C.clearcoatNormalMapUv),x.push(C.clearcoatRoughnessMapUv),x.push(C.iridescenceMapUv),x.push(C.iridescenceThicknessMapUv),x.push(C.sheenColorMapUv),x.push(C.sheenRoughnessMapUv),x.push(C.specularMapUv),x.push(C.specularColorMapUv),x.push(C.specularIntensityMapUv),x.push(C.transmissionMapUv),x.push(C.thicknessMapUv),x.push(C.combine),x.push(C.fogExp2),x.push(C.sizeAttenuation),x.push(C.morphTargetsCount),x.push(C.morphAttributeCount),x.push(C.numDirLights),x.push(C.numPointLights),x.push(C.numSpotLights),x.push(C.numSpotLightMaps),x.push(C.numHemiLights),x.push(C.numRectAreaLights),x.push(C.numDirLightShadows),x.push(C.numPointLightShadows),x.push(C.numSpotLightShadows),x.push(C.numSpotLightShadowsWithMaps),x.push(C.numLightProbes),x.push(C.shadowMapType),x.push(C.toneMapping),x.push(C.numClippingPlanes),x.push(C.numClipIntersection),x.push(C.depthPacking)}function M(x,C){s.disableAll(),C.instancing&&s.enable(0),C.instancingColor&&s.enable(1),C.instancingMorph&&s.enable(2),C.matcap&&s.enable(3),C.envMap&&s.enable(4),C.normalMapObjectSpace&&s.enable(5),C.normalMapTangentSpace&&s.enable(6),C.clearcoat&&s.enable(7),C.iridescence&&s.enable(8),C.alphaTest&&s.enable(9),C.vertexColors&&s.enable(10),C.vertexAlphas&&s.enable(11),C.vertexUv1s&&s.enable(12),C.vertexUv2s&&s.enable(13),C.vertexUv3s&&s.enable(14),C.vertexTangents&&s.enable(15),C.anisotropy&&s.enable(16),C.alphaHash&&s.enable(17),C.batching&&s.enable(18),C.dispersion&&s.enable(19),C.batchingColor&&s.enable(20),C.gradientMap&&s.enable(21),C.packedNormalMap&&s.enable(22),C.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),C.fog&&s.enable(0),C.useFog&&s.enable(1),C.flatShading&&s.enable(2),C.logarithmicDepthBuffer&&s.enable(3),C.reversedDepthBuffer&&s.enable(4),C.skinning&&s.enable(5),C.morphTargets&&s.enable(6),C.morphNormals&&s.enable(7),C.morphColors&&s.enable(8),C.premultipliedAlpha&&s.enable(9),C.shadowMapEnabled&&s.enable(10),C.doubleSided&&s.enable(11),C.flipSided&&s.enable(12),C.useDepthPacking&&s.enable(13),C.dithering&&s.enable(14),C.transmission&&s.enable(15),C.sheen&&s.enable(16),C.opaque&&s.enable(17),C.pointsUvs&&s.enable(18),C.decodeVideoTexture&&s.enable(19),C.decodeVideoTextureEmissive&&s.enable(20),C.alphaToCoverage&&s.enable(21),C.numLightProbeGrids>0&&s.enable(22),C.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function E(x){let C=f[x.type],P;if(C){let T=Gt[C];P=Mh.clone(T.uniforms)}else P=x.uniforms;return P}function b(x,C){let P=l.get(C);return P!==void 0?++P.usedTimes:(P=new Dm(n,C,x,i),o.push(P),l.set(C,P)),P}function y(x){if(--x.usedTimes===0){let C=o.indexOf(x);o[C]=o[o.length-1],o.pop(),l.delete(x.cacheKey),x.destroy()}}function _(x){a.remove(x)}function S(){a.dispose()}return{getParameters:w,getProgramCacheKey:p,getUniforms:E,acquireProgram:b,releaseProgram:y,releaseShaderCache:_,programs:o,dispose:S}}function Um(){let n=new WeakMap;function A(s){return n.has(s)}function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function t(s){n.delete(s)}function i(s,a,c){n.get(s)[a]=c}function r(){n=new WeakMap}return{has:A,get:e,remove:t,update:i,dispose:r}}function Nm(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.material.id!==A.material.id?n.material.id-A.material.id:n.materialVariant!==A.materialVariant?n.materialVariant-A.materialVariant:n.z!==A.z?n.z-A.z:n.id-A.id}function zh(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.z!==A.z?A.z-n.z:n.id-A.id}function Hh(){let n=[],A=0,e=[],t=[],i=[];function r(){A=0,e.length=0,t.length=0,i.length=0}function s(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,w,p,d){let M=n[A];return M===void 0?(M={id:u.id,object:u,geometry:f,material:m,materialVariant:s(u),groupOrder:w,renderOrder:u.renderOrder,z:p,group:d},n[A]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=m,M.materialVariant=s(u),M.groupOrder=w,M.renderOrder=u.renderOrder,M.z=p,M.group=d),A++,M}function c(u,f,m,w,p,d){let M=a(u,f,m,w,p,d);m.transmission>0?t.push(M):m.transparent===!0?i.push(M):e.push(M)}function o(u,f,m,w,p,d){let M=a(u,f,m,w,p,d);m.transmission>0?t.unshift(M):m.transparent===!0?i.unshift(M):e.unshift(M)}function l(u,f,m){e.length>1&&e.sort(u||Nm),t.length>1&&t.sort(f||zh),i.length>1&&i.sort(f||zh),m&&(e.reverse(),t.reverse(),i.reverse())}function h(){for(let u=A,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:t,transparent:i,init:r,push:c,unshift:o,finish:h,sort:l}}function Qm(){let n=new WeakMap;function A(t,i){let r=n.get(t),s;return r===void 0?(s=new Hh,n.set(t,[s])):i>=r.length?(s=new Hh,r.push(s)):s=r[i],s}function e(){n=new WeakMap}return{get:A,dispose:e}}function Om(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let e;switch(A.type){case"DirectionalLight":e={direction:new R,color:new DA};break;case"SpotLight":e={position:new R,direction:new R,color:new DA,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new DA,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new DA,groundColor:new DA};break;case"RectAreaLight":e={color:new DA,position:new R,halfWidth:new R,halfHeight:new R};break}return n[A.id]=e,e}}}function km(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let e;switch(A.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kA};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kA};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kA,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[A.id]=e,e}}}var Gm=0;function zm(n,A){return(A.castShadow?2:0)-(n.castShadow?2:0)+(A.map?1:0)-(n.map?1:0)}function Hm(n){let A=new Om,e=km(),t={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)t.probe.push(new R);let i=new R,r=new QA,s=new QA;function a(o){let l=0,h=0,u=0;for(let C=0;C<9;C++)t.probe[C].set(0,0,0);let f=0,m=0,w=0,p=0,d=0,M=0,E=0,b=0,y=0,_=0,S=0;o.sort(zm);for(let C=0,P=o.length;C<P;C++){let T=o[C],F=T.color,z=T.intensity,q=T.distance,N=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Sn?N=T.shadow.map.texture:N=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)l+=F.r*z,h+=F.g*z,u+=F.b*z;else if(T.isLightProbe){for(let W=0;W<9;W++)t.probe[W].addScaledVector(T.sh.coefficients[W],z);S++}else if(T.isDirectionalLight){let W=A.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let H=T.shadow,$=e.get(T);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,t.directionalShadow[f]=$,t.directionalShadowMap[f]=N,t.directionalShadowMatrix[f]=T.shadow.matrix,M++}t.directional[f]=W,f++}else if(T.isSpotLight){let W=A.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(F).multiplyScalar(z),W.distance=q,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,t.spot[w]=W;let H=T.shadow;if(T.map&&(t.spotLightMap[y]=T.map,y++,H.updateMatrices(T),T.castShadow&&_++),t.spotLightMatrix[w]=H.matrix,T.castShadow){let $=e.get(T);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,t.spotShadow[w]=$,t.spotShadowMap[w]=N,b++}w++}else if(T.isRectAreaLight){let W=A.get(T);W.color.copy(F).multiplyScalar(z),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),t.rectArea[p]=W,p++}else if(T.isPointLight){let W=A.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let H=T.shadow,$=e.get(T);$.shadowIntensity=H.intensity,$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,t.pointShadow[m]=$,t.pointShadowMap[m]=N,t.pointShadowMatrix[m]=T.shadow.matrix,E++}t.point[m]=W,m++}else if(T.isHemisphereLight){let W=A.get(T);W.skyColor.copy(T.color).multiplyScalar(z),W.groundColor.copy(T.groundColor).multiplyScalar(z),t.hemi[d]=W,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(t.rectAreaLTC1=fA.LTC_FLOAT_1,t.rectAreaLTC2=fA.LTC_FLOAT_2):(t.rectAreaLTC1=fA.LTC_HALF_1,t.rectAreaLTC2=fA.LTC_HALF_2)),t.ambient[0]=l,t.ambient[1]=h,t.ambient[2]=u;let x=t.hash;(x.directionalLength!==f||x.pointLength!==m||x.spotLength!==w||x.rectAreaLength!==p||x.hemiLength!==d||x.numDirectionalShadows!==M||x.numPointShadows!==E||x.numSpotShadows!==b||x.numSpotMaps!==y||x.numLightProbes!==S)&&(t.directional.length=f,t.spot.length=w,t.rectArea.length=p,t.point.length=m,t.hemi.length=d,t.directionalShadow.length=M,t.directionalShadowMap.length=M,t.pointShadow.length=E,t.pointShadowMap.length=E,t.spotShadow.length=b,t.spotShadowMap.length=b,t.directionalShadowMatrix.length=M,t.pointShadowMatrix.length=E,t.spotLightMatrix.length=b+y-_,t.spotLightMap.length=y,t.numSpotLightShadowsWithMaps=_,t.numLightProbes=S,x.directionalLength=f,x.pointLength=m,x.spotLength=w,x.rectAreaLength=p,x.hemiLength=d,x.numDirectionalShadows=M,x.numPointShadows=E,x.numSpotShadows=b,x.numSpotMaps=y,x.numLightProbes=S,t.version=Gm++)}function c(o,l){let h=0,u=0,f=0,m=0,w=0,p=l.matrixWorldInverse;for(let d=0,M=o.length;d<M;d++){let E=o[d];if(E.isDirectionalLight){let b=t.directional[h];b.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),h++}else if(E.isSpotLight){let b=t.spot[f];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),f++}else if(E.isRectAreaLight){let b=t.rectArea[m];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(p),s.identity(),r.copy(E.matrixWorld),r.premultiply(p),s.extractRotation(r),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),m++}else if(E.isPointLight){let b=t.point[u];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(p),u++}else if(E.isHemisphereLight){let b=t.hemi[w];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(p),w++}}}return{setup:a,setupView:c,state:t}}function Vh(n){let A=new Hm(n),e=[],t=[],i=[];function r(u){h.camera=u,e.length=0,t.length=0,i.length=0}function s(u){e.push(u)}function a(u){t.push(u)}function c(u){i.push(u)}function o(){A.setup(e)}function l(u){A.setupView(e,u)}let h={lightsArray:e,shadowsArray:t,lightProbeGridArray:i,camera:null,lights:A,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a,pushLightProbeGrid:c}}function Vm(n){let A=new WeakMap;function e(i,r=0){let s=A.get(i),a;return s===void 0?(a=new Vh(n),A.set(i,[a])):r>=s.length?(a=new Vh(n),s.push(a)):a=s[r],a}function t(){A=new WeakMap}return{get:e,dispose:t}}var Wm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ym=`uniform sampler2D shadow_pass;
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
}`,Jm=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],qm=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Wh=new QA,Hr=new R,uc=new R;function Km(n,A,e){let t=new Di,i=new kA,r=new kA,s=new le,a=new Qs,c=new Os,o={},l=e.maxTextureSize,h={[vt]:Je,[Je]:vt,[ze]:ze},u=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kA},radius:{value:4}},vertexShader:Wm,fragmentShader:Ym}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ie;m.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new he(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let d=this.type;this.render=function(_,S,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===kl&&(SA("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Dr);let C=n.getRenderTarget(),P=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Nt),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=d!==this.type;z&&S.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(N=>N.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,N=_.length;q<N;q++){let W=_[q],H=W.shadow;if(H===void 0){SA("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let $=H.getFrameExtents();i.multiply($),r.copy(H.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(r.x=Math.floor(l/$.x),i.x=r.x*$.x,H.mapSize.x=r.x),i.y>l&&(r.y=Math.floor(l/$.y),i.y=r.y*$.y,H.mapSize.y=r.y));let tA=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=tA,H.map===null||z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Oi){if(W.isPointLight){SA("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new rt(i.x,i.y,{format:Sn,type:Qt,minFilter:we,magFilter:we,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new tn(i.x,i.y,st),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Rt,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ce,H.map.depthTexture.magFilter=Ce}else W.isPointLight?(H.map=new Oa(i.x),H.map.depthTexture=new Us(i.x,Et)):(H.map=new rt(i.x,i.y),H.map.depthTexture=new tn(i.x,i.y,Et)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Rt,this.type===Dr?(H.map.depthTexture.compareFunction=tA?Ua:La,H.map.depthTexture.minFilter=we,H.map.depthTexture.magFilter=we):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ce,H.map.depthTexture.magFilter=Ce);H.camera.updateProjectionMatrix()}let iA=H.map.isWebGLCubeRenderTarget?6:1;for(let uA=0;uA<iA;uA++){if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,uA),n.clear();else{uA===0&&(n.setRenderTarget(H.map),n.clear());let mA=H.getViewport(uA);s.set(r.x*mA.x,r.y*mA.y,r.x*mA.z,r.y*mA.w),F.viewport(s)}if(W.isPointLight){let mA=H.camera,XA=H.matrix,se=W.distance||mA.far;se!==mA.far&&(mA.far=se,mA.updateProjectionMatrix()),Hr.setFromMatrixPosition(W.matrixWorld),mA.position.copy(Hr),uc.copy(mA.position),uc.add(Jm[uA]),mA.up.copy(qm[uA]),mA.lookAt(uc),mA.updateMatrixWorld(),XA.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Wh.multiplyMatrices(mA.projectionMatrix,mA.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Wh,mA.coordinateSystem,mA.reversedDepth)}else H.updateMatrices(W);t=H.getFrustum(),b(S,x,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===Oi&&M(H,x),H.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(C,P,T)};function M(_,S){let x=A.update(w);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new rt(i.x,i.y,{format:Sn,type:Qt})),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(S,null,x,u,w,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(S,null,x,f,w,null)}function E(_,S,x,C){let P=null,T=x.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(T!==void 0)P=T;else if(P=x.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let F=P.uuid,z=S.uuid,q=o[F];q===void 0&&(q={},o[F]=q);let N=q[z];N===void 0&&(N=P.clone(),q[z]=N,S.addEventListener("dispose",y)),P=N}if(P.visible=S.visible,P.wireframe=S.wireframe,C===Oi?P.side=S.shadowSide!==null?S.shadowSide:S.side:P.side=S.shadowSide!==null?S.shadowSide:h[S.side],P.alphaMap=S.alphaMap,P.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,P.map=S.map,P.clipShadows=S.clipShadows,P.clippingPlanes=S.clippingPlanes,P.clipIntersection=S.clipIntersection,P.displacementMap=S.displacementMap,P.displacementScale=S.displacementScale,P.displacementBias=S.displacementBias,P.wireframeLinewidth=S.wireframeLinewidth,P.linewidth=S.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let F=n.properties.get(P);F.light=x}return P}function b(_,S,x,C,P){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&P===Oi)&&(!_.frustumCulled||t.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,_.matrixWorld);let z=A.update(_),q=_.material;if(Array.isArray(q)){let N=z.groups;for(let W=0,H=N.length;W<H;W++){let $=N[W],tA=q[$.materialIndex];if(tA&&tA.visible){let iA=E(_,tA,C,P);_.onBeforeShadow(n,_,S,x,z,iA,$),n.renderBufferDirect(x,null,z,iA,_,$),_.onAfterShadow(n,_,S,x,z,iA,$)}}}else if(q.visible){let N=E(_,q,C,P);_.onBeforeShadow(n,_,S,x,z,N,null),n.renderBufferDirect(x,null,z,N,_,null),_.onAfterShadow(n,_,S,x,z,N,null)}}let F=_.children;for(let z=0,q=F.length;z<q;z++)b(F[z],S,x,C,P)}function y(_){_.target.removeEventListener("dispose",y);for(let x in o){let C=o[x],P=_.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function jm(n,A){function e(){let D=!1,cA=new le,Z=null,lA=new le(0,0,0,0);return{setMask:function(dA){Z!==dA&&!D&&(n.colorMask(dA,dA,dA,dA),Z=dA)},setLocked:function(dA){D=dA},setClear:function(dA,eA,Q,X,xA){xA===!0&&(dA*=X,eA*=X,Q*=X),cA.set(dA,eA,Q,X),lA.equals(cA)===!1&&(n.clearColor(dA,eA,Q,X),lA.copy(cA))},reset:function(){D=!1,Z=null,lA.set(-1,0,0,0)}}}function t(){let D=!1,cA=!1,Z=null,lA=null,dA=null;return{setReversed:function(eA){if(cA!==eA){let Q=A.get("EXT_clip_control");eA?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),cA=eA;let X=dA;dA=null,this.setClear(X)}},getReversed:function(){return cA},setTest:function(eA){eA?AA(n.DEPTH_TEST):bA(n.DEPTH_TEST)},setMask:function(eA){Z!==eA&&!D&&(n.depthMask(eA),Z=eA)},setFunc:function(eA){if(cA&&(eA=vh[eA]),lA!==eA){switch(eA){case ys:n.depthFunc(n.NEVER);break;case Es:n.depthFunc(n.ALWAYS);break;case Bs:n.depthFunc(n.LESS);break;case On:n.depthFunc(n.LEQUAL);break;case Cs:n.depthFunc(n.EQUAL);break;case Ss:n.depthFunc(n.GEQUAL);break;case Ps:n.depthFunc(n.GREATER);break;case Ts:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lA=eA}},setLocked:function(eA){D=eA},setClear:function(eA){dA!==eA&&(dA=eA,cA&&(eA=1-eA),n.clearDepth(eA))},reset:function(){D=!1,Z=null,lA=null,dA=null,cA=!1}}}function i(){let D=!1,cA=null,Z=null,lA=null,dA=null,eA=null,Q=null,X=null,xA=null;return{setTest:function(EA){D||(EA?AA(n.STENCIL_TEST):bA(n.STENCIL_TEST))},setMask:function(EA){cA!==EA&&!D&&(n.stencilMask(EA),cA=EA)},setFunc:function(EA,ae,fe){(Z!==EA||lA!==ae||dA!==fe)&&(n.stencilFunc(EA,ae,fe),Z=EA,lA=ae,dA=fe)},setOp:function(EA,ae,fe){(eA!==EA||Q!==ae||X!==fe)&&(n.stencilOp(EA,ae,fe),eA=EA,Q=ae,X=fe)},setLocked:function(EA){D=EA},setClear:function(EA){xA!==EA&&(n.clearStencil(EA),xA=EA)},reset:function(){D=!1,cA=null,Z=null,lA=null,dA=null,eA=null,Q=null,X=null,xA=null}}}let r=new e,s=new t,a=new i,c=new WeakMap,o=new WeakMap,l={},h={},u={},f=new WeakMap,m=[],w=null,p=!1,d=null,M=null,E=null,b=null,y=null,_=null,S=null,x=new DA(0,0,0),C=0,P=!1,T=null,F=null,z=null,q=null,N=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,tA=n.getParameter(n.VERSION);tA.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(tA)[1]),H=$>=1):tA.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(tA)[1]),H=$>=2);let iA=null,uA={},mA=n.getParameter(n.SCISSOR_BOX),XA=n.getParameter(n.VIEWPORT),se=new le().fromArray(mA),jA=new le().fromArray(XA);function K(D,cA,Z,lA){let dA=new Uint8Array(4),eA=n.createTexture();n.bindTexture(D,eA),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Q=0;Q<Z;Q++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(cA,0,n.RGBA,1,1,lA,0,n.RGBA,n.UNSIGNED_BYTE,dA):n.texImage2D(cA+Q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dA);return eA}let rA={};rA[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),rA[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),rA[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),rA[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),AA(n.DEPTH_TEST),s.setFunc(On),WA(!1),$A(Lo),AA(n.CULL_FACE),GA(Nt);function AA(D){l[D]!==!0&&(n.enable(D),l[D]=!0)}function bA(D){l[D]!==!1&&(n.disable(D),l[D]=!1)}function BA(D,cA){return u[D]!==cA?(n.bindFramebuffer(D,cA),u[D]=cA,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=cA),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=cA),!0):!1}function yA(D,cA){let Z=m,lA=!1;if(D){Z=f.get(cA),Z===void 0&&(Z=[],f.set(cA,Z));let dA=D.textures;if(Z.length!==dA.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let eA=0,Q=dA.length;eA<Q;eA++)Z[eA]=n.COLOR_ATTACHMENT0+eA;Z.length=dA.length,lA=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,lA=!0);lA&&n.drawBuffers(Z)}function te(D){return w!==D?(n.useProgram(D),w=D,!0):!1}let LA={[_n]:n.FUNC_ADD,[zl]:n.FUNC_SUBTRACT,[Hl]:n.FUNC_REVERSE_SUBTRACT};LA[Vl]=n.MIN,LA[Wl]=n.MAX;let _A={[Yl]:n.ZERO,[Jl]:n.ONE,[ql]:n.SRC_COLOR,[Ms]:n.SRC_ALPHA,[Ah]:n.SRC_ALPHA_SATURATE,[Xl]:n.DST_COLOR,[jl]:n.DST_ALPHA,[Kl]:n.ONE_MINUS_SRC_COLOR,[_s]:n.ONE_MINUS_SRC_ALPHA,[$l]:n.ONE_MINUS_DST_COLOR,[Zl]:n.ONE_MINUS_DST_ALPHA,[eh]:n.CONSTANT_COLOR,[th]:n.ONE_MINUS_CONSTANT_COLOR,[nh]:n.CONSTANT_ALPHA,[ih]:n.ONE_MINUS_CONSTANT_ALPHA};function GA(D,cA,Z,lA,dA,eA,Q,X,xA,EA){if(D===Nt){p===!0&&(bA(n.BLEND),p=!1);return}if(p===!1&&(AA(n.BLEND),p=!0),D!==Gl){if(D!==d||EA!==P){if((M!==_n||y!==_n)&&(n.blendEquation(n.FUNC_ADD),M=_n,y=_n),EA)switch(D){case Qn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uo:n.blendFunc(n.ONE,n.ONE);break;case No:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:NA("WebGLState: Invalid blending: ",D);break}else switch(D){case Qn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case No:NA("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qo:NA("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:NA("WebGLState: Invalid blending: ",D);break}E=null,b=null,_=null,S=null,x.set(0,0,0),C=0,d=D,P=EA}return}dA=dA||cA,eA=eA||Z,Q=Q||lA,(cA!==M||dA!==y)&&(n.blendEquationSeparate(LA[cA],LA[dA]),M=cA,y=dA),(Z!==E||lA!==b||eA!==_||Q!==S)&&(n.blendFuncSeparate(_A[Z],_A[lA],_A[eA],_A[Q]),E=Z,b=lA,_=eA,S=Q),(X.equals(x)===!1||xA!==C)&&(n.blendColor(X.r,X.g,X.b,xA),x.copy(X),C=xA),d=D,P=!1}function OA(D,cA){D.side===ze?bA(n.CULL_FACE):AA(n.CULL_FACE);let Z=D.side===Je;cA&&(Z=!Z),WA(Z),D.blending===Qn&&D.transparent===!1?GA(Nt):GA(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),r.setMask(D.colorWrite);let lA=D.stencilWrite;a.setTest(lA),lA&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ae(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?AA(n.SAMPLE_ALPHA_TO_COVERAGE):bA(n.SAMPLE_ALPHA_TO_COVERAGE)}function WA(D){T!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),T=D)}function $A(D){D!==Ql?(AA(n.CULL_FACE),D!==F&&(D===Lo?n.cullFace(n.BACK):D===Ol?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bA(n.CULL_FACE),F=D}function ie(D){D!==z&&(H&&n.lineWidth(D),z=D)}function Ae(D,cA,Z){D?(AA(n.POLYGON_OFFSET_FILL),(q!==cA||N!==Z)&&(q=cA,N=Z,s.getReversed()&&(cA=-cA),n.polygonOffset(cA,Z))):bA(n.POLYGON_OFFSET_FILL)}function IA(D){D?AA(n.SCISSOR_TEST):bA(n.SCISSOR_TEST)}function UA(D){D===void 0&&(D=n.TEXTURE0+W-1),iA!==D&&(n.activeTexture(D),iA=D)}function I(D,cA,Z){Z===void 0&&(iA===null?Z=n.TEXTURE0+W-1:Z=iA);let lA=uA[Z];lA===void 0&&(lA={type:void 0,texture:void 0},uA[Z]=lA),(lA.type!==D||lA.texture!==cA)&&(iA!==Z&&(n.activeTexture(Z),iA=Z),n.bindTexture(D,cA||rA[D]),lA.type=D,lA.texture=cA)}function ue(){let D=uA[iA];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function YA(){try{n.compressedTexImage2D(...arguments)}catch(D){NA("WebGLState:",D)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(D){NA("WebGLState:",D)}}function g(){try{n.texSubImage2D(...arguments)}catch(D){NA("WebGLState:",D)}}function U(){try{n.texSubImage3D(...arguments)}catch(D){NA("WebGLState:",D)}}function O(){try{n.compressedTexSubImage2D(...arguments)}catch(D){NA("WebGLState:",D)}}function Y(){try{n.compressedTexSubImage3D(...arguments)}catch(D){NA("WebGLState:",D)}}function nA(){try{n.texStorage2D(...arguments)}catch(D){NA("WebGLState:",D)}}function aA(){try{n.texStorage3D(...arguments)}catch(D){NA("WebGLState:",D)}}function J(){try{n.texImage2D(...arguments)}catch(D){NA("WebGLState:",D)}}function j(){try{n.texImage3D(...arguments)}catch(D){NA("WebGLState:",D)}}function sA(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function wA(D,cA){h[D]!==cA&&(n.pixelStorei(D,cA),h[D]=cA)}function oA(D){se.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),se.copy(D))}function hA(D){jA.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),jA.copy(D))}function PA(D,cA){let Z=o.get(cA);Z===void 0&&(Z=new WeakMap,o.set(cA,Z));let lA=Z.get(D);lA===void 0&&(lA=n.getUniformBlockIndex(cA,D.name),Z.set(D,lA))}function FA(D,cA){let lA=o.get(cA).get(D);c.get(cA)!==lA&&(n.uniformBlockBinding(cA,lA,D.__bindingPointIndex),c.set(cA,lA))}function HA(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},h={},iA=null,uA={},u={},f=new WeakMap,m=[],w=null,p=!1,d=null,M=null,E=null,b=null,y=null,_=null,S=null,x=new DA(0,0,0),C=0,P=!1,T=null,F=null,z=null,q=null,N=null,se.set(0,0,n.canvas.width,n.canvas.height),jA.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:AA,disable:bA,bindFramebuffer:BA,drawBuffers:yA,useProgram:te,setBlending:GA,setMaterial:OA,setFlipSided:WA,setCullFace:$A,setLineWidth:ie,setPolygonOffset:Ae,setScissorTest:IA,activeTexture:UA,bindTexture:I,unbindTexture:ue,compressedTexImage2D:YA,compressedTexImage3D:B,texImage2D:J,texImage3D:j,pixelStorei:wA,getParameter:sA,updateUBOMapping:PA,uniformBlockBinding:FA,texStorage2D:nA,texStorage3D:aA,texSubImage2D:g,texSubImage3D:U,compressedTexSubImage2D:O,compressedTexSubImage3D:Y,scissor:oA,viewport:hA,reset:HA}}function Zm(n,A,e,t,i,r,s){let a=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new kA,l=new WeakMap,h=new Set,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(B,g){return m?new OffscreenCanvas(B,g):wi("canvas")}function p(B,g,U){let O=1,Y=YA(B);if((Y.width>U||Y.height>U)&&(O=U/Math.max(Y.width,Y.height)),O<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let nA=Math.floor(O*Y.width),aA=Math.floor(O*Y.height);u===void 0&&(u=w(nA,aA));let J=g?w(nA,aA):u;return J.width=nA,J.height=aA,J.getContext("2d").drawImage(B,0,0,nA,aA),SA("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+nA+"x"+aA+")."),J}else return"data"in B&&SA("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),B;return B}function d(B){return B.generateMipmaps}function M(B){n.generateMipmap(B)}function E(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(B,g,U,O,Y,nA=!1){if(B!==null){if(n[B]!==void 0)return n[B];SA("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let aA;O&&(aA=A.get("EXT_texture_norm16"),aA||SA("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=g;if(g===n.RED&&(U===n.FLOAT&&(J=n.R32F),U===n.HALF_FLOAT&&(J=n.R16F),U===n.UNSIGNED_BYTE&&(J=n.R8),U===n.UNSIGNED_SHORT&&aA&&(J=aA.R16_EXT),U===n.SHORT&&aA&&(J=aA.R16_SNORM_EXT)),g===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(J=n.R8UI),U===n.UNSIGNED_SHORT&&(J=n.R16UI),U===n.UNSIGNED_INT&&(J=n.R32UI),U===n.BYTE&&(J=n.R8I),U===n.SHORT&&(J=n.R16I),U===n.INT&&(J=n.R32I)),g===n.RG&&(U===n.FLOAT&&(J=n.RG32F),U===n.HALF_FLOAT&&(J=n.RG16F),U===n.UNSIGNED_BYTE&&(J=n.RG8),U===n.UNSIGNED_SHORT&&aA&&(J=aA.RG16_EXT),U===n.SHORT&&aA&&(J=aA.RG16_SNORM_EXT)),g===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(J=n.RG8UI),U===n.UNSIGNED_SHORT&&(J=n.RG16UI),U===n.UNSIGNED_INT&&(J=n.RG32UI),U===n.BYTE&&(J=n.RG8I),U===n.SHORT&&(J=n.RG16I),U===n.INT&&(J=n.RG32I)),g===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(J=n.RGB8UI),U===n.UNSIGNED_SHORT&&(J=n.RGB16UI),U===n.UNSIGNED_INT&&(J=n.RGB32UI),U===n.BYTE&&(J=n.RGB8I),U===n.SHORT&&(J=n.RGB16I),U===n.INT&&(J=n.RGB32I)),g===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),U===n.UNSIGNED_INT&&(J=n.RGBA32UI),U===n.BYTE&&(J=n.RGBA8I),U===n.SHORT&&(J=n.RGBA16I),U===n.INT&&(J=n.RGBA32I)),g===n.RGB&&(U===n.UNSIGNED_SHORT&&aA&&(J=aA.RGB16_EXT),U===n.SHORT&&aA&&(J=aA.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),g===n.RGBA){let j=nA?or:KA.getTransfer(Y);U===n.FLOAT&&(J=n.RGBA32F),U===n.HALF_FLOAT&&(J=n.RGBA16F),U===n.UNSIGNED_BYTE&&(J=j===re?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&aA&&(J=aA.RGBA16_EXT),U===n.SHORT&&aA&&(J=aA.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&A.get("EXT_color_buffer_float"),J}function y(B,g){let U;return B?g===null||g===Et||g===zi?U=n.DEPTH24_STENCIL8:g===st?U=n.DEPTH32F_STENCIL8:g===Gi&&(U=n.DEPTH24_STENCIL8,SA("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Et||g===zi?U=n.DEPTH_COMPONENT24:g===st?U=n.DEPTH_COMPONENT32F:g===Gi&&(U=n.DEPTH_COMPONENT16),U}function _(B,g){return d(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ce&&B.minFilter!==we?Math.log2(Math.max(g.width,g.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?g.mipmaps.length:1}function S(B){let g=B.target;g.removeEventListener("dispose",S),C(g),g.isVideoTexture&&l.delete(g),g.isHTMLTexture&&h.delete(g)}function x(B){let g=B.target;g.removeEventListener("dispose",x),T(g)}function C(B){let g=t.get(B);if(g.__webglInit===void 0)return;let U=B.source,O=f.get(U);if(O){let Y=O[g.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&P(B),Object.keys(O).length===0&&f.delete(U)}t.remove(B)}function P(B){let g=t.get(B);n.deleteTexture(g.__webglTexture);let U=B.source,O=f.get(U);delete O[g.__cacheKey],s.memory.textures--}function T(B){let g=t.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),t.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(g.__webglFramebuffer[O]))for(let Y=0;Y<g.__webglFramebuffer[O].length;Y++)n.deleteFramebuffer(g.__webglFramebuffer[O][Y]);else n.deleteFramebuffer(g.__webglFramebuffer[O]);g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer[O])}else{if(Array.isArray(g.__webglFramebuffer))for(let O=0;O<g.__webglFramebuffer.length;O++)n.deleteFramebuffer(g.__webglFramebuffer[O]);else n.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&n.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let O=0;O<g.__webglColorRenderbuffer.length;O++)g.__webglColorRenderbuffer[O]&&n.deleteRenderbuffer(g.__webglColorRenderbuffer[O]);g.__webglDepthRenderbuffer&&n.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=B.textures;for(let O=0,Y=U.length;O<Y;O++){let nA=t.get(U[O]);nA.__webglTexture&&(n.deleteTexture(nA.__webglTexture),s.memory.textures--),t.remove(U[O])}t.remove(B)}let F=0;function z(){F=0}function q(){return F}function N(B){F=B}function W(){let B=F;return B>=i.maxTextures&&SA("WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+i.maxTextures),F+=1,B}function H(B){let g=[];return g.push(B.wrapS),g.push(B.wrapT),g.push(B.wrapR||0),g.push(B.magFilter),g.push(B.minFilter),g.push(B.anisotropy),g.push(B.internalFormat),g.push(B.format),g.push(B.type),g.push(B.generateMipmaps),g.push(B.premultiplyAlpha),g.push(B.flipY),g.push(B.unpackAlignment),g.push(B.colorSpace),g.join()}function $(B,g){let U=t.get(B);if(B.isVideoTexture&&I(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&U.__version!==B.version){let O=B.image;if(O===null)SA("WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)SA("WebGLRenderer: Texture marked for update but image is incomplete");else{bA(U,B,g);return}}else B.isExternalTexture&&(U.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+g)}function tA(B,g){let U=t.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&U.__version!==B.version){bA(U,B,g);return}else B.isExternalTexture&&(U.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+g)}function iA(B,g){let U=t.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&U.__version!==B.version){bA(U,B,g);return}e.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+g)}function uA(B,g){let U=t.get(B);if(B.isCubeDepthTexture!==!0&&B.version>0&&U.__version!==B.version){BA(U,B,g);return}e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+g)}let mA={[wt]:n.REPEAT,[ht]:n.CLAMP_TO_EDGE,[bi]:n.MIRRORED_REPEAT},XA={[Ce]:n.NEAREST,[Zs]:n.NEAREST_MIPMAP_NEAREST,[Jn]:n.NEAREST_MIPMAP_LINEAR,[we]:n.LINEAR,[ki]:n.LINEAR_MIPMAP_NEAREST,[yt]:n.LINEAR_MIPMAP_LINEAR},se={[hh]:n.NEVER,[gh]:n.ALWAYS,[uh]:n.LESS,[La]:n.LEQUAL,[dh]:n.EQUAL,[Ua]:n.GEQUAL,[fh]:n.GREATER,[ph]:n.NOTEQUAL};function jA(B,g){if(g.type===st&&A.has("OES_texture_float_linear")===!1&&(g.magFilter===we||g.magFilter===ki||g.magFilter===Jn||g.magFilter===yt||g.minFilter===we||g.minFilter===ki||g.minFilter===Jn||g.minFilter===yt)&&SA("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,mA[g.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,mA[g.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,mA[g.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,XA[g.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,XA[g.minFilter]),g.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,se[g.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ce||g.minFilter!==Jn&&g.minFilter!==yt||g.type===st&&A.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||t.get(g).__currentAnisotropy){let U=A.get("EXT_texture_filter_anisotropic");n.texParameterf(B,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,i.getMaxAnisotropy())),t.get(g).__currentAnisotropy=g.anisotropy}}}function K(B,g){let U=!1;B.__webglInit===void 0&&(B.__webglInit=!0,g.addEventListener("dispose",S));let O=g.source,Y=f.get(O);Y===void 0&&(Y={},f.set(O,Y));let nA=H(g);if(nA!==B.__cacheKey){Y[nA]===void 0&&(Y[nA]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,U=!0),Y[nA].usedTimes++;let aA=Y[B.__cacheKey];aA!==void 0&&(Y[B.__cacheKey].usedTimes--,aA.usedTimes===0&&P(g)),B.__cacheKey=nA,B.__webglTexture=Y[nA].texture}return U}function rA(B,g,U){return Math.floor(Math.floor(B/U)/g)}function AA(B,g,U,O){let nA=B.updateRanges;if(nA.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,g.width,g.height,U,O,g.data);else{nA.sort((wA,oA)=>wA.start-oA.start);let aA=0;for(let wA=1;wA<nA.length;wA++){let oA=nA[aA],hA=nA[wA],PA=oA.start+oA.count,FA=rA(hA.start,g.width,4),HA=rA(oA.start,g.width,4);hA.start<=PA+1&&FA===HA&&rA(hA.start+hA.count-1,g.width,4)===FA?oA.count=Math.max(oA.count,hA.start+hA.count-oA.start):(++aA,nA[aA]=hA)}nA.length=aA+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),sA=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,g.width);for(let wA=0,oA=nA.length;wA<oA;wA++){let hA=nA[wA],PA=Math.floor(hA.start/4),FA=Math.ceil(hA.count/4),HA=PA%g.width,D=Math.floor(PA/g.width),cA=FA,Z=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,HA),e.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,HA,D,cA,Z,U,O,g.data)}B.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,sA)}}function bA(B,g,U){let O=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(O=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(O=n.TEXTURE_3D);let Y=K(B,g),nA=g.source;e.bindTexture(O,B.__webglTexture,n.TEXTURE0+U);let aA=t.get(nA);if(nA.version!==aA.__version||Y===!0){if(e.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let Z=KA.getPrimaries(KA.workingColorSpace),lA=g.colorSpace===hn?null:KA.getPrimaries(g.colorSpace),dA=g.colorSpace===hn||Z===lA?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dA)}e.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment);let j=p(g.image,!1,i.maxTextureSize);j=ue(g,j);let sA=r.convert(g.format,g.colorSpace),wA=r.convert(g.type),oA=b(g.internalFormat,sA,wA,g.normalized,g.colorSpace,g.isVideoTexture);jA(O,g);let hA,PA=g.mipmaps,FA=g.isVideoTexture!==!0,HA=aA.__version===void 0||Y===!0,D=nA.dataReady,cA=_(g,j);if(g.isDepthTexture)oA=y(g.format===Cn,g.type),HA&&(FA?e.texStorage2D(n.TEXTURE_2D,1,oA,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,oA,j.width,j.height,0,sA,wA,null));else if(g.isDataTexture)if(PA.length>0){FA&&HA&&e.texStorage2D(n.TEXTURE_2D,cA,oA,PA[0].width,PA[0].height);for(let Z=0,lA=PA.length;Z<lA;Z++)hA=PA[Z],FA?D&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,hA.width,hA.height,sA,wA,hA.data):e.texImage2D(n.TEXTURE_2D,Z,oA,hA.width,hA.height,0,sA,wA,hA.data);g.generateMipmaps=!1}else FA?(HA&&e.texStorage2D(n.TEXTURE_2D,cA,oA,j.width,j.height),D&&AA(g,j,sA,wA)):e.texImage2D(n.TEXTURE_2D,0,oA,j.width,j.height,0,sA,wA,j.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){FA&&HA&&e.texStorage3D(n.TEXTURE_2D_ARRAY,cA,oA,PA[0].width,PA[0].height,j.depth);for(let Z=0,lA=PA.length;Z<lA;Z++)if(hA=PA[Z],g.format!==at)if(sA!==null)if(FA){if(D)if(g.layerUpdates.size>0){let dA=sc(hA.width,hA.height,g.format,g.type);for(let eA of g.layerUpdates){let Q=hA.data.subarray(eA*dA/hA.data.BYTES_PER_ELEMENT,(eA+1)*dA/hA.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,eA,hA.width,hA.height,1,sA,Q)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,hA.width,hA.height,j.depth,sA,hA.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,oA,hA.width,hA.height,j.depth,0,hA.data,0,0);else SA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else FA?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,hA.width,hA.height,j.depth,sA,wA,hA.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,oA,hA.width,hA.height,j.depth,0,sA,wA,hA.data)}else{FA&&HA&&e.texStorage2D(n.TEXTURE_2D,cA,oA,PA[0].width,PA[0].height);for(let Z=0,lA=PA.length;Z<lA;Z++)hA=PA[Z],g.format!==at?sA!==null?FA?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,hA.width,hA.height,sA,hA.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,oA,hA.width,hA.height,0,hA.data):SA("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):FA?D&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,hA.width,hA.height,sA,wA,hA.data):e.texImage2D(n.TEXTURE_2D,Z,oA,hA.width,hA.height,0,sA,wA,hA.data)}else if(g.isDataArrayTexture)if(FA){if(HA&&e.texStorage3D(n.TEXTURE_2D_ARRAY,cA,oA,j.width,j.height,j.depth),D)if(g.layerUpdates.size>0){let Z=sc(j.width,j.height,g.format,g.type);for(let lA of g.layerUpdates){let dA=j.data.subarray(lA*Z/j.data.BYTES_PER_ELEMENT,(lA+1)*Z/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lA,j.width,j.height,1,sA,wA,dA)}g.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,sA,wA,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,oA,j.width,j.height,j.depth,0,sA,wA,j.data);else if(g.isData3DTexture)FA?(HA&&e.texStorage3D(n.TEXTURE_3D,cA,oA,j.width,j.height,j.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,sA,wA,j.data)):e.texImage3D(n.TEXTURE_3D,0,oA,j.width,j.height,j.depth,0,sA,wA,j.data);else if(g.isFramebufferTexture){if(HA)if(FA)e.texStorage2D(n.TEXTURE_2D,cA,oA,j.width,j.height);else{let Z=j.width,lA=j.height;for(let dA=0;dA<cA;dA++)e.texImage2D(n.TEXTURE_2D,dA,oA,Z,lA,0,sA,wA,null),Z>>=1,lA>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in n){let Z=n.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),j.parentNode!==Z){Z.appendChild(j),h.add(g),Z.onpaint=lA=>{let dA=lA.changedElements;for(let eA of h)dA.includes(eA.image)&&(eA.needsUpdate=!0)},Z.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let dA=n.RGBA,eA=n.RGBA,Q=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,dA,eA,Q,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(PA.length>0){if(FA&&HA){let Z=YA(PA[0]);e.texStorage2D(n.TEXTURE_2D,cA,oA,Z.width,Z.height)}for(let Z=0,lA=PA.length;Z<lA;Z++)hA=PA[Z],FA?D&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,sA,wA,hA):e.texImage2D(n.TEXTURE_2D,Z,oA,sA,wA,hA);g.generateMipmaps=!1}else if(FA){if(HA){let Z=YA(j);e.texStorage2D(n.TEXTURE_2D,cA,oA,Z.width,Z.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,sA,wA,j)}else e.texImage2D(n.TEXTURE_2D,0,oA,sA,wA,j);d(g)&&M(O),aA.__version=nA.version,g.onUpdate&&g.onUpdate(g)}B.__version=g.version}function BA(B,g,U){if(g.image.length!==6)return;let O=K(B,g),Y=g.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+U);let nA=t.get(Y);if(Y.version!==nA.__version||O===!0){e.activeTexture(n.TEXTURE0+U);let aA=KA.getPrimaries(KA.workingColorSpace),J=g.colorSpace===hn?null:KA.getPrimaries(g.colorSpace),j=g.colorSpace===hn||aA===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let sA=g.isCompressedTexture||g.image[0].isCompressedTexture,wA=g.image[0]&&g.image[0].isDataTexture,oA=[];for(let eA=0;eA<6;eA++)!sA&&!wA?oA[eA]=p(g.image[eA],!0,i.maxCubemapSize):oA[eA]=wA?g.image[eA].image:g.image[eA],oA[eA]=ue(g,oA[eA]);let hA=oA[0],PA=r.convert(g.format,g.colorSpace),FA=r.convert(g.type),HA=b(g.internalFormat,PA,FA,g.normalized,g.colorSpace),D=g.isVideoTexture!==!0,cA=nA.__version===void 0||O===!0,Z=Y.dataReady,lA=_(g,hA);jA(n.TEXTURE_CUBE_MAP,g);let dA;if(sA){D&&cA&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lA,HA,hA.width,hA.height);for(let eA=0;eA<6;eA++){dA=oA[eA].mipmaps;for(let Q=0;Q<dA.length;Q++){let X=dA[Q];g.format!==at?PA!==null?D?Z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+eA,Q,0,0,X.width,X.height,PA,X.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+eA,Q,HA,X.width,X.height,0,X.data):SA("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+eA,Q,0,0,X.width,X.height,PA,FA,X.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+eA,Q,HA,X.width,X.height,0,PA,FA,X.data)}}}else{if(dA=g.mipmaps,D&&cA){dA.length>0&&lA++;let eA=YA(oA[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lA,HA,eA.width,eA.height)}for(let eA=0;eA<6;eA++)if(wA){D?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+eA,0,0,0,oA[eA].width,oA[eA].height,PA,FA,oA[eA].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+eA,0,HA,oA[eA].width,oA[eA].height,0,PA,FA,oA[eA].data);for(let Q=0;Q<dA.length;Q++){let xA=dA[Q].image[eA].image;D?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+eA,Q+1,0,0,xA.width,xA.height,PA,FA,xA.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+eA,Q+1,HA,xA.width,xA.height,0,PA,FA,xA.data)}}else{D?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+eA,0,0,0,PA,FA,oA[eA]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+eA,0,HA,PA,FA,oA[eA]);for(let Q=0;Q<dA.length;Q++){let X=dA[Q];D?Z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+eA,Q+1,0,0,PA,FA,X.image[eA]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+eA,Q+1,HA,PA,FA,X.image[eA])}}}d(g)&&M(n.TEXTURE_CUBE_MAP),nA.__version=Y.version,g.onUpdate&&g.onUpdate(g)}B.__version=g.version}function yA(B,g,U,O,Y,nA){let aA=r.convert(U.format,U.colorSpace),J=r.convert(U.type),j=b(U.internalFormat,aA,J,U.normalized,U.colorSpace),sA=t.get(g),wA=t.get(U);if(wA.__renderTarget=g,!sA.__hasExternalTextures){let oA=Math.max(1,g.width>>nA),hA=Math.max(1,g.height>>nA);Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?e.texImage3D(Y,nA,j,oA,hA,g.depth,0,aA,J,null):e.texImage2D(Y,nA,j,oA,hA,0,aA,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),UA(g)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,Y,wA.__webglTexture,0,IA(g)):(Y===n.TEXTURE_2D||Y>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,O,Y,wA.__webglTexture,nA),e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(B,g,U){if(n.bindRenderbuffer(n.RENDERBUFFER,B),g.depthBuffer){let O=g.depthTexture,Y=O&&O.isDepthTexture?O.type:null,nA=y(g.stencilBuffer,Y),aA=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;UA(g)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,IA(g),nA,g.width,g.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,IA(g),nA,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,nA,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,aA,n.RENDERBUFFER,B)}else{let O=g.textures;for(let Y=0;Y<O.length;Y++){let nA=O[Y],aA=r.convert(nA.format,nA.colorSpace),J=r.convert(nA.type),j=b(nA.internalFormat,aA,J,nA.normalized,nA.colorSpace);UA(g)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,IA(g),j,g.width,g.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,IA(g),j,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,j,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function LA(B,g,U){let O=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=t.get(g.depthTexture);if(Y.__renderTarget=g,(!Y.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),O){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,g.depthTexture.addEventListener("dispose",S)),Y.__webglTexture===void 0){Y.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),jA(n.TEXTURE_CUBE_MAP,g.depthTexture);let sA=r.convert(g.depthTexture.format),wA=r.convert(g.depthTexture.type),oA;g.depthTexture.format===Rt?oA=n.DEPTH_COMPONENT24:g.depthTexture.format===Cn&&(oA=n.DEPTH24_STENCIL8);for(let hA=0;hA<6;hA++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+hA,0,oA,g.width,g.height,0,sA,wA,null)}}else $(g.depthTexture,0);let nA=Y.__webglTexture,aA=IA(g),J=O?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,j=g.depthTexture.format===Cn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(g.depthTexture.format===Rt)UA(g)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,J,nA,0,aA):n.framebufferTexture2D(n.FRAMEBUFFER,j,J,nA,0);else if(g.depthTexture.format===Cn)UA(g)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,J,nA,0,aA):n.framebufferTexture2D(n.FRAMEBUFFER,j,J,nA,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _A(B){let g=t.get(B),U=B.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==B.depthTexture){let O=B.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),O){let Y=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,O.removeEventListener("dispose",Y)};O.addEventListener("dispose",Y),g.__depthDisposeCallback=Y}g.__boundDepthTexture=O}if(B.depthTexture&&!g.__autoAllocateDepthBuffer)if(U)for(let O=0;O<6;O++)LA(g.__webglFramebuffer[O],B,O);else{let O=B.texture.mipmaps;O&&O.length>0?LA(g.__webglFramebuffer[0],B,0):LA(g.__webglFramebuffer,B,0)}else if(U){g.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[O]),g.__webglDepthbuffer[O]===void 0)g.__webglDepthbuffer[O]=n.createRenderbuffer(),te(g.__webglDepthbuffer[O],B,!1);else{let Y=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nA=g.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,nA),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,nA)}}else{let O=B.texture.mipmaps;if(O&&O.length>0?e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=n.createRenderbuffer(),te(g.__webglDepthbuffer,B,!1);else{let Y=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nA=g.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nA),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,nA)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function GA(B,g,U){let O=t.get(B);g!==void 0&&yA(O.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&_A(B)}function OA(B){let g=B.texture,U=t.get(B),O=t.get(g);B.addEventListener("dispose",x);let Y=B.textures,nA=B.isWebGLCubeRenderTarget===!0,aA=Y.length>1;if(aA||(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=g.version,s.memory.textures++),nA){U.__webglFramebuffer=[];for(let J=0;J<6;J++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[J]=[];for(let j=0;j<g.mipmaps.length;j++)U.__webglFramebuffer[J][j]=n.createFramebuffer()}else U.__webglFramebuffer[J]=n.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let J=0;J<g.mipmaps.length;J++)U.__webglFramebuffer[J]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(aA)for(let J=0,j=Y.length;J<j;J++){let sA=t.get(Y[J]);sA.__webglTexture===void 0&&(sA.__webglTexture=n.createTexture(),s.memory.textures++)}if(B.samples>0&&UA(B)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let J=0;J<Y.length;J++){let j=Y[J];U.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[J]);let sA=r.convert(j.format,j.colorSpace),wA=r.convert(j.type),oA=b(j.internalFormat,sA,wA,j.normalized,j.colorSpace,B.isXRRenderTarget===!0),hA=IA(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,hA,oA,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,U.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),te(U.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nA){e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),jA(n.TEXTURE_CUBE_MAP,g);for(let J=0;J<6;J++)if(g.mipmaps&&g.mipmaps.length>0)for(let j=0;j<g.mipmaps.length;j++)yA(U.__webglFramebuffer[J][j],B,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else yA(U.__webglFramebuffer[J],B,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);d(g)&&M(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(aA){for(let J=0,j=Y.length;J<j;J++){let sA=Y[J],wA=t.get(sA),oA=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(oA=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(oA,wA.__webglTexture),jA(oA,sA),yA(U.__webglFramebuffer,B,sA,n.COLOR_ATTACHMENT0+J,oA,0),d(sA)&&M(oA)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(J=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,O.__webglTexture),jA(J,g),g.mipmaps&&g.mipmaps.length>0)for(let j=0;j<g.mipmaps.length;j++)yA(U.__webglFramebuffer[j],B,g,n.COLOR_ATTACHMENT0,J,j);else yA(U.__webglFramebuffer,B,g,n.COLOR_ATTACHMENT0,J,0);d(g)&&M(J),e.unbindTexture()}B.depthBuffer&&_A(B)}function WA(B){let g=B.textures;for(let U=0,O=g.length;U<O;U++){let Y=g[U];if(d(Y)){let nA=E(B),aA=t.get(Y).__webglTexture;e.bindTexture(nA,aA),M(nA),e.unbindTexture()}}}let $A=[],ie=[];function Ae(B){if(B.samples>0){if(UA(B)===!1){let g=B.textures,U=B.width,O=B.height,Y=n.COLOR_BUFFER_BIT,nA=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,aA=t.get(B),J=g.length>1;if(J)for(let sA=0;sA<g.length;sA++)e.bindFramebuffer(n.FRAMEBUFFER,aA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+sA,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,aA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+sA,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,aA.__webglMultisampledFramebuffer);let j=B.texture.mipmaps;j&&j.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,aA.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,aA.__webglFramebuffer);for(let sA=0;sA<g.length;sA++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Y|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Y|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,aA.__webglColorRenderbuffer[sA]);let wA=t.get(g[sA]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wA,0)}n.blitFramebuffer(0,0,U,O,0,0,U,O,Y,n.NEAREST),c===!0&&($A.length=0,ie.length=0,$A.push(n.COLOR_ATTACHMENT0+sA),B.depthBuffer&&B.resolveDepthBuffer===!1&&($A.push(nA),ie.push(nA),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$A))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let sA=0;sA<g.length;sA++){e.bindFramebuffer(n.FRAMEBUFFER,aA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+sA,n.RENDERBUFFER,aA.__webglColorRenderbuffer[sA]);let wA=t.get(g[sA]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,aA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+sA,n.TEXTURE_2D,wA,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,aA.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let g=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[g])}}}function IA(B){return Math.min(i.maxSamples,B.samples)}function UA(B){let g=t.get(B);return B.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function I(B){let g=s.render.frame;l.get(B)!==g&&(l.set(B,g),B.update())}function ue(B,g){let U=B.colorSpace,O=B.format,Y=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||U!==We&&U!==hn&&(KA.getTransfer(U)===re?(O!==at||Y!==At)&&SA("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):NA("WebGLTextures: Unsupported texture color space:",U)),g}function YA(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(o.width=B.naturalWidth||B.width,o.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(o.width=B.displayWidth,o.height=B.displayHeight):(o.width=B.width,o.height=B.height),o}this.allocateTextureUnit=W,this.resetTextureUnits=z,this.getTextureUnits=q,this.setTextureUnits=N,this.setTexture2D=$,this.setTexture2DArray=tA,this.setTexture3D=iA,this.setTextureCube=uA,this.rebindTextures=GA,this.setupRenderTarget=OA,this.updateRenderTargetMipmap=WA,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=_A,this.setupFrameBufferTexture=yA,this.useMultisampledRTT=UA,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Xm(n,A){function e(t,i=hn){let r,s=KA.getTransfer(i);if(t===At)return n.UNSIGNED_BYTE;if(t===$s)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Aa)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Ko)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===jo)return n.UNSIGNED_INT_10F_11F_11F_REV;if(t===Jo)return n.BYTE;if(t===qo)return n.SHORT;if(t===Gi)return n.UNSIGNED_SHORT;if(t===Xs)return n.INT;if(t===Et)return n.UNSIGNED_INT;if(t===st)return n.FLOAT;if(t===Qt)return n.HALF_FLOAT;if(t===Zo)return n.ALPHA;if(t===Xo)return n.RGB;if(t===at)return n.RGBA;if(t===Rt)return n.DEPTH_COMPONENT;if(t===Cn)return n.DEPTH_STENCIL;if(t===Hi)return n.RED;if(t===ea)return n.RED_INTEGER;if(t===Sn)return n.RG;if(t===ta)return n.RG_INTEGER;if(t===na)return n.RGBA_INTEGER;if(t===Lr||t===Ur||t===Nr||t===Qr)if(s===re)if(r=A.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(t===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=A.get("WEBGL_compressed_texture_s3tc"),r!==null){if(t===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(t===ia||t===ra||t===sa||t===aa)if(r=A.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(t===ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(t===oa||t===ca||t===la||t===ha||t===ua||t===Or||t===da)if(r=A.get("WEBGL_compressed_texture_etc"),r!==null){if(t===oa||t===ca)return s===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===la)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(t===ha)return r.COMPRESSED_R11_EAC;if(t===ua)return r.COMPRESSED_SIGNED_R11_EAC;if(t===Or)return r.COMPRESSED_RG11_EAC;if(t===da)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(t===fa||t===pa||t===ga||t===ma||t===xa||t===ba||t===va||t===wa||t===Ma||t===_a||t===ya||t===Ea||t===Ba||t===Ca)if(r=A.get("WEBGL_compressed_texture_astc"),r!==null){if(t===fa)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===pa)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===ga)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===ma)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===xa)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===ba)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===va)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===wa)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ma)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===_a)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===ya)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Ea)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Ba)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Ca)return s===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(t===Sa||t===Pa||t===Ta)if(r=A.get("EXT_texture_compression_bptc"),r!==null){if(t===Sa)return s===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(t===Ra||t===Da||t===kr||t===Ia)if(r=A.get("EXT_texture_compression_rgtc"),r!==null){if(t===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return t===zi?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}return{convert:e}}var $m=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`,vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,e){if(this.texture===null){let t=new vr(A.texture);(A.depthNear!==e.depthNear||A.depthFar!==e.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=t}}getMesh(A){if(this.texture!==null&&this.mesh===null){let e=A.cameras[0].viewport,t=new Ye({vertexShader:$m,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new nn(20,20),t)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends Dt{constructor(A,e){super();let t=this,i=null,r=1,s=null,a="local-floor",c=1,o=null,l=null,h=null,u=null,f=null,m=null,w=typeof XRWebGLBinding<"u",p=new vc,d={},M=e.getContextAttributes(),E=null,b=null,y=[],_=[],S=new kA,x=null,C=new Te;C.viewport=new le;let P=new Te;P.viewport=new le;let T=[C,P],F=new qs,z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let rA=y[K];return rA===void 0&&(rA=new Bi,y[K]=rA),rA.getTargetRaySpace()},this.getControllerGrip=function(K){let rA=y[K];return rA===void 0&&(rA=new Bi,y[K]=rA),rA.getGripSpace()},this.getHand=function(K){let rA=y[K];return rA===void 0&&(rA=new Bi,y[K]=rA),rA.getHandSpace()};function N(K){let rA=_.indexOf(K.inputSource);if(rA===-1)return;let AA=y[rA];AA!==void 0&&(AA.update(K.inputSource,K.frame,o||s),AA.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",H);for(let K=0;K<y.length;K++){let rA=_[K];rA!==null&&(_[K]=null,y[K].disconnect(rA))}z=null,q=null,p.reset();for(let K in d)delete d[K];A.setRenderTarget(E),f=null,u=null,h=null,i=null,b=null,jA.stop(),t.isPresenting=!1,A.setPixelRatio(x),A.setSize(S.width,S.height,!1),t.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,t.isPresenting===!0&&SA("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,t.isPresenting===!0&&SA("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||s},this.setReferenceSpace=function(K){o=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&w&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(E=A.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",W),i.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await e.makeXRCompatible(),x=A.getPixelRatio(),A.getSize(S),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let AA=null,bA=null,BA=null;M.depth&&(BA=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,AA=M.stencil?Cn:Rt,bA=M.stencil?zi:Et);let yA={colorFormat:e.RGBA8,depthFormat:BA,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(yA),i.updateRenderState({layers:[u]}),A.setPixelRatio(1),A.setSize(u.textureWidth,u.textureHeight,!1),b=new rt(u.textureWidth,u.textureHeight,{format:at,type:At,depthTexture:new tn(u.textureWidth,u.textureHeight,bA,void 0,void 0,void 0,void 0,void 0,void 0,AA),stencilBuffer:M.stencil,colorSpace:A.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let AA={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,AA),i.updateRenderState({baseLayer:f}),A.setPixelRatio(1),A.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new rt(f.framebufferWidth,f.framebufferHeight,{format:at,type:At,colorSpace:A.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),o=null,s=await i.requestReferenceSpace(a),jA.setContext(i),jA.start(),t.isPresenting=!0,t.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(K){for(let rA=0;rA<K.removed.length;rA++){let AA=K.removed[rA],bA=_.indexOf(AA);bA>=0&&(_[bA]=null,y[bA].disconnect(AA))}for(let rA=0;rA<K.added.length;rA++){let AA=K.added[rA],bA=_.indexOf(AA);if(bA===-1){for(let yA=0;yA<y.length;yA++)if(yA>=_.length){_.push(AA),bA=yA;break}else if(_[yA]===null){_[yA]=AA,bA=yA;break}if(bA===-1)break}let BA=y[bA];BA&&BA.connect(AA)}}let $=new R,tA=new R;function iA(K,rA,AA){$.setFromMatrixPosition(rA.matrixWorld),tA.setFromMatrixPosition(AA.matrixWorld);let bA=$.distanceTo(tA),BA=rA.projectionMatrix.elements,yA=AA.projectionMatrix.elements,te=BA[14]/(BA[10]-1),LA=BA[14]/(BA[10]+1),_A=(BA[9]+1)/BA[5],GA=(BA[9]-1)/BA[5],OA=(BA[8]-1)/BA[0],WA=(yA[8]+1)/yA[0],$A=te*OA,ie=te*WA,Ae=bA/(-OA+WA),IA=Ae*-OA;if(rA.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(IA),K.translateZ(Ae),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),BA[10]===-1)K.projectionMatrix.copy(rA.projectionMatrix),K.projectionMatrixInverse.copy(rA.projectionMatrixInverse);else{let UA=te+Ae,I=LA+Ae,ue=$A-IA,YA=ie+(bA-IA),B=_A*LA/I*UA,g=GA*LA/I*UA;K.projectionMatrix.makePerspective(ue,YA,B,g,UA,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function uA(K,rA){rA===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(rA.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let rA=K.near,AA=K.far;p.texture!==null&&(p.depthNear>0&&(rA=p.depthNear),p.depthFar>0&&(AA=p.depthFar)),F.near=P.near=C.near=rA,F.far=P.far=C.far=AA,(z!==F.near||q!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,q=F.far),F.layers.mask=K.layers.mask|6,C.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let bA=K.parent,BA=F.cameras;uA(F,bA);for(let yA=0;yA<BA.length;yA++)uA(BA[yA],bA);BA.length===2?iA(F,C,P):F.projectionMatrix.copy(C.projectionMatrix),mA(K,F,bA)};function mA(K,rA,AA){AA===null?K.matrix.copy(rA.matrixWorld):(K.matrix.copy(AA.matrixWorld),K.matrix.invert(),K.matrix.multiply(rA.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(rA.projectionMatrix),K.projectionMatrixInverse.copy(rA.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=zn*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(K){return d[K]};let XA=null;function se(K,rA){if(l=rA.getViewerPose(o||s),m=rA,l!==null){let AA=l.views;f!==null&&(A.setRenderTargetFramebuffer(b,f.framebuffer),A.setRenderTarget(b));let bA=!1;AA.length!==F.cameras.length&&(F.cameras.length=0,bA=!0);for(let LA=0;LA<AA.length;LA++){let _A=AA[LA],GA=null;if(f!==null)GA=f.getViewport(_A);else{let WA=h.getViewSubImage(u,_A);GA=WA.viewport,LA===0&&(A.setRenderTargetTextures(b,WA.colorTexture,WA.depthStencilTexture),A.setRenderTarget(b))}let OA=T[LA];OA===void 0&&(OA=new Te,OA.layers.enable(LA),OA.viewport=new le,T[LA]=OA),OA.matrix.fromArray(_A.transform.matrix),OA.matrix.decompose(OA.position,OA.quaternion,OA.scale),OA.projectionMatrix.fromArray(_A.projectionMatrix),OA.projectionMatrixInverse.copy(OA.projectionMatrix).invert(),OA.viewport.set(GA.x,GA.y,GA.width,GA.height),LA===0&&(F.matrix.copy(OA.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),bA===!0&&F.cameras.push(OA)}let BA=i.enabledFeatures;if(BA&&BA.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&w){h=t.getBinding();let LA=h.getDepthInformation(AA[0]);LA&&LA.isValid&&LA.texture&&p.init(LA,i.renderState)}if(BA&&BA.includes("camera-access")&&w){A.state.unbindTexture(),h=t.getBinding();for(let LA=0;LA<AA.length;LA++){let _A=AA[LA].camera;if(_A){let GA=d[_A];GA||(GA=new vr,d[_A]=GA);let OA=h.getCameraImage(_A);GA.sourceTexture=OA}}}}for(let AA=0;AA<y.length;AA++){let bA=_[AA],BA=y[AA];bA!==null&&BA!==void 0&&BA.update(bA,rA,o||s)}XA&&XA(K,rA),rA.detectedPlanes&&t.dispatchEvent({type:"planesdetected",data:rA}),m=null}let jA=new Yh;jA.setAnimationLoop(se),this.setAnimationLoop=function(K){XA=K},this.dispose=function(){}}},ex=new QA,Xh=new zA;Xh.set(-1,0,0,0,1,0,0,0,1);function tx(n,A){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function t(p,d){d.color.getRGB(p.fogColor.value,nc(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,M,E,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),l(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&f(p,d,b)):d.isMeshMatcapMaterial?(r(p,d),m(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),w(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(s(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,M,E):d.isSpriteMaterial?o(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Je&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Je&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let M=A.get(d),E=M.envMap,b=M.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(ex.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Xh),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function s(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,M,E){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=E*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function f(p,d,M){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Je&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,d){d.matcap&&(p.matcap.value=d.matcap)}function w(p,d){let M=A.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:t,refreshMaterialUniforms:i}}function nx(n,A,e,t){let i={},r={},s=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let _=y.program;t.uniformBlockBinding(b,_)}function o(b,y){let _=i[b.id];_===void 0&&(p(b),_=l(b),i[b.id]=_,b.addEventListener("dispose",M));let S=y.program;t.updateUBOMapping(b,S);let x=A.render.frame;r[b.id]!==x&&(u(b),r[b.id]=x)}function l(b){let y=h();b.__bindingPointIndex=y;let _=n.createBuffer(),S=b.__size,x=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,S,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function h(){for(let b=0;b<a;b++)if(s.indexOf(b)===-1)return s.push(b),b;return NA("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let y=i[b.id],_=b.uniforms,S=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let x=0,C=_.length;x<C;x++){let P=_[x];if(Array.isArray(P))for(let T=0,F=P.length;T<F;T++)f(P[T],x,T,S);else f(P,x,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,y,_,S){if(w(b,y,_,S)===!0){let x=b.__offset,C=b.value;if(Array.isArray(C)){let P=0;for(let T=0;T<C.length;T++){let F=C[T],z=d(F);m(F,b.__data,P),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(P+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(C,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,b.__data)}}function m(b,y,_){typeof b=="number"||typeof b=="boolean"?y[0]=b:b.isMatrix3?(y[0]=b.elements[0],y[1]=b.elements[1],y[2]=b.elements[2],y[3]=0,y[4]=b.elements[3],y[5]=b.elements[4],y[6]=b.elements[5],y[7]=0,y[8]=b.elements[6],y[9]=b.elements[7],y[10]=b.elements[8],y[11]=0):ArrayBuffer.isView(b)?y.set(new b.constructor(b.buffer,b.byteOffset,y.length)):b.toArray(y,_)}function w(b,y,_,S){let x=b.value,C=y+"_"+_;if(S[C]===void 0)return typeof x=="number"||typeof x=="boolean"?S[C]=x:ArrayBuffer.isView(x)?S[C]=x.slice():S[C]=x.clone(),!0;{let P=S[C];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return S[C]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function p(b){let y=b.uniforms,_=0,S=16;for(let C=0,P=y.length;C<P;C++){let T=Array.isArray(y[C])?y[C]:[y[C]];for(let F=0,z=T.length;F<z;F++){let q=T[F],N=Array.isArray(q.value)?q.value:[q.value];for(let W=0,H=N.length;W<H;W++){let $=N[W],tA=d($),iA=_%S,uA=iA%tA.boundary,mA=iA+uA;_+=uA,mA!==0&&S-mA<tA.storage&&(_+=S-mA),q.__data=new Float32Array(tA.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=_,_+=tA.storage}}}let x=_%S;return x>0&&(_+=S-x),b.__size=_,b.__cache={},this}function d(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?SA("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):SA("WebGLRenderer: Unsupported uniform value type.",b),y}function M(b){let y=b.target;y.removeEventListener("dispose",M);let _=s.indexOf(y.__bindingPointIndex);s.splice(_,1),n.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function E(){for(let b in i)n.deleteBuffer(i[b]);s=[],i={},r={}}return{bind:c,update:o,dispose:E}}var ix=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kt=null;function rx(){return kt===null&&(kt=new Ri(ix,16,16,Sn,Qt),kt.name="DFG_LUT",kt.minFilter=we,kt.magFilter=we,kt.wrapS=ht,kt.wrapT=ht,kt.generateMipmaps=!1,kt.needsUpdate=!0),kt}var ka=class{constructor(A={}){let{canvas:e=mh(),context:t=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=At}=A;this.isWebGLRenderer=!0;let m;if(t!==null){if(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=t.getContextAttributes().alpha}else m=s;let w=f,p=new Set([na,ta,ea]),d=new Set([At,Et,Gi,zi,$s,Aa]),M=new Uint32Array(4),E=new Int32Array(4),b=new R,y=null,_=null,S=[],x=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_t,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,T=!1,F=null,z=null,q=null,N=null;this._outputColorSpace=Be;let W=0,H=0,$=null,tA=-1,iA=null,uA=new le,mA=new le,XA=null,se=new DA(0),jA=0,K=e.width,rA=e.height,AA=1,bA=null,BA=null,yA=new le(0,0,K,rA),te=new le(0,0,K,rA),LA=!1,_A=new Di,GA=!1,OA=!1,WA=new QA,$A=new R,ie=new le,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},IA=!1;function UA(){return $===null?AA:1}let I=t;function ue(v,L){return e.getContext(v,L)}try{let v={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"185"}`),e.addEventListener("webglcontextlost",xA,!1),e.addEventListener("webglcontextrestored",EA,!1),e.addEventListener("webglcontextcreationerror",ae,!1),I===null){let L="webgl2";if(I=ue(L,v),I===null)throw ue(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(v){throw NA("WebGLRenderer: "+v.message),v}let YA,B,g,U,O,Y,nA,aA,J,j,sA,wA,oA,hA,PA,FA,HA,D,cA,Z,lA,dA,eA;function Q(){YA=new ug(I),YA.init(),lA=new Xm(I,YA),B=new ig(I,YA,A,lA),g=new jm(I,YA),B.reversedDepthBuffer&&u&&g.buffers.depth.setReversed(!0),z=I.createFramebuffer(),q=I.createFramebuffer(),N=I.createFramebuffer(),U=new pg(I),O=new Um,Y=new Zm(I,YA,g,O,B,lA,U),nA=new hg(P),aA=new xd(I),dA=new tg(I,aA),J=new dg(I,aA,U,dA),j=new mg(I,J,aA,dA,U),D=new gg(I,B,Y),PA=new rg(O),sA=new Lm(P,nA,YA,B,dA,PA),wA=new tx(P,O),oA=new Qm,hA=new Vm(YA),HA=new eg(P,nA,g,j,m,c),FA=new Km(P,j,B),eA=new nx(I,U,B,g),cA=new ng(I,YA,U),Z=new fg(I,YA,U),U.programs=sA.programs,P.capabilities=B,P.extensions=YA,P.properties=O,P.renderLists=oA,P.shadowMap=FA,P.state=g,P.info=U}Q(),w!==At&&(C=new bg(w,e.width,e.height,a,i,r));let X=new wc(P,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let v=YA.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=YA.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return AA},this.setPixelRatio=function(v){v!==void 0&&(AA=v,this.setSize(K,rA,!1))},this.getSize=function(v){return v.set(K,rA)},this.setSize=function(v,L,V=!0){if(X.isPresenting){SA("WebGLRenderer: Can't change size while VR device is presenting.");return}K=v,rA=L,e.width=Math.floor(v*AA),e.height=Math.floor(L*AA),V===!0&&(e.style.width=v+"px",e.style.height=L+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(K*AA,rA*AA).floor()},this.setDrawingBufferSize=function(v,L,V){K=v,rA=L,AA=V,e.width=Math.floor(v*V),e.height=Math.floor(L*V),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(w===At){NA("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){SA("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(uA)},this.getViewport=function(v){return v.copy(yA)},this.setViewport=function(v,L,V,k){v.isVector4?yA.set(v.x,v.y,v.z,v.w):yA.set(v,L,V,k),g.viewport(uA.copy(yA).multiplyScalar(AA).round())},this.getScissor=function(v){return v.copy(te)},this.setScissor=function(v,L,V,k){v.isVector4?te.set(v.x,v.y,v.z,v.w):te.set(v,L,V,k),g.scissor(mA.copy(te).multiplyScalar(AA).round())},this.getScissorTest=function(){return LA},this.setScissorTest=function(v){g.setScissorTest(LA=v)},this.setOpaqueSort=function(v){bA=v},this.setTransparentSort=function(v){BA=v},this.getClearColor=function(v){return v.copy(HA.getClearColor())},this.setClearColor=function(){HA.setClearColor(...arguments)},this.getClearAlpha=function(){return HA.getClearAlpha()},this.setClearAlpha=function(){HA.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,V=!0){let k=0;if(v){let G=!1;if($!==null){let gA=$.texture.format;G=p.has(gA)}if(G){let gA=$.texture.type,MA=d.has(gA),pA=HA.getClearColor(),CA=HA.getClearAlpha(),TA=pA.r,VA=pA.g,qA=pA.b;MA?(M[0]=TA,M[1]=VA,M[2]=qA,M[3]=CA,I.clearBufferuiv(I.COLOR,0,M)):(E[0]=TA,E[1]=VA,E[2]=qA,E[3]=CA,I.clearBufferiv(I.COLOR,0,E))}else k|=I.COLOR_BUFFER_BIT}L&&(k|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(k|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&I.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),F=v},this.dispose=function(){e.removeEventListener("webglcontextlost",xA,!1),e.removeEventListener("webglcontextrestored",EA,!1),e.removeEventListener("webglcontextcreationerror",ae,!1),HA.dispose(),oA.dispose(),hA.dispose(),O.dispose(),nA.dispose(),j.dispose(),dA.dispose(),eA.dispose(),sA.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ki),X.removeEventListener("sessionend",ji),Wt.stop()};function xA(v){v.preventDefault(),cr("WebGLRenderer: Context Lost."),T=!0}function EA(){cr("WebGLRenderer: Context Restored."),T=!1;let v=U.autoReset,L=FA.enabled,V=FA.autoUpdate,k=FA.needsUpdate,G=FA.type;Q(),U.autoReset=v,FA.enabled=L,FA.autoUpdate=V,FA.needsUpdate=k,FA.type=G}function ae(v){NA("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function fe(v){let L=v.target;L.removeEventListener("dispose",fe),me(L)}function me(v){qe(v),O.remove(v)}function qe(v){let L=O.get(v).programs;L!==void 0&&(L.forEach(function(V){sA.releaseProgram(V)}),v.isShaderMaterial&&sA.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,V,k,G,gA){L===null&&(L=Ae);let MA=G.isMesh&&G.matrixWorld.determinantAffine()<0,pA=Zi(v,L,V,k,G);g.setMaterial(k,MA);let CA=V.index,TA=1;if(k.wireframe===!0){if(CA=J.getWireframeAttribute(V),CA===void 0)return;TA=2}let VA=V.drawRange,qA=V.attributes.position,RA=VA.start*TA,de=(VA.start+VA.count)*TA;gA!==null&&(RA=Math.max(RA,gA.start*TA),de=Math.min(de,(gA.start+gA.count)*TA)),CA!==null?(RA=Math.max(RA,0),de=Math.min(de,CA.count)):qA!=null&&(RA=Math.max(RA,0),de=Math.min(de,qA.count));let ye=de-RA;if(ye<0||ye===1/0)return;dA.setup(G,k,pA,V,CA);let _e,pe=cA;if(CA!==null&&(_e=aA.get(CA),pe=Z,pe.setIndex(_e)),G.isMesh)k.wireframe===!0?(g.setLineWidth(k.wireframeLinewidth*UA()),pe.setMode(I.LINES)):pe.setMode(I.TRIANGLES);else if(G.isLine){let Qe=k.linewidth;Qe===void 0&&(Qe=1),g.setLineWidth(Qe*UA()),G.isLineSegments?pe.setMode(I.LINES):G.isLineLoop?pe.setMode(I.LINE_LOOP):pe.setMode(I.LINE_STRIP)}else G.isPoints?pe.setMode(I.POINTS):G.isSprite&&pe.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(YA.get("WEBGL_multi_draw"))pe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Qe=G._multiDrawStarts,vA=G._multiDrawCounts,tt=G._multiDrawCount,ne=CA?aA.get(CA).bytesPerElement:1,ct=O.get(k).currentProgram.getUniforms();for(let Ct=0;Ct<tt;Ct++)ct.setValue(I,"_gl_DrawID",Ct),pe.render(Qe[Ct]/ne,vA[Ct])}else if(G.isInstancedMesh)pe.renderInstances(RA,ye,G.count);else if(V.isInstancedBufferGeometry){let Qe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,vA=Math.min(V.instanceCount,Qe);pe.renderInstances(RA,ye,vA)}else pe.render(RA,ye)};function ot(v,L,V){v.transparent===!0&&v.side===ze&&v.forceSinglePass===!1?(v.side=Je,v.needsUpdate=!0,Jt(v,L,V),v.side=vt,v.needsUpdate=!0,Jt(v,L,V),v.side=ze):Jt(v,L,V)}this.compile=function(v,L,V=null){V===null&&(V=v),_=hA.get(V),_.init(L),x.push(_),V.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),v!==V&&v.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),_.setupLights();let k=new Set;return v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let gA=G.material;if(gA)if(Array.isArray(gA))for(let MA=0;MA<gA.length;MA++){let pA=gA[MA];ot(pA,V,G),k.add(pA)}else ot(gA,V,G),k.add(gA)}),_=x.pop(),k},this.compileAsync=function(v,L,V=null){let k=this.compile(v,L,V);return new Promise(G=>{function gA(){if(k.forEach(function(MA){O.get(MA).currentProgram.isReady()&&k.delete(MA)}),k.size===0){G(v);return}setTimeout(gA,10)}YA.get("KHR_parallel_shader_compile")!==null?gA():setTimeout(gA,10)})};let et=null;function un(v){et&&et(v)}function Ki(){Wt.stop()}function ji(){Wt.start()}let Wt=new Yh;Wt.setAnimationLoop(un),typeof self<"u"&&Wt.setContext(self),this.setAnimationLoop=function(v){et=v,X.setAnimationLoop(v),v===null?Wt.stop():Wt.start()},X.addEventListener("sessionstart",Ki),X.addEventListener("sessionend",ji),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){NA("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;F!==null&&F.renderStart(v,L);let V=X.enabled===!0&&X.isPresenting===!0,k=C!==null&&($===null||V)&&C.begin(P,$);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(L),L=X.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,L,$),_=hA.get(v,x.length),_.init(L),_.state.textureUnits=Y.getTextureUnits(),x.push(_),WA.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),_A.setFromProjectionMatrix(WA,xt,L.reversedDepth),OA=this.localClippingEnabled,GA=PA.init(this.clippingPlanes,OA),y=oA.get(v,S.length),y.init(),S.push(y),X.enabled===!0&&X.isPresenting===!0){let MA=P.xr.getDepthSensingMesh();MA!==null&&Zn(MA,L,-1/0,P.sortObjects)}Zn(v,L,0,P.sortObjects),y.finish(),P.sortObjects===!0&&y.sort(bA,BA,L.reversedDepth),IA=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,IA&&HA.addToRenderList(y,v),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),GA===!0&&PA.beginShadows();let G=_.state.shadowsArray;if(FA.render(G,v,L),GA===!0&&PA.endShadows(),(k&&C.hasRenderPass())===!1){let MA=y.opaque,pA=y.transmissive;if(_.setupLights(),L.isArrayCamera){let CA=L.cameras;if(pA.length>0)for(let TA=0,VA=CA.length;TA<VA;TA++){let qA=CA[TA];Xn(MA,pA,v,qA)}IA&&HA.render(v);for(let TA=0,VA=CA.length;TA<VA;TA++){let qA=CA[TA];Rn(y,v,qA,qA.viewport)}}else pA.length>0&&Xn(MA,pA,v,L),IA&&HA.render(v),Rn(y,v,L)}$!==null&&H===0&&(Y.updateMultisampleRenderTarget($),Y.updateRenderTargetMipmap($)),k&&C.end(P),v.isScene===!0&&v.onAfterRender(P,v,L),dA.resetDefaultState(),tA=-1,iA=null,x.pop(),x.length>0?(_=x[x.length-1],Y.setTextureUnits(_.state.textureUnits),GA===!0&&PA.setGlobalState(P.clippingPlanes,_.state.camera)):_=null,S.pop(),S.length>0?y=S[S.length-1]:y=null,F!==null&&F.renderEnd()};function Zn(v,L,V,k){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLightProbeGrid)_.pushLightProbeGrid(v);else if(v.isLight)_.pushLight(v),v.castShadow&&_.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||_A.intersectsSprite(v)){k&&ie.setFromMatrixPosition(v.matrixWorld).applyMatrix4(WA);let MA=j.update(v),pA=v.material;pA.visible&&y.push(v,MA,pA,V,ie.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||_A.intersectsObject(v))){let MA=j.update(v),pA=v.material;if(k&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ie.copy(v.boundingSphere.center)):(MA.boundingSphere===null&&MA.computeBoundingSphere(),ie.copy(MA.boundingSphere.center)),ie.applyMatrix4(v.matrixWorld).applyMatrix4(WA)),Array.isArray(pA)){let CA=MA.groups;for(let TA=0,VA=CA.length;TA<VA;TA++){let qA=CA[TA],RA=pA[qA.materialIndex];RA&&RA.visible&&y.push(v,MA,RA,V,ie.z,qA)}}else pA.visible&&y.push(v,MA,pA,V,ie.z,null)}}let gA=v.children;for(let MA=0,pA=gA.length;MA<pA;MA++)Zn(gA[MA],L,V,k)}function Rn(v,L,V,k){let{opaque:G,transmissive:gA,transparent:MA}=v;_.setupLightsView(V),GA===!0&&PA.setGlobalState(P.clippingPlanes,V),k&&g.viewport(uA.copy(k)),G.length>0&&Yt(G,L,V),gA.length>0&&Yt(gA,L,V),MA.length>0&&Yt(MA,L,V),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function Xn(v,L,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[k.id]===void 0){let RA=YA.has("EXT_color_buffer_half_float")||YA.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[k.id]=new rt(1,1,{generateMipmaps:!0,type:RA?Qt:At,minFilter:yt,samples:Math.max(4,B.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:KA.workingColorSpace})}let gA=_.state.transmissionRenderTarget[k.id],MA=k.viewport||uA;gA.setSize(MA.z*P.transmissionResolutionScale,MA.w*P.transmissionResolutionScale);let pA=P.getRenderTarget(),CA=P.getActiveCubeFace(),TA=P.getActiveMipmapLevel();P.setRenderTarget(gA),P.getClearColor(se),jA=P.getClearAlpha(),jA<1&&P.setClearColor(16777215,.5),P.clear(),IA&&HA.render(V);let VA=P.toneMapping;P.toneMapping=_t;let qA=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),_.setupLightsView(k),GA===!0&&PA.setGlobalState(P.clippingPlanes,k),Yt(v,V,k),Y.updateMultisampleRenderTarget(gA),Y.updateRenderTargetMipmap(gA),YA.has("WEBGL_multisampled_render_to_texture")===!1){let RA=!1;for(let de=0,ye=L.length;de<ye;de++){let _e=L[de],{object:pe,geometry:Qe,material:vA,group:tt}=_e;if(vA.side===ze&&pe.layers.test(k.layers)){let ne=vA.side;vA.side=Je,vA.needsUpdate=!0,$n(pe,V,k,Qe,vA,tt),vA.side=ne,vA.needsUpdate=!0,RA=!0}}RA===!0&&(Y.updateMultisampleRenderTarget(gA),Y.updateRenderTargetMipmap(gA))}P.setRenderTarget(pA,CA,TA),P.setClearColor(se,jA),qA!==void 0&&(k.viewport=qA),P.toneMapping=VA}function Yt(v,L,V){let k=L.isScene===!0?L.overrideMaterial:null;for(let G=0,gA=v.length;G<gA;G++){let MA=v[G],{object:pA,geometry:CA,group:TA}=MA,VA=MA.material;VA.allowOverride===!0&&k!==null&&(VA=k),pA.layers.test(V.layers)&&$n(pA,L,V,CA,VA,TA)}}function $n(v,L,V,k,G,gA){v.onBeforeRender(P,L,V,k,G,gA),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(P,L,V,k,v,gA),G.transparent===!0&&G.side===ze&&G.forceSinglePass===!1?(G.side=Je,G.needsUpdate=!0,P.renderBufferDirect(V,L,k,G,v,gA),G.side=vt,G.needsUpdate=!0,P.renderBufferDirect(V,L,k,G,v,gA),G.side=ze):P.renderBufferDirect(V,L,k,G,v,gA),v.onAfterRender(P,L,V,k,G,gA)}function Jt(v,L,V){L.isScene!==!0&&(L=Ae);let k=O.get(v),G=_.state.lights,gA=_.state.shadowsArray,MA=G.state.version,pA=sA.getParameters(v,G.state,gA,L,V,_.state.lightProbeGridArray),CA=sA.getProgramCacheKey(pA),TA=k.programs;k.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;let VA=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;k.envMap=nA.get(v.envMap||k.environment,VA),k.envMapRotation=k.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,TA===void 0&&(v.addEventListener("dispose",fe),TA=new Map,k.programs=TA);let qA=TA.get(CA);if(qA!==void 0){if(k.currentProgram===qA&&k.lightsStateVersion===MA)return ei(v,pA),qA}else pA.uniforms=sA.getUniforms(v),F!==null&&v.isNodeMaterial&&F.build(v,V,pA),v.onBeforeCompile(pA,P),qA=sA.acquireProgram(pA,CA),TA.set(CA,qA),k.uniforms=pA.uniforms;let RA=k.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(RA.clippingPlanes=PA.uniform),ei(v,pA),k.needsLights=du(v),k.lightsStateVersion=MA,k.needsLights&&(RA.ambientLightColor.value=G.state.ambient,RA.lightProbe.value=G.state.probe,RA.directionalLights.value=G.state.directional,RA.directionalLightShadows.value=G.state.directionalShadow,RA.spotLights.value=G.state.spot,RA.spotLightShadows.value=G.state.spotShadow,RA.rectAreaLights.value=G.state.rectArea,RA.ltc_1.value=G.state.rectAreaLTC1,RA.ltc_2.value=G.state.rectAreaLTC2,RA.pointLights.value=G.state.point,RA.pointLightShadows.value=G.state.pointShadow,RA.hemisphereLights.value=G.state.hemi,RA.directionalShadowMatrix.value=G.state.directionalShadowMatrix,RA.spotLightMatrix.value=G.state.spotLightMatrix,RA.spotLightMap.value=G.state.spotLightMap,RA.pointShadowMatrix.value=G.state.pointShadowMatrix),k.lightProbeGrid=_.state.lightProbeGridArray.length>0,k.currentProgram=qA,k.uniformsList=null,qA}function Ai(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Yi.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function ei(v,L){let V=O.get(v);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function qr(v,L){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;b.setFromMatrixPosition(L.matrixWorld);for(let V=0,k=v.length;V<k;V++){let G=v[V];if(G.texture!==null&&G.boundingBox.containsPoint(b))return G}return null}function Zi(v,L,V,k,G){L.isScene!==!0&&(L=Ae),Y.resetTextureUnits();let gA=L.fog,MA=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,pA=$===null?P.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:KA.workingColorSpace,CA=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,TA=nA.get(k.envMap||MA,CA),VA=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qA=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),RA=!!V.morphAttributes.position,de=!!V.morphAttributes.normal,ye=!!V.morphAttributes.color,_e=_t;k.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(_e=P.toneMapping);let pe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Qe=pe!==void 0?pe.length:0,vA=O.get(k),tt=_.state.lights;if(GA===!0&&(OA===!0||v!==iA)){let xe=v===iA&&k.id===tA;PA.setState(k,v,xe)}let ne=!1;k.version===vA.__version?(vA.needsLights&&vA.lightsStateVersion!==tt.state.version||vA.outputColorSpace!==pA||G.isBatchedMesh&&vA.batching===!1||!G.isBatchedMesh&&vA.batching===!0||G.isBatchedMesh&&vA.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&vA.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&vA.instancing===!1||!G.isInstancedMesh&&vA.instancing===!0||G.isSkinnedMesh&&vA.skinning===!1||!G.isSkinnedMesh&&vA.skinning===!0||G.isInstancedMesh&&vA.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&vA.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&vA.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&vA.instancingMorph===!1&&G.morphTexture!==null||vA.envMap!==TA||k.fog===!0&&vA.fog!==gA||vA.numClippingPlanes!==void 0&&(vA.numClippingPlanes!==PA.numPlanes||vA.numIntersection!==PA.numIntersection)||vA.vertexAlphas!==VA||vA.vertexTangents!==qA||vA.morphTargets!==RA||vA.morphNormals!==de||vA.morphColors!==ye||vA.toneMapping!==_e||vA.morphTargetsCount!==Qe||!!vA.lightProbeGrid!=_.state.lightProbeGridArray.length>0)&&(ne=!0):(ne=!0,vA.__version=k.version);let ct=vA.currentProgram;ne===!0&&(ct=Jt(k,L,G),F&&k.isNodeMaterial&&F.onUpdateProgram(k,ct,vA));let Ct=!1,dn=!1,ti=!1,ge=ct.getUniforms(),Ee=vA.uniforms;if(g.useProgram(ct.program)&&(Ct=!0,dn=!0,ti=!0),k.id!==tA&&(tA=k.id,dn=!0),vA.needsLights){let xe=qr(_.state.lightProbeGridArray,G);vA.lightProbeGrid!==xe&&(vA.lightProbeGrid=xe,dn=!0)}if(Ct||iA!==v){g.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ge.setValue(I,"projectionMatrix",v.projectionMatrix),ge.setValue(I,"viewMatrix",v.matrixWorldInverse);let pn=ge.map.cameraPosition;pn!==void 0&&pn.setValue(I,$A.setFromMatrixPosition(v.matrixWorld)),B.logarithmicDepthBuffer&&ge.setValue(I,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ge.setValue(I,"isOrthographic",v.isOrthographicCamera===!0),iA!==v&&(iA=v,dn=!0,ti=!0)}if(vA.needsLights&&(tt.state.directionalShadowMap.length>0&&ge.setValue(I,"directionalShadowMap",tt.state.directionalShadowMap,Y),tt.state.spotShadowMap.length>0&&ge.setValue(I,"spotShadowMap",tt.state.spotShadowMap,Y),tt.state.pointShadowMap.length>0&&ge.setValue(I,"pointShadowMap",tt.state.pointShadowMap,Y)),G.isSkinnedMesh){ge.setOptional(I,G,"bindMatrix"),ge.setOptional(I,G,"bindMatrixInverse");let xe=G.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),ge.setValue(I,"boneTexture",xe.boneTexture,Y))}G.isBatchedMesh&&(ge.setOptional(I,G,"batchingTexture"),ge.setValue(I,"batchingTexture",G._matricesTexture,Y),ge.setOptional(I,G,"batchingIdTexture"),ge.setValue(I,"batchingIdTexture",G._indirectTexture,Y),ge.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&ge.setValue(I,"batchingColorTexture",G._colorsTexture,Y));let fn=V.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&D.update(G,V,ct),(dn||vA.receiveShadow!==G.receiveShadow)&&(vA.receiveShadow=G.receiveShadow,ge.setValue(I,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(Ee.envMapIntensity.value=L.environmentIntensity),Ee.dfgLUT!==void 0&&(Ee.dfgLUT.value=rx()),dn){if(ge.setValue(I,"toneMappingExposure",P.toneMappingExposure),vA.needsLights&&Ja(Ee,ti),gA&&k.fog===!0&&wA.refreshFogUniforms(Ee,gA),wA.refreshMaterialUniforms(Ee,k,AA,rA,_.state.transmissionRenderTarget[v.id]),vA.needsLights&&vA.lightProbeGrid){let xe=vA.lightProbeGrid;Ee.probesSH.value=xe.texture,Ee.probesMin.value.copy(xe.boundingBox.min),Ee.probesMax.value.copy(xe.boundingBox.max),Ee.probesResolution.value.copy(xe.resolution)}Yi.upload(I,Ai(vA),Ee,Y)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Yi.upload(I,Ai(vA),Ee,Y),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ge.setValue(I,"center",G.center),ge.setValue(I,"modelViewMatrix",G.modelViewMatrix),ge.setValue(I,"normalMatrix",G.normalMatrix),ge.setValue(I,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let xe=k.uniformsGroups;for(let pn=0,ni=xe.length;pn<ni;pn++){let Xc=xe[pn];eA.update(Xc,ct),eA.bind(Xc,ct)}}return ct}function Ja(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function du(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(v,L,V){let k=O.get(v);k.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),O.get(v.texture).__webglTexture=L,O.get(v.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let V=O.get(v);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,V=0){$=v,W=L,H=V;let k=null,G=!1,gA=!1;if(v){let pA=O.get(v);if(pA.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(I.FRAMEBUFFER,pA.__webglFramebuffer),uA.copy(v.viewport),mA.copy(v.scissor),XA=v.scissorTest,g.viewport(uA),g.scissor(mA),g.setScissorTest(XA),tA=-1;return}else if(pA.__webglFramebuffer===void 0)Y.setupRenderTarget(v);else if(pA.__hasExternalTextures)Y.rebindTextures(v,O.get(v.texture).__webglTexture,O.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let VA=v.depthTexture;if(pA.__boundDepthTexture!==VA){if(VA!==null&&O.has(VA)&&(v.width!==VA.image.width||v.height!==VA.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(v)}}let CA=v.texture;(CA.isData3DTexture||CA.isDataArrayTexture||CA.isCompressedArrayTexture)&&(gA=!0);let TA=O.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(TA[L])?k=TA[L][V]:k=TA[L],G=!0):v.samples>0&&Y.useMultisampledRTT(v)===!1?k=O.get(v).__webglMultisampledFramebuffer:Array.isArray(TA)?k=TA[V]:k=TA,uA.copy(v.viewport),mA.copy(v.scissor),XA=v.scissorTest}else uA.copy(yA).multiplyScalar(AA).floor(),mA.copy(te).multiplyScalar(AA).floor(),XA=LA;if(V!==0&&(k=z),g.bindFramebuffer(I.FRAMEBUFFER,k)&&g.drawBuffers(v,k),g.viewport(uA),g.scissor(mA),g.setScissorTest(XA),G){let pA=O.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+L,pA.__webglTexture,V)}else if(gA){let pA=L;for(let CA=0;CA<v.textures.length;CA++){let TA=O.get(v.textures[CA]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+CA,TA.__webglTexture,V,pA)}}else if(v!==null&&V!==0){let pA=O.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pA.__webglTexture,V)}tA=-1},this.readRenderTargetPixels=function(v,L,V,k,G,gA,MA,pA=0){if(!(v&&v.isWebGLRenderTarget)){NA("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let CA=O.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&MA!==void 0&&(CA=CA[MA]),CA){g.bindFramebuffer(I.FRAMEBUFFER,CA);try{let TA=v.textures[pA],VA=TA.format,qA=TA.type;if(v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+pA),!B.textureFormatReadable(VA)){NA("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(qA)){NA("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-k&&V>=0&&V<=v.height-G&&I.readPixels(L,V,k,G,lA.convert(VA),lA.convert(qA),gA)}finally{let TA=$!==null?O.get($).__webglFramebuffer:null;g.bindFramebuffer(I.FRAMEBUFFER,TA)}}},this.readRenderTargetPixelsAsync=async function(v,L,V,k,G,gA,MA,pA=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let CA=O.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&MA!==void 0&&(CA=CA[MA]),CA)if(L>=0&&L<=v.width-k&&V>=0&&V<=v.height-G){g.bindFramebuffer(I.FRAMEBUFFER,CA);let TA=v.textures[pA],VA=TA.format,qA=TA.type;if(v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+pA),!B.textureFormatReadable(VA))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(qA))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let RA=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,RA),I.bufferData(I.PIXEL_PACK_BUFFER,gA.byteLength,I.STREAM_READ),I.readPixels(L,V,k,G,lA.convert(VA),lA.convert(qA),0);let de=$!==null?O.get($).__webglFramebuffer:null;g.bindFramebuffer(I.FRAMEBUFFER,de);let ye=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await bh(I,ye,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,RA),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,gA),I.deleteBuffer(RA),I.deleteSync(ye),gA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,V=0){let k=Math.pow(2,-V),G=Math.floor(v.image.width*k),gA=Math.floor(v.image.height*k),MA=L!==null?L.x:0,pA=L!==null?L.y:0;Y.setTexture2D(v,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,MA,pA,G,gA),g.unbindTexture()},this.copyTextureToTexture=function(v,L,V=null,k=null,G=0,gA=0){let MA,pA,CA,TA,VA,qA,RA,de,ye,_e=v.isCompressedTexture?v.mipmaps[gA]:v.image;if(V!==null)MA=V.max.x-V.min.x,pA=V.max.y-V.min.y,CA=V.isBox3?V.max.z-V.min.z:1,TA=V.min.x,VA=V.min.y,qA=V.isBox3?V.min.z:0;else{let Ee=Math.pow(2,-G);MA=Math.floor(_e.width*Ee),pA=Math.floor(_e.height*Ee),v.isDataArrayTexture?CA=_e.depth:v.isData3DTexture?CA=Math.floor(_e.depth*Ee):CA=1,TA=0,VA=0,qA=0}k!==null?(RA=k.x,de=k.y,ye=k.z):(RA=0,de=0,ye=0);let pe=lA.convert(L.format),Qe=lA.convert(L.type),vA;L.isData3DTexture?(Y.setTexture3D(L,0),vA=I.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Y.setTexture2DArray(L,0),vA=I.TEXTURE_2D_ARRAY):(Y.setTexture2D(L,0),vA=I.TEXTURE_2D),g.activeTexture(I.TEXTURE0),g.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,L.flipY),g.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),g.pixelStorei(I.UNPACK_ALIGNMENT,L.unpackAlignment);let tt=g.getParameter(I.UNPACK_ROW_LENGTH),ne=g.getParameter(I.UNPACK_IMAGE_HEIGHT),ct=g.getParameter(I.UNPACK_SKIP_PIXELS),Ct=g.getParameter(I.UNPACK_SKIP_ROWS),dn=g.getParameter(I.UNPACK_SKIP_IMAGES);g.pixelStorei(I.UNPACK_ROW_LENGTH,_e.width),g.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_e.height),g.pixelStorei(I.UNPACK_SKIP_PIXELS,TA),g.pixelStorei(I.UNPACK_SKIP_ROWS,VA),g.pixelStorei(I.UNPACK_SKIP_IMAGES,qA);let ti=v.isDataArrayTexture||v.isData3DTexture,ge=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let Ee=O.get(v),fn=O.get(L),xe=O.get(Ee.__renderTarget),pn=O.get(fn.__renderTarget);g.bindFramebuffer(I.READ_FRAMEBUFFER,xe.__webglFramebuffer),g.bindFramebuffer(I.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let ni=0;ni<CA;ni++)ti&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,O.get(v).__webglTexture,G,qA+ni),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,O.get(L).__webglTexture,gA,ye+ni)),I.blitFramebuffer(TA,VA,MA,pA,RA,de,MA,pA,I.DEPTH_BUFFER_BIT,I.NEAREST);g.bindFramebuffer(I.READ_FRAMEBUFFER,null),g.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||O.has(v)){let Ee=O.get(v),fn=O.get(L);g.bindFramebuffer(I.READ_FRAMEBUFFER,q),g.bindFramebuffer(I.DRAW_FRAMEBUFFER,N);for(let xe=0;xe<CA;xe++)ti?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ee.__webglTexture,G,qA+xe):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ee.__webglTexture,G),ge?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,fn.__webglTexture,gA,ye+xe):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fn.__webglTexture,gA),G!==0?I.blitFramebuffer(TA,VA,MA,pA,RA,de,MA,pA,I.COLOR_BUFFER_BIT,I.NEAREST):ge?I.copyTexSubImage3D(vA,gA,RA,de,ye+xe,TA,VA,MA,pA):I.copyTexSubImage2D(vA,gA,RA,de,TA,VA,MA,pA);g.bindFramebuffer(I.READ_FRAMEBUFFER,null),g.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ge?v.isDataTexture||v.isData3DTexture?I.texSubImage3D(vA,gA,RA,de,ye,MA,pA,CA,pe,Qe,_e.data):L.isCompressedArrayTexture?I.compressedTexSubImage3D(vA,gA,RA,de,ye,MA,pA,CA,pe,_e.data):I.texSubImage3D(vA,gA,RA,de,ye,MA,pA,CA,pe,Qe,_e):v.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,gA,RA,de,MA,pA,pe,Qe,_e.data):v.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,gA,RA,de,_e.width,_e.height,pe,_e.data):I.texSubImage2D(I.TEXTURE_2D,gA,RA,de,MA,pA,pe,Qe,_e);g.pixelStorei(I.UNPACK_ROW_LENGTH,tt),g.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ne),g.pixelStorei(I.UNPACK_SKIP_PIXELS,ct),g.pixelStorei(I.UNPACK_SKIP_ROWS,Ct),g.pixelStorei(I.UNPACK_SKIP_IMAGES,dn),gA===0&&L.generateMipmaps&&I.generateMipmap(vA),g.unbindTexture()},this.initRenderTarget=function(v){O.get(v).__webglFramebuffer===void 0&&Y.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Y.setTextureCube(v,0):v.isData3DTexture?Y.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Y.setTexture2DArray(v,0):Y.setTexture2D(v,0),g.unbindTexture()},this.resetState=function(){W=0,H=0,$=null,g.reset(),dA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;let e=this.getContext();e.drawingBufferColorSpace=KA._getDrawingBufferColorSpace(A),e.unpackColorSpace=KA._getUnpackColorSpace()}};function Mc(n,A){if(A===$o)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(A===Vi||A===Gr){let e=n.getIndex();if(e===null){let s=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)s.push(c);n.setIndex(s),e=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let t=e.count-2,i=[];if(A===Vi)for(let s=1;s<=t;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<t;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));i.length/3!==t&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",A),n}function $h(n){let A=new Map,e=new Map,t=n.clone();return Au(n,t,function(i,r){A.set(r,i),e.set(i,r)}),t.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,s=A.get(i),a=s.skeleton.bones;r.skeleton=s.skeleton.clone(),r.bindMatrix.copy(s.bindMatrix),r.skeleton.bones=a.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),t}function Au(n,A,e){e(n,A);for(let t=0;t<n.children.length;t++)Au(n.children[t],A.children[t],e)}var Ha=class extends Ut{constructor(A){super(A),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Pc(e)}),this.register(function(e){return new Tc(e)}),this.register(function(e){return new Oc(e)}),this.register(function(e){return new kc(e)}),this.register(function(e){return new Gc(e)}),this.register(function(e){return new Dc(e)}),this.register(function(e){return new Ic(e)}),this.register(function(e){return new Fc(e)}),this.register(function(e){return new Lc(e)}),this.register(function(e){return new Sc(e)}),this.register(function(e){return new Uc(e)}),this.register(function(e){return new Rc(e)}),this.register(function(e){return new Qc(e)}),this.register(function(e){return new Nc(e)}),this.register(function(e){return new Bc(e)}),this.register(function(e){return new Va(e,ZA.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Va(e,ZA.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new zc(e)})}load(A,e,t,i){let r=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let o=ln.extractUrlBase(A);s=ln.resolveURL(o,this.path)}else s=ln.extractUrlBase(A);this.manager.itemStart(A);let a=function(o){i?i(o):console.error(o),r.manager.itemError(A),r.manager.itemEnd(A)},c=new Ni(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(A,function(o){try{r.parse(o,s,function(l){e(l),r.manager.itemEnd(A)},a)}catch(l){a(l)}},t,a)}setDRACOLoader(A){return this.dracoLoader=A,this}setKTX2Loader(A){return this.ktx2Loader=A,this}setMeshoptDecoder(A){return this.meshoptDecoder=A,this}register(A){return this.pluginCallbacks.indexOf(A)===-1&&this.pluginCallbacks.push(A),this}unregister(A){return this.pluginCallbacks.indexOf(A)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(A),1),this}parse(A,e,t,i){let r,s={},a={},c=new TextDecoder;if(typeof A=="string")r=JSON.parse(A);else if(A instanceof ArrayBuffer)if(c.decode(new Uint8Array(A,0,4))===ru){try{s[ZA.KHR_BINARY_GLTF]=new Hc(A)}catch(h){i&&i(h);return}r=JSON.parse(s[ZA.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(A));else r=A;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let o=new jc(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});o.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){let h=this.pluginCallbacks[l](o);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,s[h.name]=!0}if(r.extensionsUsed)for(let l=0;l<r.extensionsUsed.length;++l){let h=r.extensionsUsed[l],u=r.extensionsRequired||[];switch(h){case ZA.KHR_MATERIALS_UNLIT:s[h]=new Cc;break;case ZA.KHR_DRACO_MESH_COMPRESSION:s[h]=new Vc(r,this.dracoLoader);break;case ZA.KHR_TEXTURE_TRANSFORM:s[h]=new Wc;break;case ZA.KHR_MESH_QUANTIZATION:s[h]=new Yc;break;default:u.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}o.setExtensions(s),o.setPlugins(a),o.parse(t,i)}parseAsync(A,e){let t=this;return new Promise(function(i,r){t.parse(A,e,i,r)})}};function sx(){let n={};return{get:function(A){return n[A]},add:function(A,e){n[A]=e},remove:function(A){delete n[A]},removeAll:function(){n={}}}}function Se(n,A,e){let t=n.json.materials[A];return t.extensions&&t.extensions[e]?t.extensions[e]:null}var ZA={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bc=class{constructor(A){this.parser=A,this.name=ZA.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let A=this.parser,e=this.parser.json.nodes||[];for(let t=0,i=e.length;t<i;t++){let r=e[t];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&A._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(A){let e=this.parser,t="light:"+A,i=e.cache.get(t);if(i)return i;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[A],o,l=new DA(16777215);c.color!==void 0&&l.setRGB(c.color[0],c.color[1],c.color[2],We);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":o=new cn(l),o.target.position.set(0,0,-1),o.add(o.target);break;case"point":o=new Sr(l),o.distance=h;break;case"spot":o=new Cr(l),o.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,o.angle=c.spot.outerConeAngle,o.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return o.position.set(0,0,0),zt(o,c),c.intensity!==void 0&&(o.intensity=c.intensity),o.name=e.createUniqueName(c.name||"light_"+A),i=Promise.resolve(o),e.cache.add(t,i),i}getDependency(A,e){if(A==="light")return this._loadLight(e)}createNodeAttachment(A){let e=this,t=this.parser,r=t.json.nodes[A],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return t._getNodeRef(e.cache,a,c)})}},Cc=class{constructor(){this.name=ZA.KHR_MATERIALS_UNLIT}getMaterialType(){return ut}extendParams(A,e,t){let i=[];A.color=new DA(1,1,1),A.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let s=r.baseColorFactor;A.color.setRGB(s[0],s[1],s[2],We),A.opacity=s[3]}r.baseColorTexture!==void 0&&i.push(t.assignTexture(A,"map",r.baseColorTexture,Be))}return Promise.all(i)}},Sc=class{constructor(A){this.parser=A,this.name=ZA.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(A,e){let t=Se(this.parser,A,this.name);return t===null||t.emissiveStrength!==void 0&&(e.emissiveIntensity=t.emissiveStrength),Promise.resolve()}},Pc=class{constructor(A){this.parser=A,this.name=ZA.KHR_MATERIALS_CLEARCOAT}getMaterialType(A){return Se(this.parser,A,this.name)!==null?Xe:null}extendMaterialParams(A,e){let t=Se(this.parser,A,this.name);if(t===null)return Promise.resolve();let i=[];if(t.clearcoatFactor!==void 0&&(e.clearcoat=t.clearcoatFactor),t.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",t.clearcoatTexture)),t.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=t.clearcoatRoughnessFactor),t.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",t.clearcoatRoughnessTexture)),t.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",t.clearcoatNormalTexture)),t.clearcoatNormalTexture.scale!==void 0)){let r=t.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new kA(r,r)}return Promise.all(i)}},Tc=class{constructor(A){this.parser=A,this.name=ZA.KHR_MATERIALS_DISPERSION}getMaterialType(A){return Se(this.parser,A,this.name)!==null?Xe:null}extendMaterialParams(A,e){let t=Se(this.parser,A,this.name);return t===null||(e.dispersion=t.dispersion!==void 0?t.dispersion:0),Promise.resolve()}},Rc=class{constructor(A){this.parser=A,this.name=ZA.KHR_MATERIALS_IRIDESCENCE}getMaterialType(A){return Se(this.parser,A,this.name)!==null?Xe:null}extendMaterialParams(A,e){let t=Se(this.parser,A,this.name);if(t===null)return Promise.resolve();let i=[];return t.iridescenceFactor!==void 0&&(e.iridescence=t.iridescenceFactor),t.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",t.iridescenceTexture)),t.iridescenceIor!==void 0&&(e.iridescenceIOR=t.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),t.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=t.iridescenceThicknessMaximum),t.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",t.iridescenceThicknessTexture)),Promise.all(i)}},Dc=class{constructor(A){this.parser=A,this.name=ZA.KHR_MATERIALS_SHEEN}getMaterialType(A){return Se(this.parser,A,this.name)!==null?Xe:null}extendMaterialParams(A,e){let t=Se(this.parser,A,this.name);if(t===null)return Promise.resolve();let i=[];if(e.sheenColor=new DA(0,0,0),e.sheenRoughness=0,e.sheen=1,t.sheenColorFactor!==void 0){let r=t.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],We)}return t.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=t.sheenRoughnessFactor),t.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",t.sheenColorTexture,Be)),t.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",t.sheenRoughnessTexture)),Promise.all(i)}},Ic=class{constructor(A){this.parser=A,this.name=ZA.KHR_MATERIALS_TRANSMISSION}getMaterialType(A){return Se(this.parser,A,this.name)!==null?Xe:null}extendMaterialParams(A,e){let t=Se(this.parser,A,this.name);if(t===null)return Promise.resolve();let i=[];return t.transmissionFactor!==void 0&&(e.transmission=t.transmissionFactor),t.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",t.transmissionTexture)),Promise.all(i)}},Fc=class{constructor(A){this.parser=A,this.name=ZA.KHR_MATERIALS_VOLUME}getMaterialType(A){return Se(this.parser,A,this.name)!==null?Xe:null}extendMaterialParams(A,e){let t=Se(this.parser,A,this.name);if(t===null)return Promise.resolve();let i=[];e.thickness=t.thicknessFactor!==void 0?t.thicknessFactor:0,t.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",t.thicknessTexture)),e.attenuationDistance=t.attenuationDistance||1/0;let r=t.attenuationColor||[1,1,1];return e.attenuationColor=new DA().setRGB(r[0],r[1],r[2],We),Promise.all(i)}},Lc=class{constructor(A){this.parser=A,this.name=ZA.KHR_MATERIALS_IOR}getMaterialType(A){return Se(this.parser,A,this.name)!==null?Xe:null}extendMaterialParams(A,e){let t=Se(this.parser,A,this.name);return t===null||(e.ior=t.ior!==void 0?t.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},Uc=class{constructor(A){this.parser=A,this.name=ZA.KHR_MATERIALS_SPECULAR}getMaterialType(A){return Se(this.parser,A,this.name)!==null?Xe:null}extendMaterialParams(A,e){let t=Se(this.parser,A,this.name);if(t===null)return Promise.resolve();let i=[];e.specularIntensity=t.specularFactor!==void 0?t.specularFactor:1,t.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",t.specularTexture));let r=t.specularColorFactor||[1,1,1];return e.specularColor=new DA().setRGB(r[0],r[1],r[2],We),t.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",t.specularColorTexture,Be)),Promise.all(i)}},Nc=class{constructor(A){this.parser=A,this.name=ZA.EXT_MATERIALS_BUMP}getMaterialType(A){return Se(this.parser,A,this.name)!==null?Xe:null}extendMaterialParams(A,e){let t=Se(this.parser,A,this.name);if(t===null)return Promise.resolve();let i=[];return e.bumpScale=t.bumpFactor!==void 0?t.bumpFactor:1,t.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",t.bumpTexture)),Promise.all(i)}},Qc=class{constructor(A){this.parser=A,this.name=ZA.KHR_MATERIALS_ANISOTROPY}getMaterialType(A){return Se(this.parser,A,this.name)!==null?Xe:null}extendMaterialParams(A,e){let t=Se(this.parser,A,this.name);if(t===null)return Promise.resolve();let i=[];return t.anisotropyStrength!==void 0&&(e.anisotropy=t.anisotropyStrength),t.anisotropyRotation!==void 0&&(e.anisotropyRotation=t.anisotropyRotation),t.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",t.anisotropyTexture)),Promise.all(i)}},Oc=class{constructor(A){this.parser=A,this.name=ZA.KHR_TEXTURE_BASISU}loadTexture(A){let e=this.parser,t=e.json,i=t.textures[A];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],s=e.options.ktx2Loader;if(!s){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(A,r.source,s)}},kc=class{constructor(A){this.parser=A,this.name=ZA.EXT_TEXTURE_WEBP}loadTexture(A){let e=this.name,t=this.parser,i=t.json,r=i.textures[A];if(!r.extensions||!r.extensions[e])return null;let s=r.extensions[e],a=i.images[s.source],c=t.textureLoader;if(a.uri){let o=t.options.manager.getHandler(a.uri);o!==null&&(c=o)}return t.loadTextureImage(A,s.source,c)}},Gc=class{constructor(A){this.parser=A,this.name=ZA.EXT_TEXTURE_AVIF}loadTexture(A){let e=this.name,t=this.parser,i=t.json,r=i.textures[A];if(!r.extensions||!r.extensions[e])return null;let s=r.extensions[e],a=i.images[s.source],c=t.textureLoader;if(a.uri){let o=t.options.manager.getHandler(a.uri);o!==null&&(c=o)}return t.loadTextureImage(A,s.source,c)}},Va=class{constructor(A,e){this.name=e,this.parser=A}loadBufferView(A){let e=this.parser.json,t=e.bufferViews[A];if(t.extensions&&t.extensions[this.name]){let i=t.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,o=i.byteLength||0,l=i.count,h=i.byteStride,u=new Uint8Array(a,c,o);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(l,h,u,i.mode,i.filter).then(function(f){return f.buffer}):s.ready.then(function(){let f=new ArrayBuffer(l*h);return s.decodeGltfBuffer(new Uint8Array(f),l,h,u,i.mode,i.filter),f})})}else return null}},zc=class{constructor(A){this.name=ZA.EXT_MESH_GPU_INSTANCING,this.parser=A}createNodeMesh(A){let e=this.parser.json,t=e.nodes[A];if(!t.extensions||!t.extensions[this.name]||t.mesh===void 0)return null;let i=e.meshes[t.mesh];for(let o of i.primitives)if(o.mode!==dt.TRIANGLES&&o.mode!==dt.TRIANGLE_STRIP&&o.mode!==dt.TRIANGLE_FAN&&o.mode!==void 0)return null;let s=t.extensions[this.name].attributes,a=[],c={};for(let o in s)a.push(this.parser.getDependency("accessor",s[o]).then(l=>(c[o]=l,c[o])));return a.length<1?null:(a.push(this.parser.createNodeMesh(A)),Promise.all(a).then(o=>{let l=o.pop(),h=l.isGroup?l.children:[l],u=o[0].count,f=[];for(let m of h){let w=new QA,p=new R,d=new Ge,M=new R(1,1,1),E=new Hn(m.geometry,m.material,u);for(let b=0;b<u;b++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,b),c.SCALE&&M.fromBufferAttribute(c.SCALE,b),E.setMatrixAt(b,w.compose(p,d,M));for(let b in c)if(b==="_COLOR_0"){let y=c[b];E.instanceColor=new It(y.array,y.itemSize,y.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,c[b]);ve.prototype.copy.call(E,m),this.parser.assignFinalMaterial(E),f.push(E)}return l.isGroup?(l.clear(),l.add(...f),l):f[0]}))}},ru="glTF",Jr=12,eu={JSON:1313821514,BIN:5130562},Hc=class{constructor(A){this.name=ZA.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(A,0,Jr),t=new TextDecoder;if(this.header={magic:t.decode(new Uint8Array(A.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==ru)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Jr,r=new DataView(A,Jr),s=0;for(;s<i;){let a=r.getUint32(s,!0);s+=4;let c=r.getUint32(s,!0);if(s+=4,c===eu.JSON){let o=new Uint8Array(A,Jr+s,a);this.content=t.decode(o)}else if(c===eu.BIN){let o=Jr+s;this.body=A.slice(o,o+a)}s+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vc=class{constructor(A,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ZA.KHR_DRACO_MESH_COMPRESSION,this.json=A,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(A,e){let t=this.json,i=this.dracoLoader,r=A.extensions[this.name].bufferView,s=A.extensions[this.name].attributes,a={},c={},o={};for(let l in s){let h=qc[l]||l.toLowerCase();a[h]=s[l]}for(let l in A.attributes){let h=qc[l]||l.toLowerCase();if(s[l]!==void 0){let u=t.accessors[A.attributes[l]],f=qi[u.componentType];o[h]=f.name,c[h]=u.normalized===!0}}return e.getDependency("bufferView",r).then(function(l){return new Promise(function(h,u){i.decodeDracoFile(l,function(f){for(let m in f.attributes){let w=f.attributes[m],p=c[m];p!==void 0&&(w.normalized=p)}h(f)},a,o,We,u)})})}},Wc=class{constructor(){this.name=ZA.KHR_TEXTURE_TRANSFORM}extendTexture(A,e){return(e.texCoord===void 0||e.texCoord===A.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(A=A.clone(),e.texCoord!==void 0&&(A.channel=e.texCoord),e.offset!==void 0&&A.offset.fromArray(e.offset),e.rotation!==void 0&&(A.rotation=e.rotation),e.scale!==void 0&&A.repeat.fromArray(e.scale),A.needsUpdate=!0),A}},Yc=class{constructor(){this.name=ZA.KHR_MESH_QUANTIZATION}},Wa=class extends Ft{constructor(A,e,t,i){super(A,e,t,i)}copySampleValue_(A){let e=this.resultBuffer,t=this.sampleValues,i=this.valueSize,r=A*i*3+i;for(let s=0;s!==i;s++)e[s]=t[r+s];return e}interpolate_(A,e,t,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=a*2,o=a*3,l=i-e,h=(t-e)/l,u=h*h,f=u*h,m=A*o,w=m-o,p=-2*f+3*u,d=f-u,M=1-p,E=d-u+h;for(let b=0;b!==a;b++){let y=s[w+b+a],_=s[w+b+c]*l,S=s[m+b+a],x=s[m+b]*l;r[b]=M*y+E*_+p*S+d*x}return r}},ax=new Ge,Jc=class extends Wa{interpolate_(A,e,t,i){let r=super.interpolate_(A,e,t,i);return ax.fromArray(r).normalize().toArray(r),r}},dt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tu={9728:Ce,9729:we,9984:Zs,9985:ki,9986:Jn,9987:yt},nu={33071:ht,33648:bi,10497:wt},_c={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Tn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ox={CUBICSPLINE:void 0,LINEAR:Gn,STEP:kn},yc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cx(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ne({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vt})),n.DefaultMaterial}function jn(n,A,e){for(let t in e.extensions)n[t]===void 0&&(A.userData.gltfExtensions=A.userData.gltfExtensions||{},A.userData.gltfExtensions[t]=e.extensions[t])}function zt(n,A){A.extras!==void 0&&(typeof A.extras=="object"?Object.assign(n.userData,A.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+A.extras))}function lx(n,A,e){let t=!1,i=!1,r=!1;for(let o=0,l=A.length;o<l;o++){let h=A[o];if(h.POSITION!==void 0&&(t=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),t&&i&&r)break}if(!t&&!i&&!r)return Promise.resolve(n);let s=[],a=[],c=[];for(let o=0,l=A.length;o<l;o++){let h=A[o];if(t){let u=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):n.attributes.position;s.push(u)}if(i){let u=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(u)}if(r){let u=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(u)}}return Promise.all([Promise.all(s),Promise.all(a),Promise.all(c)]).then(function(o){let l=o[0],h=o[1],u=o[2];return t&&(n.morphAttributes.position=l),i&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=u),n.morphTargetsRelative=!0,n})}function hx(n,A){if(n.updateMorphTargets(),A.weights!==void 0)for(let e=0,t=A.weights.length;e<t;e++)n.morphTargetInfluences[e]=A.weights[e];if(A.extras&&Array.isArray(A.extras.targetNames)){let e=A.extras.targetNames;if(n.morphTargetInfluences.length===e.length){n.morphTargetDictionary={};for(let t=0,i=e.length;t<i;t++)n.morphTargetDictionary[e[t]]=t}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ux(n){let A,e=n.extensions&&n.extensions[ZA.KHR_DRACO_MESH_COMPRESSION];if(e?A="draco:"+e.bufferView+":"+e.indices+":"+Ec(e.attributes):A=n.indices+":"+Ec(n.attributes)+":"+n.mode,n.targets!==void 0)for(let t=0,i=n.targets.length;t<i;t++)A+=":"+Ec(n.targets[t]);return A}function Ec(n){let A="",e=Object.keys(n).sort();for(let t=0,i=e.length;t<i;t++)A+=e[t]+":"+n[e[t]]+";";return A}function Kc(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dx(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var fx=new QA,jc=class{constructor(A={},e={}){this.json=A,this.extensions={},this.plugins={},this.options=e,this.cache=new sx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let t=!1,i=-1,r=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;t=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=t&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,s=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||t&&i<17||r&&s<98?this.textureLoader=new _r(this.options.manager):this.textureLoader=new Tr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ni(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(A){this.extensions=A}setPlugins(A){this.plugins=A}parse(A,e){let t=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([t.getDependencies("scene"),t.getDependencies("animation"),t.getDependencies("camera")])}).then(function(s){let a={scene:s[0][i.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:i.asset,parser:t,userData:{}};return jn(r,a,i),zt(a,i),Promise.all(t._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();A(a)})}).catch(e)}_markDefs(){let A=this.json.nodes||[],e=this.json.skins||[],t=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let s=e[i].joints;for(let a=0,c=s.length;a<c;a++)A[s[a]].isBone=!0}for(let i=0,r=A.length;i<r;i++){let s=A[i];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(t[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(A,e){e!==void 0&&(A.refs[e]===void 0&&(A.refs[e]=A.uses[e]=0),A.refs[e]++)}_getNodeRef(A,e,t){if(A.refs[e]<=1)return t;let i=t.clone(),r=(s,a)=>{let c=this.associations.get(s);c!=null&&this.associations.set(a,c);for(let[o,l]of s.children.entries())r(l,a.children[o])};return r(t,i),i.name+="_instance_"+A.uses[e]++,i}_invokeOne(A){let e=Object.values(this.plugins);e.push(this);for(let t=0;t<e.length;t++){let i=A(e[t]);if(i)return i}return null}_invokeAll(A){let e=Object.values(this.plugins);e.unshift(this);let t=[];for(let i=0;i<e.length;i++){let r=A(e[i]);r&&t.push(r)}return t}getDependency(A,e){let t=A+":"+e,i=this.cache.get(t);if(!i){switch(A){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(A,e)}),!i)throw new Error("Unknown type: "+A);break}this.cache.add(t,i)}return i}getDependencies(A){let e=this.cache.get(A);if(!e){let t=this,i=this.json[A+(A==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,s){return t.getDependency(A,s)})),this.cache.add(A,e)}return e}loadBuffer(A){let e=this.json.buffers[A],t=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&A===0)return Promise.resolve(this.extensions[ZA.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,s){t.load(ln.resolveURL(e.uri,i.path),r,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(A){let e=this.json.bufferViews[A];return this.getDependency("buffer",e.buffer).then(function(t){let i=e.byteLength||0,r=e.byteOffset||0;return t.slice(r,r+i)})}loadAccessor(A){let e=this,t=this.json,i=this.json.accessors[A];if(i.bufferView===void 0&&i.sparse===void 0){let s=_c[i.type],a=qi[i.componentType],c=i.normalized===!0,o=new a(i.count*s);return Promise.resolve(new be(o,s,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(s){let a=s[0],c=_c[i.type],o=qi[i.componentType],l=o.BYTES_PER_ELEMENT,h=l*c,u=i.byteOffset||0,f=i.bufferView!==void 0?t.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,w,p;if(f&&f!==h){let d=Math.floor(u/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,E=e.cache.get(M);E||(w=new o(a,d*f,i.count*f/l),E=new Si(w,f/l),e.cache.add(M,E)),p=new Pi(E,c,u%f/l,m)}else a===null?w=new o(i.count*c):w=new o(a,u,i.count*c),p=new be(w,c,m);if(i.sparse!==void 0){let d=_c.SCALAR,M=qi[i.sparse.indices.componentType],E=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,y=new M(s[1],E,i.sparse.count*d),_=new o(s[2],b,i.sparse.count*c);a!==null&&(p=new be(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let S=0,x=y.length;S<x;S++){let C=y[S];if(p.setX(C,_[S*c]),c>=2&&p.setY(C,_[S*c+1]),c>=3&&p.setZ(C,_[S*c+2]),c>=4&&p.setW(C,_[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(A){let e=this.json,t=this.options,r=e.textures[A].source,s=e.images[r],a=this.textureLoader;if(s.uri){let c=t.manager.getHandler(s.uri);c!==null&&(a=c)}return this.loadTextureImage(A,r,a)}loadTextureImage(A,e,t){let i=this,r=this.json,s=r.textures[A],a=r.images[e],c=(a.uri||a.bufferView)+":"+s.sampler;if(this.textureCache[c])return this.textureCache[c];let o=this.loadImageSource(e,t).then(function(l){l.flipY=!1,l.name=s.name||a.name||"",l.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(l.name=a.uri);let u=(r.samplers||{})[s.sampler]||{};return l.magFilter=tu[u.magFilter]||we,l.minFilter=tu[u.minFilter]||yt,l.wrapS=nu[u.wrapS]||wt,l.wrapT=nu[u.wrapT]||wt,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==Ce&&l.minFilter!==we,i.associations.set(l,{textures:A}),l}).catch(function(){return null});return this.textureCache[c]=o,o}loadImageSource(A,e){let t=this,i=this.json,r=this.options;if(this.sourceCache[A]!==void 0)return this.sourceCache[A].then(h=>h.clone());let s=i.images[A],a=self.URL||self.webkitURL,c=s.uri||"",o=!1;if(s.bufferView!==void 0)c=t.getDependency("bufferView",s.bufferView).then(function(h){o=!0;let u=new Blob([h],{type:s.mimeType});return c=a.createObjectURL(u),c});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+A+" is missing URI and bufferView");let l=Promise.resolve(c).then(function(h){return new Promise(function(u,f){let m=u;e.isImageBitmapLoader===!0&&(m=function(w){let p=new De(w);p.needsUpdate=!0,u(p)}),e.load(ln.resolveURL(h,r.path),m,void 0,f)})}).then(function(h){return o===!0&&a.revokeObjectURL(c),zt(h,s),h.userData.mimeType=s.mimeType||dx(s.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[A]=l,l}assignTexture(A,e,t,i){let r=this;return this.getDependency("texture",t.index).then(function(s){if(!s)return null;if(t.texCoord!==void 0&&t.texCoord>0&&(s=s.clone(),s.channel=t.texCoord),r.extensions[ZA.KHR_TEXTURE_TRANSFORM]){let a=t.extensions!==void 0?t.extensions[ZA.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(s);s=r.extensions[ZA.KHR_TEXTURE_TRANSFORM].extendTexture(s,a),r.associations.set(s,c)}}return i!==void 0&&(s.colorSpace=i),A[e]=s,s})}assignFinalMaterial(A){let e=A.geometry,t=A.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,s=e.attributes.normal===void 0;if(A.isPoints){let a="PointsMaterial:"+t.uuid,c=this.cache.get(a);c||(c=new Fi,Ze.prototype.copy.call(c,t),c.color.copy(t.color),c.map=t.map,c.sizeAttenuation=!1,this.cache.add(a,c)),t=c}else if(A.isLine){let a="LineBasicMaterial:"+t.uuid,c=this.cache.get(a);c||(c=new Ii,Ze.prototype.copy.call(c,t),c.color.copy(t.color),c.map=t.map,this.cache.add(a,c)),t=c}if(i||r||s){let a="ClonedMaterial:"+t.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),s&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=t.clone(),r&&(c.vertexColors=!0),s&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(t))),t=c}A.material=t}getMaterialType(){return Ne}loadMaterial(A){let e=this,t=this.json,i=this.extensions,r=t.materials[A],s,a={},c=r.extensions||{},o=[];if(c[ZA.KHR_MATERIALS_UNLIT]){let h=i[ZA.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),o.push(h.extendParams(a,r,e))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new DA(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],We),a.opacity=u[3]}h.baseColorTexture!==void 0&&o.push(e.assignTexture(a,"map",h.baseColorTexture,Be)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(o.push(e.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),o.push(e.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(A)}),o.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(A,a)})))}r.doubleSided===!0&&(a.side=ze);let l=r.alphaMode||yc.OPAQUE;if(l===yc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,l===yc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&s!==ut&&(o.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new kA(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&s!==ut&&(o.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&s!==ut){let h=r.emissiveFactor;a.emissive=new DA().setRGB(h[0],h[1],h[2],We)}return r.emissiveTexture!==void 0&&s!==ut&&o.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Be)),Promise.all(o).then(function(){let h=new s(a);return r.name&&(h.name=r.name),zt(h,r),e.associations.set(h,{materials:A}),r.extensions&&jn(i,h,r),h})}createUniqueName(A){let e=ce.sanitizeNodeName(A||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(A){let e=this,t=this.extensions,i=this.primitiveCache;function r(a){return t[ZA.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return iu(c,a,e)})}let s=[];for(let a=0,c=A.length;a<c;a++){let o=A[a],l=ux(o),h=i[l];if(h)s.push(h.promise);else{let u;o.extensions&&o.extensions[ZA.KHR_DRACO_MESH_COMPRESSION]?u=r(o):u=iu(new Ie,o,e),i[l]={primitive:o,promise:u},s.push(u)}}return Promise.all(s)}loadMesh(A){let e=this,t=this.json,i=this.extensions,r=t.meshes[A],s=r.primitives,a=[];for(let c=0,o=s.length;c<o;c++){let l=s[c].material===void 0?cx(this.cache):this.getDependency("material",s[c].material);a.push(l)}return a.push(e.loadGeometries(s)),Promise.all(a).then(function(c){let o=c.slice(0,c.length-1),l=c[c.length-1],h=[];for(let f=0,m=l.length;f<m;f++){let w=l[f],p=s[f],d,M=o[f];if(p.mode===dt.TRIANGLES||p.mode===dt.TRIANGLE_STRIP||p.mode===dt.TRIANGLE_FAN||p.mode===void 0)d=r.isSkinnedMesh===!0?new fr(w,M):new he(w,M),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),p.mode===dt.TRIANGLE_STRIP?d.geometry=Mc(d.geometry,Gr):p.mode===dt.TRIANGLE_FAN&&(d.geometry=Mc(d.geometry,Vi));else if(p.mode===dt.LINES)d=new gr(w,M);else if(p.mode===dt.LINE_STRIP)d=new Vn(w,M);else if(p.mode===dt.LINE_LOOP)d=new mr(w,M);else if(p.mode===dt.POINTS)d=new xr(w,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&hx(d,r),d.name=e.createUniqueName(r.name||"mesh_"+A),zt(d,r),p.extensions&&jn(i,d,p),e.assignFinalMaterial(d),h.push(d)}for(let f=0,m=h.length;f<m;f++)e.associations.set(h[f],{meshes:A,primitives:f});if(h.length===1)return r.extensions&&jn(i,h[0],r),h[0];let u=new Ke;r.extensions&&jn(i,u,r),e.associations.set(u,{meshes:A});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}loadCamera(A){let e,t=this.json.cameras[A],i=t[t.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return t.type==="perspective"?e=new Te(Ot.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):t.type==="orthographic"&&(e=new En(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),t.name&&(e.name=this.createUniqueName(t.name)),zt(e,t),Promise.resolve(e)}loadSkin(A){let e=this.json.skins[A],t=[];for(let i=0,r=e.joints.length;i<r;i++)t.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?t.push(this.getDependency("accessor",e.inverseBindMatrices)):t.push(null),Promise.all(t).then(function(i){let r=i.pop(),s=i,a=[],c=[];for(let o=0,l=s.length;o<l;o++){let h=s[o];if(h){a.push(h);let u=new QA;r!==null&&u.fromArray(r.array,o*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[o])}return new pr(a,c)})}loadAnimation(A){let e=this.json,t=this,i=e.animations[A],r=i.name?i.name:"animation_"+A,s=[],a=[],c=[],o=[],l=[];for(let h=0,u=i.channels.length;h<u;h++){let f=i.channels[h],m=i.samplers[f.sampler],w=f.target,p=w.node,d=i.parameters!==void 0?i.parameters[m.input]:m.input,M=i.parameters!==void 0?i.parameters[m.output]:m.output;w.node!==void 0&&(s.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",M)),o.push(m),l.push(w))}return Promise.all([Promise.all(s),Promise.all(a),Promise.all(c),Promise.all(o),Promise.all(l)]).then(function(h){let u=h[0],f=h[1],m=h[2],w=h[3],p=h[4],d=[];for(let E=0,b=u.length;E<b;E++){let y=u[E],_=f[E],S=m[E],x=w[E],C=p[E];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let P=t._createAnimationTracks(y,_,S,x,C);if(P)for(let T=0;T<P.length;T++)d.push(P[T])}let M=new Ui(r,void 0,d);return zt(M,i),M})}createNodeMesh(A){let e=this.json,t=this,i=e.nodes[A];return i.mesh===void 0?null:t.getDependency("mesh",i.mesh).then(function(r){let s=t._getNodeRef(t.meshCache,i.mesh,r);return i.weights!==void 0&&s.traverse(function(a){if(a.isMesh)for(let c=0,o=i.weights.length;c<o;c++)a.morphTargetInfluences[c]=i.weights[c]}),s})}loadNode(A){let e=this.json,t=this,i=e.nodes[A],r=t._loadNodeShallow(A),s=[],a=i.children||[];for(let o=0,l=a.length;o<l;o++)s.push(t.getDependency("node",a[o]));let c=i.skin===void 0?Promise.resolve(null):t.getDependency("skin",i.skin);return Promise.all([r,Promise.all(s),c]).then(function(o){let l=o[0],h=o[1],u=o[2];u!==null&&l.traverse(function(f){f.isSkinnedMesh&&f.bind(u,fx)});for(let f=0,m=h.length;f<m;f++)l.add(h[f]);if(l.userData.pivot!==void 0&&h.length>0){let f=l.userData.pivot,m=h[0];l.pivot=new R().fromArray(f),l.position.x-=f[0],l.position.y-=f[1],l.position.z-=f[2],m.position.set(0,0,0),delete l.userData.pivot}return l})}_loadNodeShallow(A){let e=this.json,t=this.extensions,i=this;if(this.nodeCache[A]!==void 0)return this.nodeCache[A];let r=e.nodes[A],s=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(o){return o.createNodeMesh&&o.createNodeMesh(A)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(o){return i._getNodeRef(i.cameraCache,r.camera,o)})),i._invokeAll(function(o){return o.createNodeAttachment&&o.createNodeAttachment(A)}).forEach(function(o){a.push(o)}),this.nodeCache[A]=Promise.all(a).then(function(o){let l;if(r.isBone===!0?l=new Ti:o.length>1?l=new Ke:o.length===1?l=o[0]:l=new ve,l!==o[0])for(let h=0,u=o.length;h<u;h++)l.add(o[h]);if(r.name&&(l.userData.name=r.name,l.name=s),zt(l,r),r.extensions&&jn(t,l,r),r.matrix!==void 0){let h=new QA;h.fromArray(r.matrix),l.applyMatrix4(h)}else r.translation!==void 0&&l.position.fromArray(r.translation),r.rotation!==void 0&&l.quaternion.fromArray(r.rotation),r.scale!==void 0&&l.scale.fromArray(r.scale);if(!i.associations.has(l))i.associations.set(l,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(l);i.associations.set(l,{...h})}return i.associations.get(l).nodes=A,l}),this.nodeCache[A]}loadScene(A){let e=this.extensions,t=this.json.scenes[A],i=this,r=new Ke;t.name&&(r.name=i.createUniqueName(t.name)),zt(r,t),t.extensions&&jn(e,r,t);let s=t.nodes||[],a=[];for(let c=0,o=s.length;c<o;c++)a.push(i.getDependency("node",s[c]));return Promise.all(a).then(function(c){for(let l=0,h=c.length;l<h;l++){let u=c[l];u.parent!==null?r.add($h(u)):r.add(u)}let o=l=>{let h=new Map;for(let[u,f]of i.associations)(u instanceof Ze||u instanceof De)&&h.set(u,f);return l.traverse(u=>{let f=i.associations.get(u);f!=null&&h.set(u,f)}),h};return i.associations=o(r),r})}_createAnimationTracks(A,e,t,i,r){let s=[],a=A.name?A.name:A.uuid,c=[];function o(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Tn[r.path]===Tn.weights?(o(A),A.isGroup&&A.children.forEach(o)):c.push(a);let l;switch(Tn[r.path]){case Tn.weights:l=sn;break;case Tn.rotation:l=Lt;break;case Tn.translation:case Tn.scale:l=on;break;default:t.itemSize===1?l=sn:l=on;break}let h=i.interpolation!==void 0?ox[i.interpolation]:Gn,u=this._getArrayFromAccessor(t);for(let f=0,m=c.length;f<m;f++){let w=new l(c[f]+"."+Tn[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(w),s.push(w)}return s}_getArrayFromAccessor(A){let e=A.array;if(A.normalized){let t=Kc(e.constructor),i=new Float32Array(e.length);for(let r=0,s=e.length;r<s;r++)i[r]=e[r]*t;e=i}return e}_createCubicSplineTrackInterpolant(A){A.createInterpolant=function(t){let i=this instanceof Lt?Jc:Wa;return new i(this.times,this.values,this.getValueSize()/3,t)},A.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function px(n,A,e){let t=A.attributes,i=new Me;if(t.POSITION!==void 0){let a=e.json.accessors[t.POSITION],c=a.min,o=a.max;if(c!==void 0&&o!==void 0){if(i.set(new R(c[0],c[1],c[2]),new R(o[0],o[1],o[2])),a.normalized){let l=Kc(qi[a.componentType]);i.min.multiplyScalar(l),i.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=A.targets;if(r!==void 0){let a=new R,c=new R;for(let o=0,l=r.length;o<l;o++){let h=r[o];if(h.POSITION!==void 0){let u=e.json.accessors[h.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){let w=Kc(qi[u.componentType]);c.multiplyScalar(w)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}n.boundingBox=i;let s=new je;i.getCenter(s.center),s.radius=i.min.distanceTo(i.max)/2,n.boundingSphere=s}function iu(n,A,e){let t=A.attributes,i=[];function r(s,a){return e.getDependency("accessor",s).then(function(c){n.setAttribute(a,c)})}for(let s in t){let a=qc[s]||s.toLowerCase();a in n.attributes||i.push(r(t[s],a))}if(A.indices!==void 0&&!n.index){let s=e.getDependency("accessor",A.indices).then(function(a){n.setIndex(a)});i.push(s)}return KA.workingColorSpace!==We&&"COLOR_0"in t&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${KA.workingColorSpace}" not supported.`),zt(n,A),px(n,A,e),Promise.all(i).then(function(){return A.targets!==void 0?lx(n,A.targets,e):n})}var su=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",A="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Sep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Sep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Sep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Sep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(e)?a(A):a(n),r,s=WebAssembly.instantiate(i,{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function a(d){for(var M=new Uint8Array(d.length),E=0;E<d.length;++E){var b=d.charCodeAt(E);M[E]=b>96?b-97:b>64?b-39:b+4}for(var y=0,E=0;E<d.length;++E)M[y++]=M[E]<60?t[M[E]]:(M[E]-60)*64+M[++E];return M.buffer.slice(0,y)}function c(d,M,E,b,y,_,S){var x=d.exports.sbrk,C=b+3&-4,P=x(C*y),T=x(_.length),F=new Uint8Array(d.exports.memory.buffer);F.set(_,T);var z=M(P,b,y,T,_.length);if(z==0&&S&&S(P,C,y),E.set(F.subarray(P,P+b*y)),x(P-x(0)),z!=0)throw new Error("Malformed buffer data: "+z)}var o={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},l={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],u=0;function f(d){var M={object:new Worker(d),pending:0,requests:{}};return M.object.onmessage=function(E){var b=E.data;M.pending-=b.count,M.requests[b.id][b.action](b.value),delete M.requests[b.id]},M}function m(d){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+c.toString()+p.toString(),E=new Blob([M],{type:"text/javascript"}),b=URL.createObjectURL(E),y=h.length;y<d;++y)h[y]=f(b);for(var y=d;y<h.length;++y)h[y].object.postMessage({});h.length=d,URL.revokeObjectURL(b)}function w(d,M,E,b,y){for(var _=h[0],S=1;S<h.length;++S)h[S].pending<_.pending&&(_=h[S]);return new Promise(function(x,C){var P=new Uint8Array(E),T=++u;_.pending+=d,_.requests[T]={resolve:x,reject:C},_.object.postMessage({id:T,count:d,size:M,source:P,mode:b,filter:y},[P.buffer])})}function p(d){var M=d.data;if(!M.id)return self.close();self.ready.then(function(E){try{var b=new Uint8Array(M.count*M.size);c(E,E.exports[M.mode],b,M.count,M.size,M.source,E.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:b},[b.buffer])}catch(y){self.postMessage({id:M.id,count:M.count,action:"reject",value:y})}})}return{ready:s,supported:!0,useWorkers:function(d){m(d)},decodeVertexBuffer:function(d,M,E,b,y){c(r,r.exports.meshopt_decodeVertexBuffer,d,M,E,b,r.exports[o[y]])},decodeIndexBuffer:function(d,M,E,b){c(r,r.exports.meshopt_decodeIndexBuffer,d,M,E,b)},decodeIndexSequence:function(d,M,E,b){c(r,r.exports.meshopt_decodeIndexSequence,d,M,E,b)},decodeGltfBuffer:function(d,M,E,b,y,_){c(r,r.exports[l[y]],d,M,E,b,r.exports[o[_]])},decodeGltfBufferAsync:function(d,M,E,b,y){return h.length>0?w(d,M,E,l[b],o[y]):s.then(function(){var _=new Uint8Array(d*M);return c(r,r.exports[l[b]],_,d,M,E,r.exports[o[y]]),_})}}})();function au(n,A,e){let t=document.createElement("canvas");t.width=t.height=512;let i=t.getContext("2d");i.fillStyle=A,i.fillRect(0,0,512,512);for(let o=0;o<4;o++)for(let l=0;l<4;l++){i.fillStyle=n,i.fillRect(l*128+2,o*128+2,124,124),i.fillStyle=Math.random()>.5?"rgba(255,255,255,.035)":"rgba(0,0,0,.035)",i.fillRect(l*128+2,o*128+2,124,124),i.strokeStyle="rgba(255,255,255,.13)",i.strokeRect(l*128+3,o*128+3,122,122);for(let h=0;h<200;h++)i.fillStyle=Math.random()>.5?"rgba(255,255,255,.018)":"rgba(0,0,0,.022)",i.fillRect(l*128+Math.random()*124+2,o*128+Math.random()*124+2,2,2)}let r=document.createElement("canvas");r.width=r.height=512;let s=r.getContext("2d");s.fillStyle="#555",s.fillRect(0,0,512,512);for(let o=0;o<4;o++)for(let l=0;l<4;l++)s.fillStyle="#b7b7b7",s.fillRect(l*128+2,o*128+2,124,124),s.strokeStyle="#999",s.lineWidth=2,s.strokeRect(l*128+3,o*128+3,122,122);let a=new Li(t);a.colorSpace=Be,a.wrapS=a.wrapT=wt,a.repeat.set(...e),a.anisotropy=8;let c=new Li(r);return c.wrapS=c.wrapT=wt,c.repeat.set(...e),c.anisotropy=8,a.userData.bump=c,a}function ou(n){n.background=new DA("#cad5da"),n.fog=new hr("#cad5da",24,60);let A=new he(new nn(30,32),new Ne({map:au("#59676b","#364548",[15,16]),roughness:.32,metalness:.12}));A.rotation.x=-Math.PI/2,A.position.y=-.04,A.receiveShadow=!0,n.add(A),A.material.bumpMap=A.material.map.userData.bump,A.material.bumpScale=.018;let e=au("#b8c6c6","#849596",[7,4]),t=new Ne({map:e,bumpMap:e.userData.bump,bumpScale:.012,roughness:.36,metalness:.02}),i=new he(new nn(14,8),t);i.position.set(0,3.96,-5.5),i.receiveShadow=!0,n.add(i);let r=new he(new nn(14,8),t.clone());r.rotation.y=Math.PI/2,r.position.set(-6,3.96,1.5),r.receiveShadow=!0,n.add(r);let s=new Ne({color:"#24363d",roughness:.48,metalness:.55}),a=new he(new Mt(.34,.025,10),s);a.position.set(2.3,-.015,0),n.add(a);let c=new Hn(new Mt(.31,.012,.027),new Ne({color:"#899a9e",metalness:.8,roughness:.25}),100),o=new QA;for(let l=0;l<100;l++)o.makeTranslation(2.3,.004,-5+l*.1),c.setMatrixAt(l,o);return n.add(c),A}function cu(n){let i=new Float32Array(19200),r=new Float32Array(6400*3),s=new Float32Array(6400),a=new Float32Array(6400),c=new Float32Array(6400),o=new Float32Array(6400),l=new Uint8Array(6400),h=new Uint8Array(6400),u=new Float32Array(6400*3),f=new Float32Array(6400*3),m=new Float32Array(6400*3),w=new Float32Array(6400*3),p=new Float32Array(6400*3),d=new Float32Array(6400),M=new Float32Array(6400),E=new Float32Array(6400*3),b=new Pr;b.setAttribute("position",new Re([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),b.setIndex([0,1,2,0,2,3]);for(let[AA,bA,BA]of[["centre",w,3],["velocity",p,3],["radius",d,1],["opacity",M,1],["tint",E,3]])b.setAttribute(AA,new It(bA,BA).setUsage(Ac));let y=new Ye({transparent:!0,depthWrite:!1,side:ze,vertexShader:`attribute vec3 centre,velocity,tint;attribute float radius,opacity;varying vec2 vUv;varying float vAlpha;varying vec3 vTint;
  void main(){vec4 p=modelViewMatrix*vec4(centre,1.);vec3 v=mat3(modelViewMatrix)*velocity;vec2 along=length(v.xy)>.001?normalize(v.xy):vec2(0.,1.);vec2 across=vec2(along.y,-along.x);
  float streak=min(length(v.xy)*.002,.09);p.xy+=across*position.x*radius*2.+along*position.y*(radius*2.+streak);vUv=position.xy*2.;vAlpha=opacity;vTint=tint;gl_Position=projectionMatrix*p;}`,fragmentShader:"varying vec2 vUv;varying float vAlpha;varying vec3 vTint;void main(){float r=dot(vUv,vUv);if(r>1.)discard;float soft=pow(1.-r,1.7);float glint=exp(-dot(vUv-vec2(-.23,.17),vUv-vec2(-.23,.17))*24.);vec3 c=mix(vTint,vec3(1.),glint*.5);gl_FragColor=vec4(c,vAlpha*soft);}"}),_=new he(b,y);_.frustumCulled=!1,_.renderOrder=3,n.add(_);let S=new R,x=new R,C=new R,P=new R,T=new R,F=new R,z=new R,q=new R,N=Array.from({length:3},()=>({point:new R,normal:new R,hit:!1})),W=0,H=0,$=1,tA=!1,iA=0,uA=0,mA=0,XA=new R,se={point:new R,normal:new R,hit:!1};function jA(AA,bA,BA,yA,te,LA,_A,GA=!1,OA=!1){let WA=W++%6400,$A=WA*3;i.set(AA.toArray(),$A),r.set(bA.toArray(),$A),s[WA]=a[WA]=BA,c[WA]=yA,o[WA]=te,l[WA]=LA,h[WA]=GA?1:0,_A&&u.set(_A.toArray(),$A),m.set(OA?[.48,.43,.34]:[.79,.88,.91],$A)}function K(AA,bA,BA,yA){let te=1.3+yA*2.2;x.crossVectors(bA,new R(0,1,0)),x.lengthSq()<.01&&x.set(1,0,0),x.normalize(),C.crossVectors(bA,x).normalize();let LA=2+Math.floor(Math.random()*3);for(let _A=0;_A<LA;_A++){let GA=Math.random()*Math.PI*2,OA=Math.sqrt(Math.random())*te;T.copy(x).multiplyScalar(Math.cos(GA)*OA).addScaledVector(C,Math.sin(GA)*OA).addScaledVector(bA,.2+Math.random()*.9),P.copy(AA).addScaledVector(bA,.018);let WA=Math.random()<.16;jA(P,T,.18+Math.random()*.4,WA?.025+Math.random()*.025:.004+Math.random()*.01,WA?.065:.26,2,bA,!1,Math.random()<.07)}Math.random()<.38&&(z.set(0,-1,0).addScaledVector(bA,bA.y),z.lengthSq()>.01&&z.normalize(),P.copy(AA).addScaledVector(bA,.025),T.copy(z).multiplyScalar(.4+Math.random()*.6).addScaledVector(bA,.035),jA(P,T,.25+Math.random()*.35,.012,.48,3,bA,!1,Math.random()<.2))}function rA({dt:AA,time:bA,power:BA,spread:yA=1,spraying:te,origin:LA,target:_A,normal:GA,hit:OA,trace:WA}){AA=Math.min(AA,.04),$+=AA;let $A=Math.max(1,Math.ceil(AA/.012)),ie=AA/$A;for(let Ae=0;Ae<$A;Ae++)for(let IA=0;IA<6400;IA++)if(s[IA]>0){let UA=IA*3;if(s[IA]-=ie,s[IA]<=0){l[IA]===1&&h[IA]&&(P.fromArray(f,UA),F.fromArray(u,UA),T.fromArray(r,UA),Math.random()<.2+.5*yA&&K(P.clone(),F.clone(),T,BA),uA++);continue}let I=l[IA]===2?Math.exp(-ie*1.7):1;r[UA]*=I,r[UA+2]*=I,l[IA]===3?(F.fromArray(u,UA),r[UA]+=9.81*F.x*F.y*ie,r[UA+1]-=9.81*(1-F.y*F.y)*ie,r[UA+2]+=9.81*F.z*F.y*ie):r[UA+1]-=9.81*ie;for(let ue=0;ue<3;ue++)i[UA+ue]+=r[UA+ue]*ie;i[UA+1]<-.025&&(mA++,l[IA]!==1&&Math.abs(r[UA+1])>.5?(i[UA+1]=-.025+.008,r[UA]*=.35,r[UA+1]=Math.abs(r[UA+1])*.12,r[UA+2]*=.35,s[IA]=Math.min(s[IA],.1)):s[IA]=0)}if(te){S.subVectors(_A,LA);let Ae=Math.max(.1,S.length());S.normalize(),x.crossVectors(S,new R(0,1,0)),x.lengthSq()<.01&&x.set(1,0,0),x.normalize(),C.crossVectors(x,S).normalize();let IA=(.1+.32*BA)*yA;if(!tA||$>.07||XA.distanceToSquared(_A)>.15){$=0,XA.copy(_A);for(let YA=0;YA<3;YA++){let B=N[YA];q.copy(_A).addScaledVector(x,(YA-1)*IA);let g=WA?.(LA,q);B.point.copy(g?g.point:q),B.normal.copy(g?g.normal:GA),B.hit=WA?!!g:OA}}let UA=30+BA*12,I=3600+BA*1800;H+=AA*I;let ue=Math.floor(H);H-=ue;for(let YA=0;YA<ue;YA++){let B=Math.random()*2,g=Math.min(1,Math.floor(B)),U=N[g],O=N[g+1],Y=U;U.hit===O.hit&&U.normal.dot(O.normal)>.7&&U.point.distanceTo(O.point)<IA*1.8+.08?(se.point.copy(U.point).lerp(O.point,B-g),se.normal.copy(U.normal).lerp(O.normal,B-g).normalize(),se.hit=U.hit,Y=se):Y=N[Math.round(B)],P.copy(Y.point),z.copy(x).addScaledVector(Y.normal,-x.dot(Y.normal)),P.addScaledVector(z,(Math.random()-.5)*IA*.55);let nA=P.clone(),aA=LA.distanceTo(P)/UA,J=AA*(YA+.5)/ue;T.subVectors(P,LA).divideScalar(aA),T.y+=9.81*aA*.5,P.copy(LA).addScaledVector(T,J),P.y-=9.81*J*J*.5,T.y-=9.81*J;let j=W%6400;jA(P,T,Math.max(.001,aA-J),.003+Math.random()*.006,.16+Math.random()*.15,1,Y.normal,Y.hit),f.set(nA.toArray(),j*3)}}else H=0;tA=te,iA=0;for(let Ae=0;Ae<6400;Ae++)if(s[Ae]>0){let IA=Ae*3,UA=iA*3;w.set(i.subarray(IA,IA+3),UA),p.set(r.subarray(IA,IA+3),UA),E.set(m.subarray(IA,IA+3),UA),d[iA]=c[Ae],M[iA]=o[Ae]*Math.min(1,s[Ae]/(l[Ae]===1?.012:.09)),iA++}b.instanceCount=iA;for(let Ae of Object.values(b.attributes))Ae.isInstancedBufferAttribute&&(Ae.needsUpdate=!0)}return{update:rA,reset(){s.fill(0),H=0,iA=uA=mA=0,$=1,tA=!1,b.instanceCount=0},stats(){return{live:iA,impacts:uA,floorHits:mA,gravity:9.81,collisionSamples:3,flatSheet:!1}}}}function lu(n){let A=[];n.traverse(e=>{/(?:clutchpedal|gaspedal|brakepedal|bardache|driveshaft_|_steer$)/i.test(e.name)&&(e.traverse(t=>{t.visible=!1,t.userData.ignoreWash=!0}),A.push({name:e.name,fix:"hide misplaced interior part in web view"}))}),n.traverse(e=>{/(?:disk|steelwheel|tiress)/i.test(e.name)&&/(?:_F_R|_R_R)(?:[._]?001)?$/.test(e.name)&&(e.scale.x*=-1,A.push({name:e.name,fix:"mirror local X"}))}),n.updateMatrixWorld(!0);for(let[e,t]of[["GazNexKV_gazrloriginal_disk_F_F_L",["tiress_01a_16x5_29_F_L"]],["GazNexKV_gazrloriginal_disk_F_F_R",["tiress_01a_16x5_29_F_R"]],["GazNexKV_steelwheeldu_a_15x7_R_L",["tiress_01a_dually_16x5_29_RL_R_L","tiress_01a_dually_16x5_29_RL_R_L.001"]],["GazNexKV_steelwheeldu_a_15x7_R_R",["tiress_01a_dually_16x5_29_RL_R_R","tiress_01a_dually_16x5_29_RL_R_R.001"]]]){let i=h=>n.getObjectByName(h)||n.getObjectByName(ce.sanitizeNodeName(h)),r=i(e),s=t.map(i).filter(Boolean);if(!r||!s.length)continue;let a=new Me().setFromObject(r),c=new Me;s.forEach(h=>c.union(new Me().setFromObject(h)));let o=c.getCenter(new R).x-a.getCenter(new R).x,l=r.getWorldPosition(new R);l.x+=o,r.position.copy(r.parent.worldToLocal(l)),n.updateMatrixWorld(!0),A.push({name:e,fix:"align rim with tire assembly",deltaX:o})}return A}function hu(n){let A=new Me;return n.traverse(e=>{/^tiress/.test(e.name)&&A.union(new Me().setFromObject(e))}),A}function uu(n,A,e){let t=Uint8Array.from(atob("LCIAACwiAAAJJAAAcQYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALoAAADeAAAAuwAAALsAAADeAAAA3wAAALsAAADfAAAAvAAAALwAAADfAAAA4AAAALwAAADgAAAAvQAAAL0AAADgAAAA4QAAAL0AAADhAAAAvgAAAL4AAADhAAAA4gAAAL4AAADiAAAAvwAAAL8AAADiAAAA4wAAAL8AAADjAAAAwAAAAMAAAADjAAAA5AAAAMAAAADkAAAAwQAAAMEAAADkAAAA5QAAAMEAAADlAAAAwgAAAMIAAADlAAAA5gAAAMIAAADmAAAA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NQEAADUBAABYAQAAWQEAADUBAABZAQAANgEAADYBAABZAQAAWgEAADYBAABaAQAANwEAADcBAABaAQAAWwEAADcBAABbAQAAOAEAADgBAABbAQAAXAEAADgBAABcAQAAOQEAADkBAABcAQAAXQEAADkBAABdAQAAOgEAADoBAABdAQAAXgEAADoBAABeAQAAOwEAADsBAABeAQAAXwEAADsBAABfAQAAPAEAADwBAABfAQAAYAEAADwBAABgAQAAPQEAAD0BAABgAQAAYQEAAEsBAABvAQAATAEAAEwBAABvAQAAcAEAAEwBAABwAQAATQEAAE0BAABwAQAAcQEAAE0BAABxAQAATgEAAE4BAABxAQAAcgEAAE4BAAByAQAATwEAAE8BAAByAQAAcwEAAE8BAABzAQAAUAEAAFABAABzAQAAdAEAAFABAAB0AQAAUQEAAFEBAAB0AQAAdQEAAFEBAAB1AQAAUgEAAFIBAAB1AQAAdgEAAFIBAAB2AQAAUwEAAFMBAAB2AQAAdwEAAFMBAAB3AQAAVAEAAFQBAAB3AQAAeAEAAFQBAAB4AQAAVQEAAFUBAAB4AQAAeQEAAFUBAAB5AQAAVgEAAFYBAAB5AQAAegEAAFYBAAB6AQAAVwEAAFcBAAB6AQAAewEAAFcBAAB7AQAAWAEAAFgBAAB7AQAAfAEAAFgBAAB8AQAAWQEAAFkBAAB8AQAAfQEAAFkBAAB9AQAAWgEAAFoBAAB9AQAAfgEAAFoBAAB+AQAAWwEAAFsBAAB+AQAAfwEAAFsBAAB/AQAAXAEAAFwBAAB/AQAAgAEAAFwBAACAAQAAXQEAAF0BAACAAQAAgQEAAF0BAACBAQAAXgEAAF4BAACBAQAAggEAAF4BAACCAQAAXwEAAF8BAACCAQAAgwEAAF8BAACDAQAAYAEAAGABAACDAQAAhAEAAGABAACEAQAAYQEAAGEBAACEAQAAhQEAAG8BAACTAQAAcAEAAHABAACTAQAAlAEAAHABAACUAQAAcQEAAHEBAACUAQAAlQEAAHEBAACVAQAAcgEAAHIBAACVAQAAlgEAAHIBAACWAQAAcwEAAHMBAACWAQAAlwEAAHMBAACXAQAAdAEAAHQBAACXAQAAmAEAAHQBAACYAQAAdQEAAHUBAACYAQAAmQEAAHUBAACZAQAAdgEAAHYBAACZAQAAmgEAAHYBAACaAQAAdwEAAHcBAACaAQAAmwEAAHcBAACbAQAAeAEAAHgBAACbAQAAnAEAAHgBAACcAQAAeQEAAHkBAACcAQAAnQEAAHkBAACdAQAAegEAAHoBAACdAQAAngEAAHoBAACeAQAAewEAAHsBAACeAQAAnwEAAHsBAACfAQAAfAEAAHwBAACfAQAAoAEAAHwBAACgAQAAfQEAAH0BAACgAQAAoQEAAH0BAAChAQAAfgEAAH4BAAChAQAAogEAAH4BAACiAQAAfwEAAH8BAACiAQAAowEAAH8BAACjAQAAgAEAAIABAACjAQAApAEAAIABAACkAQAAgQEAAIEBAACkAQAApQEAAIEBAAClAQAAggEAAIIBAAClAQAApgEAAIIBAACmAQAAgwEAAIMBAACmAQAApwEAAIMBAACnAQAAhAEAAIQBAACnAQAAqAEAAIQBAACoAQAAhQEAAJMBAAC3AQAAlAEAAJQBAAC3AQAAuAEAAJQBAAC4AQAAlQEAAJUBAAC4AQAAuQEAAJUBAAC5AQAAlgEAAJYBAAC5AQAAugEAAJYBAAC6AQAAlwEAAJcBAAC6AQAAuwEAAJcBAAC7AQAAmAEAAJgBAAC7AQAAvAEAAJgBAAC8AQAAmQEAAJkBAAC8AQAAvQEAAJkBAAC9AQAAmgEAAJoBAAC9AQAAvgEAAJoBAAC+AQAAmwEAAJsBAAC+AQAAvwEAAJsBAAC/AQAAnAEAAJwBAAC/AQAAwAEAAJwBAADAAQAAnQEAAJ0BAADAAQAAwQEAAJ0BAADBAQAAngEAAJ4BAADBAQAAwgEAAJ4BAADCAQAAnwEAAJ8BAADCAQAAwwEAAJ8BAADDAQAAoAEAAKABAADDAQAAxAEAAKABAADEAQAAoQEAAKEBAADEAQAAxQEAAKEBAADFAQAAogEAAKIBAADFAQAAxgEAAKIBAADGAQAAowEAAKMBAADGAQAAxwEAAKMBAADHAQAApAEAAKQBAADHAQAAyAEAAKQBAADIAQAApQEAAKUBAADIAQAAyQEAAKUBAADJAQAApgEAAKYBAADJAQAAygEAAKYBAADKAQAApwEAAKcBAADKAQAAywEAAKcBAADLAQAAqAEAAKgBAADLAQAAzAEAALcBAADbAQAAuAEAALgBAADbAQAA3AEAALgBAADcAQAAuQEAALkBAADcAQAA3QEAALkBAADdAQAAugEAALoBAADdAQAA3gEAALoBAADeAQAAuwEAALsBAADeAQAA3wEAALsBAADfAQAAvAEAALwBAADfAQAA4AEAALwBAADgAQAAvQEAAL0BAADgAQAA4QEAAL0BAADhAQAAvgEAAL4BAADhAQAA4gEAAL4BAADiAQAAvwEAAL8BAADiAQAA4wEAAL8BAADjAQAAwAEAAMABAADjAQAA5AEAAMABAADkAQAAwQEAAMEBAADkAQAA5QEAAMEBAADlAQAAwgEAAMIBAADlAQAA5gEAAMIBAADmAQAAwwEAAMMBAADmAQAA5wEAAMMBAADnAQAAxAEAAMQBAADnAQAA6AEAAMQBAADoAQAAxQEAAMUBAADoAQAA6QEAAMUBAADpAQAAxgEAAMYBAADpAQAA6gEAAMYBAADqAQAAxwEAAMcBAADqAQAA6wEAAMcBAADrAQAAyAEAAMgBAADrAQAA7AEAAMgBAADsAQAAyQEAAMkBAADsAQAA7QEAAMkBAADtAQAAygEAAMoBAADtAQAA7gEAAMoBAADuAQAAywEAAMsBAADuAQAA7wEAAMsBAADvAQAAzAEAAMwBAADvAQAA8AEAANsBAAD/AQAA3AEAANwBAAD/AQAAAAIAANwBAAAAAgAA3QEAAN0BAAAAAgAAAQIAAN0BAAABAgAA3gEAAN4BAAABAgAAAgIAAN4BAAACAgAA3wEAAN8BAAACAgAAAwIAAN8BAAADAgAA4AEAAOABAAADAgAABAIAAOABAAAEAgAA4QEAAOEBAAAEAgAABQIAAOEBAAAFAgAA4gEAAOIBAAAFAgAABgIAAOIBAAAGAgAA4wEAAOMBAAAGAgAABwIAAOMBAAAHAgAA5AEAAOQBAAAHAgAACAIAAOQBAAAIAgAA5QEAAOUBAAAIAgAACQIAAOUBAAAJAgAA5gEAAOYBAAAJAgAACgIAAOYBAAAKAgAA5wEAAOcBAAAKAgAACwIAAOcBAAALAgAA6AEAAOgBAAALAgAADAIAAOgBAAAMAgAA6QEAAOkBAAAMAgAADQIAAOkBAAANAgAA6gEAAOoBAAANAgAADgIAAOoBAAAOAgAA6wEAAOsBAAAOAgAADwIAAOsBAAAPAgAA7AEAAOwBAAAPAgAAEAIAAOwBAAAQAgAA7QEAAO0BAAAQAgAAEQIAAO0BAAARAgAA7gEAAO4BAAARAgAAEgIAAO4BAAASAgAA7wEAAO8BAAASAgAAEwIAAO8BAAATAgAA8AEAAPABAAATAgAAFAIAAP8BAAAjAgAAAAIAAAACAAAjAgAAJAIAAAACAAAkAgAAAQIAAAECAAAkAgAAJQIAAAECAAAlAgAAAgIAAAICAAAlAgAAJgIAAAICAAAmAgAAAwIAAAMCAAAmAgAAJwIAAAMCAAAnAgAABAIAAAQCAAAnAgAAKAIAAAQCAAAoAgAABQIAAAUCAAAoAgAAKQIAAAUCAAApAgAABgIAAAYCAAApAgAAKgIAAAYCAAAqAgAABwIAAAcCAAAqAgAAKwIAAAcCAAArAgAACAIAAAgCAAArAgAALAIAAAgCAAAsAgAACQIAAAkCAAAsAgAALQIAAAkCAAAtAgAACgIAAAoCAAAtAgAALgIAAAoCAAAuAgAACwIAAAsCAAAuAgAALwIAAAsCAAAvAgAADAIAAAwCAAAvAgAAMAIAAAwCAAAwAgAADQIAAA0CAAAwAgAAMQIAAA0CAAAxAgAADgIAAA4CAAAxAgAAMgIAAA4CAAAyAgAADwIAAA8CAAAyAgAAMwIAAA8CAAAzAgAAEAIAABACAAAzAgAANAIAABACAAA0AgAAEQIAABECAAA0AgAANQIAABECAAA1AgAAEgIAABICAAA1AgAANgIAABICAAA2AgAAEwIAABMCAAA2AgAANwIAABMCAAA3AgAAFAIAABQCAAA3AgAAOAIAACMCAABHAgAAJAIAACQCAABHAgAASAIAACQCAABIAgAAJQIAACUCAABIAgAASQIAACUCAABJAgAAJgIAACYCAABJAgAASgIAACYCAABKAgAAJwIAACcCAABKAgAASwIAACcCAABLAgAAKAIAACgCAABLAgAATAIAACgCAABMAgAAKQIAACkCAABMAgAATQIAACkCAABNAgAAKgIAACoCAABNAgAATgIAACoCAABOAgAAKwIAACsCAABOAgAATwIAACsCAABPAgAALAIAACwCAABPAgAAUAIAACwCAABQAgAALQIAAC0CAABQAgAAUQIAAC0CAABRAgAALgIAAC4CAABRAgAAUgIAAC4CAABSAgAALwIAAC8CAABSAgAAUwIAAC8CAABTAgAAMAIAADACAABTAgAAVAIAADACAABUAgAAMQIAADECAABUAgAAVQIAADECAABVAgAAMgIAADICAABVAgAAVgIAADICAABWAgAAMwIAADMCAABWAgAAVwIAADMCAABXAgAANAIAADQCAABXAgAAWAIAADQCAABYAgAANQIAADUCAABYAgAAWQIAADUCAABZAgAANgIAADYCAABZAgAAWgIAADYCAABaAgAANwIAADcCAABaAgAAWwIAADcCAABbAgAAOAIAADgCAABbAgAAXAIAAEcCAABrAgAASAIAAEgCAABrAgAAbAIAAEgCAABsAgAASQIAAEkCAABsAgAAbQIAAEkCAABtAgAASgIAAEoCAABtAgAAbgIAAEoCAABuAgAASwIAAEsCAABuAgAAbwIAAEsCAABvAgAATAIAAEwCAABvAgAAcAIAAEwCAABwAgAATQIAAE0CAABwAgAAcQIAAE0CAABxAgAATgIAAE4CAABxAgAAcgIAAE4CAAByAgAATwIAAE8CAAByAgAAcwIAAE8CAABzAgAAUAIAAFACAABzAgAAdAIAAFACAAB0AgAAUQIAAFECAAB0AgAAdQIAAFECAAB1AgAAUgIAAFICAAB1AgAAdgIAAFICAAB2AgAAUwIAAFMCAAB2AgAAdwIAAFMCAAB3AgAAVAIAAFQCAAB3AgAAeAIAAFQCAAB4AgAAVQIAAFUCAAB4AgAAeQIAAFUCAAB5AgAAVgIAAFYCAAB5AgAAegIAAFYCAAB6AgAAVwIAAFcCAAB6AgAAewIAAFcCAAB7AgAAWAIAAFgCAAB7AgAAfAIAAFgCAAB8AgAAWQIAAFkCAAB8AgAAfQIAAFkCAAB9AgAAWgIAAFoCAAB9AgAAfgIAAFoCAAB+AgAAWwIAAFsCAAB+AgAAfwIAAFsCAAB/AgAAXAIAAFwCAAB/AgAAgAIAAGsCAACPAgAAbAIAAGwCAACPAgAAkAIAAGwCAACQAgAAbQIAAG0CAACQAgAAkQIAAG0CAACRAgAAbgIAAG4CAACRAgAAkgIAAG4CAACSAgAAbwIAAG8CAACSAgAAkwIAAG8CAACTAgAAcAIAAHACAACTAgAAlAIAAHACAACUAgAAcQIAAHECAACUAgAAlQIAAHECAACVAgAAcgIAAHICAACVAgAAlgIAAHICAACWAgAAcwIAAHMCAACWAgAAlwIAAHMCAACXAgAAdAIAAHQCAACXAgAAmAIAAHQCAACYAgAAdQIAAHUCAACYAgAAmQIAAHUCAACZAgAAdgIAAHYCAACZAgAAmgIAAHYCAACaAgAAdwIAAHcCAACaAgAAmwIAAHcCAACbAgAAeAIAAHgCAACbAgAAnAIAAHgCAACcAgAAeQIAAHkCAACcAgAAnQIAAHkCAACdAgAAegIAAHoCAACdAgAAngIAAHoCAACeAgAAewIAAHsCAACeAgAAnwIAAHsCAACfAgAAfAIAAHwCAACfAgAAoAIAAHwCAACgAgAAfQIAAH0CAACgAgAAoQIAAH0CAAChAgAAfgIAAH4CAAChAgAAogIAAH4CAACiAgAAfwIAAH8CAACiAgAAowIAAH8CAACjAgAAgAIAAIACAACjAgAApAIAAI8CAACzAgAAkAIAAJACAACzAgAAtAIAAJACAAC0AgAAkQIAAJECAAC0AgAAtQIAAJECAAC1AgAAkgIAAJICAAC1AgAAtgIAAJICAAC2AgAAkwIAAJMCAAC2AgAAtwIAAJMCAAC3AgAAlAIAAJQCAAC3AgAAuAIAAJQCAAC4AgAAlQIAAJUCAAC4AgAAuQIAAJUCAAC5AgAAlgIAAJYCAAC5AgAAugIAAJYCAAC6AgAAlwIAAJcCAAC6AgAAuwIAAJcCAAC7AgAAmAIAAJgCAAC7AgAAvAIAAJgCAAC8AgAAmQIAAJkCAAC8AgAAvQIAAJkCAAC9AgAAmgIAAJoCAAC9AgAAvgIAAJoCAAC+AgAAmwIAAJsCAAC+AgAAvwIAAJsCAAC/AgAAnAIAAJwCAAC/AgAAwAIAAJwCAADAAgAAnQIAAJ0CAADAAgAAwQIAAJ0CAADBAgAAngIAAJ4CAADBAgAAwgIAAJ4CAADCAgAAnwIAAJ8CAADCAgAAwwIAAJ8CAADDAgAAoAIAAKACAADDAgAAxAIAAKACAADEAgAAoQIAAKECAADEAgAAxQIAAKECAADFAgAAogIAAKICAADFAgAAxgIAAKICAADGAgAAowIAAKMCAADGAgAAxwIAAKMCAADHAgAApAIAAKQCAADHAgAAyAIAALMCAADXAgAAtAIAALQCAADXAgAA2AIAALQCAADYAgAAtQIAALUCAADYAgAA2QIAALUCAADZAgAAtgIAALYCAADZAgAA2gIAALYCAADaAgAAtwIAALcCAADaAgAA2wIAALcCAADbAgAAuAIAALgCAADbAgAA3AIAALgCAADcAgAAuQIAALkCAADcAgAA3QIAALkCAADdAgAAugIAALoCAADdAgAA3gIAALoCAADeAgAAuwIAALsCAADeAgAA3wIAALsCAADfAgAAvAIAALwCAADfAgAA4AIAALwCAADgAgAAvQIAAL0CAADgAgAA4QIAAL0CAADhAgAAvgIAAL4CAADhAgAA4gIAAL4CAADiAgAAvwIAAL8CAADiAgAA4wIAAL8CAADjAgAAwAIAAMACAADjAgAA5AIAAMACAADkAgAAwQIAAMECAADkAgAA5QIAAMECAADlAgAAwgIAAMICAADlAgAA5gIAAMICAADmAgAAwwIAAMMCAADmAgAA5wIAAMMCAADnAgAAxAIAAMQCAADnAgAA6AIAAMQCAADoAgAAxQIAAMUCAADoAgAA6QIAAMUCAADpAgAAxgIAAMYCAADpAgAA6gIAAMYCAADqAgAAxwIAAMcCAADqAgAA6wIAAMcCAADrAgAAyAIAAMgCAADrAgAA7AIAANcCAAD7AgAA2AIAANgCAAD7AgAA/AIAANgCAAD8AgAA2QIAANkCAAD8AgAA/QIAANkCAAD9AgAA2gIAANoCAAD9AgAA/gIAANoCAAD+AgAA2wIAANsCAAD+AgAA/wIAANsCAAD/AgAA3AIAANwCAAD/AgAAAAMAANwCAAAAAwAA3QIAAN0CAAAAAwAAAQMAAN0CAAABAwAA3gIAAN4CAAABAwAAAgMAAN4CAAACAwAA3wIAAN8CAAACAwAAAwMAAN8CAAADAwAA4AIAAOACAAADAwAABAMAAOACAAAEAwAA4QIAAOECAAAEAwAABQMAAOECAAAFAwAA4gIAAOICAAAFAwAABgMAAOICAAAGAwAA4wIAAOMCAAAGAwAABwMAAOMCAAAHAwAA5AIAAOQCAAAHAwAACAMAAOQCAAAIAwAA5QIAAOUCAAAIAwAACQMAAOUCAAAJAwAA5gIAAOYCAAAJAwAACgMAAOYCAAAKAwAA5wIAAOcCAAAKAwAACwMAAOcCAAALAwAA6AIAAOgCAAALAwAADAMAAOgCAAAMAwAA6QIAAOkCAAAMAwAADQMAAOkCAAANAwAA6gIAAOoCAAANAwAADgMAAOoCAAAOAwAA6wIAAOsCAAAOAwAADwMAAOsCAAAPAwAA7AIAAOwCAAAPAwAAEAMAAPsCAAAfAwAA/AIAAPwCAAAfAwAAIAMAAPwCAAAgAwAA/QIAAP0CAAAgAwAAIQMAAP0CAAAhAwAA/gIAAP4CAAAhAwAAIgMAAP4CAAAiAwAA/wIAAP8CAAAiAwAAIwMAAP8CAAAjAwAAAAMAAAADAAAjAwAAJAMAAAADAAAkAwAAAQMAAAEDAAAkAwAAJQMAAAEDAAAlAwAAAgMAAAIDAAAlAwAAJgMAAAIDAAAmAwAAAwMAAAMDAAAmAwAAJwMAAAMDAAAnAwAABAMAAAQDAAAnAwAAKAMAAAQDAAAoAwAABQMAAAUDAAAoAwAAKQMAAAUDAAApAwAABgMAAAYDAAApAwAAKgMAAAYDAAAqAwAABwMAAAcDAAAqAwAAKwMAAAcDAAArAwAACAMAAAgDAAArAwAALAMAAAgDAAAsAwAACQMAAAkDAAAsAwAALQMAAAkDAAAtAwAACgMAAAoDAAAtAwAALgMAAAoDAAAuAwAACwMAAAsDAAAuAwAALwMAAAsDAAAvAwAADAMAAAwDAAAvAwAAMAMAAAwDAAAwAwAADQMAAA0DAAAwAwAAMQMAAA0DAAAxAwAADgMAAA4DAAAxAwAAMgMAAA4DAAAyAwAADwMAAA8DAAAyAwAAMwMAAA8DAAAzAwAAEAMAABADAAAzAwAANAMAAB8DAABDAwAAIAMAACADAABDAwAARAMAACADAABEAwAAIQMAACEDAABEAwAARQMAACEDAABFAwAAIgMAACIDAABFAwAARgMAACIDAABGAwAAIwMAACMDAABGAwAARwMAACMDAABHAwAAJAMAACQDAABHAwAASAMAACQDAABIAwAAJQMAACUDAABIAwAASQMAACUDAABJAwAAJgMAACYDAABJAwAASgMAACYDAABKAwAAJwMAACcDAABKAwAASwMAACcDAABLAwAAKAMAACgDAABLAwAATAMAACgDAABMAwAAKQMAACkDAABMAwAATQMAACkDAABNAwAAKgMAACoDAABNAwAATgMAACoDAABOAwAAKwMAACsDAABOAwAATwMAACsDAABPAwAALAMAACwDAABPAwAAUAMAACwDAABQAwAALQMAAC0DAABQAwAAUQMAAC0DAABRAwAALgMAAC4DAABRAwAAUgMAAC4DAABSAwAALwMAAC8DAABSAwAAUwMAAC8DAABTAwAAMAMAADADAABTAwAAVAMAADADAABUAwAAMQMAADEDAABUAwAAVQMAADEDAABVAwAAMgMAADIDAABVAwAAVgMAADIDAABWAwAAMwMAADMDAABWAwAAVwMAADMDAABXAwAANAMAADQDAABXAwAAWAMAAEMDAABnAwAARAMAAEQDAABnAwAAaAMAAEQDAABoAwAARQMAAEUDAABoAwAAaQMAAEUDAABpAwAARgMAAEYDAABpAwAAagMAAEYDAABqAwAARwMAAEcDAABqAwAAawMAAEcDAABrAwAASAMAAEgDAABrAwAAbAMAAEgDAABsAwAASQMAAEkDAABsAwAAbQMAAEkDAABtAwAASgMAAEoDAABtAwAAbgMAAEoDAABuAwAASwMAAEsDAABuAwAAbwMAAEsDAABvAwAATAMAAEwDAABvAwAAcAMAAEwDAABwAwAATQMAAE0DAABwAwAAcQMAAE0DAABxAwAATgMAAE4DAABxAwAAcgMAAE4DAAByAwAATwMAAE8DAAByAwAAcwMAAE8DAABzAwAAUAMAAFADAABzAwAAdAMAAFADAAB0AwAAUQMAAFEDAAB0AwAAdQMAAFEDAAB1AwAAUgMAAFIDAAB1AwAAdgMAAFIDAAB2AwAAUwMAAFMDAAB2AwAAdwMAAFMDAAB3AwAAVAMAAFQDAAB3AwAAeAMAAFQDAAB4AwAAVQMAAFUDAAB4AwAAeQMAAFUDAAB5AwAAVgMAAFYDAAB5AwAAegMAAFYDAAB6AwAAVwMAAFcDAAB6AwAAewMAAFcDAAB7AwAAWAMAAFgDAAB7AwAAfAMAAGcDAACLAwAAaAMAAGgDAACLAwAAjAMAAGgDAACMAwAAaQMAAGkDAACMAwAAjQMAAGkDAACNAwAAagMAAGoDAACNAwAAjgMAAGoDAACOAwAAawMAAGsDAACOAwAAjwMAAGsDAACPAwAAbAMAAGwDAACPAwAAkAMAAGwDAACQAwAAbQMAAG0DAACQAwAAkQMAAG0DAACRAwAAbgMAAG4DAACRAwAAkgMAAG4DAACSAwAAbwMAAG8DAACSAwAAkwMAAG8DAACTAwAAcAMAAHADAACTAwAAlAMAAHADAACUAwAAcQMAAHEDAACUAwAAlQMAAHEDAACVAwAAcgMAAHIDAACVAwAAlgMAAHIDAACWAwAAcwMAAHMDAACWAwAAlwMAAHMDAACXAwAAdAMAAHQDAACXAwAAmAMAAHQDAACYAwAAdQMAAHUDAACYAwAAmQMAAHUDAACZAwAAdgMAAHYDAACZAwAAmgMAAHYDAACaAwAAdwMAAHcDAACaAwAAmwMAAHcDAACbAwAAeAMAAHgDAACbAwAAnAMAAHgDAACcAwAAeQMAAHkDAACcAwAAnQMAAHkDAACdAwAAegMAAHoDAACdAwAAngMAAHoDAACeAwAAewMAAHsDAACeAwAAnwMAAHsDAACfAwAAfAMAAHwDAACfAwAAoAMAAIsDAACvAwAAjAMAAIwDAACvAwAAsAMAAIwDAACwAwAAjQMAAI0DAACwAwAAsQMAAI0DAACxAwAAjgMAAI4DAACxAwAAsgMAAI4DAACyAwAAjwMAAI8DAACyAwAAswMAAI8DAACzAwAAkAMAAJADAACzAwAAtAMAAJADAAC0AwAAkQMAAJEDAAC0AwAAtQMAAJEDAAC1AwAAkgMAAJIDAAC1AwAAtgMAAJIDAAC2AwAAkwMAAJMDAAC2AwAAtwMAAJMDAAC3AwAAlAMAAJQDAAC3AwAAuAMAAJQDAAC4AwAAlQMAAJUDAAC4AwAAuQMAAJUDAAC5AwAAlgMAAJYDAAC5AwAAugMAAJYDAAC6AwAAlwMAAJcDAAC6AwAAuwMAAJcDAAC7AwAAmAMAAJgDAAC7AwAAvAMAAJgDAAC8AwAAmQMAAJkDAAC8AwAAvQMAAJkDAAC9AwAAmgMAAJoDAAC9AwAAvgMAAJoDAAC+AwAAmwMAAJsDAAC+AwAAvwMAAJsDAAC/AwAAnAMAAJwDAAC/AwAAwAMAAJwDAADAAwAAnQMAAJ0DAADAAwAAwQMAAJ0DAADBAwAAngMAAJ4DAADBAwAAwgMAAJ4DAADCAwAAnwMAAJ8DAADCAwAAwwMAAJ8DAADDAwAAoAMAAKADAADDAwAAxAMAAK8DAADTAwAAsAMAALADAADTAwAA1AMAALADAADUAwAAsQMAALEDAADUAwAA1QMAALEDAADVAwAAsgMAALIDAADVAwAA1gMAALIDAADWAwAAswMAALMDAADWAwAA1wMAALMDAADXAwAAtAMAALQDAADXAwAA2AMAALQDAADYAwAAtQMAALUDAADYAwAA2QMAALUDAADZAwAAtgMAALYDAADZAwAA2gMAALYDAADaAwAAtwMAALcDAADaAwAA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+gQAAPoEAAAdBQAAHgUAAPoEAAAeBQAA+wQAAPsEAAAeBQAAHwUAAPsEAAAfBQAA/AQAAPwEAAAfBQAAIAUAAPwEAAAgBQAA/QQAAP0EAAAgBQAAIQUAAP0EAAAhBQAA/gQAAP4EAAAhBQAAIgUAAP4EAAAiBQAA/wQAAP8EAAAiBQAAIwUAAP8EAAAjBQAAAAUAAAAFAAAjBQAAJAUAAAAFAAAkBQAAAQUAAAEFAAAkBQAAJQUAAAEFAAAlBQAAAgUAAAIFAAAlBQAAJgUAAAIFAAAmBQAAAwUAAAMFAAAmBQAAJwUAAAMFAAAnBQAABAUAAAQFAAAnBQAAKAUAAAQFAAAoBQAABQUAAAUFAAAoBQAAKQUAAAUFAAApBQAABgUAAAYFAAApBQAAKgUAAAYFAAAqBQAABwUAAAcFAAAqBQAAKwUAAAcFAAArBQAACAUAAAgFAAArBQAALAUAABcFAAA7BQAAGAUAABgFAAA7BQAAPAUAABgFAAA8BQAAGQUAABkFAAA8BQAAPQUAABkFAAA9BQAAGgUAABoFAAA9BQAAPgUAABoFAAA+BQAAGwUAABsFAAA+BQAAPwUAABsFAAA/BQAAHAUAABwFAAA/BQAAQAUAABwFAABABQAAHQUAAB0FAABABQAAQQUAAB0FAABBBQAAHgUAAB4FAABBBQAAQgUAAB4FAABCBQAAHwUAAB8FAABCBQAAQwUAAB8FAABDBQAAIAUAACAFAABDBQAARAUAACAFAABEBQAAIQUAACEFAABEBQAARQUAACEFAABFBQAAIgUAACIFAABFBQAARgUAACIFAABGBQAAIwUAACMFAABGBQAARwUAACMFAABHBQAAJAUAACQFAABHBQAASAUAACQFAABIBQAAJQUAACUFAABIBQAASQUAACUFAABJBQAAJgUAACYFAABJBQAASgUAACYFAABKBQAAJwUAACcFAABKBQAASwUAACcFAABLBQAAKAUAACgFAABLBQAATAUAACgFAABMBQAAKQUAACkFAABMBQAATQUAACkFAABNBQAAKgUAACoFAABNBQAATgUAACoFAABOBQAAKwUAACsFAABOBQAATwUAACsFAABPBQAALAUAACwFAABPBQAAUAUAADsFAABfBQAAPAUAADwFAABfBQAAYAUAADwFAABgBQAAPQUAAD0FAABgBQAAYQUAAD0FAABhBQAAPgUAAD4FAABhBQAAYgUAAD4FAABiBQAAPwUAAD8FAABiBQAAYwUAAD8FAABjBQAAQAUAAEAFAABjBQAAZAUAAEAFAABkBQAAQQUAAEEFAABkBQAAZQUAAEEFAABlBQAAQgUAAEIFAABlBQAAZgUAAEIFAABmBQAAQwUAAEMFAABmBQAAZwUAAEMFAABnBQAARAUAAEQFAABnBQAAaAUAAEQFAABoBQAARQUAAEUFAABoBQAAaQUAAEUFAABpBQAARgUAAEYFAABpBQAAagUAAEYFAABqBQAARwUAAEcFAABqBQAAawUAAEcFAABrBQAASAUAAEgFAABrBQAAbAUAAEgFAABsBQAASQUAAEkFAABsBQAAbQUAAEkFAABtBQAASgUAAEoFAABtBQAAbgUAAEoFAABuBQAASwUAAEsFAABuBQAAbwUAAEsFAABvBQAATAUAAEwFAABvBQAAcAUAAEwFAABwBQAATQUAAE0FAABwBQAAcQUAAE0FAABxBQAATgUAAE4FAABxBQAAcgUAAE4FAAByBQAATwUAAE8FAAByBQAAcwUAAE8FAABzBQAAUAUAAFAFAABzBQAAdAUAAF8FAACDBQAAYAUAAGAFAACDBQAAhAUAAGAFAACEBQAAYQUAAGEFAACEBQAAhQUAAGEFAACFBQAAYgUAAGIFAACFBQAAhgUAAGIFAACGBQAAYwUAAGMFAACGBQAAhwUAAGMFAACHBQAAZAUAAGQFAACHBQAAiAUAAGQFAACIBQAAZQUAAGUFAACIBQAAiQUAAGUFAACJBQAAZgUAAGYFAACJBQAAigUAAGYFAACKBQAAZwUAAGcFAACKBQAAiwUAAGcFAACLBQAAaAUAAGgFAACLBQAAjAUAAGgFAACMBQAAaQUAAGkFAACMBQAAjQUAAGkFAACNBQAAagUAAGoFAACNBQAAjgUAAGoFAACOBQAAawUAAGsFAACOBQAAjwUAAGsFAACPBQAAbAUAAGwFAACPBQAAkAUAAGwFAACQBQAAbQUAAG0FAACQBQAAkQUAAG0FAACRBQAAbgUAAG4FAACRBQAAkgUAAG4FAACSBQAAbwUAAG8FAACSBQAAkwUAAG8FAACTBQAAcAUAAHAFAACTBQAAlAUAAHAFAACUBQAAcQUAAHEFAACUBQAAlQUAAHEFAACVBQAAcgUAAHIFAACVBQAAlgUAAHIFAACWBQAAcwUAAHMFAACWBQAAlwUAAHMFAACXBQAAdAUAAHQFAACXBQAAmAUAAIMFAACnBQAAhAUAAIQFAACnBQAAqAUAAIQFAACoBQAAhQUAAIUFAACoBQAAqQUAAIUFAACpBQAAhgUAAIYFAACpBQAAqgUAAIYFAACqBQAAhwUAAIcFAACqBQAAqwUAAIcFAACrBQAAiAUAAIgFAACrBQAArAUAAIgFAACsBQAAiQUAAIkFAACsBQAArQUAAIkFAACtBQAAigUAAIoFAACtBQAArgUAAIoFAACuBQAAiwUAAIsFAACuBQAArwUAAIsFAACvBQAAjAUAAIwFAACvBQAAsAUAAIwFAACwBQAAjQUAAI0FAACwBQAAsQUAAI0FAACxBQAAjgUAAI4FAACxBQAAsgUAAI4FAACyBQAAjwUAAI8FAACyBQAAswUAAI8FAACzBQAAkAUAAJAFAACzBQAAtAUAAJAFAAC0BQAAkQUAAJEFAAC0BQAAtQUAAJEFAAC1BQAAkgUAAJIFAAC1BQAAtgUAAJIFAAC2BQAAkwUAAJMFAAC2BQAAtwUAAJMFAAC3BQAAlAUAAJQFAAC3BQAAuAUAAJQFAAC4BQAAlQUAAJUFAAC4BQAAuQUAAJUFAAC5BQAAlgUAAJYFAAC5BQAAugUAAJYFAAC6BQAAlwUAAJcFAAC6BQAAuwUAAJcFAAC7BQAAmAUAAJgFAAC7BQAAvAUAAKcFAADLBQAAqAUAAKgFAADLBQAAzAUAAKgFAADMBQAAqQUAAKkFAADMBQAAzQUAAKkFAADNBQAAqgUAAKoFAADNBQAAzgUAAKoFAADOBQAAqwUAAKsFAADOBQAAzwUAAKsFAADPBQAArAUAAKwFAADPBQAA0AUAAKwFAADQBQAArQUAAK0FAADQBQAA0QUAAK0FAADRBQAArgUAAK4FAADRBQAA0gUAAK4FAADSBQAArwUAAK8FAADSBQAA0wUAAK8FAADTBQAAsAUAALAFAADTBQAA1AUAALAFAADUBQAAsQUAALEFAADUBQAA1QUAALEFAADVBQAAsgUAALIFAADVBQAA1gUAALIFAADWBQAAswUAALMFAADWBQAA1wUAALMFAADXBQAAtAUAALQFAADXBQAA2AUAALQFAADYBQAAtQUAALUFAADYBQAA2QUAALUFAADZBQAAtgUAALYFAADZBQAA2gUAALYFAADaBQAAtwUAALcFAADaBQAA2wUAALcFAADbBQAAuAUAALgFAADbBQAA3AUAALgFAADcBQAAuQUAALkFAADcBQAA3QUAALkFAADdBQAAugUAALoFAADdBQAA3gUAALoFAADeBQAAuwUAALsFAADeBQAA3wUAALsFAADfBQAAvAUAALwFAADfBQAA4AUAAMsFAADvBQAAzAUAAMwFAADvBQAA8AUAAMwFAADwBQAAzQUAAM0FAADwBQAA8QUAAM0FAADxBQAAzgUAAM4FAADxBQAA8gUAAM4FAADyBQAAzwUAAM8FAADyBQAA8wUAAM8FAADzBQAA0AUAANAFAADzBQAA9AUAANAFAAD0BQAA0QUAANEFAAD0BQAA9QUAANEFAAD1BQAA0gUAANIFAAD1BQAA9gUAANIFAAD2BQAA0wUAANMFAAD2BQAA9wUAANMFAAD3BQAA1AUAANQFAAD3BQAA+AUAANQFAAD4BQAA1QUAANUFAAD4BQAA+QUAANUFAAD5BQAA1gUAANYFAAD5BQAA+gUAANYFAAD6BQAA1wUAANcFAAD6BQAA+wUAANcFAAD7BQAA2AUAANgFAAD7BQAA/AUAANgFAAD8BQAA2QUAANkFAAD8BQAA/QUAANkFAAD9BQAA2gUAANoFAAD9BQAA/gUAANoFAAD+BQAA2wUAANsFAAD+BQAA/wUAANsFAAD/BQAA3AUAANwFAAD/BQAAAAYAANwFAAAABgAA3QUAAN0FAAAABgAAAQYAAN0FAAABBgAA3gUAAN4FAAABBgAAAgYAAN4FAAACBgAA3wUAAN8FAAACBgAAAwYAAN8FAAADBgAA4AUAAOAFAAADBgAABAYAAO8FAAATBgAA8AUAAPAFAAATBgAAFAYAAPAFAAAUBgAA8QUAAPEFAAAUBgAAFQYAAPEFAAAVBgAA8gUAAPIFAAAVBgAAFgYAAPIFAAAWBgAA8wUAAPMFAAAWBgAAFwYAAPMFAAAXBgAA9AUAAPQFAAAXBgAAGAYAAPQFAAAYBgAA9QUAAPUFAAAYBgAAGQYAAPUFAAAZBgAA9gUAAPYFAAAZBgAAGgYAAPYFAAAaBgAA9wUAAPcFAAAaBgAAGwYAAPcFAAAbBgAA+AUAAPgFAAAbBgAAHAYAAPgFAAAcBgAA+QUAAPkFAAAcBgAAHQYAAPkFAAAdBgAA+gUAAPoFAAAdBgAAHgYAAPoFAAAeBgAA+wUAAPsFAAAeBgAAHwYAAPsFAAAfBgAA/AUAAPwFAAAfBgAAIAYAAPwFAAAgBgAA/QUAAP0FAAAgBgAAIQYAAP0FAAAhBgAA/gUAAP4FAAAhBgAAIgYAAP4FAAAiBgAA/wUAAP8FAAAiBgAAIwYAAP8FAAAjBgAAAAYAAAAGAAAjBgAAJAYAAAAGAAAkBgAAAQYAAAEGAAAkBgAAJQYAAAEGAAAlBgAAAgYAAAIGAAAlBgAAJgYAAAIGAAAmBgAAAwYAAAMGAAAmBgAAJwYAAAMGAAAnBgAABAYAAAQGAAAnBgAAKAYAABMGAAA3BgAAFAYAABQGAAA3BgAAOAYAABQGAAA4BgAAFQYAABUGAAA4BgAAOQYAABUGAAA5BgAAFgYAABYGAAA5BgAAOgYAABYGAAA6BgAAFwYAABcGAAA6BgAAOwYAABcGAAA7BgAAGAYAABgGAAA7BgAAPAYAABgGAAA8BgAAGQYAABkGAAA8BgAAPQYAABkGAAA9BgAAGgYAABoGAAA9BgAAPgYAABoGAAA+BgAAGwYAABsGAAA+BgAAPwYAABsGAAA/BgAAHAYAABwGAAA/BgAAQAYAABwGAABABgAAHQYAAB0GAABABgAAQQYAAB0GAABBBgAAHgYAAB4GAABBBgAAQgYAAB4GAABCBgAAHwYAAB8GAABCBgAAQwYAAB8GAABDBgAAIAYAACAGAABDBgAARAYAACAGAABEBgAAIQYAACEGAABEBgAARQYAACEGAABFBgAAIgYAACIGAABFBgAARgYAACIGAABGBgAAIwYAACMGAABGBgAARwYAACMGAABHBgAAJAYAACQGAABHBgAASAYAACQGAABIBgAAJQYAACUGAABIBgAASQYAACUGAABJBgAAJgYAACYGAABJBgAASgYAACYGAABKBgAAJwYAACcGAABKBgAASwYAACcGAABLBgAAKAYAACgGAABLBgAATAYAADcGAABbBgAAOAYAADgGAABbBgAAXAYAADgGAABcBgAAOQYAADkGAABcBgAAXQYAADkGAABdBgAAOgYAADoGAABdBgAAXgYAADoGAABeBgAAOwYAADsGAABeBgAAXwYAADsGAABfBgAAPAYAADwGAABfBgAAYAYAADwGAABgBgAAPQYAAD0GAABgBgAAYQYAAD0GAABhBgAAPgYAAD4GAABhBgAAYgYAAD4GAABiBgAAPwYAAD8GAABiBgAAYwYAAD8GAABjBgAAQAYAAEAGAABjBgAAZAYAAEAGAABkBgAAQQYAAEEGAABkBgAAZQYAAEEGAABlBgAAQgYAAEIGAABlBgAAZgYAAEIGAABmBgAAQwYAAEMGAABmBgAAZwYAAEMGAABnBgAARAYAAEQGAABnBgAAaAYAAEQGAABoBgAARQYAAEUGAABoBgAAaQYAAEUGAABpBgAARgYAAEYGAABpBgAAagYAAEYGAABqBgAARwYAAEcGAABqBgAAawYAAEcGAABrBgAASAYAAEgGAABrBgAAbAYAAEgGAABsBgAASQYAAEkGAABsBgAAbQYAAEkGAABtBgAASgYAAEoGAABtBgAAbgYAAEoGAABuBgAASwYAAEsGAABuBgAAbwYAAEsGAABvBgAATAYAAEwGAABvBgAAcAYAAFsGAAB/BgAAXAYAAFwGAAB/BgAAgAYAAFwGAACABgAAXQYAAF0GAACABgAAgQYAAF0GAACBBgAAXgYAAF4GAACBBgAAggYAAF4GAACCBgAAXwYAAF8GAACCBgAAgwYAAF8GAACDBgAAYAYAAGAGAACDBgAAhAYAAGAGAACEBgAAYQYAAGEGAACEBgAAhQYAAGEGAACFBgAAYgYAAGIGAACFBgAAhgYAAGIGAACGBgAAYwYAAGMGAACGBgAAhwYAAGMGAACHBgAAZAYAAGQGAACHBgAAiAYAAGQGAACIBgAAZQYAAGUGAACIBgAAiQYAAGUGAACJBgAAZgYAAGYGAACJBgAAigYAAGYGAACKBgAAZwYAAGcGAACKBgAAiwYAAGcGAACLBgAAaAYAAGgGAACLBgAAjAYAAGgGAACMBgAAaQYAAGkGAACMBgAAjQYAAGkGAACNBgAAagYAAGoGAACNBgAAjgYAAGoGAACOBgAAawYAAGsGAACOBgAAjwYAAGsGAACPBgAAbAYAAGwGAACPBgAAkAYAAGwGAACQBgAAbQYAAG0GAACQBgAAkQYAAG0GAACRBgAAbgYAAG4GAACRBgAAkgYAAG4GAACSBgAAbwYAAG8GAACSBgAAkwYAAG8GAACTBgAAcAYAAHAGAACTBgAAlAYAAH8GAACjBgAAgAYAAIAGAACjBgAApAYAAIAGAACkBgAAgQYAAIEGAACkBgAApQYAAIEGAAClBgAAggYAAIIGAAClBgAApgYAAIIGAACmBgAAgwYAAIMGAACmBgAApwYAAIMGAACnBgAAhAYAAIQGAACnBgAAqAYAAIQGAACoBgAAhQYAAIUGAACoBgAAqQYAAIUGAACpBgAAhgYAAIYGAACpBgAAqgYAAIYGAACqBgAAhwYAAIcGAACqBgAAqwYAAIcGAACrBgAAiAYAAIgGAACrBgAArAYAAIgGAACsBgAAiQYAAIkGAACsBgAArQYAAIkGAACtBgAAigYAAIoGAACtBgAArgYAAIoGAACuBgAAiwYAAIsGAACuBgAArwYAAIsGAACvBgAAjAYAAIwGAACvBgAAsAYAAIwGAACwBgAAjQYAAI0GAACwBgAAsQYAAI0GAACxBgAAjgYAAI4GAACxBgAAsgYAAI4GAACyBgAAjwYAAI8GAACyBgAAswYAAI8GAACzBgAAkAYAAJAGAACzBgAAtAYAAJAGAAC0BgAAkQYAAJEGAAC0BgAAtQYAAJEGAAC1BgAAkgYAAJIGAAC1BgAAtgYAAJIGAAC2BgAAkwYAAJMGAAC2BgAAtwYAAJMGAAC3BgAAlAYAAJQGAAC3BgAAuAYAAKMGAADHBgAApAYAAKQGAADHBgAAyAYAAKQGAADIBgAApQYAAKUGAADIBgAAyQYAAKUGAADJBgAApgYAAKYGAADJBgAAygYAAKYGAADKBgAApwYAAKcGAADKBgAAywYAAKcGAADLBgAAqAYAAKgGAADLBgAAzAYAAKgGAADMBgAAqQYAAKkGAADMBgAAzQYAAKkGAADNBgAAqgYAAKoGAADNBgAAzgYAAKoGAADOBgAAqwYAAKsGAADOBgAAzwYAAKsGAADPBgAArAYAAKwGAADPBgAA0AYAAKwGAADQBgAArQYAAK0GAADQBgAA0QYAAK0GAADRBgAArgYAAK4GAADRBgAA0gYAAK4GAADSBgAArwYAAK8GAADSBgAA0wYAAK8GAADTBgAAsAYAALAGAADTBgAA1AYAALAGAADUBgAAsQYAALEGAADUBgAA1QYAALEGAADVBgAAsgYAALIGAADVBgAA1gYAALIGAADWBgAAswYAALMGAADWBgAA1wYAALMGAADXBgAAtAYAALQGAADXBgAA2AYAALQGAADYBgAAtQYAALUGAADYBgAA2QYAALUGAADZBgAAtgYAALYGAADZBgAA2gYAALYGAADaBgAAtwYAALcGAADaBgAA2wYAALcGAADbBgAAuAYAALgGAADbBgAA3AYAAMcGAADrBgAAyAYAAMgGAADrBgAA7AYAAMgGAADsBgAAyQYAAMkGAADsBgAA7QYAAMkGAADtBgAAygYAAMoGAADtBgAA7gYAAMoGAADuBgAAywYAAMsGAADuBgAA7wYAAMsGAADvBgAAzAYAAMwGAADvBgAA8AYAAMwGAADwBgAAzQYAAM0GAADwBgAA8QYAAM0GAADxBgAAzgYAAM4GAADxBgAA8gYAAM4GAADyBgAAzwYAAM8GAADyBgAA8wYAAM8GAADzBgAA0AYAANAGAADzBgAA9AYAANAGAAD0BgAA0QYAANEGAAD0BgAA9QYAANEGAAD1BgAA0gYAANIGAAD1BgAA9gYAANIGAAD2BgAA0wYAANMGAAD2BgAA9wYAANMGAAD3BgAA1AYAANQGAAD3BgAA+AYAANQGAAD4BgAA1QYAANUGAAD4BgAA+QYAANUGAAD5BgAA1gYAANYGAAD5BgAA+gYAANYGAAD6BgAA1wYAANcGAAD6BgAA+wYAANcGAAD7BgAA2AYAANgGAAD7BgAA/AYAANgGAAD8BgAA2QYAANkGAAD8BgAA/QYAANkGAAD9BgAA2gYAANoGAAD9BgAA/gYAANoGAAD+BgAA2wYAANsGAAD+BgAA/wYAANsGAAD/BgAA3AYAANwGAAD/BgAAAAcAAOoGAAAOBwAA6wYAAOsGAAAOBwAADwcAAOsGAAAPBwAA7AYAAOwGAAAPBwAAEAcAAOwGAAAQBwAA7QYAAO0GAAAQBwAAEQcAAO0GAAARBwAA7gYAAO4GAAARBwAAEgcAAO4GAAASBwAA7wYAAO8GAAASBwAAEwcAAO8GAAATBwAA8AYAAPAGAAATBwAAFAcAAPAGAAAUBwAA8QYAAPEGAAAUBwAAFQcAAPEGAAAVBwAA8gYAAPIGAAAVBwAAFgcAAPIGAAAWBwAA8wYAAPMGAAAWBwAAFwcAAPMGAAAXBwAA9AYAAPQGAAAXBwAAGAcAAPQGAAAYBwAA9QYAAPUGAAAYBwAAGQcAAPUGAAAZBwAA9gYAAPYGAAAZBwAAGgcAAPYGAAAaBwAA9wYAAPcGAAAaBwAAGwcAAPcGAAAbBwAA+AYAAPgGAAAbBwAAHAcAAPgGAAAcBwAA+QYAAPkGAAAcBwAAHQcAAPkGAAAdBwAA+gYAAPoGAAAdBwAAHgcAAPoGAAAeBwAA+wYAAPsGAAAeBwAAHwcAAPsGAAAfBwAA/AYAAPwGAAAfBwAAIAcAAPwGAAAgBwAA/QYAAP0GAAAgBwAAIQcAAP0GAAAhBwAA/gYAAP4GAAAhBwAAIgcAAP4GAAAiBwAA/wYAAP8GAAAiBwAAIwcAAP8GAAAjBwAAAAcAAAAHAAAjBwAAJAcAAAAHAAAkBwAAAQcAAAEHAAAkBwAAJQcAAA4HAAAyBwAADwcAAA8HAAAyBwAAMwcAAA8HAAAzBwAAEAcAABAHAAAzBwAANAcAABAHAAA0BwAAEQcAABEHAAA0BwAANQcAABEHAAA1BwAAEgcAABIHAAA1BwAANgcAABIHAAA2BwAAEwcAABMHAAA2BwAANwcAABMHAAA3BwAAFAcAABQHAAA3BwAAOAcAABQHAAA4BwAAFQcAABUHAAA4BwAAOQcAABUHAAA5BwAAFgcAABYHAAA5BwAAOgcAABYHAAA6BwAAFwcAABcHAAA6BwAAOwcAABcHAAA7BwAAGAcAABgHAAA7BwAAPAcAABgHAAA8BwAAGQcAABkHAAA8BwAAPQcAABkHAAA9BwAAGgcAABoHAAA9BwAAPgcAABoHAAA+BwAAGwcAABsHAAA+BwAAPwcAABsHAAA/BwAAHAcAABwHAAA/BwAAQAcAABwHAABABwAAHQcAAB0HAABABwAAQQcAAB0HAABBBwAAHgcAAB4HAABBBwAAQgcAAB4HAABCBwAAHwcAAB8HAABCBwAAQwcAAB8HAABDBwAAIAcAACAHAABDBwAARAcAACAHAABEBwAAIQcAACEHAABEBwAARQcAACEHAABFBwAAIgcAACIHAABFBwAARgcAACIHAABGBwAAIwcAACMHAABGBwAARwcAACMHAABHBwAAJAcAACQHAABHBwAASAcAACQHAABIBwAAJQcAACUHAABIBwAASQcAADIHAABWBwAAMwcAADMHAABWBwAAVwcAADMHAABXBwAANAcAADQHAABXBwAAWAcAADQHAABYBwAANQcAADUHAABYBwAAWQcAADUHAABZBwAANgcAADYHAABZBwAAWgcAADYHAABaBwAANwcAADcHAABaBwAAWwcAADcHAABbBwAAOAcAADgHAABbBwAAXAcAADgHAABcBwAAOQcAADkHAABcBwAAXQcAADkHAABdBwAAOgcAADoHAABdBwAAXgcAADoHAABeBwAAOwcAADsHAABeBwAAXwcAADsHAABfBwAAPAcAADwHAABfBwAAYAcAADwHAABgBwAAPQcAAD0HAABgBwAAYQcAAD0HAABhBwAAPgcAAD4HAABhBwAAYgcAAD4HAABiBwAAPwcAAD8HAABiBwAAYwcAAD8HAABjBwAAQAcAAEAHAABjBwAAZAcAAEAHAABkBwAAQQcAAEEHAABkBwAAZQcAAEEHAABlBwAAQgcAAEIHAABlBwAAZgcAAEIHAABmBwAAQwcAAEMHAABmBwAAZwcAAEMHAABnBwAARAcAAEQHAABnBwAAaAcAAEQHAABoBwAARQcAAEUHAABoBwAAaQcAAEUHAABpBwAARgcAAEYHAABpBwAAagcAAEYHAABqBwAARwcAAEcHAABqBwAAawcAAEcHAABrBwAASAcAAEgHAABrBwAAbAcAAEgHAABsBwAASQcAAEkHAABsBwAAbQcAAFYHAAB6BwAAVwcAAFcHAAB6BwAAewcAAFcHAAB7BwAAWAcAAFgHAAB7BwAAfAcAAFgHAAB8BwAAWQcAAFkHAAB8BwAAfQcAAFkHAAB9BwAAWgcAAFoHAAB9BwAAfgcAAFoHAAB+BwAAWwcAAFsHAAB+BwAAfwcAAFsHAAB/BwAAXAcAAFwHAAB/BwAAgAcAAFwHAACABwAAXQcAAF0HAACABwAAgQcAAF0HAACBBwAAXgcAAF4HAACBBwAAggcAAF4HAACCBwAAXwcAAF8HAACCBwAAgwcAAF8HAACDBwAAYAcAAGAHAACDBwAAhAcAAGAHAACEBwAAYQcAAGEHAACEBwAAhQcAAGEHAACFBwAAYgcAAGIHAACFBwAAhgcAAGIHAACGBwAAYwcAAGMHAACGBwAAhwcAAGMHAACHBwAAZAcAAGQHAACHBwAAiAcAAGQHAACIBwAAZQcAAGUHAACIBwAAiQcAAGUHAACJBwAAZgcAAGYHAACJBwAAigcAAGYHAACKBwAAZwcAAGcHAACKBwAAiwcAAGcHAACLBwAAaAcAAGgHAACLBwAAjAcAAGgHAACMBwAAaQcAAGkHAACMBwAAjQcAAGkHAACNBwAAagcAAGoHAACNBwAAjgcAAGoHAACOBwAAawcAAGsHAACOBwAAjwcAAGsHAACPBwAAbAcAAGwHAACPBwAAkAcAAGwHAACQBwAAbQcAAG0HAACQBwAAkQcAAHoHAACeBwAAewcAAHsHAACeBwAAnwcAAHsHAACfBwAAfAcAAHwHAACfBwAAoAcAAHwHAACgBwAAfQcAAH0HAACgBwAAoQcAAH0HAAChBwAAfgcAAH4HAAChBwAAogcAAH4HAACiBwAAfwcAAH8HAACiBwAAowcAAH8HAACjBwAAgAcAAIAHAACjBwAApAcAAIAHAACkBwAAgQcAAIEHAACkBwAApQcAAIEHAAClBwAAggcAAIIHAAClBwAApgcAAIIHAACmBwAAgwcAAIMHAACmBwAApwcAAIMHAACnBwAAhAcAAIQHAACnBwAAqAcAAIQHAACoBwAAhQcAAIUHAACoBwAAqQcAAIUHAACpBwAAhgcAAIYHAACpBwAAqgcAAIYHAACqBwAAhwcAAIcHAACqBwAAqwcAAIcHAACrBwAAiAcAAIgHAACrBwAArAcAAIgHAACsBwAAiQcAAIkHAACsBwAArQcAAIkHAACtBwAAigcAAIoHAACtBwAArgcAAIoHAACuBwAAiwcAAIsHAACuBwAArwcAAIsHAACvBwAAjAcAAIwHAACvBwAAsAcAAIwHAACwBwAAjQcAAI0HAACwBwAAsQcAAI0HAACxBwAAjgcAAI4HAACxBwAAsgcAAI4HAACyBwAAjwcAAI8HAACyBwAAswcAAI8HAACzBwAAkAcAAJAHAACzBwAAtAcAAJAHAAC0BwAAkQcAAJEHAAC0BwAAtQcAAJ4HAADCBwAAnwcAAJ8HAADCBwAAwwcAAJ8HAADDBwAAoAcAAKAHAADDBwAAxAcAAKAHAADEBwAAoQcAAKEHAADEBwAAxQcAAKEHAADFBwAAogcAAKIHAADFBwAAxgcAAKIHAADGBwAAowcAAKMHAADGBwAAxwcAAKMHAADHBwAApAcAAKQHAADHBwAAyAcAAKQHAADIBwAApQcAAKUHAADIBwAAyQcAAKUHAADJBwAApgcAAKYHAADJBwAAygcAAKYHAADKBwAApwcAAKcHAADKBwAAywcAAKcHAADLBwAAqAcAAKgHAADLBwAAzAcAAKgHAADMBwAAqQcAAKkHAADMBwAAzQcAAKkHAADNBwAAqgcAAKoHAADNBwAAzgcAAKoHAADOBwAAqwcAAKsHAADOBwAAzwcAAKsHAADPBwAArAcAAKwHAADPBwAA0AcAAKwHAADQBwAArQcAAK0HAADQBwAA0QcAAK0HAADRBwAArgcAAK4HAADRBwAA0gcAAK4HAADSBwAArwcAAK8HAADSBwAA0wcAAK8HAADTBwAAsAcAALAHAADTBwAA1AcAALAHAADUBwAAsQcAALEHAADUBwAA1QcAALEHAADVBwAAsgcAALIHAADVBwAA1gcAALIHAADWBwAAswcAALMHAADWBwAA1wcAALMHAADXBwAAtAcAALQHAADXBwAA2AcAALQHAADYBwAAtQcAALUHAADYBwAA2QcAAMIHAADmBwAAwwcAAMMHAADmBwAA5wcAAMMHAADnBwAAxAcAAMQHAADnBwAA6AcAAMQHAADoBwAAxQcAAMUHAADoBwAA6QcAAMUHAADpBwAAxgcAAMYHAADpBwAA6gcAAMYHAADqBwAAxwcAAMcHAADqBwAA6wcAAMcHAADrBwAAyAcAAMgHAADrBwAA7AcAAMgHAADsBwAAyQcAAMkHAADsBwAA7QcAAMkHAADtBwAAygcAAMoHAADtBwAA7gcAAMoHAADuBwAAywcAAMsHAADuBwAA7wcAAMsHAADvBwAAzAcAAMwHAADvBwAA8AcAAMwHAADwBwAAzQcAAM0HAADwBwAA8QcAAM0HAADxBwAAzgcAAM4HAADxBwAA8gcAAM4HAADyBwAAzwcAAM8HAADyBwAA8wcAAM8HAADzBwAA0AcAANAHAADzBwAA9AcAANAHAAD0BwAA0QcAANEHAAD0BwAA9QcAANEHAAD1BwAA0gcAANIHAAD1BwAA9gcAANIHAAD2BwAA0wcAANMHAAD2BwAA9wcAANMHAAD3BwAA1AcAANQHAAD3BwAA+AcAANQHAAD4BwAA1QcAANUHAAD4BwAA+QcAANUHAAD5BwAA1gcAANYHAAD5BwAA+gcAANYHAAD6BwAA1wcAANcHAAD6BwAA+wcAANcHAAD7BwAA2AcAANgHAAD7BwAA/AcAANgHAAD8BwAA2QcAANkHAAD8BwAA/QcAAOYHAAAKCAAA5wcAAOcHAAAKCAAACwgAAOcHAAALCAAA6AcAAOgHAAALCAAADAgAAOgHAAAMCAAA6QcAAOkHAAAMCAAADQgAAOkHAAANCAAA6gcAAOoHAAANCAAADggAAOoHAAAOCAAA6wcAAOsHAAAOCAAADwgAAOsHAAAPCAAA7AcAAOwHAAAPCAAAEAgAAOwHAAAQCAAA7QcAAO0HAAAQCAAAEQgAAO0HAAARCAAA7gcAAO4HAAARCAAAEggAAO4HAAASCAAA7wcAAO8HAAASCAAAEwgAAO8HAAATCAAA8AcAAPAHAAATCAAAFAgAAPAHAAAUCAAA8QcAAPEHAAAUCAAAFQgAAPEHAAAVCAAA8gcAAPIHAAAVCAAAFggAAPIHAAAWCAAA8wcAAPMHAAAWCAAAFwgAAPMHAAAXCAAA9AcAAPQHAAAXCAAAGAgAAPQHAAAYCAAA9QcAAPUHAAAYCAAAGQgAAPUHAAAZCAAA9gcAAPYHAAAZCAAAGggAAPYHAAAaCAAA9wcAAPcHAAAaCAAAGwgAAPcHAAAbCAAA+AcAAPgHAAAbCAAAHAgAAPgHAAAcCAAA+QcAAPkHAAAcCAAAHQgAAPkHAAAdCAAA+gcAAPoHAAAdCAAAHggAAPoHAAAeCAAA+wcAAPsHAAAeCAAAHwgAAPsHAAAfCAAA/AcAAPwHAAAfCAAAIAgAAPwHAAAgCAAA/QcAAP0HAAAgCAAAIQgAAAoIAAAuCAAACwgAAAsIAAAuCAAALwgAAAsIAAAvCAAADAgAAAwIAAAvCAAAMAgAAAwIAAAwCAAADQgAAA0IAAAwCAAAMQgAAA0IAAAxCAAADggAAA4IAAAxCAAAMggAAA4IAAAyCAAADwgAAA8IAAAyCAAAMwgAAA8IAAAzCAAAEAgAABAIAAAzCAAANAgAABAIAAA0CAAAEQgAABEIAAA0CAAANQgAABEIAAA1CAAAEggAABIIAAA1CAAANggAABIIAAA2CAAAEwgAABMIAAA2CAAANwgAABMIAAA3CAAAFAgAABQIAAA3CAAAOAgAABQIAAA4CAAAFQgAABUIAAA4CAAAOQgAABUIAAA5CAAAFggAABYIAAA5CAAAOggAABYIAAA6CAAAFwgAABcIAAA6CAAAOwgAABcIAAA7CAAAGAgAABgIAAA7CAAAPAgAABgIAAA8CAAAGQgAABkIAAA8CAAAPQgAABkIAAA9CAAAGggAABoIAAA9CAAAPggAABoIAAA+CAAAGwgAABsIAAA+CAAAPwgAABsIAAA/CAAAHAgAABwIAAA/CAAAQAgAABwIAABACAAAHQgAAB0IAABACAAAQQgAAB0IAABBCAAAHggAAB4IAABBCAAAQggAAB4IAABCCAAAHwgAAB8IAABCCAAAQwgAAB8IAABDCAAAIAgAACAIAABDCAAARAgAACAIAABECAAAIQgAACEIAABECAAARQgAAC4IAABSCAAALwgAAC8IAABSCAAAUwgAAC8IAABTCAAAMAgAADAIAABTCAAAVAgAADAIAABUCAAAMQgAADEIAABUCAAAVQgAADEIAABVCAAAMggAADIIAABVCAAAVggAADIIAABWCAAAMwgAADMIAABWCAAAVwgAADMIAABXCAAANAgAADQIAABXCAAAWAgAADQIAABYCAAANQgAADUIAABYCAAAWQgAADUIAABZCAAANggAADYIAABZCAAAWggAADYIAABaCAAANwgAADcIAABaCAAAWwgAADcIAABbCAAAOAgAADgIAABbCAAAXAgAADgIAABcCAAAOQgAADkIAABcCAAAXQgAADkIAABdCAAAOggAADoIAABdCAAAXggAADoIAABeCAAAOwgAADsIAABeCAAAXwgAADsIAABfCAAAPAgAADwIAABfCAAAYAgAADwIAABgCAAAPQgAAD0IAABgCAAAYQgAAD0IAABhCAAAPggAAD4IAABhCAAAYggAAD4IAABiCAAAPwgAAD8IAABiCAAAYwgAAD8IAABjCAAAQAgAAEAIAABjCAAAZAgAAEAIAABkCAAAQQgAAEEIAABkCAAAZQgAAEEIAABlCAAAQggAAEIIAABlCAAAZggAAEIIAABmCAAAQwgAAEMIAABmCAAAZwgAAEMIAABnCAAARAgAAEQIAABnCAAAaAgAAEQIAABoCAAARQgAAEUIAABoCAAAaQgAAFIIAAB2CAAAUwgAAFMIAAB2CAAAdwgAAFMIAAB3CAAAVAgAAFQIAAB3CAAAeAgAAFQIAAB4CAAAVQgAAFUIAAB4CAAAeQgAAFUIAAB5CAAAVggAAFYIAAB5CAAAeggAAFYIAAB6CAAAVwgAAFcIAAB6CAAAewgAAFcIAAB7CAAAWAgAAFgIAAB7CAAAfAgAAFgIAAB8CAAAWQgAAFkIAAB8CAAAfQgAAFkIAAB9CAAAWggAAFoIAAB9CAAAfggAAFoIAAB+CAAAWwgAAFsIAAB+CAAAfwgAAFsIAAB/CAAAXAgAAFwIAAB/CAAAgAgAAFwIAACACAAAXQgAAF0IAACACAAAgQgAAF0IAACBCAAAXggAAF4IAACBCAAAgggAAF4IAACCCAAAXwgAAF8IAACCCAAAgwgAAF8IAACDCAAAYAgAAGAIAACDCAAAhAgAAGAIAACECAAAYQgAAGEIAACECAAAhQgAAGEIAACFCAAAYggAAGIIAACFCAAAhggAAGIIAACGCAAAYwgAAGMIAACGCAAAhwgAAGMIAACHCAAAZAgAAGQIAACHCAAAiAgAAGQIAACICAAAZQgAAGUIAACICAAAiQgAAGUIAACJCAAAZggAAGYIAACJCAAAiggAAGYIAACKCAAAZwgAAGcIAACKCAAAiwgAAGcIAACLCAAAaAgAAGgIAACLCAAAjAgAAGgIAACMCAAAaQgAAGkIAACMCAAAjQgAAHYIAACaCAAAdwgAAHcIAACaCAAAmwgAAHcIAACbCAAAeAgAAHgIAACbCAAAnAgAAHgIAACcCAAAeQgAAHkIAACcCAAAnQgAAHkIAACdCAAAeggAAHoIAACdCAAAnggAAHoIAACeCAAAewgAAHsIAACeCAAAnwgAAHsIAACfCAAAfAgAAHwIAACfCAAAoAgAAHwIAACgCAAAfQgAAH0IAACgCAAAoQgAAH0IAAChCAAAfggAAH4IAAChCAAAoggAAH4IAACiCAAAfwgAAH8IAACiCAAAowgAAH8IAACjCAAAgAgAAIAIAACjCAAApAgAAIAIAACkCAAAgQgAAIEIAACkCAAApQgAAIEIAAClCAAAgggAAIIIAAClCAAApggAAIIIAACmCAAAgwgAAIMIAACmCAAApwgAAIMIAACnCAAAhAgAAIQIAACnCAAAqAgAAIQIAACoCAAAhQgAAIUIAACoCAAAqQgAAIUIAACpCAAAhggAAIYIAACpCAAAqggAAIYIAACqCAAAhwgAAIcIAACqCAAAqwgAAIcIAACrCAAAiAgAAIgIAACrCAAArAgAAIgIAACsCAAAiQgAAIkIAACsCAAArQgAAIkIAACtCAAAiggAAIoIAACtCAAArggAAIoIAACuCAAAiwgAAIsIAACuCAAArwgAAIsIAACvCAAAjAgAAIwIAACvCAAAsAgAAIwIAACwCAAAjQgAAI0IAACwCAAAsQgAAJsIAAC/CAAAnAgAAJwIAAC/CAAAwAgAAJwIAADACAAAnQgAAJ0IAADACAAAwQgAAJ0IAADBCAAAnggAAJ4IAADBCAAAwggAAJ4IAADCCAAAnwgAAJ8IAADCCAAAwwgAAJ8IAADDCAAAoAgAAKAIAADDCAAAxAgAAKAIAADECAAAoQgAAKEIAADECAAAxQgAAKEIAADFCAAAoggAAKIIAADFCAAAxggAAKIIAADGCAAAowgAAKMIAADGCAAAxwgAAKMIAADHCAAApAgAAKQIAADHCAAAyAgAAKQIAADICAAApQgAAKUIAADICAAAyQgAAKUIAADJCAAApggAAKYIAADJCAAAyggAAKYIAADKCAAApwgAAKcIAADKCAAAywgAAKcIAADLCAAAqAgAAKgIAADLCAAAzAgAAKgIAADMCAAAqQgAAKkIAADMCAAAzQgAAKkIAADNCAAAqggAAKoIAADNCAAAzggAAKoIAADOCAAAqwgAAKsIAADOCAAAzwgAAKsIAADPCAAArAgAAKwIAADPCAAA0AgAAKwIAADQCAAArQgAAK0IAADQCAAA0QgAAK0IAADRCAAArggAAK4IAADRCAAA0ggAAK4IAADSCAAArwgAAK8IAADSCAAA0wgAAK8IAADTCAAAsAgAALAIAADTCAAA1AgAALAIAADUCAAAsQgAAL8IAADjCAAAwAgAAMAIAADjCAAA5AgAAMAIAADkCAAAwQgAAMEIAADkCAAA5QgAAMEIAADlCAAAwggAAMIIAADlCAAA5ggAAMIIAADmCAAAwwgAAMMIAADmCAAA5wgAAMMIAADnCAAAxAgAAMQIAADnCAAA6AgAAMQIAADoCAAAxQgAAMUIAADoCAAA6QgAAMUIAADpCAAAxggAAMYIAADpCAAA6ggAAMYIAADqCAAAxwgAAMcIAADqCAAA6wgAAMcIAADrCAAAyAgAAMgIAADrCAAA7AgAAMgIAADsCAAAyQgAAMkIAADsCAAA7QgAAMkIAADtCAAAyggAAMoIAADtCAAA7ggAAMoIAADuCAAAywgAAMsIAADuCAAA7wgAAMsIAADvCAAAzAgAAMwIAADvCAAA8AgAAMwIAADwCAAAzQgAAM0IAADwCAAA8QgAAM0IAADxCAAAzggAAM4IAADxCAAA8ggAAM4IAADyCAAAzwgAAM8IAADyCAAA8wgAAM8IAADzCAAA0AgAANAIAADzCAAA9AgAANAIAAD0CAAA0QgAANEIAAD0CAAA9QgAANEIAAD1CAAA0ggAANIIAAD1CAAA9ggAANIIAAD2CAAA0wgAANMIAAD2CAAA9wgAANMIAAD3CAAA1AgAANQIAAD3CAAA+AgAAOMIAAAHCQAA5AgAAOQIAAAHCQAACAkAAOQIAAAICQAA5QgAAOUIAAAICQAACQkAAOUIAAAJCQAA5ggAAOYIAAAJCQAACgkAAOYIAAAKCQAA5wgAAOcIAAAKCQAACwkAAOcIAAALCQAA6AgAAOgIAAALCQAADAkAAOgIAAAMCQAA6QgAAOkIAAAMCQAADQkAAOkIAAANCQAA6ggAAOoIAAANCQAADgkAAOoIAAAOCQAA6wgAAOsIAAAOCQAADwkAAOsIAAAPCQAA7AgAAOwIAAAPCQAAEAkAAOwIAAAQCQAA7QgAAO0IAAAQCQAAEQkAAO0IAAARCQAA7ggAAO4IAAARCQAAEgkAAO4IAAASCQAA7wgAAO8IAAASCQAAEwkAAO8IAAATCQAA8AgAAPAIAAATCQAAFAkAAPAIAAAUCQAA8QgAAPEIAAAUCQAAFQkAAPEIAAAVCQAA8ggAAPIIAAAVCQAAFgkAAPIIAAAWCQAA8wgAAPMIAAAWCQAAFwkAAPMIAAAXCQAA9AgAAPQIAAAXCQAAGAkAAPQIAAAYCQAA9QgAAPUIAAAYCQAAGQkAAPUIAAAZCQAA9ggAAPYIAAAZCQAAGgkAAPYIAAAaCQAA9wgAAPcIAAAaCQAAGwkAAPcIAAAbCQAA+AgAAPgIAAAbCQAAHAkAAAcJAAArCQAACAkAAAgJAAArCQAALAkAAAgJAAAsCQAACQkAAAkJAAAsCQAALQkAAAkJAAAtCQAACgkAAAoJAAAtCQAALgkAAAoJAAAuCQAACwkAAAsJAAAuCQAALwkAAAsJAAAvCQAADAkAAAwJAAAvCQAAMAkAAAwJAAAwCQAADQkAAA0JAAAwCQAAMQkAAA0JAAAxCQAADgkAAA4JAAAxCQAAMgkAAA4JAAAyCQAADwkAAA8JAAAyCQAAMwkAAA8JAAAzCQAAEAkAABAJAAAzCQAANAkAABAJAAA0CQAAEQkAABEJAAA0CQAANQkAABEJAAA1CQAAEgkAABIJAAA1CQAANgkAABIJAAA2CQAAEwkAABMJAAA2CQAANwkAABMJAAA3CQAAFAkAABQJAAA3CQAAOAkAABQJAAA4CQAAFQkAABUJAAA4CQAAOQkAABUJAAA5CQAAFgkAABYJAAA5CQAAOgkAABYJAAA6CQAAFwkAABcJAAA6CQAAOwkAABcJAAA7CQAAGAkAABgJAAA7CQAAPAkAABgJAAA8CQAAGQkAABkJAAA8CQAAPQkAABkJAAA9CQAAGgkAABoJAAA9CQAAPgkAABoJAAA+CQAAGwkAABsJAAA+CQAAPwkAABsJAAA/CQAAHAkAABwJAAA/CQAAQAkAACsJAABPCQAALAkAACwJAABPCQAAUAkAACwJAABQCQAALQkAAC0JAABQCQAAUQkAAC0JAABRCQAALgkAAC4JAABRCQAAUgkAAC4JAABSCQAALwkAAC8JAABSCQAAUwkAAC8JAABTCQAAMAkAADAJAABTCQAAVAkAADAJAABUCQAAMQkAADEJAABUCQAAVQkAADEJAABVCQAAMgkAADIJAABVCQAAVgkAADIJAABWCQAAMwkAADMJAABWCQAAVwkAADMJAABXCQAANAkAADQJAABXCQAAWAkAADQJAABYCQAANQkAADUJAABYCQAAWQkAADUJAABZCQAANgkAADYJAABZCQAAWgkAADYJAABaCQAANwkAADcJAABaCQAAWwkAADcJAABbCQAAOAkAADgJAABbCQAAXAkAADgJAABcCQAAOQkAADkJAABcCQAAXQkAADkJAABdCQAAOgkAADoJAABdCQAAXgkAADoJAABeCQAAOwkAADsJAABeCQAAXwkAADsJAABfCQAAPAkAADwJAABfCQAAYAkAADwJAABgCQAAPQkAAD0JAABgCQAAYQkAAD0JAABhCQAAPgkAAD4JAABhCQAAYgkAAD4JAABiCQAAPwkAAD8JAABiCQAAYwkAAD8JAABjCQAAQAkAAEAJAABjCQAAZAkAAE8JAABzCQAAUAkAAFAJAABzCQAAdAkAAFAJAAB0CQAAUQkAAFEJAAB0CQAAdQkAAFEJAAB1CQAAUgkAAFIJAAB1CQAAdgkAAFIJAAB2CQAAUwkAAFMJAAB2CQAAdwkAAFMJAAB3CQAAVAkAAFQJAAB3CQAAeAkAAFQJAAB4CQAAVQkAAFUJAAB4CQAAeQkAAFUJAAB5CQAAVgkAAFYJAAB5CQAAegkAAFYJAAB6CQAAVwkAAFcJAAB6CQAAewkAAFcJAAB7CQAAWAkAAFgJAAB7CQAAfAkAAFgJAAB8CQAAWQkAAFkJAAB8CQAAfQkAAFkJAAB9CQAAWgkAAFoJAAB9CQAAfgkAAFoJAAB+CQAAWwkAAFsJAAB+CQAAfwkAAFsJAAB/CQAAXAkAAFwJAAB/CQAAgAkAAFwJAACACQAAXQkAAF0JAACACQAAgQkAAF0JAACBCQAAXgkAAF4JAACBCQAAggkAAF4JAACCCQAAXwkAAF8JAACCCQAAgwkAAF8JAACDCQAAYAkAAGAJAACDCQAAhAkAAGAJAACECQAAYQkAAGEJAACECQAAhQkAAGEJAACFCQAAYgkAAGIJAACFCQAAhgkAAGIJAACGCQAAYwkAAGMJAACGCQAAhwkAAGMJAACHCQAAZAkAAGQJAACHCQAAiAkAAHMJAACXCQAAdAkAAHQJAACXCQAAmAkAAHQJAACYCQAAdQkAAHUJAACYCQAAmQkAAHUJAACZCQAAdgkAAHYJAACZCQAAmgkAAHYJAACaCQAAdwkAAHcJAACaCQAAmwkAAHcJAACbCQAAeAkAAHgJAACbCQAAnAkAAHgJAACcCQAAeQkAAHkJAACcCQAAnQkAAHkJAACdCQAAegkAAHoJAACdCQAAngkAAHoJAACeCQAAewkAAHsJAACeCQAAnwkAAHsJAACfCQAAfAkAAHwJAACfCQAAoAkAAHwJAACgCQAAfQkAAH0JAACgCQAAoQkAAH0JAAChCQAAfgkAAH4JAAChCQAAogkAAH4JAACiCQAAfwkAAH8JAACiCQAAowkAAH8JAACjCQAAgAkAAIAJAACjCQAApAkAAIAJAACkCQAAgQkAAIEJAACkCQAApQkAAIEJAAClCQAAggkAAIIJAAClCQAApgkAAIIJAACmCQAAgwkAAIMJAACmCQAApwkAAIMJAACnCQAAhAkAAIQJAACnCQAAqAkAAIQJAACoCQAAhQkAAIUJAACoCQAAqQkAAIUJAACpCQAAhgkAAIYJAACpCQAAqgkAAIYJAACqCQAAhwkAAIcJAACqCQAAqwkAAIcJAACrCQAAiAkAAIgJAACrCQAArAkAAJcJAAC7CQAAmAkAAJgJAAC7CQAAvAkAAJgJAAC8CQAAmQkAAJkJAAC8CQAAvQkAAJkJAAC9CQAAmgkAAJoJAAC9CQAAvgkAAJoJAAC+CQAAmwkAAJsJAAC+CQAAvwkAAJsJAAC/CQAAnAkAAJwJAAC/CQAAwAkAAJwJAADACQAAnQkAAJ0JAADACQAAwQkAAJ0JAADBCQAAngkAAJ4JAADBCQAAwgkAAJ4JAADCCQAAnwkAAJ8JAADCCQAAwwkAAJ8JAADDCQAAoAkAAKAJAADDCQAAxAkAAKAJAADECQAAoQkAAKEJAADECQAAxQkAAKEJAADFCQAAogkAAKIJAADFCQAAxgkAAKIJAADGCQAAowkAAKMJAADGCQAAxwkAAKMJAADHCQAApAkAAKQJAADHCQAAyAkAAKQJAADICQAApQkAAKUJAADICQAAyQkAAKUJAADJCQAApgkAAKYJAADJCQAAygkAAKYJAADKCQAApwkAAKcJAADKCQAAywkAAKcJAADLCQAAqAkAAKgJAADLCQAAzAkAAKgJAADMCQAAqQkAAKkJAADMCQAAzQkAAKkJAADNCQAAqgkAAKoJAADNCQAAzgkAAKoJAADOCQAAqwkAAKsJAADOCQAAzwkAAKsJAADPCQAArAkAAKwJAADPCQAA0AkAALoJAADeCQAAuwkAALsJAADeCQAA3wkAALsJAADfCQAAvAkAALwJAADfCQAA4AkAALwJAADgCQAAvQkAAL0JAADgCQAA4QkAAL0JAADhCQAAvgkAAL4JAADhCQAA4gkAAL4JAADiCQAAvwkAAL8JAADiCQAA4wkAAL8JAADjCQAAwAkAAMAJAADjCQAA5AkAAMAJAADkCQAAwQkAAMEJAADkCQAA5QkAAMEJAADlCQAAwgkAAMIJAADlCQAA5gkAAMIJAADmCQAAwwkAAMMJAADmCQAA5wkAAMMJAADnCQAAxAkAAMQJAADnCQAA6AkAAMQJAADoCQAAxQkAAMUJAADoCQAA6QkAAMUJAADpCQAAxgkAAMYJAADpCQAA6gkAAMYJAADqCQAAxwkAAMcJAADqCQAA6wkAAMcJAADrCQAAyAkAAMgJAADrCQAA7AkAAMgJAADsCQAAyQkAAMkJAADsCQAA7QkAAMkJAADtCQAAygkAAMoJAADtCQAA7gkAAMoJAADuCQAAywkAAMsJAADuCQAA7wkAAMsJAADvCQAAzAkAAMwJAADvCQAA8AkAAMwJAADwCQAAzQkAAM0JAADwCQAA8QkAAM0JAADxCQAAzgkAAM4JAADxCQAA8gkAAM4JAADyCQAAzwkAAM8JAADyCQAA8wkAAM8JAADzCQAA0AkAANAJAADzCQAA9AkAANAJAAD0CQAA0QkAANEJAAD0CQAA9QkAAN8JAAADCgAA4AkAAOAJAAADCgAABAoAAOAJAAAECgAA4QkAAOEJAAAECgAABQoAAOEJAAAFCgAA4gkAAOIJAAAFCgAABgoAAOIJAAAGCgAA4wkAAOMJAAAGCgAABwoAAOMJAAAHCgAA5AkAAOQJAAAHCgAACAoAAOQJAAAICgAA5QkAAOUJAAAICgAACQoAAOUJAAAJCgAA5gkAAOYJAAAJCgAACgoAAOYJAAAKCgAA5wkAAOcJAAAKCgAACwoAAOcJAAALCgAA6AkAAOgJAAALCgAADAoAAOgJAAAMCgAA6QkAAOkJAAAMCgAADQoAAOkJAAANCgAA6gkAAOoJAAANCgAADgoAAOoJAAAOCgAA6wkAAOsJAAAOCgAADwoAAOsJAAAPCgAA7AkAAOwJAAAPCgAAEAoAAOwJAAAQCgAA7QkAAO0JAAAQCgAAEQoAAO0JAAARCgAA7gkAAO4JAAARCgAAEgoAAO4JAAASCgAA7wkAAO8JAAASCgAAEwoAAO8JAAATCgAA8AkAAPAJAAATCgAAFAoAAPAJAAAUCgAA8QkAAPEJAAAUCgAAFQoAAPEJAAAVCgAA8gkAAPIJAAAVCgAAFgoAAPIJAAAWCgAA8wkAAPMJAAAWCgAAFwoAAPMJAAAXCgAA9AkAAPQJAAAXCgAAGAoAAPQJAAAYCgAA9QkAAAMKAAAnCgAABAoAAAQKAAAnCgAAKAoAAAQKAAAoCgAABQoAAAUKAAAoCgAAKQoAAAUKAAApCgAABgoAAAYKAAApCgAAKgoAAAYKAAAqCgAABwoAAAcKAAAqCgAAKwoAAAcKAAArCgAACAoAAAgKAAArCgAALAoAAAgKAAAsCgAACQoAAAkKAAAsCgAALQoAAAkKAAAtCgAACgoAAAoKAAAtCgAALgoAAAoKAAAuCgAACwoAAAsKAAAuCgAALwoAAAsKAAAvCgAADAoAAAwKAAAvCgAAMAoAAAwKAAAwCgAADQoAAA0KAAAwCgAAMQoAAA0KAAAxCgAADgoAAA4KAAAxCgAAMgoAAA4KAAAyCgAADwoAAA8KAAAyCgAAMwoAAA8KAAAzCgAAEAoAABAKAAAzCgAANAoAABAKAAA0CgAAEQoAABEKAAA0CgAANQoAABEKAAA1CgAAEgoAABIKAAA1CgAANgoAABIKAAA2CgAAEwoAABMKAAA2CgAANwoAABMKAAA3CgAAFAoAABQKAAA3CgAAOAoAABQKAAA4CgAAFQoAABUKAAA4CgAAOQoAABUKAAA5CgAAFgoAABYKAAA5CgAAOgoAABYKAAA6CgAAFwoAABcKAAA6CgAAOwoAABcKAAA7CgAAGAoAABgKAAA7CgAAPAoAACcKAABLCgAAKAoAACgKAABLCgAATAoAACgKAABMCgAAKQoAACkKAABMCgAATQoAACkKAABNCgAAKgoAACoKAABNCgAATgoAACoKAABOCgAAKwoAACsKAABOCgAATwoAACsKAABPCgAALAoAACwKAABPCgAAUAoAACwKAABQCgAALQoAAC0KAABQCgAAUQoAAC0KAABRCgAALgoAAC4KAABRCgAAUgoAAC4KAABSCgAALwoAAC8KAABSCgAAUwoAAC8KAABTCgAAMAoAADAKAABTCgAAVAoAADAKAABUCgAAMQoAADEKAABUCgAAVQoAADEKAABVCgAAMgoAADIKAABVCgAAVgoAADIKAABWCgAAMwoAADMKAABWCgAAVwoAADMKAABXCgAANAoAADQKAABXCgAAWAoAADQKAABYCgAANQoAADUKAABYCgAAWQoAADUKAABZCgAANgoAADYKAABZCgAAWgoAADYKAABaCgAANwoAADcKAABaCgAAWwoAADcKAABbCgAAOAoAADgKAABbCgAAXAoAADgKAABcCgAAOQoAADkKAABcCgAAXQoAADkKAABdCgAAOgoAADoKAABdCgAAXgoAADoKAABeCgAAOwoAADsKAABeCgAAXwoAADsKAABfCgAAPAoAADwKAABfCgAAYAoAAEsKAABvCgAATAoAAEwKAABvCgAAcAoAAEwKAABwCgAATQoAAE0KAABwCgAAcQoAAE0KAABxCgAATgoAAE4KAABxCgAAcgoAAE4KAAByCgAATwoAAE8KAAByCgAAcwoAAE8KAABzCgAAUAoAAFAKAABzCgAAdAoAAFAKAAB0CgAAUQoAAFEKAAB0CgAAdQoAAFEKAAB1CgAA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"),h=>h.charCodeAt(0)).buffer,[i,r,s,a]=new Uint32Array(t,0,4),c=new Ie;c.setAttribute("position",new be(new Float32Array(t,16,i),3)),c.setAttribute("snowBase",new be(new Float32Array(t,16+i*4,r),3)),c.setIndex(new be(new Uint32Array(t,16+(i+r)*4,s),1)),c.computeVertexNormals();let o=new Ne({color:"#d9e5ec",roughness:.94,metalness:0,side:ze});o.onBeforeCompile=h=>{h.uniforms.uDirt={value:n},h.uniforms.uMin={value:A},h.uniforms.uSize={value:e},h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 snowBase; varying vec3 vSnowBase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSnowBase=snowBase;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler3D uDirt; uniform vec3 uMin;uniform vec3 uSize;varying vec3 vSnowBase;`),h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float remaining=texture(uDirt,clamp((vSnowBase-uMin)/uSize,0.,1.)).r;
   if(remaining<.84)discard;
   float grain=fract(sin(dot(floor(vSnowBase*850.),vec3(12.98,78.23,45.16)))*43758.54);
   diffuseColor.rgb*=.96+grain*.04;
  `)};let l=new he(c,o);return l.receiveShadow=!0,l.userData.snowVertices=a,l}var Ht=document.getElementById("scene"),Vt=(n,A)=>window.dispatchEvent(new CustomEvent(`wash:${n}`,{detail:A})),Bt=[{mud:"#795f49",spread:.96,snow:.82,salt:.56,name:"\u041F\u043E\u0441\u043B\u0435 \u0441\u043D\u0435\u0433\u043E\u043F\u0430\u0434\u0430"},{mud:"#725039",spread:.87,snow:.37,salt:.2,name:"\u041F\u043E\u0441\u043B\u0435 \u043F\u0440\u043E\u0441\u0451\u043B\u043A\u0430"},{mud:"#666360",spread:.82,snow:1,salt:.94,name:"\u041F\u043E\u0441\u043B\u0435 \u043E\u0442\u0442\u0435\u043F\u0435\u043B\u0438"}],Zc=72,Ya=.86;try{gx()}catch(n){console.error(n),queueMicrotask(()=>Vt("error",{message:"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C 3D-\u043C\u043E\u0439\u043A\u0443. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0438\u0433\u0440\u0443 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435."}))}function gx(){let n=new ka({canvas:Ht,antialias:!0,powerPreference:"high-performance"});n.toneMapping=Ir,n.toneMappingExposure=1.06,n.setPixelRatio(Math.min(window.devicePixelRatio||1,1.3));let A=new Ci;ou(A);let e=new Te(36,9/16,.05,80);e.position.set(9,5.2,10.1);let t=new R(0,1.25,0),i=e.position.clone().sub(t).normalize(),r=e.position.distanceTo(t);e.lookAt(t),e.updateMatrixWorld(!0),A.add(e),A.add(new yr("#edf9ff","#697891",1.8));let s=new cn("#fff8eb",2.45);s.position.set(4,8,6),A.add(s);let a=new cn("#a6c8ff",1.1);a.position.set(-5,4,-4),A.add(a);let c=new cn("#e2e8ff",.8);c.position.set(2,4,-4),A.add(c);let o=new Ke;A.add(o);let l=[],h=[],u=new QA,f=new QA,m=new Me,w=new R,p=new R,d=new R,M=40,E=30,b=62,y=new Uint8Array(M*E*b).fill(255),_=new yi(y,M,E,b);_.format=Hi,_.minFilter=_.magFilter=we,_.unpackAlignment=1,_.needsUpdate=!0;let S=new DA(Bt[0].mud),x={value:0},C={value:0},P={value:Bt[0].snow},T={value:Bt[0].salt},F=cu(A),z=mx(e),q=new R,N=new R,W=new R,H=new R(0,1,0),$=new R,tA=new R,iA=new R,uA=new R,mA=new R,XA=new Ge,se=new R(0,0,-1),jA=new kA,K=new Qi,rA=new Qi,AA=[],bA=null,BA=!1,yA=[[],[]],te=0,LA=0,_A="loading",GA=0,OA=0,WA=Zc,$A=!1,ie=!1,Ae=0,IA=!1,UA=!1,I="";function ue(){o.updateMatrixWorld(!0),u.copy(o.matrixWorld).invert().premultiply(f)}function YA(){let{width:Q,height:X}=Ht.getBoundingClientRect();!Q||!X||(n.setSize(Q,X,!1),e.aspect=Q/X,e.updateProjectionMatrix(),B(),(_A==="idle"||_A==="finished"||$A)&&n.render(A,e))}new ResizeObserver(YA).observe(Ht),YA();function B(){let Q=r,X=new R;for(let xA=0;xA<8;xA++){if(e.position.copy(t).addScaledVector(i,Q),e.lookAt(t),e.updateMatrixWorld(!0),!h.length)return;let EA=0;for(let ae of[1,-1])for(let fe of h)X.set(d.x+(fe.x-d.x)*ae,fe.y,d.z+(fe.z-d.z)*ae).project(e),EA=Math.max(EA,Math.abs(X.x));if(EA<=.88)break;Q*=EA/.88}}function g(Q){let X=Q.clone();return/rama/i.test(Q.name||"")&&(X.map=null,X.color.set("#596670"),X.metalness=.42,X.roughness=.5),X.onBeforeCompile=xA=>{xA.uniforms.uDirt={value:_},xA.uniforms.uBMin={value:w},xA.uniforms.uBSize={value:p},xA.uniforms.uToRest={value:u},xA.uniforms.uMudColor={value:S},xA.uniforms.uFinishGlow=x,xA.uniforms.uPaintVariant=C,xA.uniforms.uRoadSalt=T,xA.vertexShader=xA.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uToRest; varying vec3 vWashPos, vWashNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWashPos=(uToRest*modelMatrix*vec4(position,1.)).xyz; vWashNormal=normalize(mat3(uToRest*modelMatrix)*normal);`),xA.fragmentShader=xA.fragmentShader.replace("#include <common>",`#include <common>
          uniform highp sampler3D uDirt;
          uniform vec3 uBMin,uBSize,uMudColor;
          uniform float uFinishGlow,uPaintVariant,uRoadSalt;
          varying vec3 vWashPos,vWashNormal;
          float dirtHash(vec3 p) { return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
          float dirtNoise(vec3 p) {
            vec3 q=floor(p),f=fract(p); f=f*f*(3.-2.*f);
            float a=mix(dirtHash(q),dirtHash(q+vec3(1,0,0)),f.x);
            float b=mix(dirtHash(q+vec3(0,1,0)),dirtHash(q+vec3(1,1,0)),f.x);
            float c=mix(dirtHash(q+vec3(0,0,1)),dirtHash(q+vec3(1,0,1)),f.x);
            float d=mix(dirtHash(q+vec3(0,1,1)),dirtHash(q+vec3(1,1,1)),f.x);
            return mix(mix(a,b,f.y),mix(c,d,f.y),f.z);
          }`).replace("#include <color_fragment>",`#include <color_fragment>
          float dirt=texture(uDirt,clamp((vWashPos-uBMin)/uBSize,0.,1.)).r;
          float broad=dirtNoise(vWashPos*8.0+vec3(uPaintVariant))*.65+dirtNoise(vWashPos*28.)*.35;
          float grain=dirtNoise(vWashPos*150.);
          float streaks=dirtNoise(vWashPos*vec3(31.,3.,31.)+uPaintVariant);
          float splash=1.-smoothstep(.48,1.9,vWashPos.y+(broad-.5)*.8);
          float ledges=smoothstep(.72,.97,vWashNormal.y);
          float coat=smoothstep(0.06,0.93,dirt);
          vec3 dirtyColor=uMudColor*(.34+broad*.94+grain*.19);
          float salt=smoothstep(.52,.79,streaks*.60+broad*.40)*splash*uRoadSalt;
          dirtyColor=mix(dirtyColor,vec3(.60,.62,.65),salt*.80);
          dirtyColor=mix(dirtyColor,vec3(.72,.82,.91),ledges*smoothstep(.43,.88,broad)*.46);
          float coverage=clamp(.43+splash*.48+broad*.23+salt*.17,.0,1.);
          diffuseColor.rgb=mix(diffuseColor.rgb,dirtyColor,coat*coverage);
          diffuseColor.a=mix(diffuseColor.a,1.,coat);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.96,coat);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb+=uFinishGlow*vec3(.09,.13,.16)*(1.-coat);`)},X.customProgramCacheKey=()=>"ozon-wash-arcade",X}function U(){let Q=uu(_,w,p),X=Q.material.onBeforeCompile;Q.material.onBeforeCompile=xA=>{X(xA),xA.uniforms.uSnowCover=P,xA.fragmentShader=xA.fragmentShader.replace("uniform highp sampler3D uDirt;","uniform float uSnowCover; uniform highp sampler3D uDirt;").replace("if(remaining<.84)discard;",["float drifting=.55+.23*sin(vSnowBase.x*4.9+cos(vSnowBase.z*3.1))+.22*sin(vSnowBase.z*5.7+vSnowBase.x*2.7);","if(remaining<.80 || drifting>uSnowCover)discard;"].join(`
`))},Q.material.customProgramCacheKey=()=>"ozon-wash-snow-cap",A.add(Q),o.attach(Q)}function O(Q){let X=Ot.clamp(Math.round((Q.x-w.x)/p.x*(M-1)),0,M-1),xA=Ot.clamp(Math.round((Q.y-w.y)/p.y*(E-1)),0,E-1),EA=Ot.clamp(Math.round((Q.z-w.z)/p.z*(b-1)),0,b-1);return X+M*(xA+E*EA)}function Y(Q){let X=[],xA=new Set,EA=new Rr,ae=new R;o.rotation.y=Q,ue();for(let me of[m.min.x,m.max.x])for(let qe of[m.min.y,m.max.y])for(let ot of[m.min.z,m.max.z])ae.set(me,qe,ot).sub(d).applyMatrix4(o.matrixWorld).project(e),EA.expandByPoint(new kA(ae.x,ae.y));let fe=new kA;for(let me=0;me<10;me++)for(let qe=0;qe<16;qe++){fe.set(Ot.lerp(EA.min.x,EA.max.x,(qe+.5)/16),Ot.lerp(EA.min.y,EA.max.y,(me+.5)/10)),rA.setFromCamera(fe,e),AA.length=0,rA.intersectObjects(l,!1,AA);let ot=AA[0];if(!ot)continue;let et=ot.point.clone().applyMatrix4(u),un=O(et);xA.has(un)||(xA.add(un),X.push({index:un,point:et}))}return X}function nA({scene:Q}){A.add(Q),lu(Q);let xA=new Me().setFromObject(Q).getSize(new R);Q.scale.multiplyScalar(5.8/Math.max(xA.x,xA.z)),Q.updateMatrixWorld(!0);let EA=new Me().setFromObject(Q),ae=EA.getCenter(new R);Q.position.x-=ae.x,Q.position.z-=ae.z;let fe=hu(Q).min.y;Q.position.y-=Number.isFinite(fe)?fe:EA.min.y,Q.updateMatrixWorld(!0),m.setFromObject(Q).expandByScalar(.08),m.getSize(p),m.getCenter(d),f.makeTranslation(d.x,d.y,d.z),w.copy(m.min),Q.traverse(me=>{if(!me.isMesh||!me.visible||me.userData.ignoreWash)return;me.geometry.computeBoundingBox(),me.geometry.computeBoundingSphere(),me.material=Array.isArray(me.material)?me.material.map(g):g(me.material),l.push(me);let qe=me.geometry.attributes.position,ot=Math.max(1,Math.floor(qe.count/120));for(let et=0;et<qe.count;et+=ot)h.push(new R().fromBufferAttribute(qe,et).applyMatrix4(me.matrixWorld))}),B(),o.position.copy(d),o.updateMatrixWorld(!0),o.attach(Q),U(),yA=[Y(0),Y(Math.PI)],o.rotation.y=0,ue(),_A="idle",J(),n.render(A,e),Vt("ready",{total:Bt.length,seconds:Zc}),wA(!0)}let aA=document.getElementById("wash-model").href;new Ha().setMeshoptDecoder(su).load(aA,nA,void 0,Q=>{console.error(Q),Vt("error",{message:"\u0413\u0430\u0437\u0435\u043B\u044C \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0447\u0435\u0440\u0435\u0437 \u0430\u0434\u0440\u0435\u0441 \u0438\u0433\u0440\u044B."})});function J(){let Q=Bt[GA];S.set(Q.mud),P.value=Q.snow,T.value=Q.salt,C.value=GA*1.84,y.fill(255),_.needsUpdate=!0,x.value=0,te=0,LA=0,o.rotation.y=0,o.position.y=d.y,ue(),UA=!1,oA(),F.reset()}function j(Q){if(!Q.length)return 0;let X=0;for(let xA of Q)X+=1-y[xA.index]/255;return X/Q.length}function sA(){let Q=yA.map(j),X=(Q[0]+Q[1])/2;return{percent:_A==="between"||IA?100:Math.min(99,Math.floor(X/Ya*100)),sidePercent:Math.min(100,Math.floor(Q[te]/Ya*100)),side:te+1,car:GA+1,total:Bt.length,washed:OA,seconds:Math.max(0,Math.ceil(WA)),paused:$A,name:Bt[GA].name,won:IA}}function wA(Q=!1){let X=sA(),xA=`${X.percent}/${X.sidePercent}/${X.side}/${X.car}/${X.seconds}/${X.paused}`;(Q||xA!==I)&&(I=xA,Vt("progress",X))}function oA(){bA=null,BA=!1}function hA(Q){let X=Ht.getBoundingClientRect();jA.set((Q.clientX-X.left)/X.width*2-1,1-(Q.clientY-X.top)/X.height*2)}Ht.addEventListener("pointerdown",Q=>{_A!=="playing"||$A||bA!==null||Q.button!==0||(hA(Q),bA=Q.pointerId,ie=!0,BA=!1,Ht.setPointerCapture(Q.pointerId),Q.preventDefault())}),Ht.addEventListener("pointermove",Q=>{Q.pointerId===bA&&hA(Q)});for(let Q of["pointerup","pointercancel","lostpointercapture"])Ht.addEventListener(Q,X=>{X.pointerId===bA&&oA()});Ht.addEventListener("contextmenu",Q=>Q.preventDefault()),Ht.addEventListener("webglcontextlost",Q=>{Q.preventDefault(),_A="error",oA(),Vt("error",{message:"3D-\u0440\u0438\u0441\u043E\u0432\u0430\u043D\u0438\u0435 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u043E\u0441\u044C. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443, \u0447\u0442\u043E\u0431\u044B \u0441\u043D\u043E\u0432\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u043E\u0439\u043A\u0443."})}),window.addEventListener("blur",oA),window.addEventListener("wash:start",()=>{_A==="loading"||_A==="error"||(_A="playing",GA=OA=0,IA=$A=!1,WA=Zc,ie=!1,J(),Vt("change",sA()),wA(!0))}),window.addEventListener("wash:turn",()=>PA(!1)),window.addEventListener("wash:pause",Q=>{_A!=="playing"&&_A!=="between"||($A=!!Q.detail?.paused,oA(),wA(!0))});function PA(Q){_A!=="playing"||$A||Math.abs(LA-o.rotation.y)>.05||(te=1-te,LA+=Math.PI,BA=!1,Q&&oA(),wA(!0),Vt("turned",sA()))}function FA(Q,X,xA){let EA=Bt[GA].spread,ae=(Q.x-w.x)/p.x*(M-1),fe=(Q.y-w.y)/p.y*(E-1),me=(Q.z-w.z)/p.z*(b-1),qe=p.x/(M-1),ot=p.y/(E-1),et=p.z/(b-1),un=EA/qe,Ki=EA/ot,ji=EA/et,Wt=.41,Zn=!1;for(let Rn=Math.max(0,Math.floor(me-ji));Rn<=Math.min(b-1,Math.ceil(me+ji));Rn++){let Xn=(Rn-me)*et;for(let Yt=Math.max(0,Math.floor(fe-Ki));Yt<=Math.min(E-1,Math.ceil(fe+Ki));Yt++){let $n=(Yt-fe)*ot;for(let Jt=Math.max(0,Math.floor(ae-un));Jt<=Math.min(M-1,Math.ceil(ae+un));Jt++){let Ai=(Jt-ae)*qe,ei=Ai*X.x+$n*X.y+Xn*X.z;if(Math.abs(ei)>Wt)continue;let qr=(Ai*Ai+$n*$n+Xn*Xn-ei*ei)/(EA*EA);if(qr>=1)continue;let Zi=Jt+M*(Yt+E*Rn);if(!y[Zi])continue;let Ja=Math.max(1,Math.round(xA*4900*(1-qr*.84)));y[Zi]=Math.max(0,y[Zi]-Ja),Zn=!0}}}Zn&&(_.needsUpdate=!0)}function HA(Q,X){uA.subVectors(X,Q),rA.set(Q,uA.normalize()),rA.far=Q.distanceTo(X)+.32,AA.length=0,rA.intersectObjects(l,!1,AA),rA.far=1/0;let xA=AA[0];if(!xA)return null;let EA=xA.face.normal.clone().transformDirection(xA.object.matrixWorld);return EA.dot(uA)>0&&EA.negate(),{point:xA.point,normal:EA}}function D(Q,X,xA){let EA=null;if(xA){if(K.setFromCamera(jA,e),AA.length=0,K.intersectObjects(l,!1,AA),EA=AA[0],EA){if(W.copy(EA.point),H.copy(EA.face.normal).transformDirection(EA.object.matrixWorld),H.dot(K.ray.direction)>0&&H.negate(),$.copy(W).applyMatrix4(u),tA.copy(H).transformDirection(u),BA){let ae=iA.distanceTo($);ae>.3&&ae<1.25&&FA(iA.lerp($,.5),tA,Q*.68)}FA($,tA,Q),iA.copy($),BA=!0}else K.ray.at(8,W),H.set(0,1,0),BA=!1;mA.copy(W).applyMatrix4(e.matrixWorldInverse).sub(z.position).normalize(),XA.setFromUnitVectors(se,mA),z.quaternion.slerp(XA,.44)}else BA=!1;z.updateMatrixWorld(!0),N.set(0,0,-.39),q.copy(N).applyMatrix4(z.matrixWorld),F.update({dt:Q,time:X,power:.82,spread:.67,spraying:xA,origin:q,target:W,normal:H,hit:!!EA,trace:HA})}function cA(Q){OA++;let X=OA<Bt.length?8:0;WA+=X,oA(),y.fill(0),_.needsUpdate=!0,x.value=1.6,_A="between",Ae=Q+920,wA(!0),Vt("clean",{...sA(),bonus:X})}function Z(){_A="finished",IA=OA===Bt.length,oA(),wA(!0),Vt("result",sA())}let lA=performance.now(),dA=0;function eA(Q){if(requestAnimationFrame(eA),Q-lA<26||_A==="loading"||_A==="error")return;let X=(Q-lA)/1e3;if(lA=Q,_A==="idle"||_A==="finished"||$A)return;let xA=Math.min(X,.065);_A==="playing"&&ie&&(WA=Math.max(0,WA-X),WA===0&&Z()),_A==="between"&&Q>=Ae&&(OA===Bt.length?Z():(GA++,_A="playing",J(),Vt("change",sA()),wA(!0))),o.rotation.y=Ot.lerp(o.rotation.y,LA,1-Math.exp(-xA*9));let EA=_A==="between"?Math.min(1,Math.max(0,(Q-Ae+920)/570)):0;o.position.y=d.y+Math.sin(EA*Math.PI)*.26,ue();let ae=_A==="playing"&&!$A&&bA!==null&&Math.abs(LA-o.rotation.y)<.1;if(D(xA,Q/1e3,ae),Q-dA>90){if(dA=Q,!$A&&_A==="playing"){let fe=yA.map(j);fe.every(me=>me>=Ya)?cA(Q):!UA&&fe[te]>=Ya&&(UA=!0,PA(!0))}wA()}x.value*=Math.exp(-xA*3),n.render(A,e)}Object.defineProperty(window,"washGame",{value:Object.freeze({get state(){return{...sA(),phase:_A}},get targets(){let Q=new R;return yA[te].map(({point:X})=>(Q.copy(X).sub(d).applyMatrix4(o.matrixWorld).project(e),{x:Q.x,y:Q.y}))}})}),requestAnimationFrame(eA)}function mx(n){let A=new Ke;n.add(A),A.position.set(.17,-.36,-1.11);let e=new Ne({color:"#065cfa",roughness:.4}),t=new Ne({color:"#182036",roughness:.54}),i=new Ne({color:"#c4d6e1",roughness:.28,metalness:.6});function r(a,c,o,l){let h=new he(new wr(a,a,c,12),o);h.rotation.x=Math.PI/2,h.position.z=l,A.add(h)}r(.048,.18,t,0),r(.022,.29,i,-.22),r(.037,.06,e,-.38);let s=new he(new Mt(.071,.21,.09),e);return s.position.set(0,-.109,.04),s.rotation.x=-.38,A.add(s),A}
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
