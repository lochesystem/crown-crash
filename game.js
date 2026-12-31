var Xf=0,Ku=1,qf=2;var $u=1,Rl=2,Si=3,vn=0,Ht=1,Vt=2,Zi=0,Bn=1,xn=2,ju=3,Ju=4,Yf=5,hs=100,Zf=101,Kf=102,$f=103,jf=104,Jf=200,Qf=201,ep=202,tp=203,ll=204,cl=205,np=206,ip=207,sp=208,rp=209,op=210,ap=211,lp=212,cp=213,up=214,Cl=0,Il=1,Pl=2,Ps=3,Ll=4,Dl=5,Ul=6,Nl=7,Fl=0,hp=1,dp=2,Ki=0,fp=1,pp=2,mp=3,Ol=4,gp=5,xp=6,_p=7,Ou="attached",yp="detached",Qu=300,Xs=301,qs=302,Bl=303,kl=304,ta=306,un=1e3,fi=1001,Fr=1002,tn=1003,zl=1004;var Ys=1005;var Dt=1006,Yr=1007;var _n=1008,eh=1008,ii=1009,th=1010,nh=1011,Zr=1012,Vl=1013,ms=1014,Wn=1015,Kr=1016,Gl=1017,Hl=1018,$r=1020,ih=35902,sh=35899,rh=1021,oh=1022,Ln=1023,Or=1026,jr=1027,Jr=1028,Wl=1029,ah=1030,Xl=1031;var ql=1033,na=33776,ia=33777,sa=33778,ra=33779,Yl=35840,Zl=35841,Kl=35842,$l=35843,jl=36196,Jl=37492,Ql=37496,ec=37808,tc=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,uc=37818,hc=37819,dc=37820,fc=37821,pc=36492,mc=36494,gc=36495,xc=36283,_c=36284,yc=36285,vc=36286;var Ls=2300,Ds=2301,al=2302,Bu=2400,ku=2401,zu=2402,vp=2500;var lh=0,oa=1,Qr=2,Mp=3200,Sp=3201;var Mc=0,bp=1,$i="",ot="srgb",nn="srgb-linear",No="linear",xt="srgb";var Is=7680;var Vu=519,Tp=512,wp=513,Ap=514,ch=515,Ep=516,Rp=517,Cp=518,Ip=519,ul=35044,ji=35048;var uh="300 es",ei=2e3,Fo=2001;var Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sf=1234567,Do=Math.PI/180,Us=180/Math.PI;function ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function hh(i,e){return(i%e+e)%e}function $g(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jg(i,e,t){return i!==e?(t-i)/(e-i):0}function Uo(i,e,t){return(1-t)*i+t*e}function Jg(i,e,t,n){return Uo(i,e,1-Math.exp(-t*n))}function Qg(i,e=1){return e-Math.abs(hh(i,e*2)-e)}function e0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function t0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function n0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function i0(i,e){return i+Math.random()*(e-i)}function s0(i){return i*(.5-Math.random())}function r0(i){i!==void 0&&(sf=i);let e=sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function o0(i){return i*Do}function a0(i){return i*Us}function l0(i){return(i&i-1)===0&&i!==0}function c0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function u0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function h0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ye={DEG2RAD:Do,RAD2DEG:Us,generateUUID:ti,clamp:$e,euclideanModulo:hh,mapLinear:$g,inverseLerp:jg,lerp:Uo,damp:Jg,pingpong:Qg,smoothstep:e0,smootherstep:t0,randInt:n0,randFloat:i0,randFloatSpread:s0,seededRandom:r0,degToRad:o0,radToDeg:a0,isPowerOfTwo:l0,ceilPowerOfTwo:c0,floorPowerOfTwo:u0,setQuaternionFromProperEuler:h0,normalize:gt,denormalize:Qn},Ve=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==m){let g=1-a,p=l*d+c*f+u*m+h*x,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let w=Math.sqrt(M),E=Math.atan2(w,p*S);g=Math.sin(g*E)/w,a=Math.sin(a*E)/w}let y=a*S;if(l=l*g+d*y,c=c*g+f*y,u=u*g+m*y,h=h*g+x*y,g===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-a*f,e[t+2]=c*m+u*f+a*d-l*h,e[t+3]=u*m-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lu.copy(this).projectOnVector(e),this.sub(lu)}reflect(e){return this.sub(lu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lu=new U,rf=new Mt,je=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],S=s[1],M=s[4],y=s[7],w=s[2],E=s[5],b=s[8];return r[0]=o*x+a*S+l*w,r[3]=o*g+a*M+l*E,r[6]=o*p+a*y+l*b,r[1]=c*x+u*S+h*w,r[4]=c*g+u*M+h*E,r[7]=c*p+u*y+h*b,r[2]=d*x+f*S+m*w,r[5]=d*g+f*M+m*E,r[8]=d*p+f*y+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(cu.makeScale(e,t)),this}rotate(e){return this.premultiply(cu.makeRotation(-e)),this}translate(e,t){return this.premultiply(cu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cu=new je;function dh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pp(){let i=Br("canvas");return i.style.display="block",i}var of={};function kr(i){i in of||(of[i]=!0,console.warn(i))}function Lp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var af=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lf=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d0(){let i={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?No:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nn]:{primaries:e,whitePoint:n,transfer:No,toXYZ:af,fromXYZ:lf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ot},outputColorSpaceConfig:{drawingBufferColorSpace:ot}},[ot]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:af,fromXYZ:lf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ot}}}),i}var nt=d0();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Br("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f0=0,zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uu(s[o].image)):r.push(uu(s[o]))}else r=uu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function uu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var p0=0,hu=new U,Kt=class i extends Vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=Dt,o=_n,a=Ln,l=ii,c=i.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=ti(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hu).x}get height(){return this.source.getSize(hu).y}get depth(){return this.source.getSize(hu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Qu;Kt.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(p+1)/2,E=(u+d)/4,b=(h+x)/4,P=(m+g)/4;return M>y&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=b/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=P/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=b/r,s=P/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(h-x)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends Vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Kt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends dl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oo=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Ua.subVectors(this.max,So),gr.subVectors(e.a,So),xr.subVectors(e.b,So),_r.subVectors(e.c,So),rs.subVectors(xr,gr),os.subVectors(_r,xr),As.subVectors(gr,_r);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-As.z,As.y,rs.z,0,-rs.x,os.z,0,-os.x,As.z,0,-As.x,-rs.y,rs.x,0,-os.y,os.x,0,-As.y,As.x,0];return!du(t,gr,xr,_r,Ua)||(t=[1,0,0,0,1,0,0,0,1],!du(t,gr,xr,_r,Ua))?!1:(Na.crossVectors(rs,os),t=[Na.x,Na.y,Na.z],du(t,gr,xr,_r,Ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new U,new U,new U,new U,new U,new U,new U,new U],$n=new U,Da=new sn,gr=new U,xr=new U,_r=new U,rs=new U,os=new U,As=new U,So=new U,Ua=new U,Na=new U,Es=new U;function du(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Es.fromArray(i,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=e.dot(Es),c=t.dot(Es),u=n.dot(Es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var m0=new sn,bo=new U,fu=new U,Mn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):m0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let t=bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(fu)),this.expandByPoint(bo.copy(e.center).sub(fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ui=new U,pu=new U,Fa=new U,as=new U,mu=new U,Oa=new U,gu=new U,Sn=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){pu.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),as.copy(this.origin).sub(pu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fa),a=as.dot(this.direction),l=-as.dot(Fa),c=as.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(pu).addScaledVector(Fa,d),f}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){mu.subVectors(t,e),Oa.subVectors(n,e),gu.crossVectors(mu,Oa);let o=this.direction.dot(gu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,e);let l=a*this.direction.dot(Oa.crossVectors(as,Oa));if(l<0)return null;let c=a*this.direction.dot(mu.cross(as));if(c<0||l+c>o)return null;let u=-a*as.dot(gu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,m,x,g)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/yr.setFromMatrixColumn(e,0).length(),r=1/yr.setFromMatrixColumn(e,1).length(),o=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g0,e,x0)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),ls.crossVectors(n,Cn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),ls.crossVectors(n,Cn)),ls.normalize(),Ba.crossVectors(Cn,ls),s[0]=ls.x,s[4]=Ba.x,s[8]=Cn.x,s[1]=ls.y,s[5]=Ba.y,s[9]=Cn.y,s[2]=ls.z,s[6]=Ba.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],S=n[3],M=n[7],y=n[11],w=n[15],E=s[0],b=s[4],P=s[8],_=s[12],v=s[1],L=s[5],N=s[9],z=s[13],O=s[2],G=s[6],W=s[10],X=s[14],F=s[3],C=s[7],V=s[11],Y=s[15];return r[0]=o*E+a*v+l*O+c*F,r[4]=o*b+a*L+l*G+c*C,r[8]=o*P+a*N+l*W+c*V,r[12]=o*_+a*z+l*X+c*Y,r[1]=u*E+h*v+d*O+f*F,r[5]=u*b+h*L+d*G+f*C,r[9]=u*P+h*N+d*W+f*V,r[13]=u*_+h*z+d*X+f*Y,r[2]=m*E+x*v+g*O+p*F,r[6]=m*b+x*L+g*G+p*C,r[10]=m*P+x*N+g*W+p*V,r[14]=m*_+x*z+g*X+p*Y,r[3]=S*E+M*v+y*O+w*F,r[7]=S*b+M*L+y*G+w*C,r[11]=S*P+M*N+y*W+w*V,r[15]=S*_+M*z+y*X+w*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],S=h*g*c-x*d*c+x*l*f-a*g*f-h*l*p+a*d*p,M=m*d*c-u*g*c-m*l*f+o*g*f+u*l*p-o*d*p,y=u*x*c-m*h*c+m*a*f-o*x*f-u*a*p+o*h*p,w=m*h*l-u*x*l-m*a*d+o*x*d+u*a*g-o*h*g,E=t*S+n*M+s*y+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/E;return e[0]=S*b,e[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*p-n*d*p)*b,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*b,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*b,e[4]=M*b,e[5]=(u*g*r-m*d*r+m*s*f-t*g*f-u*s*p+t*d*p)*b,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*b,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*b,e[8]=y*b,e[9]=(m*h*r-u*x*r-m*n*f+t*x*f+u*n*p-t*h*p)*b,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*p+t*a*p)*b,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*b,e[12]=w*b,e[13]=(u*x*s-m*h*s+m*n*d-t*x*d-u*n*g+t*h*g)*b,e[14]=(m*a*s-o*x*s-m*n*l+t*x*l+o*n*g-t*a*g)*b,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*b,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,S=l*c,M=l*u,y=l*h,w=n.x,E=n.y,b=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+y)*w,s[2]=(m-M)*w,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+p))*E,s[6]=(g+S)*E,s[7]=0,s[8]=(m+M)*b,s[9]=(g-S)*b,s[10]=(1-(d+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=yr.set(s[0],s[1],s[2]).length(),o=yr.set(s[4],s[5],s[6]).length(),a=yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);let c=1/r,u=1/o,h=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,t.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ei,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===ei)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Fo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ei,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===ei)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Fo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yr=new U,jn=new Fe,g0=new U(0,0,0),x0=new U(1,1,1),ls=new U,Ba=new U,Cn=new U,cf=new Fe,uf=new Mt,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uf.setFromEuler(this),this.setFromQuaternion(uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_0=0,hf=new U,vr=new Mt,Ni=new Fe,ka=new U,To=new U,y0=new U,v0=new Mt,df=new U(1,0,0),ff=new U(0,1,0),pf=new U(0,0,1),mf={type:"added"},M0={type:"removed"},Mr={type:"childadded",child:null},xu={type:"childremoved",child:null},lt=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new hn,n=new Mt,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new je}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(df,e)}rotateY(e){return this.rotateOnAxis(ff,e)}rotateZ(e){return this.rotateOnAxis(pf,e)}translateOnAxis(e,t){return hf.copy(e).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(df,e)}translateY(e){return this.translateOnAxis(ff,e)}translateZ(e){return this.translateOnAxis(pf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(To,ka,this.up):Ni.lookAt(ka,To,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Ni),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mf),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M0),xu.child=e,this.dispatchEvent(xu),xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mf),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,v0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};lt.DEFAULT_UP=new U(0,1,0);lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new U,Fi=new U,_u=new U,Oi=new U,Sr=new U,br=new U,gf=new U,yu=new U,vu=new U,Mu=new U,Su=new ht,bu=new ht,Tu=new ht,ki=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Fi.subVectors(n,t),_u.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Fi),l=Jn.dot(_u),c=Fi.dot(Fi),u=Fi.dot(_u),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Su.setScalar(0),bu.setScalar(0),Tu.setScalar(0),Su.fromBufferAttribute(e,t),bu.fromBufferAttribute(e,n),Tu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Su,r.x),o.addScaledVector(bu,r.y),o.addScaledVector(Tu,r.z),o}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Fi.subVectors(e,t),Jn.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),Jn.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Sr.subVectors(s,n),br.subVectors(r,n),yu.subVectors(e,n);let l=Sr.dot(yu),c=br.dot(yu);if(l<=0&&c<=0)return t.copy(n);vu.subVectors(e,s);let u=Sr.dot(vu),h=br.dot(vu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Sr,o);Mu.subVectors(e,r);let f=Sr.dot(Mu),m=br.dot(Mu);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(br,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return gf.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(gf,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Sr,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},za={h:0,s:0,l:0};function wu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=hh(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wu(o,r,e+1/3),this.g=wu(o,r,e),this.b=wu(o,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ot){let n=Dp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ot){return nt.workingToColorSpace(cn.copy(this),e),Math.round($e(cn.r*255,0,255))*65536+Math.round($e(cn.g*255,0,255))*256+Math.round($e(cn.b*255,0,255))}getHexString(e=ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=ot){nt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(za);let n=Uo(cs.h,za.h,t),s=Uo(cs.s,za.s,t),r=Uo(cs.l,za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ue;Ue.NAMES=Dp;var S0=0,dn=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Bn,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bn&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ll&&(n.blendSrc=this.blendSrc),this.blendDst!==cl&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qe=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new U,Va=new Ve,b0=0,dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ul,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ul&&(e.usage=this.usage),e}};var Bo=class extends dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ko=class extends dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},T0=0,On=new Fe,Au=new lt,Tr=new U,In=new sn,wo=new sn,Jt=new U,_t=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dh(e)?ko:Bo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Au.lookAt(e),Au.updateMatrix(),this.applyMatrix4(Au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(In.min,wo.min),In.expandByPoint(Jt),Jt.addVectors(In.max,wo.max),In.expandByPoint(Jt)):(In.expandByPoint(wo.min),In.expandByPoint(wo.max))}In.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Jt.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(e,c),Jt.add(Tr)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new U,l[P]=new U;let c=new U,u=new U,h=new U,d=new Ve,f=new Ve,m=new Ve,x=new U,g=new U;function p(P,_,v){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,v),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,v),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(L),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(L),a[P].add(x),a[_].add(x),a[v].add(x),l[P].add(g),l[_].add(g),l[v].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,_=S.length;P<_;++P){let v=S[P],L=v.start,N=v.count;for(let z=L,O=L+N;z<O;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new U,y=new U,w=new U,E=new U;function b(P){w.fromBufferAttribute(s,P),E.copy(w);let _=a[P];M.copy(_),M.sub(w.multiplyScalar(w.dot(_))).normalize(),y.crossVectors(E,_);let L=y.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,_=S.length;P<_;++P){let v=S[P],L=v.start,N=v.count;for(let z=L,O=L+N;z<O;z+=3)b(e.getX(z+0)),b(e.getX(z+1)),b(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new dt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xf=new Fe,Rs=new Sn,Ga=new Mn,_f=new U,Ha=new U,Wa=new U,Xa=new U,Eu=new U,qa=new U,yf=new U,Ya=new U,Oe=class extends lt{constructor(e=new _t,t=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Eu.fromBufferAttribute(h,e),o?qa.addScaledVector(Eu,u):qa.addScaledVector(Eu.sub(t),u))}t.add(qa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(Ga.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Ga,_f)===null||Rs.origin.distanceToSquared(_f)>(e.far-e.near)**2))&&(xf.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(xf),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],S=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,w=M;y<w;y+=3){let E=a.getX(y),b=a.getX(y+1),P=a.getX(y+2);s=Za(this,p,e,n,c,u,h,E,b,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let S=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=Za(this,o,e,n,c,u,h,S,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],S=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,w=M;y<w;y+=3){let E=y,b=y+1,P=y+2;s=Za(this,p,e,n,c,u,h,E,b,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let S=g,M=g+1,y=g+2;s=Za(this,o,e,n,c,u,h,S,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function w0(i,e,t,n,s,r,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===vn,a),l===null)return null;Ya.copy(a),Ya.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ya);return c<t.near||c>t.far?null:{distance:c,point:Ya.clone(),object:i}}function Za(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ha),i.getVertexPosition(l,Wa),i.getVertexPosition(c,Xa);let u=w0(i,e,t,n,Ha,Wa,Xa,yf);if(u){let h=new U;ki.getBarycoord(yf,Ha,Wa,Xa,h),s&&(u.uv=ki.getInterpolatedAttribute(s,a,l,c,h,new Ve)),r&&(u.uv1=ki.getInterpolatedAttribute(r,a,l,c,h,new Ve)),o&&(u.normal=ki.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};ki.getNormal(Ha,Wa,Xa,d.normal),u.face=d,u.barycoord=h}return u}var bn=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2));function m(x,g,p,S,M,y,w,E,b,P,_){let v=y/b,L=w/P,N=y/2,z=w/2,O=E/2,G=b+1,W=P+1,X=0,F=0,C=new U;for(let V=0;V<W;V++){let Y=V*L-z;for(let $=0;$<G;$++){let ee=$*v-N;C[x]=ee*S,C[g]=Y*M,C[p]=O,c.push(C.x,C.y,C.z),C[x]=0,C[g]=0,C[p]=E>0?1:-1,u.push(C.x,C.y,C.z),h.push($/b),h.push(1-V/P),X+=1}}for(let V=0;V<P;V++)for(let Y=0;Y<b;Y++){let $=d+Y+G*V,ee=d+Y+G*(V+1),ie=d+(Y+1)+G*(V+1),A=d+(Y+1)+G*V;l.push($,ee,A),l.push(ee,ie,A),F+=6}a.addGroup(f,F,_),f+=F,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=Zs(i[t]);for(let s in n)e[s]=n[s]}return e}function A0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Up={clone:Zs,merge:pn},E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=R0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zs(e.uniforms),this.uniformsGroups=A0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},zo=class extends lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},us=new U,vf=new Ve,Mf=new Ve,Ct=class extends zo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,vf,Mf),t.subVectors(Mf,vf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Do*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wr=-90,Ar=1,pl=class extends lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(wr,Ar,e,t);s.layers=this.layers,this.add(s);let r=new Ct(wr,Ar,e,t);r.layers=this.layers,this.add(r);let o=new Ct(wr,Ar,e,t);o.layers=this.layers,this.add(o);let a=new Ct(wr,Ar,e,t);a.layers=this.layers,this.add(a);let l=new Ct(wr,Ar,e,t);l.layers=this.layers,this.add(l);let c=new Ct(wr,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Vo=class extends Kt{constructor(e=[],t=Xs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bn(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Zi});r.uniforms.tEquirect.value=t;let o=new Oe(s,r),a=t.minFilter;return t.minFilter===_n&&(t.minFilter=Dt),new pl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},at=class extends lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},C0={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ns=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ni=class extends lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ul,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new U,ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fs=class extends dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Er,Ao=new U,Rr=new U,Cr=new U,Ir=new Ve,Eo=new Ve,Np=new Fe,Ka=new U,Ro=new U,$a=new U,Sf=new Ve,Ru=new Ve,bf=new Ve,Os=class extends lt{constructor(e=new fs){if(super(),this.isSprite=!0,this.type="Sprite",Er===void 0){Er=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fs(t,5);Er.setIndex([0,1,2,0,2,3]),Er.setAttribute("position",new ds(n,3,0,!1)),Er.setAttribute("uv",new ds(n,2,3,!1))}this.geometry=Er,this.material=e,this.center=new Ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),Np.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Cr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ja(Ka.set(-.5,-.5,0),Cr,o,Rr,s,r),ja(Ro.set(.5,-.5,0),Cr,o,Rr,s,r),ja($a.set(.5,.5,0),Cr,o,Rr,s,r),Sf.set(0,0),Ru.set(1,0),bf.set(1,1);let a=e.ray.intersectTriangle(Ka,Ro,$a,!1,Ao);if(a===null&&(ja(Ro.set(-.5,.5,0),Cr,o,Rr,s,r),Ru.set(0,1),a=e.ray.intersectTriangle(Ka,$a,Ro,!1,Ao),a===null))return;let l=e.ray.origin.distanceTo(Ao);l<e.near||l>e.far||t.push({distance:l,point:Ao.clone(),uv:ki.getInterpolation(Ao,Ka,Ro,$a,Sf,Ru,bf,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ja(i,e,t,n,s,r){Ir.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Eo.x=r*Ir.x-s*Ir.y,Eo.y=s*Ir.x+r*Ir.y):Eo.copy(Ir),i.copy(e),i.x+=Eo.x,i.y+=Eo.y,i.applyMatrix4(Np)}var Tf=new U,wf=new ht,Af=new ht,I0=new U,Ef=new Fe,Ja=new U,Cu=new Mn,Rf=new Fe,Iu=new Sn,Go=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ou,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingBox.expandByPoint(Ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingSphere.expandByPoint(Ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cu.copy(this.boundingSphere),Cu.applyMatrix4(s),e.ray.intersectsSphere(Cu)!==!1&&(Rf.copy(s).invert(),Iu.copy(e.ray).applyMatrix4(Rf),!(this.boundingBox!==null&&Iu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Iu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;wf.fromBufferAttribute(s.attributes.skinIndex,e),Af.fromBufferAttribute(s.attributes.skinWeight,e),Tf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Af.getComponent(r);if(o!==0){let a=wf.getComponent(r);Ef.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(I0.copy(Tf).applyMatrix4(Ef),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zn=class extends Kt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=tn,u=tn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cf=new Fe,P0=new Fe,Ho=class i{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:P0;Cf.multiplyMatrices(a,t[r]),Cf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zn(t,e,e,Ln,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Hr),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Vn=class extends dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new Fe,If=new Fe,Qa=[],Pf=new sn,L0=new Fe,Co=new Oe,Io=new Mn,rn=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,L0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Pf.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Io.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(n),e.ray.intersectsSphere(Io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),If.multiplyMatrices(n,Pr),Co.matrixWorld=If,Co.raycast(e,Qa);for(let o=0,a=Qa.length;o<a;o++){let l=Qa[o];l.instanceId=r,l.object=this,t.push(l)}Qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zn(new Float32Array(s*this.count),s,this.count,Jr,Wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pu=new U,D0=new U,U0=new je,di=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Pu.subVectors(n,t).cross(D0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||U0.getNormalMatrix(e),s=this.coplanarPoint(Pu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new Mn,N0=new Ve(.5,.5),el=new U,Wr=class{constructor(e=new di,t=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],S=r[12],M=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,f-u,p-m,w-S).normalize(),s[1].setComponents(c+o,f+u,p+m,w+S).normalize(),s[2].setComponents(c+a,f+h,p+x,w+M).normalize(),s[3].setComponents(c-a,f-h,p-x,w-M).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,p-g,w-y).normalize();else if(s[4].setComponents(c-l,f-d,p-g,w-y).normalize(),t===ei)s[5].setComponents(c+l,f+d,p+g,w+y).normalize();else if(t===Fo)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=N0.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(el.x=s.normal.x>0?e.max.x:e.min.x,el.y=s.normal.y>0?e.max.y:e.min.y,el.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ps=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new U,xl=new U,Lf=new Fe,Po=new Sn,tl=new Mn,Lu=new U,Df=new U,Gi=class extends lt{constructor(e=new _t,t=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)gl.fromBufferAttribute(t,s-1),xl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=gl.distanceTo(xl);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;Lf.copy(s).invert(),Po.copy(e.ray).applyMatrix4(Lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=u.getX(x),S=u.getX(x+1),M=nl(this,e,Po,l,p,S,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(f),p=nl(this,e,Po,l,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=nl(this,e,Po,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=nl(this,e,Po,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(gl.fromBufferAttribute(a,s),xl.fromBufferAttribute(a,r),t.distanceSqToSegment(gl,xl,Lu,Df)>n)return;Lu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lu);if(!(c<e.near||c>e.far))return{distance:c,point:Df.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Uf=new U,Nf=new U,Wo=class extends Gi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Uf.fromBufferAttribute(t,s),Nf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uf.distanceTo(Nf);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xo=class extends Gi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xr=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ff=new Fe,Gu=new Sn,il=new Mn,sl=new U,Bs=class extends lt{constructor(e=new _t,t=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,e.ray.intersectsSphere(il)===!1)return;Ff.copy(s).invert(),Gu.copy(e.ray).applyMatrix4(Ff);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);sl.fromBufferAttribute(h,g),Of(sl,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,x=f;m<x;m++)sl.fromBufferAttribute(h,m),Of(sl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Of(i,e,t,n,s,r,o){let a=Gu.distanceSqToPoint(i);if(a<t){let l=new U;Gu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Nt=class extends Kt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qo=class extends Kt{constructor(e,t,n=ms,s,r,o,a=tn,l=tn,c,u=Or,h=1){if(u!==Or&&u!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yo=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Gn=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],g=n/2,p=0;S(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function S(){let y=new U,w=new U,E=0,b=(t-e)/n;for(let P=0;P<=r;P++){let _=[],v=P/r,L=v*(t-e)+e;for(let N=0;N<=s;N++){let z=N/s,O=z*l+a,G=Math.sin(O),W=Math.cos(O);w.x=L*G,w.y=-v*n+g,w.z=L*W,h.push(w.x,w.y,w.z),y.set(G,b,W).normalize(),d.push(y.x,y.y,y.z),f.push(z,1-v),_.push(m++)}x.push(_)}for(let P=0;P<s;P++)for(let _=0;_<r;_++){let v=x[_][P],L=x[_+1][P],N=x[_+1][P+1],z=x[_][P+1];(e>0||_!==0)&&(u.push(v,L,z),E+=3),(t>0||_!==r-1)&&(u.push(L,N,z),E+=3)}c.addGroup(p,E,0),p+=E}function M(y){let w=m,E=new Ve,b=new U,P=0,_=y===!0?e:t,v=y===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),m++;let L=m;for(let N=0;N<=s;N++){let O=N/s*l+a,G=Math.cos(O),W=Math.sin(O);b.x=_*W,b.y=g*v,b.z=_*G,h.push(b.x,b.y,b.z),d.push(0,v,0),E.x=G*.5+.5,E.y=W*.5*v+.5,f.push(E.x,E.y),m++}for(let N=0;N<s;N++){let z=w+N,O=L+N;y===!0?u.push(O,O+1,z):u.push(O+1,O,z),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _l=class i extends _t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let M=new U,y=new U,w=new U;for(let E=0;E<t.length;E+=3)f(t[E+0],M),f(t[E+1],y),f(t[E+2],w),l(M,y,w,S)}function l(S,M,y,w){let E=w+1,b=[];for(let P=0;P<=E;P++){b[P]=[];let _=S.clone().lerp(y,P/E),v=M.clone().lerp(y,P/E),L=E-P;for(let N=0;N<=L;N++)N===0&&P===E?b[P][N]=_:b[P][N]=_.clone().lerp(v,N/L)}for(let P=0;P<E;P++)for(let _=0;_<2*(E-P)-1;_++){let v=Math.floor(_/2);_%2===0?(d(b[P][v+1]),d(b[P+1][v]),d(b[P][v])):(d(b[P][v+1]),d(b[P+1][v+1]),d(b[P+1][v]))}}function c(S){let M=new U;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(S),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let S=new U;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let y=g(S)/2/Math.PI+.5,w=p(S)/Math.PI+.5;o.push(y,1-w)}m(),h()}function h(){for(let S=0;S<o.length;S+=6){let M=o[S+0],y=o[S+2],w=o[S+4],E=Math.max(M,y,w),b=Math.min(M,y,w);E>.9&&b<.1&&(M<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),w<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,M){let y=S*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){let S=new U,M=new U,y=new U,w=new U,E=new Ve,b=new Ve,P=new Ve;for(let _=0,v=0;_<r.length;_+=9,v+=6){S.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),E.set(o[v+0],o[v+1]),b.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),w.copy(S).add(M).add(y).divideScalar(3);let L=g(w);x(E,v+0,S,L),x(b,v+2,M,L),x(P,v+4,y,L)}}function x(S,M,y,w){w<0&&S.x===1&&(o[M]=S.x-1),y.x===0&&y.z===0&&(o[M]=w/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Zo=class i extends _l{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var St=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let S=p*d-o;for(let M=0;M<c;M++){let y=M*h-r;m.push(y,-S,0),x.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let M=S+c*p,y=S+c*(p+1),w=S+1+c*(p+1),E=S+1+c*p;f.push(M,y,E),f.push(y,w,E)}this.setIndex(f),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ko=class i extends _t{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new U,m=new Ve;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let S=p+g,M=S,y=S+n+1,w=S+n+2,E=S+1;a.push(M,y,E),a.push(y,w,E)}}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Hn=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new U,d=new U,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let S=[],M=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let E=w/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+M*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(E+y,1-M),S.push(c++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let M=u[p][S+1],y=u[p][S],w=u[p+1][S],E=u[p+1][S+1];(p!==0||o>0)&&f.push(M,y,E),(p!==n-1||l<Math.PI)&&f.push(y,w,E)}this.setIndex(f),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ks=class i extends _t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new U,h=new U,d=new U;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,S=(s+1)*f+m;o.push(x,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Qt=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends Qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var mi=class extends dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yl=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function F0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function O0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Fp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Hi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends Hi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ku:r=e,a=2*t-n;break;case zu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ku:o=e,l=2*n-t;break;case zu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,S=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+S*o[c+w]+M*o[l+w]+y*o[h+w];return r}},Sl=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},bl=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rl(t,this.TimeBufferType),this.values=rl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rl(e.times,Array),values:rl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case al:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return al}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&F0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===al,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Ds;var Wi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Ls;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};$o.prototype.ValueTypeName="color";var gi=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};gi.prototype.ValueTypeName="number";var Tl=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Mt.slerpFlat(r,0,o,c-a,o,c,l);return r}},xi=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Ls;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};_i.prototype.ValueTypeName="vector";var jo=class{constructor(e="",t=-1,n=[],s=vp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(k0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Tn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=O0(l);l=Bf(l,1,u),c=Bf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new gi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,m,x){if(f.length!==0){let g=[],p=[];Fp(f,g,p,m),g.length!==0&&x.push(new h(d,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let S=0;S!==d[m].morphTargets.length;++S){let M=d[m];g.push(M.time),p.push(M.morphTarget===x?1:0)}s.push(new gi(".morphTargetInfluence["+x+"]",g,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(_i,f+".position",d,"pos",s),n(xi,f+".quaternion",d,"rot",s),n(_i,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function B0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gi;case"vector":case"vector2":case"vector3":case"vector4":return _i;case"color":return $o;case"quaternion":return xi;case"bool":case"boolean":return Wi;case"string":return Xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function k0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=B0(i.type);if(i.times===void 0){let t=[],n=[];Fp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},wl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Op=new wl,yi=class{constructor(e){this.manager=e!==void 0?e:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi={},Hu=class extends Error{constructor(e,t){super(e),this.response=t}},qr=class extends yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=pi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:s});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Bi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){S();function S(){h.read().then(({done:M,value:y})=>{if(M)p.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let E=0,b=u.length;E<b;E++){let P=u[E];P.onProgress&&P.onProgress(w)}p.enqueue(y),S()}},M=>{p.error(M)})}}});return new Response(g)}else throw new Hu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{pi.add(`file:${e}`,c);let u=Bi[e];delete Bi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Bi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Bi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=new WeakMap,Al=class extends yi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Lr.get(o);h===void 0&&(h=[],Lr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Br("img");function l(){u(),t&&t(this);let h=Lr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Lr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),pi.remove(`image:${e}`);let d=Lr.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}Lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var qi=class extends yi{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,o=new Al(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},zs=class extends lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vs=class extends zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Du=new Fe,kf=new U,zf=new U,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kf.setFromMatrixPosition(e.matrixWorld),t.position.copy(kf),zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zf),t.updateMatrixWorld(),Du.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wu=class extends Jo{constructor(){super(new Ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Us*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Gs=class extends zs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vf=new Fe,Lo=new U,Uu=new U,Xu=class extends Jo{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ve(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Lo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lo),Uu.copy(n.position),Uu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uu),n.updateMatrixWorld(),s.makeTranslation(-Lo.x,-Lo.y,-Lo.z),Vf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vf,n.coordinateSystem,n.reversedDepth)}},vi=class extends zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hs=class extends zo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qu=class extends Jo{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mi=class extends zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Yi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ws=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Nu=new WeakMap,Qo=class extends yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=pi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Nu.has(o)===!0)s&&s(Nu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return pi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Nu.set(l,c),pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var El=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ph="\\[\\]\\.:\\/",z0=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",V0="[^"+ph.replace("\\.","")+"]",G0=/((?:WC+[\/:])*)/.source.replace("WC",mh),H0=/(WCOD+)?/.source.replace("WCOD",V0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),X0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),q0=new RegExp("^"+G0+H0+W0+X0+"$"),Y0=["material","materials","bones","map"],Yu=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(e){let t=q0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Yu;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B1=new Float32Array(1);var Gf=new Fe,Pn=class{constructor(e,t,n=0,s=1/0){this.ray=new Sn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gf),this}intersectObject(e,t=!0,n=[]){return Zu(e,this,n,t),n.sort(Hf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zu(e[s],this,n,t);return n.sort(Hf),n}};function Hf(i,e){return i.distance-e.distance}function Zu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Zu(r[o],e,t,!0)}}var Wf=new U,ol=new U,Dr=new U,Ur=new U,Fu=new U,Z0=new U,K0=new U,ea=class{constructor(e=new U,t=new U){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Wf.subVectors(e,this.start),ol.subVectors(this.end,this.start);let n=ol.dot(ol),r=ol.dot(Wf)/n;return t&&(r=$e(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Z0,n=K0){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,u=e.end;Dr.subVectors(c,a),Ur.subVectors(u,l),Fu.subVectors(a,l);let h=Dr.dot(Dr),d=Ur.dot(Ur),f=Ur.dot(Fu);if(h<=s&&d<=s)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(h<=s)r=0,o=f/d,o=$e(o,0,1);else{let m=Dr.dot(Fu);if(d<=s)o=0,r=$e(-m/h,0,1);else{let x=Dr.dot(Ur),g=h*d-x*x;g!==0?r=$e((x*f-m*d)/g,0,1):r=0,o=(x*r+f)/d,o<0?(o=0,r=$e(-m/h,0,1)):o>1&&(o=1,r=$e((x-m)/h,0,1))}}return t.copy(a).add(Dr.multiplyScalar(r)),n.copy(l).add(Ur.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function gh(i,e,t,n){let s=$0(n);switch(t){case rh:return i*e;case Jr:return i*e/s.components*s.byteLength;case Wl:return i*e/s.components*s.byteLength;case ah:return i*e*2/s.components*s.byteLength;case Xl:return i*e*2/s.components*s.byteLength;case oh:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case ql:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:case $l:return Math.max(i,16)*Math.max(e,8)/4;case Yl:case Kl:return Math.max(i,8)*Math.max(e,8)/2;case jl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pc:case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $0(i){switch(i){case ii:case th:return{byteLength:1,components:1};case Zr:case nh:case Kr:return{byteLength:2,components:1};case Gl:case Hl:return{byteLength:2,components:4};case ms:case Vl:case Wn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function am(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function J0(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ex=`#ifdef USE_ALPHAHASH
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
#endif`,tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rx=`#ifdef USE_AOMAP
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
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ax=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dx=`#ifdef USE_IRIDESCENCE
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
#endif`,fx=`#ifdef USE_BUMPMAP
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sx=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,bx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Px=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zx=`#ifdef USE_GRADIENTMAP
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
}`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wx=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Xx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$x=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,jx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l_=`#if defined( USE_POINTS_UV )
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
#endif`,c_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`#ifdef USE_MORPHTARGETS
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
#endif`,m_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,x_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M_=`#ifdef USE_NORMALMAP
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
#endif`,S_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,R_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,O_=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,B_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,G_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q_=`uniform sampler2D t2D;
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`#include <common>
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
}`,ry=`#if DEPTH_PACKING == 3200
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
}`,oy=`#define DISTANCE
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
}`,ay=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`uniform float scale;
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
}`,hy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#define LAMBERT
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
}`,my=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,gy=`#define MATCAP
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
}`,xy=`#define MATCAP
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
}`,_y=`#define NORMAL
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
}`,yy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vy=`#define PHONG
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
}`,My=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sy=`#define STANDARD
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
}`,by=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Ty=`#define TOON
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
}`,wy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ay=`uniform float size;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Cy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Iy=`uniform float rotation;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Q0,alphahash_pars_fragment:ex,alphamap_fragment:tx,alphamap_pars_fragment:nx,alphatest_fragment:ix,alphatest_pars_fragment:sx,aomap_fragment:rx,aomap_pars_fragment:ox,batching_pars_vertex:ax,batching_vertex:lx,begin_vertex:cx,beginnormal_vertex:ux,bsdfs:hx,iridescence_fragment:dx,bumpmap_pars_fragment:fx,clipping_planes_fragment:px,clipping_planes_pars_fragment:mx,clipping_planes_pars_vertex:gx,clipping_planes_vertex:xx,color_fragment:_x,color_pars_fragment:yx,color_pars_vertex:vx,color_vertex:Mx,common:Sx,cube_uv_reflection_fragment:bx,defaultnormal_vertex:Tx,displacementmap_pars_vertex:wx,displacementmap_vertex:Ax,emissivemap_fragment:Ex,emissivemap_pars_fragment:Rx,colorspace_fragment:Cx,colorspace_pars_fragment:Ix,envmap_fragment:Px,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Dx,envmap_pars_vertex:Ux,envmap_physical_pars_fragment:Xx,envmap_vertex:Nx,fog_vertex:Fx,fog_pars_vertex:Ox,fog_fragment:Bx,fog_pars_fragment:kx,gradientmap_pars_fragment:zx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Gx,lights_lambert_pars_fragment:Hx,lights_pars_begin:Wx,lights_toon_fragment:qx,lights_toon_pars_fragment:Yx,lights_phong_fragment:Zx,lights_phong_pars_fragment:Kx,lights_physical_fragment:$x,lights_physical_pars_fragment:jx,lights_fragment_begin:Jx,lights_fragment_maps:Qx,lights_fragment_end:e_,logdepthbuf_fragment:t_,logdepthbuf_pars_fragment:n_,logdepthbuf_pars_vertex:i_,logdepthbuf_vertex:s_,map_fragment:r_,map_pars_fragment:o_,map_particle_fragment:a_,map_particle_pars_fragment:l_,metalnessmap_fragment:c_,metalnessmap_pars_fragment:u_,morphinstance_vertex:h_,morphcolor_vertex:d_,morphnormal_vertex:f_,morphtarget_pars_vertex:p_,morphtarget_vertex:m_,normal_fragment_begin:g_,normal_fragment_maps:x_,normal_pars_fragment:__,normal_pars_vertex:y_,normal_vertex:v_,normalmap_pars_fragment:M_,clearcoat_normal_fragment_begin:S_,clearcoat_normal_fragment_maps:b_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:w_,opaque_fragment:A_,packing:E_,premultiplied_alpha_fragment:R_,project_vertex:C_,dithering_fragment:I_,dithering_pars_fragment:P_,roughnessmap_fragment:L_,roughnessmap_pars_fragment:D_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:N_,shadowmap_vertex:F_,shadowmask_pars_fragment:O_,skinbase_vertex:B_,skinning_pars_vertex:k_,skinning_vertex:z_,skinnormal_vertex:V_,specularmap_fragment:G_,specularmap_pars_fragment:H_,tonemapping_fragment:W_,tonemapping_pars_fragment:X_,transmission_fragment:q_,transmission_pars_fragment:Y_,uv_pars_fragment:Z_,uv_pars_vertex:K_,uv_vertex:$_,worldpos_vertex:j_,background_vert:J_,background_frag:Q_,backgroundCube_vert:ey,backgroundCube_frag:ty,cube_vert:ny,cube_frag:iy,depth_vert:sy,depth_frag:ry,distanceRGBA_vert:oy,distanceRGBA_frag:ay,equirect_vert:ly,equirect_frag:cy,linedashed_vert:uy,linedashed_frag:hy,meshbasic_vert:dy,meshbasic_frag:fy,meshlambert_vert:py,meshlambert_frag:my,meshmatcap_vert:gy,meshmatcap_frag:xy,meshnormal_vert:_y,meshnormal_frag:yy,meshphong_vert:vy,meshphong_frag:My,meshphysical_vert:Sy,meshphysical_frag:by,meshtoon_vert:Ty,meshtoon_frag:wy,points_vert:Ay,points_frag:Ey,shadow_vert:Ry,shadow_frag:Cy,sprite_vert:Iy,sprite_frag:Py},Me={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},bi={basic:{uniforms:pn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:pn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:pn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:pn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:pn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:pn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:pn([Me.points,Me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:pn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:pn([Me.common,Me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:pn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:pn([Me.sprite,Me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:pn([Me.common,Me.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:pn([Me.lights,Me.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};bi.physical={uniforms:pn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Sc={r:0,b:0,g:0},Ks=new hn,Ly=new Fe;function Dy(i,e,t,n,s,r,o){let a=new Ue(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function x(M){let y=!1,w=m(M);w===null?p(a,l):w&&w.isColor&&(p(w,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,y){let w=m(y);w&&(w.isCubeTexture||w.mapping===ta)?(u===void 0&&(u=new Oe(new bn(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Zs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,b,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ks.copy(y.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(Ks)),u.material.toneMapped=nt.getTransfer(w.colorSpace)!==xt,(h!==w||d!==w.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Oe(new St(2,2),new Bt({name:"BackgroundMaterial",uniforms:Zs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=nt.getTransfer(w.colorSpace)!==xt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(Sc,fh(i)),n.buffers.color.setClear(Sc.r,Sc.g,Sc.b,y,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:g,dispose:S}}function Uy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,L,N,z,O){let G=!1,W=h(z,N,L);r!==W&&(r=W,c(r.object)),G=f(v,z,N,O),G&&m(v,z,N,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(v,L,N,z),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,L,N){let z=N.wireframe===!0,O=n[v.id];O===void 0&&(O={},n[v.id]=O);let G=O[L.id];G===void 0&&(G={},O[L.id]=G);let W=G[z];return W===void 0&&(W=d(l()),G[z]=W),W}function d(v){let L=[],N=[],z=[];for(let O=0;O<t;O++)L[O]=0,N[O]=0,z[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:z,object:v,attributes:{},index:null}}function f(v,L,N,z){let O=r.attributes,G=L.attributes,W=0,X=N.getAttributes();for(let F in X)if(X[F].location>=0){let V=O[F],Y=G[F];if(Y===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor)),V===void 0||V.attribute!==Y||Y&&V.data!==Y.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function m(v,L,N,z){let O={},G=L.attributes,W=0,X=N.getAttributes();for(let F in X)if(X[F].location>=0){let V=G[F];V===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(V=v.instanceColor));let Y={};Y.attribute=V,V&&V.data&&(Y.data=V.data),O[F]=Y,W++}r.attributes=O,r.attributesNum=W,r.index=z}function x(){let v=r.newAttributes;for(let L=0,N=v.length;L<N;L++)v[L]=0}function g(v){p(v,0)}function p(v,L){let N=r.newAttributes,z=r.enabledAttributes,O=r.attributeDivisors;N[v]=1,z[v]===0&&(i.enableVertexAttribArray(v),z[v]=1),O[v]!==L&&(i.vertexAttribDivisor(v,L),O[v]=L)}function S(){let v=r.newAttributes,L=r.enabledAttributes;for(let N=0,z=L.length;N<z;N++)L[N]!==v[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function M(v,L,N,z,O,G,W){W===!0?i.vertexAttribIPointer(v,L,N,O,G):i.vertexAttribPointer(v,L,N,z,O,G)}function y(v,L,N,z){x();let O=z.attributes,G=N.getAttributes(),W=L.defaultAttributeValues;for(let X in G){let F=G[X];if(F.location>=0){let C=O[X];if(C===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(C=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(C=v.instanceColor)),C!==void 0){let V=C.normalized,Y=C.itemSize,$=e.get(C);if($===void 0)continue;let ee=$.buffer,ie=$.type,A=$.bytesPerElement,k=ie===i.INT||ie===i.UNSIGNED_INT||C.gpuType===Vl;if(C.isInterleavedBufferAttribute){let K=C.data,se=K.stride,oe=C.offset;if(K.isInstancedInterleavedBuffer){for(let de=0;de<F.locationSize;de++)p(F.location+de,K.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let de=0;de<F.locationSize;de++)g(F.location+de);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let de=0;de<F.locationSize;de++)M(F.location+de,Y/F.locationSize,ie,V,se*A,(oe+Y/F.locationSize*de)*A,k)}else{if(C.isInstancedBufferAttribute){for(let K=0;K<F.locationSize;K++)p(F.location+K,C.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let K=0;K<F.locationSize;K++)g(F.location+K);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let K=0;K<F.locationSize;K++)M(F.location+K,Y/F.locationSize,ie,V,Y*A,Y/F.locationSize*K*A,k)}}else if(W!==void 0){let V=W[X];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(F.location,V);break;case 3:i.vertexAttrib3fv(F.location,V);break;case 4:i.vertexAttrib4fv(F.location,V);break;default:i.vertexAttrib1fv(F.location,V)}}}}S()}function w(){P();for(let v in n){let L=n[v];for(let N in L){let z=L[N];for(let O in z)u(z[O].object),delete z[O];delete L[N]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let L=n[v.id];for(let N in L){let z=L[N];for(let O in z)u(z[O].object),delete z[O];delete L[N]}delete n[v.id]}function b(v){for(let L in n){let N=n[L];if(N[v.id]===void 0)continue;let z=N[v.id];for(let O in z)u(z[O].object),delete z[O];delete N[v.id]}}function P(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function Ny(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Fy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Ln&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let P=b===Kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==ii&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Wn&&!P)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:w,maxSamples:E}}function Oy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new di,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let S=r?0:n,M=S*4,y=p.clippingState||null;l.value=y,y=u(m,d,M,f);for(let w=0;w!==M;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==x;++M,y+=4)o.copy(h[M]).applyMatrix4(S,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function By(i){let e=new WeakMap;function t(o,a){return a===Bl?o.mapping=Xs:a===kl&&(o.mapping=qs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bl||a===kl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ml(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var to=4,Bp=[.125,.215,.35,.446,.526,.582],Js=20,xh=new Hs,kp=new Ue,_h=null,yh=0,vh=0,Mh=!1,js=(1+Math.sqrt(5))/2,eo=1/js,zp=[new U(-js,eo,0),new U(js,eo,0),new U(-eo,0,js),new U(eo,0,js),new U(0,js,-eo),new U(0,js,eo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ky=new U,gs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ky}=r;_h=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_h,yh,vh),this._renderer.xr.enabled=Mh,e.scissorTest=!1,bc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_h=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:Kr,format:Ln,colorSpace:nn,depthBuffer:!1},s=Vp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zy(r)),this._blurMaterial=Vy(r,e,t)}return s}_compileMaterial(e){let t=new Oe(this._lodPlanes[0],e);this._renderer.compile(t,xh)}_sceneToCubeUV(e,t,n,s,r){let l=new Ct(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(kp),h.toneMapping=Ki,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new qe({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),g=new Oe(new bn,x),p=!1,S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,p=!0):(x.color.copy(kp),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let w=this._cubeSize;bc(s,y*w,M>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Xs||e.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;bc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,xh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zp[(s-r-1)%zp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Oe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Js-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):Js;g>Js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Js}`);let p=[],S=0;for(let b=0;b<Js;++b){let P=b/x,_=Math.exp(-P*P/2);p.push(_),b===0?S+=_:b<g&&(S+=2*_)}for(let b=0;b<p.length;b++)p[b]=p[b]/S;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let y=this._sizeLods[s],w=3*y*(s>M-to?s-M+to:0),E=4*(this._cubeSize-y);bc(t,w,E,3*y,2*y),l.setRenderTarget(t),l.render(h,xh)}};function zy(i){let e=[],t=[],n=[],s=i,r=i-to+1+Bp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-to?l=Bp[o-i+to-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,S=new Float32Array(x*m*f),M=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let E=0;E<f;E++){let b=E%3*2/3-1,P=E>2?0:-1,_=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];S.set(_,x*m*E),M.set(d,g*m*E);let v=[E,E,E,E,E,E];y.set(v,p*m*E)}let w=new _t;w.setAttribute("position",new dt(S,x)),w.setAttribute("uv",new dt(M,g)),w.setAttribute("faceIndex",new dt(y,p)),e.push(w),s>to&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vp(i,e,t){let n=new kn(i,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Vy(i,e,t){let n=new Float32Array(Js),s=new U(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Gp(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Hp(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function Gy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Bl||l===kl,u=l===Xs||l===qs;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new gs(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new gs(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Hy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&kr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wy(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let M=0,y=S.length;M<y;M+=3){let w=S[M+0],E=S[M+1],b=S[M+2];d.push(w,E,E,b,b,w)}}else if(m!==void 0){let S=m.array;x=m.version;for(let M=0,y=S.length/3-1;M<y;M+=3){let w=M+0,E=M+1,b=M+2;d.push(w,E,E,b,b,w)}}else return;let g=new(dh(d)?ko:Bo)(d,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Xy(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let S=0;S<m;S++)p+=f[S]*x[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function qy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Yy(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let _=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*w*4*h),b=new Oo(E,y,w,h);b.type=Wn,b.needsUpdate=!0;let P=M*4;for(let v=0;v<h;v++){let L=g[v],N=p[v],z=S[v],O=y*w*4*v;for(let G=0;G<L.count;G++){let W=G*P;f===!0&&(s.fromBufferAttribute(L,G),E[O+W+0]=s.x,E[O+W+1]=s.y,E[O+W+2]=s.z,E[O+W+3]=0),m===!0&&(s.fromBufferAttribute(N,G),E[O+W+4]=s.x,E[O+W+5]=s.y,E[O+W+6]=s.z,E[O+W+7]=0),x===!0&&(s.fromBufferAttribute(z,G),E[O+W+8]=s.x,E[O+W+9]=s.y,E[O+W+10]=s.z,E[O+W+11]=z.itemSize===4?s.w:1)}}d={count:h,texture:b,size:new Ve(y,w)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var lm=new Kt,Wp=new qo(1,1),cm=new Oo,um=new fl,hm=new Vo,Xp=[],qp=[],Yp=new Float32Array(16),Zp=new Float32Array(9),Kp=new Float32Array(4);function io(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xp[s];if(r===void 0&&(r=new Float32Array(s),Xp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ac(i,e){let t=qp[e];t===void 0&&(t=new Int32Array(e),qp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ky(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Qy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;Kp.set(n),i.uniformMatrix2fv(this.addr,!1,Kp),jt(t,n)}}function ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;Zp.set(n),i.uniformMatrix3fv(this.addr,!1,Zp),jt(t,n)}}function tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;Yp.set(n),i.uniformMatrix4fv(this.addr,!1,Yp),jt(t,n)}}function nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function uv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wp.compareFunction=ch,r=Wp):r=lm,t.setTexture2D(e||r,s)}function hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||um,s)}function dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||hm,s)}function fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cm,s)}function pv(i){switch(i){case 5126:return Ky;case 35664:return $y;case 35665:return jy;case 35666:return Jy;case 35674:return Qy;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return ov;case 36294:return av;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}function mv(i,e){i.uniform1fv(this.addr,e)}function gv(i,e){let t=io(e,this.size,2);i.uniform2fv(this.addr,t)}function xv(i,e){let t=io(e,this.size,3);i.uniform3fv(this.addr,t)}function _v(i,e){let t=io(e,this.size,4);i.uniform4fv(this.addr,t)}function yv(i,e){let t=io(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vv(i,e){let t=io(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mv(i,e){let t=io(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sv(i,e){i.uniform1iv(this.addr,e)}function bv(i,e){i.uniform2iv(this.addr,e)}function Tv(i,e){i.uniform3iv(this.addr,e)}function wv(i,e){i.uniform4iv(this.addr,e)}function Av(i,e){i.uniform1uiv(this.addr,e)}function Ev(i,e){i.uniform2uiv(this.addr,e)}function Rv(i,e){i.uniform3uiv(this.addr,e)}function Cv(i,e){i.uniform4uiv(this.addr,e)}function Iv(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||lm,r[o])}function Pv(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||um,r[o])}function Lv(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||hm,r[o])}function Dv(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||cm,r[o])}function Uv(i){switch(i){case 5126:return mv;case 35664:return gv;case 35665:return xv;case 35666:return _v;case 35674:return yv;case 35675:return vv;case 35676:return Mv;case 5124:case 35670:return Sv;case 35667:case 35671:return bv;case 35668:case 35672:return Tv;case 35669:case 35673:return wv;case 5125:return Av;case 36294:return Ev;case 36295:return Rv;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}var bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pv(t.type)}},Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uv(t.type)}},wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function $p(i,e){i.seq.push(e),i.map[e.id]=e}function Nv(i,e,t){let n=i.name,s=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),o=Sh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$p(t,c===void 0?new bh(a,i,e):new Th(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new wh(a),$p(t,h)),t=h}}}var no=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Nv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function jp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Fv=37297,Ov=0;function Bv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Jp=new je;function kv(i){nt._getMatrix(Jp,nt.workingColorSpace,i);let e=`mat3( ${Jp.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case No:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Bv(i.getShaderSource(e),a)}else return r}function zv(i,e){let t=kv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vv(i,e){let t;switch(e){case fp:t="Linear";break;case pp:t="Reinhard";break;case mp:t="Cineon";break;case Ol:t="ACESFilmic";break;case xp:t="AgX";break;case _p:t="Neutral";break;case gp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new U;function Gv(){nt.getLuminanceCoefficients(Tc);let i=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function Wv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function aa(i){return i!==""}function em(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(qv,Zv)}var Yv=new Map;function Zv(i,e){let t=Ze[e];if(t===void 0){let n=Yv.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ah(t)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nm(i){return i.replace(Kv,$v)}function $v(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function im(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function jv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$u?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function Jv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===qs&&(e="ENVMAP_MODE_REFRACTION"),e}function eM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fl:e="ENVMAP_BLENDING_MULTIPLY";break;case hp:e="ENVMAP_BLENDING_MIX";break;case dp:e="ENVMAP_BLENDING_ADD";break}return e}function tM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function nM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=jv(t),c=Jv(t),u=Qv(t),h=eM(t),d=tM(t),f=Hv(t),m=Wv(r),x=s.createProgram(),g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(aa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(aa).join(`
`),p.length>0&&(p+=`
`)):(g=[im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),p=[im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,zv("linearToOutputTexel",t.outputColorSpace),Gv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),o=Ah(o),o=em(o,t),o=tm(o,t),a=Ah(a),a=em(a,t),a=tm(a,t),o=nm(o),a=nm(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+g+o,y=S+p+a,w=jp(s,s.VERTEX_SHADER,M),E=jp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,w),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(L){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(E)||"",G=N.trim(),W=z.trim(),X=O.trim(),F=!0,C=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,E);else{let V=Qp(s,w,"vertex"),Y=Qp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+V+`
`+Y)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(W===""||X==="")&&(C=!1);C&&(L.diagnostics={runnable:F,programLog:G,vertexShader:{log:W,prefix:g},fragmentShader:{log:X,prefix:p}})}s.deleteShader(w),s.deleteShader(E),P=new no(s,x),_=Xv(s,x)}let P;this.getUniforms=function(){return P===void 0&&b(this),P};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Fv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ov++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var iM=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rh(e),t.set(e,n)),n}},Rh=class{constructor(e){this.id=iM++,this.code=e,this.usedTimes=0}};function sM(i,e,t,n,s,r,o){let a=new Vr,l=new Eh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,v,L,N,z){let O=N.fog,G=z.geometry,W=_.isMeshStandardMaterial?N.environment:null,X=(_.isMeshStandardMaterial?t:e).get(_.envMap||W),F=X&&X.mapping===ta?X.image.height:null,C=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let V=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Y=V!==void 0?V.length:0,$=0;G.morphAttributes.position!==void 0&&($=1),G.morphAttributes.normal!==void 0&&($=2),G.morphAttributes.color!==void 0&&($=3);let ee,ie,A,k;if(C){let pt=bi[C];ee=pt.vertexShader,ie=pt.fragmentShader}else ee=_.vertexShader,ie=_.fragmentShader,l.update(_),A=l.getVertexShaderID(_),k=l.getFragmentShaderID(_);let K=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),oe=z.isInstancedMesh===!0,de=z.isBatchedMesh===!0,ne=!!_.map,Te=!!_.matcap,I=!!X,ve=!!_.aoMap,ge=!!_.lightMap,fe=!!_.bumpMap,me=!!_.normalMap,rt=!!_.displacementMap,Ae=!!_.emissiveMap,We=!!_.metalnessMap,ft=!!_.roughnessMap,Qe=_.anisotropy>0,D=_.clearcoat>0,T=_.dispersion>0,Z=_.iridescence>0,te=_.sheen>0,ae=_.transmission>0,Q=Qe&&!!_.anisotropyMap,De=D&&!!_.clearcoatMap,pe=D&&!!_.clearcoatNormalMap,Ie=D&&!!_.clearcoatRoughnessMap,Le=Z&&!!_.iridescenceMap,ue=Z&&!!_.iridescenceThicknessMap,we=te&&!!_.sheenColorMap,He=te&&!!_.sheenRoughnessMap,Ne=!!_.specularMap,Se=!!_.specularColorMap,Je=!!_.specularIntensityMap,B=ae&&!!_.transmissionMap,he=ae&&!!_.thicknessMap,ye=!!_.gradientMap,Re=!!_.alphaMap,le=_.alphaTest>0,re=!!_.alphaHash,Pe=!!_.extensions,Ke=Ki;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let Rt={shaderID:C,shaderType:_.type,shaderName:_.name,vertexShader:ee,fragmentShader:ie,defines:_.defines,customVertexShaderID:A,customFragmentShaderID:k,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:de,batchingColor:de&&z._colorsTexture!==null,instancing:oe,instancingColor:oe&&z.instanceColor!==null,instancingMorph:oe&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:nn,alphaToCoverage:!!_.alphaToCoverage,map:ne,matcap:Te,envMap:I,envMapMode:I&&X.mapping,envMapCubeUVHeight:F,aoMap:ve,lightMap:ge,bumpMap:fe,normalMap:me,displacementMap:d&&rt,emissiveMap:Ae,normalMapObjectSpace:me&&_.normalMapType===bp,normalMapTangentSpace:me&&_.normalMapType===Mc,metalnessMap:We,roughnessMap:ft,anisotropy:Qe,anisotropyMap:Q,clearcoat:D,clearcoatMap:De,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ie,dispersion:T,iridescence:Z,iridescenceMap:Le,iridescenceThicknessMap:ue,sheen:te,sheenColorMap:we,sheenRoughnessMap:He,specularMap:Ne,specularColorMap:Se,specularIntensityMap:Je,transmission:ae,transmissionMap:B,thicknessMap:he,gradientMap:ye,opaque:_.transparent===!1&&_.blending===Bn&&_.alphaToCoverage===!1,alphaMap:Re,alphaTest:le,alphaHash:re,combine:_.combine,mapUv:ne&&x(_.map.channel),aoMapUv:ve&&x(_.aoMap.channel),lightMapUv:ge&&x(_.lightMap.channel),bumpMapUv:fe&&x(_.bumpMap.channel),normalMapUv:me&&x(_.normalMap.channel),displacementMapUv:rt&&x(_.displacementMap.channel),emissiveMapUv:Ae&&x(_.emissiveMap.channel),metalnessMapUv:We&&x(_.metalnessMap.channel),roughnessMapUv:ft&&x(_.roughnessMap.channel),anisotropyMapUv:Q&&x(_.anisotropyMap.channel),clearcoatMapUv:De&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(_.sheenRoughnessMap.channel),specularMapUv:Ne&&x(_.specularMap.channel),specularColorMapUv:Se&&x(_.specularColorMap.channel),specularIntensityMapUv:Je&&x(_.specularIntensityMap.channel),transmissionMapUv:B&&x(_.transmissionMap.channel),thicknessMapUv:he&&x(_.thicknessMap.channel),alphaMapUv:Re&&x(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(me||Qe),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(ne||Re),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:$,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:ne&&_.map.isVideoTexture===!0&&nt.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:Ae&&_.emissiveMap.isVideoTexture===!0&&nt.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Vt,flipSided:_.side===Ht,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&_.extensions.multiDraw===!0||de)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function p(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)v.push(L),v.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(S(v,_),M(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function S(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function M(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let v=m[_.type],L;if(v){let N=bi[v];L=Up.clone(N.uniforms)}else L=_.uniforms;return L}function w(_,v){let L;for(let N=0,z=u.length;N<z;N++){let O=u[N];if(O.cacheKey===v){L=O,++L.usedTimes;break}}return L===void 0&&(L=new nM(i,v,_,r),u.push(L)),L}function E(_){if(--_.usedTimes===0){let v=u.indexOf(_);u[v]=u[u.length-1],u.pop(),_.destroy()}}function b(_){l.remove(_)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:b,programs:u,dispose:P}}function rM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function oM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,m,x,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||oM),n.length>1&&n.sort(d||sm),s.length>1&&s.sort(d||sm)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function aM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new rm,i.set(n,[o])):s>=r.length?(o=new rm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function lM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ue};break;case"SpotLight":t={position:new U,direction:new U,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function cM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var uM=0;function hM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dM(i){let e=new lM,t=cM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Fe,o=new Fe;function a(c){let u=0,h=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,S=0,M=0,y=0,w=0,E=0,b=0;c.sort(hM);for(let _=0,v=c.length;_<v;_++){let L=c[_],N=L.color,z=L.intensity,O=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=N.r*z,h+=N.g*z,d+=N.b*z;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],z);b++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,F=t.get(L);F.shadowIntensity=X.intensity,F.shadowBias=X.bias,F.shadowNormalBias=X.normalBias,F.shadowRadius=X.radius,F.shadowMapSize=X.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=L.shadow.matrix,S++}n.directional[f]=W,f++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(N).multiplyScalar(z),W.distance=O,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[x]=W;let X=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,X.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[x]=X.matrix,L.castShadow){let F=t.get(L);F.shadowIntensity=X.intensity,F.shadowBias=X.bias,F.shadowNormalBias=X.normalBias,F.shadowRadius=X.radius,F.shadowMapSize=X.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=G,y++}x++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(N).multiplyScalar(z),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=W,g++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let X=L.shadow,F=t.get(L);F.shadowIntensity=X.intensity,F.shadowBias=X.bias,F.shadowNormalBias=X.normalBias,F.shadowRadius=X.radius,F.shadowMapSize=X.mapSize,F.shadowCameraNear=X.camera.near,F.shadowCameraFar=X.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=L.shadow.matrix,M++}n.point[m]=W,m++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(z),W.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=W,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==w||P.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,P.directionalLength=f,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=w,P.numLightProbes=b,n.version=uM++)}function l(c,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let M=c[p];if(M.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function om(i){let e=new dM(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function fM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new om(i),e.set(s,[a])):r>=o.length?(a=new om(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var pM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function gM(i,e,t){let n=new Wr,s=new Ve,r=new Ve,o=new ht,a=new yl({depthPacking:Sp}),l=new vl,c={},u=t.maxTextureSize,h={[vn]:Ht,[Ht]:vn,[Vt]:Vt},d=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:pM,fragmentShader:mM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new _t;m.setAttribute("position",new dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$u;let p=this.type;this.render=function(E,b,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let _=i.getRenderTarget(),v=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Zi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=p!==Si&&this.type===Si,O=p===Si&&this.type!==Si;for(let G=0,W=E.length;G<W;G++){let X=E[G],F=X.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let C=F.getFrameExtents();if(s.multiply(C),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/C.x),s.x=r.x*C.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/C.y),s.y=r.y*C.y,F.mapSize.y=r.y)),F.map===null||z===!0||O===!0){let Y=this.type!==Si?{minFilter:tn,magFilter:tn}:{};F.map!==null&&F.map.dispose(),F.map=new kn(s.x,s.y,Y),F.map.texture.name=X.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let V=F.getViewportCount();for(let Y=0;Y<V;Y++){let $=F.getViewport(Y);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(o),F.updateMatrices(X,Y),n=F.getFrustum(),y(b,P,F.camera,X,this.type)}F.isPointLightShadow!==!0&&this.type===Si&&S(F,P),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,v,L)};function S(E,b){let P=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new kn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,P,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,P,f,x,null)}function M(E,b,P,_){let v=null,L=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)v=L;else if(v=P.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=v.uuid,z=b.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let G=O[z];G===void 0&&(G=v.clone(),O[z]=G,b.addEventListener("dispose",w)),v=G}if(v.visible=b.visible,v.wireframe=b.wireframe,_===Si?v.side=b.shadowSide!==null?b.shadowSide:b.side:v.side=b.shadowSide!==null?b.shadowSide:h[b.side],v.alphaMap=b.alphaMap,v.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,v.map=b.map,v.clipShadows=b.clipShadows,v.clippingPlanes=b.clippingPlanes,v.clipIntersection=b.clipIntersection,v.displacementMap=b.displacementMap,v.displacementScale=b.displacementScale,v.displacementBias=b.displacementBias,v.wireframeLinewidth=b.wireframeLinewidth,v.linewidth=b.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=i.properties.get(v);N.light=P}return v}function y(E,b,P,_,v){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Si)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let z=e.update(E),O=E.material;if(Array.isArray(O)){let G=z.groups;for(let W=0,X=G.length;W<X;W++){let F=G[W],C=O[F.materialIndex];if(C&&C.visible){let V=M(E,C,_,v);E.onBeforeShadow(i,E,b,P,z,V,F),i.renderBufferDirect(P,null,z,V,E,F),E.onAfterShadow(i,E,b,P,z,V,F)}}}else if(O.visible){let G=M(E,O,_,v);E.onBeforeShadow(i,E,b,P,z,G,null),i.renderBufferDirect(P,null,z,G,E,null),E.onAfterShadow(i,E,b,P,z,G,null)}}let N=E.children;for(let z=0,O=N.length;z<O;z++)y(N[z],b,P,_,v)}function w(E){E.target.removeEventListener("dispose",w);for(let P in c){let _=c[P],v=E.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var xM={[Cl]:Il,[Pl]:Ul,[Ll]:Nl,[Ps]:Dl,[Il]:Cl,[Ul]:Pl,[Nl]:Ll,[Dl]:Ps};function _M(i,e){function t(){let B=!1,he=new ht,ye=null,Re=new ht(0,0,0,0);return{setMask:function(le){ye!==le&&!B&&(i.colorMask(le,le,le,le),ye=le)},setLocked:function(le){B=le},setClear:function(le,re,Pe,Ke,Rt){Rt===!0&&(le*=Ke,re*=Ke,Pe*=Ke),he.set(le,re,Pe,Ke),Re.equals(he)===!1&&(i.clearColor(le,re,Pe,Ke),Re.copy(he))},reset:function(){B=!1,ye=null,Re.set(-1,0,0,0)}}}function n(){let B=!1,he=!1,ye=null,Re=null,le=null;return{setReversed:function(re){if(he!==re){let Pe=e.get("EXT_clip_control");re?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),he=re;let Ke=le;le=null,this.setClear(Ke)}},getReversed:function(){return he},setTest:function(re){re?K(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(re){ye!==re&&!B&&(i.depthMask(re),ye=re)},setFunc:function(re){if(he&&(re=xM[re]),Re!==re){switch(re){case Cl:i.depthFunc(i.NEVER);break;case Il:i.depthFunc(i.ALWAYS);break;case Pl:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Dl:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case Nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=re}},setLocked:function(re){B=re},setClear:function(re){le!==re&&(he&&(re=1-re),i.clearDepth(re),le=re)},reset:function(){B=!1,ye=null,Re=null,le=null,he=!1}}}function s(){let B=!1,he=null,ye=null,Re=null,le=null,re=null,Pe=null,Ke=null,Rt=null;return{setTest:function(pt){B||(pt?K(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(pt){he!==pt&&!B&&(i.stencilMask(pt),he=pt)},setFunc:function(pt,Li,hi){(ye!==pt||Re!==Li||le!==hi)&&(i.stencilFunc(pt,Li,hi),ye=pt,Re=Li,le=hi)},setOp:function(pt,Li,hi){(re!==pt||Pe!==Li||Ke!==hi)&&(i.stencilOp(pt,Li,hi),re=pt,Pe=Li,Ke=hi)},setLocked:function(pt){B=pt},setClear:function(pt){Rt!==pt&&(i.clearStencil(pt),Rt=pt)},reset:function(){B=!1,he=null,ye=null,Re=null,le=null,re=null,Pe=null,Ke=null,Rt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,S=null,M=null,y=null,w=null,E=null,b=new Ue(0,0,0),P=0,_=!1,v=null,L=null,N=null,z=null,O=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,X=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(F)[1]),W=X>=1):F.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),W=X>=2);let C=null,V={},Y=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),ee=new ht().fromArray(Y),ie=new ht().fromArray($);function A(B,he,ye,Re){let le=new Uint8Array(4),re=i.createTexture();i.bindTexture(B,re),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<ye;Pe++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(he+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return re}let k={};k[i.TEXTURE_2D]=A(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=A(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=A(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=A(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Ps),fe(!1),me(Ku),K(i.CULL_FACE),ve(Zi);function K(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function se(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function oe(B,he){return h[B]!==he?(i.bindFramebuffer(B,he),h[B]=he,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=he),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=he),!0):!1}function de(B,he){let ye=f,Re=!1;if(B){ye=d.get(he),ye===void 0&&(ye=[],d.set(he,ye));let le=B.textures;if(ye.length!==le.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Pe=le.length;re<Pe;re++)ye[re]=i.COLOR_ATTACHMENT0+re;ye.length=le.length,Re=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Re=!0);Re&&i.drawBuffers(ye)}function ne(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let Te={[hs]:i.FUNC_ADD,[Zf]:i.FUNC_SUBTRACT,[Kf]:i.FUNC_REVERSE_SUBTRACT};Te[$f]=i.MIN,Te[jf]=i.MAX;let I={[Jf]:i.ZERO,[Qf]:i.ONE,[ep]:i.SRC_COLOR,[ll]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[np]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[cl]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[ap]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(B,he,ye,Re,le,re,Pe,Ke,Rt,pt){if(B===Zi){x===!0&&(se(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),B!==Yf){if(B!==g||pt!==_){if((p!==hs||y!==hs)&&(i.blendEquation(i.FUNC_ADD),p=hs,y=hs),pt)switch(B){case Bn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFunc(i.ONE,i.ONE);break;case ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ju:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ju:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}S=null,M=null,w=null,E=null,b.set(0,0,0),P=0,g=B,_=pt}return}le=le||he,re=re||ye,Pe=Pe||Re,(he!==p||le!==y)&&(i.blendEquationSeparate(Te[he],Te[le]),p=he,y=le),(ye!==S||Re!==M||re!==w||Pe!==E)&&(i.blendFuncSeparate(I[ye],I[Re],I[re],I[Pe]),S=ye,M=Re,w=re,E=Pe),(Ke.equals(b)===!1||Rt!==P)&&(i.blendColor(Ke.r,Ke.g,Ke.b,Rt),b.copy(Ke),P=Rt),g=B,_=!1}function ge(B,he){B.side===Vt?se(i.CULL_FACE):K(i.CULL_FACE);let ye=B.side===Ht;he&&(ye=!ye),fe(ye),B.blending===Bn&&B.transparent===!1?ve(Zi):ve(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Re=B.stencilWrite;a.setTest(Re),Re&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ae(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(B){v!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),v=B)}function me(B){B!==Xf?(K(i.CULL_FACE),B!==L&&(B===Ku?i.cullFace(i.BACK):B===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),L=B}function rt(B){B!==N&&(W&&i.lineWidth(B),N=B)}function Ae(B,he,ye){B?(K(i.POLYGON_OFFSET_FILL),(z!==he||O!==ye)&&(i.polygonOffset(he,ye),z=he,O=ye)):se(i.POLYGON_OFFSET_FILL)}function We(B){B?K(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function ft(B){B===void 0&&(B=i.TEXTURE0+G-1),C!==B&&(i.activeTexture(B),C=B)}function Qe(B,he,ye){ye===void 0&&(C===null?ye=i.TEXTURE0+G-1:ye=C);let Re=V[ye];Re===void 0&&(Re={type:void 0,texture:void 0},V[ye]=Re),(Re.type!==B||Re.texture!==he)&&(C!==ye&&(i.activeTexture(ye),C=ye),i.bindTexture(B,he||k[B]),Re.type=B,Re.texture=he)}function D(){let B=V[C];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(B){ee.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ee.copy(B))}function He(B){ie.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ie.copy(B))}function Ne(B,he){let ye=c.get(he);ye===void 0&&(ye=new WeakMap,c.set(he,ye));let Re=ye.get(B);Re===void 0&&(Re=i.getUniformBlockIndex(he,B.name),ye.set(B,Re))}function Se(B,he){let Re=c.get(he).get(B);l.get(he)!==Re&&(i.uniformBlockBinding(he,Re,B.__bindingPointIndex),l.set(he,Re))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},C=null,V={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,S=null,M=null,y=null,w=null,E=null,b=new Ue(0,0,0),P=0,_=!1,v=null,L=null,N=null,z=null,O=null,ee.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:se,bindFramebuffer:oe,drawBuffers:de,useProgram:ne,setBlending:ve,setMaterial:ge,setFlipSided:fe,setCullFace:me,setLineWidth:rt,setPolygonOffset:Ae,setScissorTest:We,activeTexture:ft,bindTexture:Qe,unbindTexture:D,compressedTexImage2D:T,compressedTexImage3D:Z,texImage2D:Le,texImage3D:ue,updateUBOMapping:Ne,uniformBlockBinding:Se,texStorage2D:pe,texStorage3D:Ie,texSubImage2D:te,texSubImage3D:ae,compressedTexSubImage2D:Q,compressedTexSubImage3D:De,scissor:we,viewport:He,reset:Je}}function yM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,T){return f?new OffscreenCanvas(D,T):Br("canvas")}function x(D,T,Z){let te=1,ae=Qe(D);if((ae.width>Z||ae.height>Z)&&(te=Z/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Q=Math.floor(te*ae.width),De=Math.floor(te*ae.height);h===void 0&&(h=m(Q,De));let pe=T?m(Q,De):h;return pe.width=Q,pe.height=De,pe.getContext("2d").drawImage(D,0,0,Q,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Q+"x"+De+")."),pe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,T,Z,te,ae=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=T;if(T===i.RED&&(Z===i.FLOAT&&(Q=i.R32F),Z===i.HALF_FLOAT&&(Q=i.R16F),Z===i.UNSIGNED_BYTE&&(Q=i.R8)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.R8UI),Z===i.UNSIGNED_SHORT&&(Q=i.R16UI),Z===i.UNSIGNED_INT&&(Q=i.R32UI),Z===i.BYTE&&(Q=i.R8I),Z===i.SHORT&&(Q=i.R16I),Z===i.INT&&(Q=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(Q=i.RG32F),Z===i.HALF_FLOAT&&(Q=i.RG16F),Z===i.UNSIGNED_BYTE&&(Q=i.RG8)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.RG8UI),Z===i.UNSIGNED_SHORT&&(Q=i.RG16UI),Z===i.UNSIGNED_INT&&(Q=i.RG32UI),Z===i.BYTE&&(Q=i.RG8I),Z===i.SHORT&&(Q=i.RG16I),Z===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),Z===i.UNSIGNED_INT&&(Q=i.RGB32UI),Z===i.BYTE&&(Q=i.RGB8I),Z===i.SHORT&&(Q=i.RGB16I),Z===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),Z===i.UNSIGNED_INT&&(Q=i.RGBA32UI),Z===i.BYTE&&(Q=i.RGBA8I),Z===i.SHORT&&(Q=i.RGBA16I),Z===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let De=ae?No:nt.getTransfer(te);Z===i.FLOAT&&(Q=i.RGBA32F),Z===i.HALF_FLOAT&&(Q=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(Q=De===xt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(D,T){let Z;return D?T===null||T===ms||T===$r?Z=i.DEPTH24_STENCIL8:T===Wn?Z=i.DEPTH32F_STENCIL8:T===Zr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ms||T===$r?Z=i.DEPTH_COMPONENT24:T===Wn?Z=i.DEPTH_COMPONENT32F:T===Zr&&(Z=i.DEPTH_COMPONENT16),Z}function w(D,T){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==tn&&D.minFilter!==Dt?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function E(D){let T=D.target;T.removeEventListener("dispose",E),P(T),T.isVideoTexture&&u.delete(T)}function b(D){let T=D.target;T.removeEventListener("dispose",b),v(T)}function P(D){let T=n.get(D);if(T.__webglInit===void 0)return;let Z=D.source,te=d.get(Z);if(te){let ae=te[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&_(D),Object.keys(te).length===0&&d.delete(Z)}n.remove(D)}function _(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let Z=D.source,te=d.get(Z);delete te[T.__cacheKey],o.memory.textures--}function v(D){let T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let ae=0;ae<T.__webglFramebuffer[te].length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[te][ae]);else i.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)i.deleteFramebuffer(T.__webglFramebuffer[te]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Z=D.textures;for(let te=0,ae=Z.length;te<ae;te++){let Q=n.get(Z[te]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(Z[te])}n.remove(D)}let L=0;function N(){L=0}function z(){let D=L;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function O(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function G(D,T){let Z=n.get(D);if(D.isVideoTexture&&We(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let te=D.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(Z,D,T);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function W(D,T){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){k(Z,D,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function X(D,T){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){k(Z,D,T);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function F(D,T){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){K(Z,D,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}let C={[un]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Fr]:i.MIRRORED_REPEAT},V={[tn]:i.NEAREST,[zl]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[Dt]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[_n]:i.LINEAR_MIPMAP_LINEAR},Y={[Tp]:i.NEVER,[Ip]:i.ALWAYS,[wp]:i.LESS,[ch]:i.LEQUAL,[Ap]:i.EQUAL,[Cp]:i.GEQUAL,[Ep]:i.GREATER,[Rp]:i.NOTEQUAL};function $(D,T){if(T.type===Wn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Dt||T.magFilter===Yr||T.magFilter===Ys||T.magFilter===_n||T.minFilter===Dt||T.minFilter===Yr||T.minFilter===Ys||T.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,C[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,C[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,C[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,V[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,V[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Y[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==Ys&&T.minFilter!==_n||T.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ee(D,T){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",E));let te=T.source,ae=d.get(te);ae===void 0&&(ae={},d.set(te,ae));let Q=O(T);if(Q!==D.__cacheKey){ae[Q]===void 0&&(ae[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ae[Q].usedTimes++;let De=ae[D.__cacheKey];De!==void 0&&(ae[D.__cacheKey].usedTimes--,De.usedTimes===0&&_(T)),D.__cacheKey=Q,D.__webglTexture=ae[Q].texture}return Z}function ie(D,T,Z){return Math.floor(Math.floor(D/Z)/T)}function A(D,T,Z,te){let Q=D.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,te,T.data);else{Q.sort((ue,we)=>ue.start-we.start);let De=0;for(let ue=1;ue<Q.length;ue++){let we=Q[De],He=Q[ue],Ne=we.start+we.count,Se=ie(He.start,T.width,4),Je=ie(we.start,T.width,4);He.start<=Ne+1&&Se===Je&&ie(He.start+He.count-1,T.width,4)===Se?we.count=Math.max(we.count,He.start+He.count-we.start):(++De,Q[De]=He)}Q.length=De+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),Ie=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ue=0,we=Q.length;ue<we;ue++){let He=Q[ue],Ne=Math.floor(He.start/4),Se=Math.ceil(He.count/4),Je=Ne%T.width,B=Math.floor(Ne/T.width),he=Se,ye=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Je,B,he,ye,Z,te,T.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function k(D,T,Z){let te=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=i.TEXTURE_3D);let ae=ee(D,T),Q=T.source;t.bindTexture(te,D.__webglTexture,i.TEXTURE0+Z);let De=n.get(Q);if(Q.version!==De.__version||ae===!0){t.activeTexture(i.TEXTURE0+Z);let pe=nt.getPrimaries(nt.workingColorSpace),Ie=T.colorSpace===$i?null:nt.getPrimaries(T.colorSpace),Le=T.colorSpace===$i||pe===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ue=x(T.image,!1,s.maxTextureSize);ue=ft(T,ue);let we=r.convert(T.format,T.colorSpace),He=r.convert(T.type),Ne=M(T.internalFormat,we,He,T.colorSpace,T.isVideoTexture);$(te,T);let Se,Je=T.mipmaps,B=T.isVideoTexture!==!0,he=De.__version===void 0||ae===!0,ye=Q.dataReady,Re=w(T,ue);if(T.isDepthTexture)Ne=y(T.format===jr,T.type),he&&(B?t.texStorage2D(i.TEXTURE_2D,1,Ne,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Ne,ue.width,ue.height,0,we,He,null));else if(T.isDataTexture)if(Je.length>0){B&&he&&t.texStorage2D(i.TEXTURE_2D,Re,Ne,Je[0].width,Je[0].height);for(let le=0,re=Je.length;le<re;le++)Se=Je[le],B?ye&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se.width,Se.height,we,He,Se.data):t.texImage2D(i.TEXTURE_2D,le,Ne,Se.width,Se.height,0,we,He,Se.data);T.generateMipmaps=!1}else B?(he&&t.texStorage2D(i.TEXTURE_2D,Re,Ne,ue.width,ue.height),ye&&A(T,ue,we,He)):t.texImage2D(i.TEXTURE_2D,0,Ne,ue.width,ue.height,0,we,He,ue.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ne,Je[0].width,Je[0].height,ue.depth);for(let le=0,re=Je.length;le<re;le++)if(Se=Je[le],T.format!==Ln)if(we!==null)if(B){if(ye)if(T.layerUpdates.size>0){let Pe=gh(Se.width,Se.height,T.format,T.type);for(let Ke of T.layerUpdates){let Rt=Se.data.subarray(Ke*Pe/Se.data.BYTES_PER_ELEMENT,(Ke+1)*Pe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ke,Se.width,Se.height,1,we,Rt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Se.width,Se.height,ue.depth,we,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Ne,Se.width,Se.height,ue.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Se.width,Se.height,ue.depth,we,He,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Ne,Se.width,Se.height,ue.depth,0,we,He,Se.data)}else{B&&he&&t.texStorage2D(i.TEXTURE_2D,Re,Ne,Je[0].width,Je[0].height);for(let le=0,re=Je.length;le<re;le++)Se=Je[le],T.format!==Ln?we!==null?B?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Se.width,Se.height,we,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Ne,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ye&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se.width,Se.height,we,He,Se.data):t.texImage2D(i.TEXTURE_2D,le,Ne,Se.width,Se.height,0,we,He,Se.data)}else if(T.isDataArrayTexture)if(B){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ne,ue.width,ue.height,ue.depth),ye)if(T.layerUpdates.size>0){let le=gh(ue.width,ue.height,T.format,T.type);for(let re of T.layerUpdates){let Pe=ue.data.subarray(re*le/ue.data.BYTES_PER_ELEMENT,(re+1)*le/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,ue.width,ue.height,1,we,He,Pe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,we,He,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,ue.width,ue.height,ue.depth,0,we,He,ue.data);else if(T.isData3DTexture)B?(he&&t.texStorage3D(i.TEXTURE_3D,Re,Ne,ue.width,ue.height,ue.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,we,He,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,ue.width,ue.height,ue.depth,0,we,He,ue.data);else if(T.isFramebufferTexture){if(he)if(B)t.texStorage2D(i.TEXTURE_2D,Re,Ne,ue.width,ue.height);else{let le=ue.width,re=ue.height;for(let Pe=0;Pe<Re;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ne,le,re,0,we,He,null),le>>=1,re>>=1}}else if(Je.length>0){if(B&&he){let le=Qe(Je[0]);t.texStorage2D(i.TEXTURE_2D,Re,Ne,le.width,le.height)}for(let le=0,re=Je.length;le<re;le++)Se=Je[le],B?ye&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,we,He,Se):t.texImage2D(i.TEXTURE_2D,le,Ne,we,He,Se);T.generateMipmaps=!1}else if(B){if(he){let le=Qe(ue);t.texStorage2D(i.TEXTURE_2D,Re,Ne,le.width,le.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,He,ue)}else t.texImage2D(i.TEXTURE_2D,0,Ne,we,He,ue);g(T)&&p(te),De.__version=Q.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function K(D,T,Z){if(T.image.length!==6)return;let te=ee(D,T),ae=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);let Q=n.get(ae);if(ae.version!==Q.__version||te===!0){t.activeTexture(i.TEXTURE0+Z);let De=nt.getPrimaries(nt.workingColorSpace),pe=T.colorSpace===$i?null:nt.getPrimaries(T.colorSpace),Ie=T.colorSpace===$i||De===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Le=T.isCompressedTexture||T.image[0].isCompressedTexture,ue=T.image[0]&&T.image[0].isDataTexture,we=[];for(let re=0;re<6;re++)!Le&&!ue?we[re]=x(T.image[re],!0,s.maxCubemapSize):we[re]=ue?T.image[re].image:T.image[re],we[re]=ft(T,we[re]);let He=we[0],Ne=r.convert(T.format,T.colorSpace),Se=r.convert(T.type),Je=M(T.internalFormat,Ne,Se,T.colorSpace),B=T.isVideoTexture!==!0,he=Q.__version===void 0||te===!0,ye=ae.dataReady,Re=w(T,He);$(i.TEXTURE_CUBE_MAP,T);let le;if(Le){B&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Je,He.width,He.height);for(let re=0;re<6;re++){le=we[re].mipmaps;for(let Pe=0;Pe<le.length;Pe++){let Ke=le[Pe];T.format!==Ln?Ne!==null?B?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,Ke.width,Ke.height,Ne,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,Je,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,Ke.width,Ke.height,Ne,Se,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,Je,Ke.width,Ke.height,0,Ne,Se,Ke.data)}}}else{if(le=T.mipmaps,B&&he){le.length>0&&Re++;let re=Qe(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Je,re.width,re.height)}for(let re=0;re<6;re++)if(ue){B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,we[re].width,we[re].height,Ne,Se,we[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,we[re].width,we[re].height,0,Ne,Se,we[re].data);for(let Pe=0;Pe<le.length;Pe++){let Rt=le[Pe].image[re].image;B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,Rt.width,Rt.height,Ne,Se,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,Je,Rt.width,Rt.height,0,Ne,Se,Rt.data)}}else{B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ne,Se,we[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Je,Ne,Se,we[re]);for(let Pe=0;Pe<le.length;Pe++){let Ke=le[Pe];B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,Ne,Se,Ke.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,Je,Ne,Se,Ke.image[re])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),Q.__version=ae.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function se(D,T,Z,te,ae,Q){let De=r.convert(Z.format,Z.colorSpace),pe=r.convert(Z.type),Ie=M(Z.internalFormat,De,pe,Z.colorSpace),Le=n.get(T),ue=n.get(Z);if(ue.__renderTarget=T,!Le.__hasExternalTextures){let we=Math.max(1,T.width>>Q),He=Math.max(1,T.height>>Q);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,Q,Ie,we,He,T.depth,0,De,pe,null):t.texImage2D(ae,Q,Ie,we,He,0,De,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Ae(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ae,ue.__webglTexture,0,rt(T)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ae,ue.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(D,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let te=T.depthTexture,ae=te&&te.isDepthTexture?te.type:null,Q=y(T.stencilBuffer,ae),De=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=rt(T);Ae(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Q,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,D)}else{let te=T.textures;for(let ae=0;ae<te.length;ae++){let Q=te[ae],De=r.convert(Q.format,Q.colorSpace),pe=r.convert(Q.type),Ie=M(Q.internalFormat,De,pe,Q.colorSpace),Le=rt(T);Z&&Ae(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Ie,T.width,T.height):Ae(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,Ie,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(T.depthTexture);te.__renderTarget=T,(!te.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);let ae=te.__webglTexture,Q=rt(T);if(T.depthTexture.format===Or)Ae(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(T.depthTexture.format===jr)Ae(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function ne(D){let T=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let te=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=te}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let te=D.texture.mipmaps;te&&te.length>0?de(T.__webglFramebuffer[0],D):de(T.__webglFramebuffer,D)}else if(Z){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=i.createRenderbuffer(),oe(T.__webglDepthbuffer[te],D,!1);else{let ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Q)}}else{let te=D.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),oe(T.__webglDepthbuffer,D,!1);else{let ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(D,T,Z){let te=n.get(D);T!==void 0&&se(te.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ne(D)}function I(D){let T=D.texture,Z=n.get(D),te=n.get(T);D.addEventListener("dispose",b);let ae=D.textures,Q=D.isWebGLCubeRenderTarget===!0,De=ae.length>1;if(De||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=T.version,o.memory.textures++),Q){Z.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[pe]=[];for(let Ie=0;Ie<T.mipmaps.length;Ie++)Z.__webglFramebuffer[pe][Ie]=i.createFramebuffer()}else Z.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let pe=0;pe<T.mipmaps.length;pe++)Z.__webglFramebuffer[pe]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(De)for(let pe=0,Ie=ae.length;pe<Ie;pe++){let Le=n.get(ae[pe]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Ae(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let pe=0;pe<ae.length;pe++){let Ie=ae[pe];Z.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[pe]);let Le=r.convert(Ie.format,Ie.colorSpace),ue=r.convert(Ie.type),we=M(Ie.internalFormat,Le,ue,Ie.colorSpace,D.isXRRenderTarget===!0),He=rt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,we,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,Z.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),$(i.TEXTURE_CUBE_MAP,T);for(let pe=0;pe<6;pe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)se(Z.__webglFramebuffer[pe][Ie],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie);else se(Z.__webglFramebuffer[pe],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let pe=0,Ie=ae.length;pe<Ie;pe++){let Le=ae[pe],ue=n.get(Le),we=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(we=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ue.__webglTexture),$(we,Le),se(Z.__webglFramebuffer,D,Le,i.COLOR_ATTACHMENT0+pe,we,0),g(Le)&&p(we)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,te.__webglTexture),$(pe,T),T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)se(Z.__webglFramebuffer[Ie],D,T,i.COLOR_ATTACHMENT0,pe,Ie);else se(Z.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,pe,0);g(T)&&p(pe),t.unbindTexture()}D.depthBuffer&&ne(D)}function ve(D){let T=D.textures;for(let Z=0,te=T.length;Z<te;Z++){let ae=T[Z];if(g(ae)){let Q=S(D),De=n.get(ae).__webglTexture;t.bindTexture(Q,De),p(Q),t.unbindTexture()}}}let ge=[],fe=[];function me(D){if(D.samples>0){if(Ae(D)===!1){let T=D.textures,Z=D.width,te=D.height,ae=i.COLOR_BUFFER_BIT,Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(D),pe=T.length>1;if(pe)for(let Le=0;Le<T.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Ie=D.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Le=0;Le<T.length;Le++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Le]);let ue=n.get(T[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,Z,te,0,0,Z,te,ae,i.NEAREST),l===!0&&(ge.length=0,fe.length=0,ge.push(i.COLOR_ATTACHMENT0+Le),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ge.push(Q),fe.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,fe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Le=0;Le<T.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,De.__webglColorRenderbuffer[Le]);let ue=n.get(T[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function rt(D){return Math.min(s.maxSamples,D.samples)}function Ae(D){let T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function We(D){let T=o.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function ft(D,T){let Z=D.colorSpace,te=D.format,ae=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==nn&&Z!==$i&&(nt.getTransfer(Z)===xt?(te!==Ln||ae!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function Qe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=W,this.setTexture3D=X,this.setTextureCube=F,this.rebindTextures=Te,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Ae}function vM(i,e){function t(n,s=$i){let r,o=nt.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return i.BYTE;if(n===nh)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===ms)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Kr)return i.HALF_FLOAT;if(n===rh)return i.ALPHA;if(n===oh)return i.RGB;if(n===Ln)return i.RGBA;if(n===Or)return i.DEPTH_COMPONENT;if(n===jr)return i.DEPTH_STENCIL;if(n===Jr)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===ah)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Zl||n===Kl||n===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===Jl||n===Ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===Jl)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===uc||n===hc||n===dc||n===fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pc)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===_c||n===yc||n===vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var MM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SM=`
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

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bt({vertexShader:MM,fragmentShader:SM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new St(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends Vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Ch,p={},S=t.getContextAttributes(),M=null,y=null,w=[],E=[],b=new Ve,P=null,_=new Ct;_.viewport=new ht;let v=new Ct;v.viewport=new ht;let L=[_,v],N=new El,z=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let K=w[k];return K===void 0&&(K=new Gr,w[k]=K),K.getTargetRaySpace()},this.getControllerGrip=function(k){let K=w[k];return K===void 0&&(K=new Gr,w[k]=K),K.getGripSpace()},this.getHand=function(k){let K=w[k];return K===void 0&&(K=new Gr,w[k]=K),K.getHandSpace()};function G(k){let K=E.indexOf(k.inputSource);if(K===-1)return;let se=w[K];se!==void 0&&(se.update(k.inputSource,k.frame,c||o),se.dispatchEvent({type:k.type,data:k.inputSource}))}function W(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",X);for(let k=0;k<w.length;k++){let K=E[k];K!==null&&(E[k]=null,w[k].disconnect(K))}z=null,O=null,g.reset();for(let k in p)delete p[k];e.setRenderTarget(M),f=null,d=null,h=null,s=null,y=null,A.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",W),s.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,oe=null,de=null;S.depth&&(de=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=S.stencil?jr:Or,oe=S.stencil?$r:ms);let ne={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new kn(d.textureWidth,d.textureHeight,{format:Ln,type:ii,depthTexture:new qo(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new kn(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),A.setContext(s),A.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(k){for(let K=0;K<k.removed.length;K++){let se=k.removed[K],oe=E.indexOf(se);oe>=0&&(E[oe]=null,w[oe].disconnect(se))}for(let K=0;K<k.added.length;K++){let se=k.added[K],oe=E.indexOf(se);if(oe===-1){for(let ne=0;ne<w.length;ne++)if(ne>=E.length){E.push(se),oe=ne;break}else if(E[ne]===null){E[ne]=se,oe=ne;break}if(oe===-1)break}let de=w[oe];de&&de.connect(se)}}let F=new U,C=new U;function V(k,K,se){F.setFromMatrixPosition(K.matrixWorld),C.setFromMatrixPosition(se.matrixWorld);let oe=F.distanceTo(C),de=K.projectionMatrix.elements,ne=se.projectionMatrix.elements,Te=de[14]/(de[10]-1),I=de[14]/(de[10]+1),ve=(de[9]+1)/de[5],ge=(de[9]-1)/de[5],fe=(de[8]-1)/de[0],me=(ne[8]+1)/ne[0],rt=Te*fe,Ae=Te*me,We=oe/(-fe+me),ft=We*-fe;if(K.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ft),k.translateZ(We),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),de[10]===-1)k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Qe=Te+We,D=I+We,T=rt-ft,Z=Ae+(oe-ft),te=ve*I/D*Qe,ae=ge*I/D*Qe;k.projectionMatrix.makePerspective(T,Z,te,ae,Qe,D),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Y(k,K){K===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(K.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let K=k.near,se=k.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(se=g.depthFar)),N.near=v.near=_.near=K,N.far=v.far=_.far=se,(z!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,O=N.far),N.layers.mask=k.layers.mask|6,_.layers.mask=N.layers.mask&3,v.layers.mask=N.layers.mask&5;let oe=k.parent,de=N.cameras;Y(N,oe);for(let ne=0;ne<de.length;ne++)Y(de[ne],oe);de.length===2?V(N,_,v):N.projectionMatrix.copy(_.projectionMatrix),$(k,N,oe)};function $(k,K,se){se===null?k.matrix.copy(K.matrixWorld):(k.matrix.copy(se.matrixWorld),k.matrix.invert(),k.matrix.multiply(K.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Us*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(k){return p[k]};let ee=null;function ie(k,K){if(u=K.getViewerPose(c||o),m=K,u!==null){let se=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let oe=!1;se.length!==N.cameras.length&&(N.cameras.length=0,oe=!0);for(let I=0;I<se.length;I++){let ve=se[I],ge=null;if(f!==null)ge=f.getViewport(ve);else{let me=h.getViewSubImage(d,ve);ge=me.viewport,I===0&&(e.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(y))}let fe=L[I];fe===void 0&&(fe=new Ct,fe.layers.enable(I),fe.viewport=new ht,L[I]=fe),fe.matrix.fromArray(ve.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ve.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(ge.x,ge.y,ge.width,ge.height),I===0&&(N.matrix.copy(fe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),oe===!0&&N.cameras.push(fe)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let I=h.getDepthInformation(se[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<se.length;I++){let ve=se[I].camera;if(ve){let ge=p[ve];ge||(ge=new Yo,p[ve]=ge);let fe=h.getCameraImage(ve);ge.sourceTexture=fe}}}}for(let se=0;se<w.length;se++){let oe=E[se],de=w[se];oe!==null&&de!==void 0&&de.update(oe,K,c||o)}ee&&ee(k,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}let A=new am;A.setAnimationLoop(ie),this.setAnimationLoop=function(k){ee=k},this.dispose=function(){}}},$s=new hn,bM=new Fe;function TM(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,fh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,S,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ht&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ht&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=e.get(p),M=S.envMap,y=S.envMapRotation;M&&(g.envMap.value=M,$s.copy(y),$s.x*=-1,$s.y*=-1,$s.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),g.envMapRotation.value.setFromMatrix4(bM.makeRotationFromEuler($s)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){let y=M.program;n.uniformBlockBinding(S,y)}function c(S,M){let y=s[S.id];y===void 0&&(m(S),y=u(S),s[S.id]=y,S.addEventListener("dispose",g));let w=M.program;n.updateUBOMapping(S,w);let E=e.render.frame;r[S.id]!==E&&(d(S),r[S.id]=E)}function u(S){let M=h();S.__bindingPointIndex=M;let y=i.createBuffer(),w=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let M=s[S.id],y=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,b=y.length;E<b;E++){let P=Array.isArray(y[E])?y[E]:[y[E]];for(let _=0,v=P.length;_<v;_++){let L=P[_];if(f(L,E,_,w)===!0){let N=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],O=0;for(let G=0;G<z.length;G++){let W=z[G],X=x(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,N+O,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,M,y,w){let E=S.value,b=M+"_"+y;if(w[b]===void 0)return typeof E=="number"||typeof E=="boolean"?w[b]=E:w[b]=E.clone(),!0;{let P=w[b];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return w[b]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function m(S){let M=S.uniforms,y=0,w=16;for(let b=0,P=M.length;b<P;b++){let _=Array.isArray(M[b])?M[b]:[M[b]];for(let v=0,L=_.length;v<L;v++){let N=_[v],z=Array.isArray(N.value)?N.value:[N.value];for(let O=0,G=z.length;O<G;O++){let W=z[O],X=x(W),F=y%w,C=F%X.boundary,V=F+C;y+=C,V!==0&&w-V<X.storage&&(y+=w-V),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=X.storage}}}let E=y%w;return E>0&&(y+=w-E),S.__size=y,S.__cache={},this}function x(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){let M=S.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var wc=class{constructor(e={}){let{canvas:t=Pp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=ot;let E=0,b=0,P=null,_=-1,v=null,L=new ht,N=new ht,z=null,O=new Ue(0),G=0,W=t.width,X=t.height,F=1,C=null,V=null,Y=new ht(0,0,W,X),$=new ht(0,0,W,X),ee=!1,ie=new Wr,A=!1,k=!1,K=new Fe,se=new U,oe=new ht,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Te(){return P===null?F:1}let I=n;function ve(R,H){return t.getContext(R,H)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",le,!1),I===null){let H="webgl2";if(I=ve(H,R),I===null)throw ve(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ge,fe,me,rt,Ae,We,ft,Qe,D,T,Z,te,ae,Q,De,pe,Ie,Le,ue,we,He,Ne,Se,Je;function B(){ge=new Hy(I),ge.init(),Ne=new vM(I,ge),fe=new Fy(I,ge,e,Ne),me=new _M(I,ge),fe.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),rt=new qy(I),Ae=new rM,We=new yM(I,ge,me,Ae,fe,Ne,rt),ft=new By(y),Qe=new Gy(y),D=new J0(I),Se=new Uy(I,D),T=new Wy(I,D,rt,Se),Z=new Zy(I,T,D,rt),ue=new Yy(I,fe,We),pe=new Oy(Ae),te=new sM(y,ft,Qe,ge,fe,Se,pe),ae=new TM(y,Ae),Q=new aM,De=new fM(ge),Le=new Dy(y,ft,Qe,me,Z,f,l),Ie=new gM(y,Z,fe),Je=new wM(I,rt,fe,me),we=new Ny(I,ge,rt),He=new Xy(I,ge,rt),rt.programs=te.programs,y.capabilities=fe,y.extensions=ge,y.properties=Ae,y.renderLists=Q,y.shadowMap=Ie,y.state=me,y.info=rt}B();let he=new Ih(y,I);this.xr=he,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let R=ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(W,X,!1))},this.getSize=function(R){return R.set(W,X)},this.setSize=function(R,H,j=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,X=H,t.width=Math.floor(R*F),t.height=Math.floor(H*F),j===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(W*F,X*F).floor()},this.setDrawingBufferSize=function(R,H,j){W=R,X=H,F=j,t.width=Math.floor(R*j),t.height=Math.floor(H*j),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(Y)},this.setViewport=function(R,H,j,J){R.isVector4?Y.set(R.x,R.y,R.z,R.w):Y.set(R,H,j,J),me.viewport(L.copy(Y).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy($)},this.setScissor=function(R,H,j,J){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,H,j,J),me.scissor(N.copy($).multiplyScalar(F).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(R){me.setScissorTest(ee=R)},this.setOpaqueSort=function(R){C=R},this.setTransparentSort=function(R){V=R},this.getClearColor=function(R){return R.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,j=!0){let J=0;if(R){let q=!1;if(P!==null){let ce=P.texture.format;q=ce===ql||ce===Xl||ce===Wl}if(q){let ce=P.texture.type,be=ce===ii||ce===ms||ce===Zr||ce===$r||ce===Gl||ce===Hl,Ce=Le.getClearColor(),Ee=Le.getClearAlpha(),Ge=Ce.r,Xe=Ce.g,Be=Ce.b;be?(m[0]=Ge,m[1]=Xe,m[2]=Be,m[3]=Ee,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Ge,x[1]=Xe,x[2]=Be,x[3]=Ee,I.clearBufferiv(I.COLOR,0,x))}else J|=I.COLOR_BUFFER_BIT}H&&(J|=I.DEPTH_BUFFER_BIT),j&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Le.dispose(),Q.dispose(),De.dispose(),Ae.dispose(),ft.dispose(),Qe.dispose(),Z.dispose(),Se.dispose(),Je.dispose(),te.dispose(),he.dispose(),he.removeEventListener("sessionstart",hi),he.removeEventListener("sessionend",jd),Ts.stop()};function ye(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=rt.autoReset,H=Ie.enabled,j=Ie.autoUpdate,J=Ie.needsUpdate,q=Ie.type;B(),rt.autoReset=R,Ie.enabled=H,Ie.autoUpdate=j,Ie.needsUpdate=J,Ie.type=q}function le(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function re(R){let H=R.target;H.removeEventListener("dispose",re),Pe(H)}function Pe(R){Ke(R),Ae.remove(R)}function Ke(R){let H=Ae.get(R).programs;H!==void 0&&(H.forEach(function(j){te.releaseProgram(j)}),R.isShaderMaterial&&te.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,j,J,q,ce){H===null&&(H=de);let be=q.isMesh&&q.matrixWorld.determinant()<0,Ce=Wg(R,H,j,J,q);me.setMaterial(J,be);let Ee=j.index,Ge=1;if(J.wireframe===!0){if(Ee=T.getWireframeAttribute(j),Ee===void 0)return;Ge=2}let Xe=j.drawRange,Be=j.attributes.position,tt=Xe.start*Ge,vt=(Xe.start+Xe.count)*Ge;ce!==null&&(tt=Math.max(tt,ce.start*Ge),vt=Math.min(vt,(ce.start+ce.count)*Ge)),Ee!==null?(tt=Math.max(tt,0),vt=Math.min(vt,Ee.count)):Be!=null&&(tt=Math.max(tt,0),vt=Math.min(vt,Be.count));let zt=vt-tt;if(zt<0||zt===1/0)return;Se.setup(q,J,Ce,j,Ee);let Lt,Tt=we;if(Ee!==null&&(Lt=D.get(Ee),Tt=He,Tt.setIndex(Lt)),q.isMesh)J.wireframe===!0?(me.setLineWidth(J.wireframeLinewidth*Te()),Tt.setMode(I.LINES)):Tt.setMode(I.TRIANGLES);else if(q.isLine){let ke=J.linewidth;ke===void 0&&(ke=1),me.setLineWidth(ke*Te()),q.isLineSegments?Tt.setMode(I.LINES):q.isLineLoop?Tt.setMode(I.LINE_LOOP):Tt.setMode(I.LINE_STRIP)}else q.isPoints?Tt.setMode(I.POINTS):q.isSprite&&Tt.setMode(I.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))Tt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ke=q._multiDrawStarts,Ft=q._multiDrawCounts,ut=q._multiDrawCount,En=Ee?D.get(Ee).bytesPerElement:1,pr=Ae.get(J).currentProgram.getUniforms();for(let Rn=0;Rn<ut;Rn++)pr.setValue(I,"_gl_DrawID",Rn),Tt.render(ke[Rn]/En,Ft[Rn])}else if(q.isInstancedMesh)Tt.renderInstances(tt,zt,q.count);else if(j.isInstancedBufferGeometry){let ke=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ft=Math.min(j.instanceCount,ke);Tt.renderInstances(tt,zt,Ft)}else Tt.render(tt,zt)};function Rt(R,H,j){R.transparent===!0&&R.side===Vt&&R.forceSinglePass===!1?(R.side=Ht,R.needsUpdate=!0,La(R,H,j),R.side=vn,R.needsUpdate=!0,La(R,H,j),R.side=Vt):La(R,H,j)}this.compile=function(R,H,j=null){j===null&&(j=R),p=De.get(j),p.init(H),M.push(p),j.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),R!==j&&R.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let J=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ce=q.material;if(ce)if(Array.isArray(ce))for(let be=0;be<ce.length;be++){let Ce=ce[be];Rt(Ce,j,q),J.add(Ce)}else Rt(ce,j,q),J.add(ce)}),p=M.pop(),J},this.compileAsync=function(R,H,j=null){let J=this.compile(R,H,j);return new Promise(q=>{function ce(){if(J.forEach(function(be){Ae.get(be).currentProgram.isReady()&&J.delete(be)}),J.size===0){q(R);return}setTimeout(ce,10)}ge.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let pt=null;function Li(R){pt&&pt(R)}function hi(){Ts.stop()}function jd(){Ts.start()}let Ts=new am;Ts.setAnimationLoop(Li),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(R){pt=R,he.setAnimationLoop(R),R===null?Ts.stop():Ts.start()},he.addEventListener("sessionstart",hi),he.addEventListener("sessionend",jd),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(H),H=he.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,H,P),p=De.get(R,M.length),p.init(H),M.push(p),K.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ie.setFromProjectionMatrix(K,ei,H.reversedDepth),k=this.localClippingEnabled,A=pe.init(this.clippingPlanes,k),g=Q.get(R,S.length),g.init(),S.push(g),he.enabled===!0&&he.isPresenting===!0){let ce=y.xr.getDepthSensingMesh();ce!==null&&ou(ce,H,-1/0,y.sortObjects)}ou(R,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(C,V),ne=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ne&&Le.addToRenderList(g,R),this.info.render.frame++,A===!0&&pe.beginShadows();let j=p.state.shadowsArray;Ie.render(j,R,H),A===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,q=g.transmissive;if(p.setupLights(),H.isArrayCamera){let ce=H.cameras;if(q.length>0)for(let be=0,Ce=ce.length;be<Ce;be++){let Ee=ce[be];Qd(J,q,R,Ee)}ne&&Le.render(R);for(let be=0,Ce=ce.length;be<Ce;be++){let Ee=ce[be];Jd(g,R,Ee,Ee.viewport)}}else q.length>0&&Qd(J,q,R,H),ne&&Le.render(R),Jd(g,R,H);P!==null&&b===0&&(We.updateMultisampleRenderTarget(P),We.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(y,R,H),Se.resetDefaultState(),_=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],A===!0&&pe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function ou(R,H,j,J){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ie.intersectsSprite(R)){J&&oe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(K);let be=Z.update(R),Ce=R.material;Ce.visible&&g.push(R,be,Ce,j,oe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ie.intersectsObject(R))){let be=Z.update(R),Ce=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),oe.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),oe.copy(be.boundingSphere.center)),oe.applyMatrix4(R.matrixWorld).applyMatrix4(K)),Array.isArray(Ce)){let Ee=be.groups;for(let Ge=0,Xe=Ee.length;Ge<Xe;Ge++){let Be=Ee[Ge],tt=Ce[Be.materialIndex];tt&&tt.visible&&g.push(R,be,tt,j,oe.z,Be)}}else Ce.visible&&g.push(R,be,Ce,j,oe.z,null)}}let ce=R.children;for(let be=0,Ce=ce.length;be<Ce;be++)ou(ce[be],H,j,J)}function Jd(R,H,j,J){let q=R.opaque,ce=R.transmissive,be=R.transparent;p.setupLightsView(j),A===!0&&pe.setGlobalState(y.clippingPlanes,j),J&&me.viewport(L.copy(J)),q.length>0&&Pa(q,H,j),ce.length>0&&Pa(ce,H,j),be.length>0&&Pa(be,H,j),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Qd(R,H,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new kn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?Kr:ii,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let ce=p.state.transmissionRenderTarget[J.id],be=J.viewport||L;ce.setSize(be.z*y.transmissionResolutionScale,be.w*y.transmissionResolutionScale);let Ce=y.getRenderTarget(),Ee=y.getActiveCubeFace(),Ge=y.getActiveMipmapLevel();y.setRenderTarget(ce),y.getClearColor(O),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),ne&&Le.render(j);let Xe=y.toneMapping;y.toneMapping=Ki;let Be=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),A===!0&&pe.setGlobalState(y.clippingPlanes,J),Pa(R,j,J),We.updateMultisampleRenderTarget(ce),We.updateRenderTargetMipmap(ce),ge.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let vt=0,zt=H.length;vt<zt;vt++){let Lt=H[vt],Tt=Lt.object,ke=Lt.geometry,Ft=Lt.material,ut=Lt.group;if(Ft.side===Vt&&Tt.layers.test(J.layers)){let En=Ft.side;Ft.side=Ht,Ft.needsUpdate=!0,ef(Tt,j,J,ke,Ft,ut),Ft.side=En,Ft.needsUpdate=!0,tt=!0}}tt===!0&&(We.updateMultisampleRenderTarget(ce),We.updateRenderTargetMipmap(ce))}y.setRenderTarget(Ce,Ee,Ge),y.setClearColor(O,G),Be!==void 0&&(J.viewport=Be),y.toneMapping=Xe}function Pa(R,H,j){let J=H.isScene===!0?H.overrideMaterial:null;for(let q=0,ce=R.length;q<ce;q++){let be=R[q],Ce=be.object,Ee=be.geometry,Ge=be.group,Xe=be.material;Xe.allowOverride===!0&&J!==null&&(Xe=J),Ce.layers.test(j.layers)&&ef(Ce,H,j,Ee,Xe,Ge)}}function ef(R,H,j,J,q,ce){R.onBeforeRender(y,H,j,J,q,ce),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(y,H,j,J,R,ce),q.transparent===!0&&q.side===Vt&&q.forceSinglePass===!1?(q.side=Ht,q.needsUpdate=!0,y.renderBufferDirect(j,H,J,q,R,ce),q.side=vn,q.needsUpdate=!0,y.renderBufferDirect(j,H,J,q,R,ce),q.side=Vt):y.renderBufferDirect(j,H,J,q,R,ce),R.onAfterRender(y,H,j,J,q,ce)}function La(R,H,j){H.isScene!==!0&&(H=de);let J=Ae.get(R),q=p.state.lights,ce=p.state.shadowsArray,be=q.state.version,Ce=te.getParameters(R,q.state,ce,H,j),Ee=te.getProgramCacheKey(Ce),Ge=J.programs;J.environment=R.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(R.isMeshStandardMaterial?Qe:ft).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",re),Ge=new Map,J.programs=Ge);let Xe=Ge.get(Ee);if(Xe!==void 0){if(J.currentProgram===Xe&&J.lightsStateVersion===be)return nf(R,Ce),Xe}else Ce.uniforms=te.getUniforms(R),R.onBeforeCompile(Ce,y),Xe=te.acquireProgram(Ce,Ee),Ge.set(Ee,Xe),J.uniforms=Ce.uniforms;let Be=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Be.clippingPlanes=pe.uniform),nf(R,Ce),J.needsLights=qg(R),J.lightsStateVersion=be,J.needsLights&&(Be.ambientLightColor.value=q.state.ambient,Be.lightProbe.value=q.state.probe,Be.directionalLights.value=q.state.directional,Be.directionalLightShadows.value=q.state.directionalShadow,Be.spotLights.value=q.state.spot,Be.spotLightShadows.value=q.state.spotShadow,Be.rectAreaLights.value=q.state.rectArea,Be.ltc_1.value=q.state.rectAreaLTC1,Be.ltc_2.value=q.state.rectAreaLTC2,Be.pointLights.value=q.state.point,Be.pointLightShadows.value=q.state.pointShadow,Be.hemisphereLights.value=q.state.hemi,Be.directionalShadowMap.value=q.state.directionalShadowMap,Be.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Be.spotShadowMap.value=q.state.spotShadowMap,Be.spotLightMatrix.value=q.state.spotLightMatrix,Be.spotLightMap.value=q.state.spotLightMap,Be.pointShadowMap.value=q.state.pointShadowMap,Be.pointShadowMatrix.value=q.state.pointShadowMatrix),J.currentProgram=Xe,J.uniformsList=null,Xe}function tf(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=no.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function nf(R,H){let j=Ae.get(R);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Wg(R,H,j,J,q){H.isScene!==!0&&(H=de),We.resetTextureUnits();let ce=H.fog,be=J.isMeshStandardMaterial?H.environment:null,Ce=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:nn,Ee=(J.isMeshStandardMaterial?Qe:ft).get(J.envMap||be),Ge=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Xe=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Be=!!j.morphAttributes.position,tt=!!j.morphAttributes.normal,vt=!!j.morphAttributes.color,zt=Ki;J.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(zt=y.toneMapping);let Lt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Tt=Lt!==void 0?Lt.length:0,ke=Ae.get(J),Ft=p.state.lights;if(A===!0&&(k===!0||R!==v)){let mn=R===v&&J.id===_;pe.setState(J,R,mn)}let ut=!1;J.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Ft.state.version||ke.outputColorSpace!==Ce||q.isBatchedMesh&&ke.batching===!1||!q.isBatchedMesh&&ke.batching===!0||q.isBatchedMesh&&ke.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ke.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ke.instancing===!1||!q.isInstancedMesh&&ke.instancing===!0||q.isSkinnedMesh&&ke.skinning===!1||!q.isSkinnedMesh&&ke.skinning===!0||q.isInstancedMesh&&ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ke.instancingMorph===!1&&q.morphTexture!==null||ke.envMap!==Ee||J.fog===!0&&ke.fog!==ce||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==pe.numPlanes||ke.numIntersection!==pe.numIntersection)||ke.vertexAlphas!==Ge||ke.vertexTangents!==Xe||ke.morphTargets!==Be||ke.morphNormals!==tt||ke.morphColors!==vt||ke.toneMapping!==zt||ke.morphTargetsCount!==Tt)&&(ut=!0):(ut=!0,ke.__version=J.version);let En=ke.currentProgram;ut===!0&&(En=La(J,H,q));let pr=!1,Rn=!1,Mo=!1,Ot=En.getUniforms(),Nn=ke.uniforms;if(me.useProgram(En.program)&&(pr=!0,Rn=!0,Mo=!0),J.id!==_&&(_=J.id,Rn=!0),pr||v!==R){me.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ot.setValue(I,"projectionMatrix",R.projectionMatrix),Ot.setValue(I,"viewMatrix",R.matrixWorldInverse);let yn=Ot.map.cameraPosition;yn!==void 0&&yn.setValue(I,se.setFromMatrixPosition(R.matrixWorld)),fe.logarithmicDepthBuffer&&Ot.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ot.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,Rn=!0,Mo=!0)}if(q.isSkinnedMesh){Ot.setOptional(I,q,"bindMatrix"),Ot.setOptional(I,q,"bindMatrixInverse");let mn=q.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Ot.setValue(I,"boneTexture",mn.boneTexture,We))}q.isBatchedMesh&&(Ot.setOptional(I,q,"batchingTexture"),Ot.setValue(I,"batchingTexture",q._matricesTexture,We),Ot.setOptional(I,q,"batchingIdTexture"),Ot.setValue(I,"batchingIdTexture",q._indirectTexture,We),Ot.setOptional(I,q,"batchingColorTexture"),q._colorsTexture!==null&&Ot.setValue(I,"batchingColorTexture",q._colorsTexture,We));let Fn=j.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ue.update(q,j,En),(Rn||ke.receiveShadow!==q.receiveShadow)&&(ke.receiveShadow=q.receiveShadow,Ot.setValue(I,"receiveShadow",q.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Nn.envMap.value=Ee,Nn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(Nn.envMapIntensity.value=H.environmentIntensity),Rn&&(Ot.setValue(I,"toneMappingExposure",y.toneMappingExposure),ke.needsLights&&Xg(Nn,Mo),ce&&J.fog===!0&&ae.refreshFogUniforms(Nn,ce),ae.refreshMaterialUniforms(Nn,J,F,X,p.state.transmissionRenderTarget[R.id]),no.upload(I,tf(ke),Nn,We)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(no.upload(I,tf(ke),Nn,We),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ot.setValue(I,"center",q.center),Ot.setValue(I,"modelViewMatrix",q.modelViewMatrix),Ot.setValue(I,"normalMatrix",q.normalMatrix),Ot.setValue(I,"modelMatrix",q.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let mn=J.uniformsGroups;for(let yn=0,au=mn.length;yn<au;yn++){let ws=mn[yn];Je.update(ws,En),Je.bind(ws,En)}}return En}function Xg(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function qg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,H,j){let J=Ae.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ae.get(R.texture).__webglTexture=H,Ae.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let j=Ae.get(R);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};let Yg=I.createFramebuffer();this.setRenderTarget=function(R,H=0,j=0){P=R,E=H,b=j;let J=!0,q=null,ce=!1,be=!1;if(R){let Ee=Ae.get(R);if(Ee.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(Ee.__webglFramebuffer===void 0)We.setupRenderTarget(R);else if(Ee.__hasExternalTextures)We.rebindTextures(R,Ae.get(R.texture).__webglTexture,Ae.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Be=R.depthTexture;if(Ee.__boundDepthTexture!==Be){if(Be!==null&&Ae.has(Be)&&(R.width!==Be.image.width||R.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(R)}}let Ge=R.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(be=!0);let Xe=Ae.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[H])?q=Xe[H][j]:q=Xe[H],ce=!0):R.samples>0&&We.useMultisampledRTT(R)===!1?q=Ae.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?q=Xe[j]:q=Xe,L.copy(R.viewport),N.copy(R.scissor),z=R.scissorTest}else L.copy(Y).multiplyScalar(F).floor(),N.copy($).multiplyScalar(F).floor(),z=ee;if(j!==0&&(q=Yg),me.bindFramebuffer(I.FRAMEBUFFER,q)&&J&&me.drawBuffers(R,q),me.viewport(L),me.scissor(N),me.setScissorTest(z),ce){let Ee=Ae.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,j)}else if(be){let Ee=H;for(let Ge=0;Ge<R.textures.length;Ge++){let Xe=Ae.get(R.textures[Ge]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ge,Xe.__webglTexture,j,Ee)}}else if(R!==null&&j!==0){let Ee=Ae.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ee.__webglTexture,j)}_=-1},this.readRenderTargetPixels=function(R,H,j,J,q,ce,be,Ce=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ae.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee){me.bindFramebuffer(I.FRAMEBUFFER,Ee);try{let Ge=R.textures[Ce],Xe=Ge.format,Be=Ge.type;if(!fe.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-J&&j>=0&&j<=R.height-q&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ce),I.readPixels(H,j,J,q,Ne.convert(Xe),Ne.convert(Be),ce))}finally{let Ge=P!==null?Ae.get(P).__webglFramebuffer:null;me.bindFramebuffer(I.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,H,j,J,q,ce,be,Ce=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ae.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Ee=Ee[be]),Ee)if(H>=0&&H<=R.width-J&&j>=0&&j<=R.height-q){me.bindFramebuffer(I.FRAMEBUFFER,Ee);let Ge=R.textures[Ce],Xe=Ge.format,Be=Ge.type;if(!fe.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,tt),I.bufferData(I.PIXEL_PACK_BUFFER,ce.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ce),I.readPixels(H,j,J,q,Ne.convert(Xe),Ne.convert(Be),0);let vt=P!==null?Ae.get(P).__webglFramebuffer:null;me.bindFramebuffer(I.FRAMEBUFFER,vt);let zt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Lp(I,zt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,tt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ce),I.deleteBuffer(tt),I.deleteSync(zt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,j=0){let J=Math.pow(2,-j),q=Math.floor(R.image.width*J),ce=Math.floor(R.image.height*J),be=H!==null?H.x:0,Ce=H!==null?H.y:0;We.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,be,Ce,q,ce),me.unbindTexture()};let Zg=I.createFramebuffer(),Kg=I.createFramebuffer();this.copyTextureToTexture=function(R,H,j=null,J=null,q=0,ce=null){ce===null&&(q!==0?(kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=q,q=0):ce=0);let be,Ce,Ee,Ge,Xe,Be,tt,vt,zt,Lt=R.isCompressedTexture?R.mipmaps[ce]:R.image;if(j!==null)be=j.max.x-j.min.x,Ce=j.max.y-j.min.y,Ee=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,Xe=j.min.y,Be=j.isBox3?j.min.z:0;else{let Fn=Math.pow(2,-q);be=Math.floor(Lt.width*Fn),Ce=Math.floor(Lt.height*Fn),R.isDataArrayTexture?Ee=Lt.depth:R.isData3DTexture?Ee=Math.floor(Lt.depth*Fn):Ee=1,Ge=0,Xe=0,Be=0}J!==null?(tt=J.x,vt=J.y,zt=J.z):(tt=0,vt=0,zt=0);let Tt=Ne.convert(H.format),ke=Ne.convert(H.type),Ft;H.isData3DTexture?(We.setTexture3D(H,0),Ft=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(We.setTexture2DArray(H,0),Ft=I.TEXTURE_2D_ARRAY):(We.setTexture2D(H,0),Ft=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);let ut=I.getParameter(I.UNPACK_ROW_LENGTH),En=I.getParameter(I.UNPACK_IMAGE_HEIGHT),pr=I.getParameter(I.UNPACK_SKIP_PIXELS),Rn=I.getParameter(I.UNPACK_SKIP_ROWS),Mo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Lt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Lt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ge),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Be);let Ot=R.isDataArrayTexture||R.isData3DTexture,Nn=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let Fn=Ae.get(R),mn=Ae.get(H),yn=Ae.get(Fn.__renderTarget),au=Ae.get(mn.__renderTarget);me.bindFramebuffer(I.READ_FRAMEBUFFER,yn.__webglFramebuffer),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,au.__webglFramebuffer);for(let ws=0;ws<Ee;ws++)Ot&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.get(R).__webglTexture,q,Be+ws),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.get(H).__webglTexture,ce,zt+ws)),I.blitFramebuffer(Ge,Xe,be,Ce,tt,vt,be,Ce,I.DEPTH_BUFFER_BIT,I.NEAREST);me.bindFramebuffer(I.READ_FRAMEBUFFER,null),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||Ae.has(R)){let Fn=Ae.get(R),mn=Ae.get(H);me.bindFramebuffer(I.READ_FRAMEBUFFER,Zg),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Kg);for(let yn=0;yn<Ee;yn++)Ot?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fn.__webglTexture,q,Be+yn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Fn.__webglTexture,q),Nn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mn.__webglTexture,ce,zt+yn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mn.__webglTexture,ce),q!==0?I.blitFramebuffer(Ge,Xe,be,Ce,tt,vt,be,Ce,I.COLOR_BUFFER_BIT,I.NEAREST):Nn?I.copyTexSubImage3D(Ft,ce,tt,vt,zt+yn,Ge,Xe,be,Ce):I.copyTexSubImage2D(Ft,ce,tt,vt,Ge,Xe,be,Ce);me.bindFramebuffer(I.READ_FRAMEBUFFER,null),me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Nn?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Ft,ce,tt,vt,zt,be,Ce,Ee,Tt,ke,Lt.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(Ft,ce,tt,vt,zt,be,Ce,Ee,Tt,Lt.data):I.texSubImage3D(Ft,ce,tt,vt,zt,be,Ce,Ee,Tt,ke,Lt):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ce,tt,vt,be,Ce,Tt,ke,Lt.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ce,tt,vt,Lt.width,Lt.height,Tt,Lt.data):I.texSubImage2D(I.TEXTURE_2D,ce,tt,vt,be,Ce,Tt,ke,Lt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ut),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,En),I.pixelStorei(I.UNPACK_SKIP_PIXELS,pr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Rn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Mo),ce===0&&H.generateMipmaps&&I.generateMipmap(Ft),me.unbindTexture()},this.initRenderTarget=function(R){Ae.get(R).__webglFramebuffer===void 0&&We.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?We.setTextureCube(R,0):R.isData3DTexture?We.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?We.setTexture2DArray(R,0):We.setTexture2D(R,0),me.unbindTexture()},this.resetState=function(){E=0,b=0,P=null,me.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};function dm(i){let e=new Map,t=new Map,n=i.clone();return fm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function fm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)fm(i.children[n],e.children[n],t)}var Lh=new Map;function so(i){if(Lh.has(i))return Lh.get(i);let e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(n.length),r=37491,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296-.5,a=d=>Math.sin(Math.PI*d);for(let d=0;d<e;d++){let f=o();for(let m=0;m<e;m++){let x=d*e+m,g=o(),p=0,S=.83;if(i==="weave"){let M=((m>>4)+(d>>4))%4<2,y=M?m:d,w=M?d:m,E=a((y%16+.5)/16),b=a(y/2),P=E*a((w%16+.5)/16);p=.85*E+.09*b,S=.39+.29*E+.19*P+.08*b+(M?.14:0)+.06*g}else if(i==="tread"){let M=(m+d)%64-32,y=(m-d+288)%64-32;p=Math.max(0,1-Math.hypot(M/23,y/7))*3+.12*g,S=.54+.13*p+.24*g}else if(i==="hide")p=.21*g+.12*Math.sin((m+3*a(d/8))*Math.PI/4)*a(d/4),S=.75+.35*g+.3*p;else if(i==="skin"){let M=Math.min(m,d),y=m===6&&d%32===6||d===6&&m%32===6;p=M===0?-1.15:y?-.6:.045*g,S=M===0?.51:y?.29:.91+.065*g+.028*f}else p=.13*f+.06*g,S=.81+.23*f+.15*g+.045*a(d/32);t[x]=p,n.fill(Math.round(255*Ye.clamp(S,0,1)),4*x,4*x+3),n[4*x+3]=255}}let l=(d,f)=>t[(f&255)*e+(d&255)],c=new U;for(let d=0;d<e;d++)for(let f=0;f<e;f++){c.set(l(f-1,d)-l(f+1,d),l(f,d-1)-l(f,d+1),1).normalize();let m=(d*e+f)*4;s.set([128+126*c.x,128+126*c.y,128+126*c.z,255],m)}function u(d){let f=new zn(d,e,e);return f.wrapS=f.wrapT=un,f.anisotropy=4,f.generateMipmaps=!0,f.minFilter=_n,f.magFilter=Dt,f.needsUpdate=!0,f}let h={map:u(n),normalMap:u(s)};return Lh.set(i,h),h}var pm=new U(0,0,1),Qs=Math.PI/180,mm=new U(0,0,-1),gm=new U,xm=new U,_m=new Mt;function ym(i,e,t=e){return gm.copy(mm).applyQuaternion(e),xm.copy(mm).applyQuaternion(t),_m.setFromUnitVectors(gm,xm),i.copy(e).premultiply(_m)}function vm(i,e,t){let n=dm(i),s=n.getObjectByName("Jacket"),r=s.position.clone();s.removeFromParent(),s.position.set(0,0,0),t.add(s),e.add(n);for(let d of[n,s])d.traverse(f=>{if(!f.isMesh)return;f.frustumCulled=!1,f.receiveShadow=f.castShadow=!0;let m=f.material;if(m.normalMap)return;let x={FlightHide:"hide",GripRubber:"hide",Webbing:"weave",Nomex:"weave",Knuckle:"brushed",Latch:"brushed"}[m.name];if(x){if(Object.assign(m,so(x)),x==="weave"){let g=m.name==="Nomex"?6:2;for(let p of["map","normalMap"])m[p]=m[p].clone(),m[p].repeat.set(g,g*.36)}m.normalScale.setScalar(x==="weave"?.48:x==="hide"?.68:.27),m.roughnessMap=m.map,m.envMapIntensity=.74}});let o=Array.from({length:4},(d,f)=>[0,1,2].map(m=>n.getObjectByName("Digit"+f+"_"+m))),a=[0,1,2].map(d=>n.getObjectByName("Thumb"+d)),l=[0,0,0,0,0],c=new U,u=new U,h=n.getObjectByName("Gauntlet").children.find(d=>d.material.name==="Rescue");return h.material=h.material.clone(),function(f,m,x,g,p,S,M,y){e.scale.x=f;let w=1-Math.exp(-y*27);for(let b=0;b<4;b++){let P=b===0?p?S?.88+.12*m:.78+.22*m:.035+.965*m:p?1:.18+b*.055+(.82-b*.055)*x;l[b]+=(P-l[b])*w;let _=o[b],v=l[b];_[0].rotation.set((1.4-b)*.045*(1-v),0,Qs*v*(b===0?31:39)),_[1].rotation.z=Qs*v*(b===0?44:48),_[2].rotation.z=Qs*v*(b===3?40:44)}l[4]+=((p?S?.55+.25*g:.88+.12*g:g*.66+x*.34)-l[4])*w,a[0].rotation.z=Qs*(-38+38*l[4]),a[0].rotation.x=Qs*(p?-16:-42)*(1-l[4]),a[1].rotation.x=Qs*(-9+8*l[4]),a[2].rotation.z=Qs*(-17+14*l[4]),h.material.emissive.setHex(p?21560:M?7421960:0),t.position.copy(r),t.position.x*=f,t.position.applyQuaternion(e.quaternion).add(e.position),u.set(f*.302,-.405,-.064),c.subVectors(u,t.position);let E=c.length();E<.015&&c.copy(pm),t.quaternion.setFromUnitVectors(pm,c.normalize()),t.scale.set(f,1,Math.max(.2,Math.min(2.7,E/.268)))}}var AM=new U(0,1,0),Mm=new U(-1.45,2,6.55),Dh=new U(0,.04,0);function Sm(){let i=Mm.clone(),e=new U,t=new U,n=0,s=null,r=0,o=!1;function a(){i.copy(Mm),n=0,s=null,o=!1}function l(h,d,f,m,x,g){!o&&Math.abs(m)>.72&&(n-=Math.sign(m)*Math.PI/6,o=!0),Math.abs(m)<.36&&(o=!1),e.copy(x).setY(0),e.lengthSq()<.001&&e.set(-Math.sin(n),0,-Math.cos(n)),e.normalize(),t.crossVectors(e,AM);let p=Math.min(.055,g)*2.5/Math.max(1,Math.hypot(h,d));i.addScaledVector(e,-d*p).addScaledVector(t,h*p),i.x=Ye.clamp(i.x,-8,8),i.z=Ye.clamp(i.z,-5,10),i.y=Ye.clamp(i.y-f*p*.7,.35,5)}function c(h){(h===void 0||s===h)&&(s=null)}function u(h,d,f,m){d||c(h);let x=m.direction,g=m.origin,p=x.y<-.015?(Dh.y-g.y)/x.y:-1,S=g.x+p*x.x-Dh.x,M=g.z+p*x.z-Dh.z,y=Math.hypot(S,M),w=p>0&&p<40&&y<3.94,E=Math.atan2(S,M);f&&d&&w&&s===null&&(s=h,r=E);let b=0;return s===h&&p>0&&y>.18&&(b=Math.atan2(Math.sin(E-r),Math.cos(E-r)),Math.abs(b)>.75&&(b=0),r=E),{over:w,delta:b,holding:s===h,distance:p}}return{position:i,reset:a,move:l,drag:u,release:c,get yaw(){return n}}}var si=i=>document.getElementById(i);function bm(i,e,t){let n=new at,s=new Ct(70,1,.04,70),r=Sm(),o=new U,a=new U(0,1,0),l=new Mt,c=new hn,u=new U,h=new Pn,d=new at;d.add(n),n.add(s);let f=document.createElement("canvas");f.width=960,f.height=1440;let m=f.getContext("2d"),x=new Nt(f);x.colorSpace=ot,x.anisotropy=4;let g=new Oe(new St(1.32,1.98),new qe({map:x,toneMapped:!1}));g.position.set(-2.95,1.93,4.18),g.rotation.y=.565,d.add(g);let p=["left","right"].map(()=>{let N=new Oe(new Gn(.002,.002,1,6),new qe({color:8515071,toneMapped:!1})),z=new Oe(new Hn(.014),new qe({color:16764722,toneMapped:!1}));return d.add(N,z),{line:N,dot:z}}),S=!0,M=0,y="",w={},E=!1,b=!0,P=[];function _(N){let z=si("menu").style.getPropertyValue("--tone"),O="#bdd6e6",G="#ffcc41";m.setTransform(1.5,0,0,1.5,0,0),P.length=0;function W(V,Y,$,ee,ie){m.fillStyle=ie,m.fillRect(V,Y,$,ee)}function X(V,Y,$,ee,ie="white",A="Bar",k=576){m.font=(A==="Bar"?"bold ":"")+ee+"px "+A,m.fillStyle=ie,m.fillText(V,Y,$,k)}function F(V,Y,$,ee,ie,A,k=!1){let K=N===P.length;P.push({x:V,y:Y,w:$,h:ee,fn:A}),W(V,Y,$,ee,K?"white":k?G:"#1c354c"),X(ie,V+15,Y+ee*.68,k?34:26,K||k?"#091827":"white",k?"Race":"Bar",$-30)}W(0,0,640,960,"#091522"),W(0,0,8,960,z),X("CROWN CRASH   /   GARAGEM",32,46,26,G,"Race"),X(si("category").textContent.toUpperCase(),32,90,23,z),X(si("name").textContent,32,169,76,"white","Race",380),F(436,103,78,70,"  \u2039",()=>t.change(-1)),F(525,103,78,70,"  \u203A",()=>t.change(1)),X(si("stat").textContent,32,208,23,O);let C=263;for(let V of document.querySelectorAll(".metric"))X(V.querySelector("span").textContent,32,C,26),X(V.querySelector("strong").textContent,457,C,26,z,"Bar",150),W(32,C+12,571,7,"#324657"),W(32,C+12,5.71*parseFloat(V.querySelector("i").style.width),7,z),C+=55;X("ESPECIAL     "+si("skill").textContent,32,553,26,G),X(si("hint").textContent,32,586,23,O),F(32,611,296,61,"Arma   /   "+si("payload").textContent,t.weapon),F(340,611,264,61,si("bot").textContent,t.mode),F(32,688,296,76,"Explorar garagem",()=>{E=!0}),F(340,688,264,76,"PILOTAR    \u203A\u203A",t.play,!0),X("Gatilho na base para girar o carro",32,816,25,z),X("Explorar   /   Esquerdo move \xB7 Direito vira e eleva",32,862,23,O),X("B ou Y volta ao painel",32,904,23,O),x.needsUpdate=!0}function v(N,z){r.reset(),E=!1,S=!N,N&&(o.copy(N),M=-z),w={},y="",b=!0,e.space.add(d)}function L(N,z){let O=i.xr.getReferenceSpace(),G=N.getViewerPose(O);if(!G)return;let W=G.transform;S&&(t.calibrate(W),o.copy(W.position),M=-c.setFromQuaternion(l.copy(W.orientation),"YXZ").y,S=!1);let X={},F={},C=i.xr.getSession().inputSources;for(let I of C)I.gamepad&&(F[I.handedness]=I.gamepad);let V=(I,ve)=>Math.abs(I?.axes[ve]||0)>.2?I.axes[ve]:0,Y=(I,ve)=>(X[I]=!!ve,X[I]&&!w[I]),$=F.left,ee=F.right,ie=V($,2),A=V($,3),k=V(ee,2),K=Y("a",ee?.buttons[4]?.pressed);Y("b",ee?.buttons[5]?.pressed||$?.buttons[5]?.pressed)&&(E=!1,r.reset()),Y("stick",ie)&&!E&&t.change(Math.sign(ie)),E&&r.move(ie,A,V(ee,3),k,u.set(0,0,-1).applyQuaternion(l.copy(W.orientation)).applyAxisAngle(a,M+r.yaw),z),n.rotation.y=M+r.yaw,n.position.copy(o).applyQuaternion(n.quaternion).negate().add(r.position),g.visible=!E,d.updateMatrixWorld(!0);let se=-1,oe=!1,de=!1,ne=null;for(let[I,ve]of["left","right"].entries()){let ge=Array.from(C).find(Z=>Z.handedness===ve),fe=ge&&N.getPose(ge.targetRaySpace,O),{line:me,dot:rt}=p[I];if(me.visible=rt.visible=!!fe&&!E,!fe){r.release(ve);continue}let Ae=F[ve]?.buttons[0]?.value>.5,We=Y(ve,Ae);de||=Ae;let ft=h.ray;ft.origin.copy(fe.transform.position).applyMatrix4(n.matrixWorld),ft.direction.set(0,0,-1).applyQuaternion(l.copy(fe.transform.orientation)).applyQuaternion(n.quaternion);let Qe=!E&&h.intersectObject(g,!1)[0],D=r.drag(ve,Ae,We&&!Qe,ft);if(Qe&&!D.holding){let Z=Qe.uv.x*640,te=(1-Qe.uv.y)*960,ae=P.findIndex(Q=>Z>Q.x&&Z<Q.x+Q.w&&te>Q.y&&te<Q.y+Q.h);ae>=0&&(se=ae,We&&(ne=P[ae].fn))}D.holding&&(oe=!0,e.rotate(D.delta));let T=Qe?Qe.distance:D.over?D.distance:1;me.scale.y=T,me.position.copy(ft.origin).addScaledVector(ft.direction,T/2),me.quaternion.setFromUnitVectors(a,ft.direction),rt.position.copy(ft.origin).addScaledVector(ft.direction,T-.006)}if(w=X,!de&&!ee?.buttons[4]?.pressed&&(b=!1),!b&&ne===t.play?K=!0:!b&&ne&&ne(),K&&!b&&!E){d.removeFromParent(),t.play();return}let Te=[se,si("name").textContent,si("payload").textContent,si("bot").textContent].join();Te!==y&&(_(se),y=Te),e.spin(z,oe||E,E?0:k),i.render(e.space,s)}return{reset:v,draw:L,close:()=>d.removeFromParent()}}var Ec=class extends ni{constructor(){super();let e=new bn;e.deleteAttribute("uv");let t=new Qt({side:Ht}),n=new Qt,s=new vi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Oe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new rn(e,n,6),a=new lt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Oe(e,ro(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Oe(e,ro(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Oe(e,ro(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Oe(e,ro(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Oe(e,ro(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Oe(e,ro(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ro(i){return new mi({color:0,emissive:16777215,emissiveIntensity:i})}var er=[{grip:1.16,armor:7,impact:10},{grip:.98,armor:13,impact:25},{grip:1.04,armor:16,impact:17},{grip:.94,armor:9,impact:12},{grip:1.09,armor:4,impact:5}];function Tm(i,e,t="weapon"){return e*(1-(t==="weapon"?er[i].armor:t==="impact"?er[i].impact:0)/100)}var Ji=i=>document.getElementById(i),EM=(...i)=>new U(...i),wm=[["Buggy de trilha","Turbo",183,2.5,"#59ceff"],["Monster truck","V8",188,1.95,"#ffb23a"],["Oficina m\xF3vel","Boxer",195,2.05,"#4eebcf"],["Hot rod","V8",190,2.17,"#ff7042"],["Interceptor","El\xE9trico",198,1.87,"#ffe13a"]];function Uh(i,e,t,n,s,r,o,a){let l=document.createElement("canvas");l.width=768,l.height=192;let c=l.getContext("2d");c.fillStyle="#0a1321",c.fillRect(0,0,768,192),c.fillStyle=a,c.fillRect(0,0,12,192),c.fillRect(756,0,12,192),c.textAlign="center",c.font="italic 900 130px Arial",c.fillText(e,384,141,702);let u=new Nt(l);u.colorSpace=ot;let h=new Oe(new St(r,o),new qe({map:u,toneMapped:!1}));h.position.set(t,n,s),i.add(h)}function Am(i,e,t,n){let s=new ni,r=new Ct(31,1,.06,65),o=new at,a=new gs(i),l=new Ec;s.environment=a.fromScene(l,.015).texture,a.dispose(),l.dispose(),s.environmentIntensity=.88,s.background=new Ue(792354),s.fog=new Ns(1056824,.035);let c=e.getObjectByName("Turntable");s.add(e,o),o.add(c),e.traverse(O=>{if(!O.isMesh)return;let G=O.material;if(!(G.emissiveIntensity>0&&G.emissive?.getHex())&&["Deck","Beam","Iron","Paint","Tools"].includes(G.name)){let W=so(G.name==="Deck"?"tread":"brushed");G.map=W.map,G.normalMap=W.normalMap,G.normalScale.setScalar(G.name==="Deck"?.38:.2)}});let u=new Gs(16774108,360,18,.73,.65,2);u.position.set(-2.7,6.5,3.8);let h=new Mi(9166079,1.9);h.position.set(3,3,-4);let d=new vi(16741689,96,10);d.position.set(-4,2,-3.4);let f=new vi(4636671,110,10);f.position.set(5,2.5,-3.3),s.add(u,h,d,f,new Vs(12769791,6699320,.53)),Uh(s,"CROWN  CRASH",0,4.92,-6.38,5.8,1.07,"#ffc131"),Uh(s,"SERVICE",-6.6,4.89,-6.39,4.6,1.02,"#70d8ff"),Uh(s,"PIT   /   02",6.6,4.89,-6.39,4.6,1.02,"#70d8ff");let m=document.createElement("canvas");m.width=m.height=256;let x=m.getContext("2d"),g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,"#000"),g.addColorStop(.55,"#000d"),g.addColorStop(1,"#0000"),x.fillStyle=g,x.fillRect(0,0,256,256);let p=new qe({map:new Nt(m),transparent:!0,depthWrite:!1});function S(O,G,W,X){let F=new Oe(new St(W,X),p);return F.position.set(O,.024,G),F.rotation.x=-Math.PI/2,F}let M=[],y=[],w,E=-.8,b=!matchMedia("(prefers-reduced-motion: reduce)").matches,P=0,_=10,v=1,L=()=>{Ji("turn").textContent=b?"\u2161\u3000GIRO 360\xB0":"\u25B6\u3000GIRO 360\xB0",Ji("turn").setAttribute("aria-pressed",b)};Ji("turn").onclick=()=>{b=!b,P=0,L()},L();for(let[O,G]of t.entries()){let W=document.createElement("button");W.innerHTML="<span>0"+(O+1)+"</span>"+G,W.style.setProperty("--tone",wm[O][4]),W.onclick=()=>n(O),Ji("fleet").append(W),y.push(W)}function N(O){let G=O.k,[W,X,F,C,V]=wm[G],{grip:Y,armor:$,impact:ee}=er[G];if(w&&(w.visible=!1),!M[G]){let A=O.group.clone();A.position.set(0,0,0),A.quaternion.identity(),A.visible=!0,A.traverse(oe=>{oe.userData.batchPart&&(oe.visible=!0),oe.name==="Cabine"&&(oe.visible=!1)}),A.updateMatrixWorld(!0);let k=new sn;A.traverseVisible(oe=>{oe.isMesh&&(oe.geometry.boundingBox||oe.geometry.computeBoundingBox(),k.union(oe.geometry.boundingBox.clone().applyMatrix4(oe.matrixWorld)))});let K=k.getSize(EM()),se=new at;A.position.y=.025-k.min.y,se.add(A,S(0,0,K.x*1.58,K.z*1.42));for(let oe of O.wheels)se.add(S(oe.position.x,oe.position.z,G===1?1.55:1.06,G===1?1.7:1.1));se.userData.size=K,M[G]=se,o.add(se)}w=M[G],w.visible=!0,E=-.84,P=1.1,v=w.userData.size.y*.47,Ji("menu").style.setProperty("--tone",V),Ji("name").textContent=t[G],Ji("category").textContent="0"+(G+1)+"   /   "+W,Ji("stat").textContent=O.mass.toLocaleString("pt-BR")+" kg   \u2022   "+X+"   \u2022   4\xD74",Ji("metrics").innerHTML=[["Velocidade",F+" km/h",F/210],["0 \u2013 100 km/h",C.toFixed(2).replace(".",",")+" s",1.75/C],["Ader\xEAncia",Y.toFixed(2).replace(".",",")+"\xD7",Y/1.2],["Defesa \xB7 armas","\u2212"+$+"%",$/20],["Resist\xEAncia \xB7 impacto","\u2212"+ee+"%",ee/25]].map(([A,k,K])=>'<div class="metric"><span>'+A+"</span><strong>"+k+'</strong><div><i style="width:'+K*100+'%"></i></div></div>').join(""),y.forEach((A,k)=>A.setAttribute("aria-pressed",k===G))}function z(O,G,W,X){P-=O,(W!==null||X)&&(P=2.6),b&&P<0&&(E+=O*.32),E-=X*O*2.8;let F=w.userData.size;_=Math.max(9.6,F.y*2.15+4,F.z*3.25/G),r.aspect=G,r.position.set(0,v+_*.24,_),r.lookAt(0,v,0),r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=-.285,r.projectionMatrix.elements[9]=-.075,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),o.rotation.y=E,i.render(s,r)}return{space:s,spin(O,G,W){(G||W)&&(P=2.6),P-=O,b&&P<0&&(E+=O*.32),E-=W*O*2.8,o.rotation.y=E},display:N,draw:z,rotate:O=>E+=O}}function Em(i){let e=new Float32Array(16641),t=i.geometry.attributes.position;for(let n=0;n<t.count;n++)e[Math.round(t.getX(n)/4)+64+129*(64+Math.round(t.getZ(n)/4))]=t.getY(n);return function(s,r){let o=Ye.clamp(s/4+64,0,127.999),a=Ye.clamp(r/4+64,0,127.999),l=Math.floor(o)+Math.floor(a)*129,c=o%1,u=a%1;return c+u<=1?e[l]*(1-c-u)+c*e[l+1]+u*e[l+129]:e[l+130]*(c+u-1)+(1-c)*e[l+129]+(1-u)*e[l+1]}}function Rm(i,e){let t=[];for(let n=0;n<36;n++){let s=2*Math.PI*(n+.5)/36,r=226*Math.sin(s),o=226*Math.cos(s),a=Math.PI+s,l=Math.cos(a),c=-Math.sin(a),u=1/0;for(let d=-6;d<=6;d++)u=Math.min(u,e(r+l*d,o+c*d));let h=u+2.03;t.push([r,h,o,a]),i.push([r,h,o,12.4,3.32,.24,a]);for(let d of[-4.4,4.4])i.push([r+d*l,h-1.7,o+d*c,.23,6.6,.23,a])}return t}function xs(i){let e=i.map(([s,r,o,a,l,c,u=0])=>{let h=new U(s,r,o),d=new U(a,l,c),f=new sn().setFromCenterAndSize(new U,d),m=new Fe().makeRotationY(u).setPosition(h).invert();return{center:h,box:f,inverse:m,radius:d.length()*.5}}),t=new Sn,n=new U;return(s,r)=>{for(let o of e)if(!(s.origin.distanceToSquared(o.center)>(r+o.radius)**2)&&(t.copy(s).applyMatrix4(o.inverse),t.intersectBox(o.box,n)&&t.origin.distanceToSquared(n)<=r*r))return!0;return!1}}var Qi=new U,RM=new U,oo=new U,Rc=new Pn;function Cm(i,e,t){let n=xs(i);function s(r,o){if(!o?.group.visible||o.dead>0||r.ground<2||r.speed<8||o.speed<5||r.dir.dot(o.dir)<.82)return!1;Qi.subVectors(o.p,r.p);let a=Qi.length();if(a<5||a>30||Math.abs(Qi.x*o.dir.z-Qi.z*o.dir.x)>3.8||Qi.dot(r.dir)<.92*a||(oo.copy(r.p),oo.y+=.32,Rc.set(oo,Qi.normalize()),Rc.far=a,n(Rc.ray,a)||Rc.intersectObject(t,!0).length))return!1;for(let l=1;l<a;l+=1.5)if(e(oo.x+Qi.x*l,oo.z+Qi.z*l)>oo.y+Qi.y*l)return!1;return!0}return(r,o,a,l)=>{if(r.k!==3)return;if(r.rest=Math.max(0,r.rest-o),!(a>.15&&!l&&r.dead<=0&&r.wallDistance>49)){r.charge=r.surge=0;return}if(r.surge>0)r.ground>=2&&r.speed<48&&!r.nitro&&r.force(RM.set(r.dir.x,0,r.dir.z).multiplyScalar(12)),r.surge=r.surge<=o+1e-6?0:r.surge-o;else if(!r.rest&&(r.charge=s(r,r.enemy)?r.charge+o:0,r.charge>=1-1e-6))return r.charge=0,r.surge=1.5,r.rest=16,!0}}function Cc(i){return i.surge>0?"V\xC1CUO":i.charge>0?"V\xC1CUO "+Math.floor(i.charge*100)+"%":""}var It=i=>document.getElementById(i),CM={crown:"M1 5l6 4 5-7 5 7 6-4-3 12H4zM4 19h16v3H4z",shield:"M12 1l10 4v6q-1 8-10 12Q3 19 2 11V5zm0 3L5 7v4q1 6 7 9z",camera:"M2 6h4l2-3h8l2 3h4v14H2zm10 2a5 5 0 1 0 .01 0zM12 10a3 3 0 1 1-.01 0z",menu:"M2 4h20v3H2zm0 6h20v3H2zm0 6h20v3H2z",bolt:"M12 1h8l-6 8h7L6 23l4-10H3z",boost:"M2 10l10-8 10 8v5l-10-8-10 8zm0 8l10-8 10 8v5l-10-8-10 8z",target:"M11 0h2v3a9 9 0 0 1 8 8h3v2h-3a9 9 0 0 1-8 8v3h-2v-3a9 9 0 0 1-8-8H0v-2h3a9 9 0 0 1 8-8zm1 5a7 7 0 1 0 .01 0zM12 9a3 3 0 1 1-.01 0z",gun:"M2 5l2-4 2 4v12H2zm7 0l2-4 2 4v12H9zm7 0l2-4 2 4v12h-4zM2 19h18v3H2z",left:"M18 2L6 12l12 10v-6l-5-4 5-4z",right:"M6 2l12 10L6 22v-6l5-4-5-4z",reverse:"M2 9l9-7v5h5a7 7 0 0 1 0 14H7v-4h9a3 3 0 0 0 0-6h-5v5z",gas:"M6 1h12v22H6zM8 4v3h8V4zm0 6v3h8v-3zm0 6v3h8v-3z",drift:"M6 1h12l3 7v6H3V8zm2 2L7 7h10l-1-4zm-2 7v2h3v-2zm9 0v2h3v-2zM5 15h3q4 3-2 5l1 3H4q-2-3 2-5zm10 0h3q4 3-2 5l1 3h-3q-2-3 2-5z",missile:"M6 11l-1-4 4-3 2 2Q16 1 23 1q0 7-5 12l2 2-3 4-4-1-5 5-1-6-6-1zM1 23l1-5 4 1zM17 5a2 2 0 1 0 .01 0z",mine:"M1 14l4-4h14l4 4v5l-3 2H4l-3-2zM8 9V6h8v3zm3-5V1h2v3zM3 5l2-1 2 3-2 1zm14 2l2-3 2 1-2 3z",cannon:"M1 17l9-9 6 6-9 9zm10-10q5-6 12-6 0 7-6 12zM2 11H0l7-7h2zm11 11l7-7v2l-7 7z"},Ic=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path fill-rule="evenodd" d="'+CM[i]+'"/></svg>',es=(i,e)=>{let t=It(i);t.textContent!==String(e)&&(t.textContent=e)},Im=(i,e)=>It(i).style.width=Math.max(0,Math.min(100,e))+"%";function Nh(){for(let s of It("hud").querySelectorAll("[data-art]"))s.innerHTML=Ic(s.dataset.art);for(let s of It("hud").querySelectorAll("[data-symbol]"))s.insertAdjacentHTML("afterbegin",Ic(s.dataset.symbol));let i=It("ticks");for(let s=0;s<41;s++){let r=-100+5*s;i.insertAdjacentHTML("beforeend",'<path transform="rotate('+r+' 110 113)" d="M107 9h6v'+(s%5?11:19)+'h-6z"/>')}let e=()=>{It("toolList").hidden=!0,It("moreHUD").setAttribute("aria-expanded","false")};It("moreHUD").onclick=()=>{let s=It("toolList").hidden;It("toolList").hidden=!s,It("moreHUD").setAttribute("aria-expanded",String(s))},It("toolList").addEventListener("click",e),document.addEventListener("pointerdown",s=>{!s.target.closest(".tools")&&!It("toolList").hidden&&e()});let t="",n=-1;return(s,r,o,a,l,c)=>{let u=Math.max(0,Math.ceil(s.hp));es("hp",u),es("pilotName",a),Im("lifeFill",u),It("hud").classList.toggle("critical",u<=30),es("enemyHP",o?"RIVAL  "+Math.max(0,Math.ceil(r.hp))+"%":"TREINO"),es("extra",Cc(s)||(s.repair?"REPARO  "+Math.floor(s.repair*100/3)+"%":s.k===4?"DESVIO  "+(s.recharge>0?Math.ceil(s.recharge)+"s":"OK"):""));let h=s.kind||"Missile",d=s.ammo||0;t!==h&&(t=h,It("loadIcon").innerHTML=Ic(h.toLowerCase()),It("alt").innerHTML=Ic(h.toLowerCase())+"ARMA",It("ammoTicks").innerHTML="<i></i>".repeat({Missile:3,Cannon:5,Mine:4}[h]),It("combat").dataset.kind=h);for(let[g,p]of Array.from(It("ammoTicks").children).entries())p.classList.toggle("spent",g>=d);es("loadName",d?{Missile:"M\xCDSSEIS",Cannon:"CANH\xC3O",Mine:"MINAS"}[h]:"SEM MUNI\xC7\xC3O"),es("rounds",d),It("combat").classList.toggle("empty",!d),It("combat").classList.toggle("reloading",s.delay>0&&d>0),It("alt").classList.toggle("spent",!d),It("special").classList.toggle("spent",!!c);let f=It("special").lastChild,m=c?c+" s":"ESPECIAL";f.nodeValue!==m&&(f.nodeValue=m),Im("heatLevel",100*s.heat),It("heatLevel").parentNode.parentNode.classList.toggle("hot",s.hot),es("powerName",l),es("powerTime",c?c+"s":"OK"),It("powerTime").parentNode.classList.toggle("charging",!!c),es("n2o",Math.round(s.boost));let x=Math.min(41,Math.round(s.vel.length()*3.6/5.5));if(n!==x){n=x;for(let g=0;g<41;g++)i.children[g].style.fill=g<x?g>34?"#ff653d":"#ffcf44":""}}}function Pm(i,e,t,n){let s=new rn(new bn,new Qt({metalness:.55,roughness:.38}),40);s.count=0,s.visible=!1,s.frustumCulled=!1,s.name="AmmoDebris",i.add(s);let r=Array.from({length:40},()=>({o:new lt,v:new U,color:new Ue,life:0})),o=0,a={Mine:16756285,Missile:3337727,Cannon:11897599};function l(u,h){let d=u.o.position;n(.32);for(let f=0;f<8;f++){let m=r[o++%r.length],x=f%4,g=f>=4,p=x*Math.PI/2+u.o.rotation.y,S=Math.sin(p),M=Math.cos(p);m.life=.82+Math.random()*.42,m.o.position.copy(d),m.o.position.x+=S*.57,m.o.position.z+=M*.57,m.o.position.y+=g?.36:-.31,m.o.rotation.set(0,p,0),m.color.set(g?a[u.kind]:1593742),m.v.copy(h.vel).multiplyScalar(.32).add(new U(S*(4+Math.random()*4),g?5+Math.random()*3:2,M*(4+Math.random()*4))),t(m.o.position.clone(),m.v.clone(),a[u.kind],.68,.32,!0)}}function c(u){s.count=0;for(let h of r){if((h.life-=u)<=0)continue;let d=h.o,f=d.position;h.v.y-=19*u,f.addScaledVector(h.v,u);let m=e(f.x,f.z)+.13;f.y<m&&h.v.y<0&&(f.y=m,h.v.multiplyScalar(.56),h.v.y*=-.6),d.rotation.x+=u*h.v.z,d.rotation.z+=u*h.v.x,d.scale.set(.94,.43,.09).multiplyScalar(Math.min(1,h.life*4)),d.updateMatrix(),s.setMatrixAt(s.count,d.matrix),s.setColorAt(s.count++,h.color)}s.visible=s.count>0,s.visible&&(s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0)}return{crack:l,update:c,reset(){for(let u of r)u.life=0;s.visible=!1}}}var Pc=()=>new U,IM=Ye.clamp;function Fh(i,e,t){let n=t*t-e.lengthSq(),s=i.dot(e);return n<=0?0:(s+Math.sqrt(s*s+n*i.lengthSq()))/n}function Lm(i,e,t){let n=xs(i),s=new Sn,r=Pc(),o=Pc(),a=Pc(),l=null,c=0,u=0,h=!1;function d(m){l=null,c=u=0,h=!1,m&&t(m)}let f={reset:d,request(){h=!0},get target(){return l},point:Pc(),angle:0,aligned:!1,distance:0,update(m,x,g,p,S){if(!l&&!h)return x;let M=N=>(d(N),x);if(!m.group.visible||m.dead>0)return M();if(l&&h)return M("DIRE\xC7\xC3O MANUAL");if(Math.abs(x)>.24||p||g<-.15||m.dodgeRequest||m.dodgeTicks)return M(l?"DIRE\xC7\xC3O MANUAL":"CENTRALIZE A DIRE\xC7\xC3O");if(m.speed<(l?1:2.5))return M("ACELERE PARA SEGUIR");let y=m.enemy;if(!y||!y.group.visible||y.dead>0||l&&l!==y)return M("SEM RIVAL");r.subVectors(y.p,m.p);let w=r.length(),E=m.dir.dot(r)/w;if(!l&&(w<6||w>135||E<.5))return M("MIRE \xC0 FRENTE \u2022 AT\xC9 135 M");if(w>165||E<=0||w<4.5)return M("ALVO PERDIDO");if(!e(m,y))return M("ALVO ENCOBERTO");a.set(m.dir.x,0,m.dir.z).normalize();let b=5+Math.max(0,m.speed)*.79;if(o.copy(m.p).addScaledVector(a,b).length()>234)return M("MANUAL \u2022 DOMO");s.direction.copy(a);let P=m.k===1?1.6:1.1;for(let N of[-P,0,P])if(s.origin.copy(m.p),s.origin.x+=N*a.z,s.origin.z-=N*a.x,n(s,b))return M("MANUAL \u2022 OBST\xC1CULO");l||t("PERSEGUI\xC7\xC3O ATIVA"),l=y,h=!1,c+=S,f.distance=w;let _=Fh(r,y.vel,108+m.speed);f.point.copy(y.p).addScaledVector(y.vel,Math.min(1.2,_)),o.subVectors(f.point,m.p),f.aligned=E>.925&&_<1.2,f.angle=Math.atan2(a.x*o.z-a.z*o.x,a.dot(o));let v=.88*Math.min(1,c/.32),L=IM(f.angle*2.25,-v,v);return u=Ye.damp(u,L,12,S),u}};return f}function Dm(i){let e=new at;i.add(e);function t(r,o=1){let a=document.createElement("canvas");a.width=a.height=256;let l=a.getContext("2d");for(let[h,d]of[[16,"#051625"],[8,"#fff"]])l.strokeStyle=d,l.lineWidth=h*o,l.beginPath(),r(l),l.stroke();let c=new Nt(a),u=new Os(new fs({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}));return e.add(u),u}let n=t(r=>{for(let o of[-1,1])for(let a of[-1,1])r.moveTo(128+o*58,128+a*97),r.lineTo(128+o*110,128+a*97),r.lineTo(128+o*110,128+a*53)}),s=t(r=>{r.moveTo(128,22),r.lineTo(234,128),r.lineTo(128,234),r.lineTo(22,128),r.closePath()},3.5);return(r,o)=>{if(e.visible=!!(o&&r.target),!e.visible)return;let a=Math.max(5.8,r.distance*.133);n.position.copy(r.target.p),n.position.y+=.43,n.scale.set(a,a*.79,1),s.scale.setScalar(a*.28),s.position.copy(r.point),s.position.y+=.36,s.material.depthTest=!1,s.renderOrder=18,n.material.color.set(r.aligned?5898204:16760359),s.material.color.copy(n.material.color)}}var ri=(...i)=>new U(...i),tr=[["ESTILHA\xC7O",12,"Leque frontal de 9 disparos"],["TERREMOTO",17,"Onda de impacto em 16 m"],["CAMPO MINADO",15,"Tr\xEAs minas atr\xE1s da Kombi"],["BARRAGEM",18,"Salva de tr\xEAs m\xEDsseis"],["REL\xC2MPAGO",14,"Descarga autom\xE1tica em 42 m"]],Lc=["Missile","Mine","Cannon"],la={Missile:"M\xEDsseis",Mine:"Minas",Cannon:"Canh\xE3o"};function Um({scene:i,cars:e,kit:t,props:n,solid:s,hit:r,damage:o,sound:a,burst:l,particle:c,msg:u,floor:h,player:d,ground:f,yard:m}){let x=Pm(i,h,c,a),g=null,p=[],S=[],M=ri(0,0,1),y=xs(s),w=new Pn,E=m.getObjectByName("Jumps");for(let C of e){if(C.k>=3||C.k===1)continue;let V=t("Guns");V.position.set(0,C.k===3?-.045:C.k===2?.58:C.k?.585:.56,C.k===3?1.75:C.k===2?2.19:C.k?1.61:1.01),C.group.add(V)}for(let[C,V]of[["Round",48],["Missile",14],["Mine",20]])for(let Y=0;Y<V;Y++){let $=t(C);i.add($),$.visible=!1,p.push({o:$,type:C,life:0,v:ri()})}for(let[C,[V,Y]]of[[0,-6],[-6,10],[12,15],[-17,-14],[-26,33],[46,10],[0,52],[27,-23],[-60,-5],[55,-49],[-36,61],[4,-65],[-44,-142],[-112,78],[56,146],[120,-86],[16,-102],[-133,-78],[92,110],[0,172],[-162,24],[152,46],[90,-158],[-8,-174],[-138,123],[-82,-145],[182,-25],[-185,-28]].entries()){let $=t("Ammo"),ee=C>1&&C%3===2?"Cannon":C%2?"Mine":"Missile",ie=t(ee==="Cannon"?"Round":ee);ie.scale.setScalar(ee==="Cannon"?2.7:.88),ie.position.y=1.35,ie.rotation.x=ee==="Mine"?0:-.75,$.add(ie),$.position.set(V,h(V,Y)+.98,Y),i.add($),S.push({o:$,kind:ee,icon:ie,phase:C*2.4,wait:0})}let b=new Oe(new Ko(.92,1,64),new qe({color:16744483,side:Vt,transparent:!0,depthWrite:!1}));b.rotation.x=-Math.PI/2,b.visible=!1,i.add(b);let P=new Gi(new _t().setAttribute("position",new dt(new Float32Array(45),3)),new ps({color:6093823}));P.frustumCulled=!1,P.visible=!1,i.add(P);let _=0,v=0;function L(C,V){C.kind=V,C.ammo={Mine:4,Missile:3,Cannon:5}[V]||0}function N(C,V){let Y=V.p.clone().sub(C.p),$=Y.length();if(w.set(C.p,Y.normalize()),w.far=$,y(w.ray,$)||w.intersectObject(E,!0).length)return!1;for(let ee=1;ee<$;ee+=1.5){let ie=w.ray.at(ee,ri());if(ie.y<h(ie.x,ie.z))return!1}return!0}function z(C){if(C.specialCD>0||!C.group.visible)return!1;let V=C.enemy,Y=C.k,$=C.p.distanceTo(V.p);if(Y===4&&(!V.group.visible||$>42||!N(C,V)))return C===d()&&u("SEM ALVO LIVRE \u2022 42 M"),!1;if(Y===0||Y===2||Y===3){let ee=["Round",null,"Mine","Missile"][Y],ie=Y===0?9:3;if(p.filter(A=>A.type===ee&&A.life<=0).length<ie)return!1;for(let A=0;A<ie;A++)G(C,ee,A-(ie-1)/2,!0)}else if(Y===1){b.position.copy(C.p),_=.48,a(.89);for(let ee=0;ee<28;ee++)c(C.p,ri(Math.cos(ee)*25,2,Math.sin(ee)*25),16751154,1.55,.46,!0);V.group.visible&&$<=16&&N(C,V)&&(l(V.p,!0),o(V,55))}else{v=.32,a(.7);let ee=P.geometry.attributes.position;for(let ie=0;ie<15;ie++){let A=C.p.clone().lerp(V.p,ie/14);ie&&ie!==14&&(A.y+=Math.random()*.95,A.x+=Math.random()-.5),ee.setXYZ(ie,A.x,A.y,A.z),c(A,ri(0,2,0),4717311,.84,.32,!0)}ee.needsUpdate=!0,l(V.p,!1),o(V,44)}return C.specialCD=tr[Y][1],C===d()&&u(tr[Y][0]),!0}function O(){x.reset(),_=v=0,b.visible=P.visible=!1;for(let C of e)Object.assign(C,{specialCD:0,heat:0,hot:!1,burstLeft:0,cool:0,delay:0,ammo:0,kind:null,side:1});for(let C of p)C.life=0,C.o.visible=!1;for(let C of S)C.wait=0,C.o.visible=!0}function G(C,V,Y=0,$=!1){let ee=V==="Cannon";ee&&(V="Round");let ie=p.find(ne=>ne.type===V&&ne.life<=0);if(!ie)return!1;ie.power=$?V==="Round"?10:V==="Mine"?33:23:ee?32:V==="Round"?4:42,ie.o.scale.setScalar(ee?2.9:$&&V==="Round"?1.7:1);let A=C.enemy,k=V==="Mine",K=V==="Missile";if(ie.owner=C,ie.enemy=A,ie.o.visible=!0,ie.life=k?16:K?3:1.2,ie.o.position.copy(C.p).addScaledVector(C.dir,k?-3.3:C.k===4?2.37:C.k===3?2.54:C.k===2?2.96:C.k?2.516:1.98),k)return ie.o.position.addScaledVector(ri(C.dir.z,0,-C.dir.x),Y*3.55),ie.o.position.y=h(ie.o.position.x,ie.o.position.z)+.05,ie.o.rotation.set(0,0,0),!0;ie.o.position.add(ri(C.side*(C.k===4?.585:C.k===1?.573:.48),C.k===4?.161:C.k===3?-.045:C.k===2?.58:C.k?.585:.56,0).applyQuaternion(C.group.quaternion)),C.side*=-1;let se=C.dir.clone();se.y-=.026;let oe=A.p.clone().sub(ie.o.position),de=(K?54:ee?139:108)+Math.max(0,C.speed);if(ie.locked=A.group.visible&&oe.clone().normalize().dot(se)>(K?.45:.925),ie.locked){let ne=g===A&&!K?Fh(oe,A.vel,de):oe.length()/de;se.copy(oe.addScaledVector(A.vel,ne))}else{let ne=38;for(let Te of n)if(Te.o.visible){let I=Te.o.position.clone().sub(ie.o.position),ve=I.length(),ge=I.dot(C.dir);ge>.4&&ve<ne&&Math.abs(I.x*C.dir.z-I.z*C.dir.x)<.9+ge*.055&&(se.copy(I),ne=ve)}}return $&&se.applyAxisAngle(ri(0,1,0),Y*(K?.29:.061)),ie.v.copy(se).normalize().multiplyScalar(de),ie.o.quaternion.setFromUnitVectors(M,ie.v.clone().normalize()),c(ie.o.position,C.vel.clone(),16753452,K?2:1,.115,!0),Y||a(K||ee||$?.49:.15),!0}function W(C,V,Y){C.life=0,C.o.visible=!1;let $=C.power>=20,ee=C.o.position;Y&&r(C.owner,Y,!0),$?(l(ee,!0),a(.84)):Y||l(ee,!1),V&&V.dead<=0&&(o(V,C.power),$&&V.dead<=0&&V.force(ri(0,12,0)),C.owner===d()&&V.dead<=0&&u("ACERTO  \u2212"+C.power))}function X(C,V,Y,$,ee=!1,ie=null){x.update(C),g=ie,_-=C,v-=C,P.visible=v>0,b.visible=_>0,_>0&&(b.scale.setScalar(16*(1-_/.48)),b.material.opacity=_*2);for(let A of S){if(A.wait>0){A.wait-=C,A.o.visible=A.wait<=0;continue}let k=Math.sin(V*3.4+A.phase);A.o.rotation.y=V*.72+A.phase,A.o.position.y=h(A.o.position.x,A.o.position.z)+.98+.14*k,A.icon.position.y=1.42+.14*k,A.icon.rotation.y=V*1.65;for(let K of e)if(K.group.visible&&!(K.dead>0)&&A.o.position.distanceToSquared(K.p)<5.6){x.crack(A,K),L(K,A.kind),A.wait=12,A.o.visible=!1,K===d()&&u(F(K));break}}for(let A of e)if(A.group.visible){let k=A!==d(),K=A.enemy,se=K.p.clone().sub(A.p),oe=se.length(),de=se.normalize().dot(A.dir);A.cool-=C,A.delay-=C,A.specialCD=Math.max(0,A.specialCD-C),(k?V>6&&K.group.visible&&(A.k===1?oe<15:A.k===2?oe<26&&de<-.4:A.k===4?oe<40:de>.9&&oe<32):ee)&&z(A);let ne=k?K.group.visible&&V>4&&oe<48&&de>.94:Y;if(A.k===4?(A.heat=Math.max(0,A.heat-C*(A.hot||!ne?.54:.08)),A.hot&&A.heat<.18&&(A.hot=!1),ne&&!A.hot&&A.cool<=0&&(G(A,"Round"),A.cool=.066,A.heat=Math.min(1,A.heat+.083),A.heat>=1&&(A.hot=!0,u("ARMAS \u2022 RESFRIANDO")))):A.k===3?(ne&&A.cool<=0&&!A.burstLeft&&(A.burstLeft=3),A.burstLeft&&A.cool<=0&&(G(A,"Round"),A.cool=--A.burstLeft?.083:.23)):A.cool<=0&&(k?K.group.visible&&V>4&&oe<48&&de>.94:Y)&&(G(A,"Round"),A.cool=k?.49:.117),A.delay<=0&&A.ammo&&(k?K.group.visible&&oe<36&&(A.kind==="Mine"?de<-.6:de>.78):$)){if(!G(A,A.kind))continue;A.ammo--,A.delay=k?3.5:.74}}for(let A of p)if(A.life>0){A.life-=C;let k=A.o.position,K=A.enemy;if(A.life<=0){A.o.visible=!1;continue}if(A.type==="Mine"){K.group.visible&&k.distanceTo(K.p)<3.2&&W(A,K);continue}if(A.type==="Missile"){if(K.group.visible&&A.locked){let ge=A.v.length(),fe=K.p.clone().sub(k).normalize();A.v.lerp(fe.multiplyScalar(ge),C*5).normalize().multiplyScalar(ge),A.o.quaternion.setFromUnitVectors(M,A.v.clone().normalize())}Math.random()<.5&&c(k,ri(0,1,0),13677471,.86,.35)}let se=A.v.clone().normalize(),oe=A.v.length()*C;if(w.set(k,se),w.far=oe,y(w.ray,oe)||w.intersectObject(E,!0).length){W(A);continue}let ne=k.clone();if(k.addScaledVector(A.v,C),k.y<h(k.x,k.z)){W(A);continue}let Te=new ea(ne,k),I=ge=>Te.closestPointToPoint(ge,!0,ri()).distanceTo(ge),ve=n.find(ge=>ge.o.visible&&ge.o.position.distanceToSquared(k)<17&&I(ge.o.position)<(ge.type==="Fence"?1.48:1.09));if(ve){W(A,null,ve);continue}K.group.visible&&I(K.p)<(K.k?2.02:1.57)&&W(A,K)}}let F=C=>C.ammo?la[C.kind].toUpperCase()+" \xD7"+C.ammo:"SEM CARGA";return{clear:N,step:X,reset:O,special:z,equip:L,label:F,rounds:p,boxes:S}}var PM={Missile:"#60ebff",Mine:"#ffb851",Cannon:"#c6a3ff"},LM={Missile:"M8 48 L26 30 L24 19 L34 9 L39 17 Q50 4 65 4 Q65 19 52 30 L60 35 L50 45 L39 43 L21 61 L19 50 Z M5 64 L16 53 L13 63 Z",Mine:"M4 37 L14 27 H54 L64 37 V49 L56 55 H12 L4 49 Z M21 23 V16 H47 V23 Z M31 13 V3 H37 V13 Z M10 8 L19 17 L15 21 L6 12 Z M58 8 L62 12 L53 21 L49 17 Z",Cannon:"M6 47 L28 25 L43 40 L21 62 Z M31 22 L39 14 Q50 4 63 5 Q62 18 54 26 L46 37 Z M1 53 L16 68 L20 64 L5 49 Z"};function Nm(i){let e=document.getElementById("ammoHUD"),t=e.getContext("2d"),n=new Nt(e);n.colorSpace=ot,n.generateMipmaps=!1,n.minFilter=Dt;let s=new Oe(new St(.278,.066),new qe({map:n,transparent:!0,toneMapped:!1,depthWrite:!1}));s.position.set(.344,-.116,-.695),s.rotation.y=-.32,s.visible=!1,i.add(s);let r=Object.fromEntries(Object.entries(LM).map(([c,u])=>[c,new Path2D(u)])),o=(c,u,h,d,f)=>{t.fillStyle=f,t.fillRect(c,u,h,d)},a=(c,u,h,d,f,m)=>{t.font="bold "+d+"px Bar,Arial",t.fillStyle=f,t.fillText(c,u,h,m)},l="";return(c,u)=>{let h=c.kind||"Missile",d=c.ammo||0,f=Math.ceil(c.specialCD),m=Math.round(c.heat*12),x=Math.max(0,Math.ceil(c.delay*10)),g=[h,d,f,m,c.hot,x,c.k,u].join(",");if(s.visible=u,!u||g===l)return;l=g;let p=d?PM[h]:"#ff8466",S="#abc0d6";t.clearRect(0,0,672,160),o(0,0,672,160,"#061222f2"),o(0,0,8,160,p),o(8,0,103,160,"#162938"),t.save(),t.translate(21,35),t.scale(1.14,1.14),t.fillStyle=p,t.fill(r[h]),t.restore(),a(la[h].toUpperCase(),131,65,49,"white",216),a(String(d),371,67,62,p,56);let M={Mine:4,Missile:3,Cannon:5}[h];for(let y=0;y<M;y++)o(132+y*285/M,81,285/M-6,13,y<d?p:"#36485a");a(d?x?"RECARREGANDO":h==="Mine"?"SOLTAR ATR\xC1S":"DISPARO FRONTAL":"SEM MUNI\xC7\xC3O",131,135,27,p,284),o(435,18,2,124,"#384f68"),a(c.hot?"RESFRIANDO":"METRALHADORA",454,42,24,c.hot?"#ff7150":S,200);for(let y=0;y<12;y++)o(455+y*16.6,54,13,12,y<m?y>=8?"#ff6940":"#ffd257":"#33455b");a(tr[c.k][0],454,107,28,"white",199),a(f?"ESPECIAL  "+f+"s":"ESPECIAL OK",454,138,24,f?S:"#62f2b3",195),n.needsUpdate=!0}}var Fm=`<defs>
<linearGradient id="shell" x2=".75" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#dbe4eb"/><stop offset=".8" stop-color="#8c9fae"/><stop offset="1" stop-color="#eef4fb"/></linearGradient>
<linearGradient id="face" x2=".3" y2="1"><stop stop-color="#49596d"/><stop offset=".48" stop-color="#222f41"/><stop offset="1" stop-color="#101621"/></linearGradient>
<linearGradient id="side" x2=".9" y2=".35"><stop stop-color="#eef4ff"/><stop offset=".4" stop-color="#bac8d6"/><stop offset=".8" stop-color="#77899b"/><stop offset="1" stop-color="#d2dfe9"/></linearGradient>
<radialGradient id="cap" cx=".34" cy=".23" r=".79"><stop stop-color="#4d5a6c"/><stop offset=".85" stop-color="#162131"/><stop offset="1" stop-color="#070d17"/></radialGradient>
<pattern id="knurl" width="6" height="6" patternUnits="userSpaceOnUse"><circle r="1.25" cx="2" cy="2" fill="#101929" opacity=".47"/></pattern>
<linearGradient id="sunset" x2="0" y2="1"><stop stop-color="#af623e"/><stop offset="1" stop-color="#ffd893"/></linearGradient>
</defs>`,an="#ffca38",ts="#63e6fa",nr="#f6f9ff",At=(i,e,t,n=20,s=nr,r="middle",o="Bar,Arial,sans-serif")=>`<text x="${i}" y="${e}" fill="${s}" text-anchor="${r}" font-size="${n}" font-family="${o}" font-weight="700">${t}</text>`,on=(i,e,t,n,s,r,o="none")=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" rx="${s}" fill="${r}" stroke="${o}" stroke-width="2"/>`,Ti=(i,e,t,n,s="none")=>`<circle cx="${i}" cy="${e}" r="${t}" fill="${n}" stroke="${s}" stroke-width="2"/>`,ct=(i,e,t="none",n=2)=>`<path d="${i}" fill="${e}" stroke="${t}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"/>`,Uc=(i,e)=>i?`<g transform="translate(1200 0) scale(-1 1)">${e}</g>`:e,_s=(i,e,t,n,s=nr)=>Ti(i,e+3,t+2,"#050b12")+Ti(i,e,t,"url(#cap)","#627185")+At(i,e+t*.39,n,t*1.12,s),Oh=(i,e,t)=>Ti(i,e+5,t+10,"#070e19","#687684")+Ti(i,e+4,t+5,"url(#face)")+Ti(i,e,t,"url(#cap)","#768695")+Ti(i,e,t-6,"url(#knurl)","#121d29"),DM=ct("M584 146l8 7 8-12 8 12 8-7-4 19h-24zM589 169h22",an,an);function en(i,e,t,n,s,r,o=337,a=r){let l=i?1182:18,c=i?"end":"start",u=i?an:ts,h=e===384?"M278 384H487L544 327V168":`M278 ${e}H${o}L${o+Math.min(68,Math.abs(a-e))} ${a}L${s} ${r}`;return'<g class="pin">'+Uc(i,ct(h,"none","#0b1321",5)+ct(h,"none",u,2)+Ti(s,r,5.5,u,"#0e1927"))+At(l,e-(n.length>1?17:4),t,26,nr,c)+n.map((d,f)=>At(l,e+(n.length>1?9:22)+f*24,d,20,u,c)).join("")+"</g>"}function Om(){let i=ct("M434 116Q485 51 532 99Q595 137 557 223L511 276Q475 399 433 414Q367 435 362 370Q360 316 403 210Z","url(#side)","#edf4ff",3)+ct("M410 203Q446 225 485 227Q465 350 421 398Q404 417 381 395Q349 371 410 203","url(#shell)")+ct("M413 227Q447 250 475 242Q444 390 401 401Q363 396 381 325Z","url(#knurl)")+ct("M539 103Q581 101 581 155L574 193L538 208L527 165Z","#798795","#0e1827",3)+ct("M540 112Q570 111 576 141L572 184L545 193Z","url(#shell)")+ct("M482 216L522 212L502 280Q491 308 455 285Q432 261 463 236Z","#334456","#586c82",3)+ct("M484 219L515 214L496 278Q485 299 463 280Q445 260 471 239Z","url(#shell)")+ct("M391 172Q406 89 502 64Q574 46 565 138Q559 221 500 232L431 237Q382 234 391 172Z","url(#shell)","#ecf7ff",3)+ct("M397 166Q418 93 501 70Q566 53 559 128Q551 192 480 215Q389 230 397 166Z","url(#face)","#8694a4",3)+ct("M411 139Q455 68 530 73","none","#93a2b6",2)+Oh(460,118,26)+Ti(421,170,12,"#131d2e","#718193")+Ti(533,113,3,"#afffff");return[0,1].map(e=>Uc(e,i)+_s(e?686:514,145,19,e?"B":"Y")+_s(e?732:468,186,19,e?"A":"X")+(e?on(771,166,16,8,4,"none","#dbe5f1"):ct("M415 166h12M415 170h12M415 174h12","none",nr,1.6))+At(e?795:405,32,e?"DIREITO":"ESQUERDO",18,e?an:ts)+en(e,43,e?"Acelerar":"Frear e dar r\xE9",["Gatilho frontal"],575,142,534,51)+en(e,128,e?"Anal\xF3gico direito":"Dire\xE7\xE3o",e?["Clique \xB7 Metralhadora","\u2191 Seguir    \u2193 Especial","\u2194 Esquiva da Vespa"]:["\u2194 Virar","Clique \xB7 Arma equipada"],432,117,350)+en(e,230,e?"Freio de m\xE3o":"Menu de pausa",[e?"Bot\xE3o B":"Menu ou toque em Y"],498,151,339,151)+en(e,304,e?"Nitro":"Guia de controles",[e?"Bot\xE3o A":"Segure Y"],e?451:514,e?195:145,331,256)+en(e,389,e?"Volante / alavanca":"Segurar volante",[e?"Lateral \xB7 Puxe para si":"Aperte a lateral"],487,269,316,352)).join("")}function UM(){let i=ct("M388 104Q391 52 415 39H471Q488 48 489 100Z","url(#face)","#8295a8")+ct("M362 143L377 88Q390 65 492 77L511 112Z","#667482","#a9b9cc")+ct("M600 108L502 102C441 74 379 95 359 165C338 243 303 370 350 394C403 425 443 300 479 290L600 288Z","url(#face)","#a9baca",3)+ct("M600 111L506 106Q387 55 359 177L330 309Q326 373 354 380Q383 381 433 288L469 266L600 268Z","url(#shell)")+ct("M600 112L506 107C422 80 367 104 362 184Q355 243 448 261L490 287H600Z","url(#face)")+ct("M351 245Q356 273 422 277Q366 402 344 365Q329 342 351 245","url(#knurl)")+ct("M361 189Q361 252 451 263","none",an,4),e=ct("M479 212h26v25h25v26h-25v25h-26v-25h-25v-26h25Z","url(#face)","#8b9cb0",2);return Uc(0,i)+Uc(1,i)+on(581,118,38,146,6,"#233044")+DM+Oh(435,172,35)+Oh(708,250,35)+Ti(492,250,45,"#0b111e")+e+_s(765,131,18,"Y",an)+_s(723,172,18,"X",ts)+_s(807,172,18,"B","#ff8274")+_s(765,213,18,"A","#95f299")+_s(544,154,12,"\u25E7")+_s(656,154,12,"\u2630")+At(442,64,"LT",17)+At(441,94,"LB",16)+At(758,64,"RT",17)+At(759,94,"RB",16)+[0,1].map(t=>en(t,38,t?"Acelerar":"Frear e dar r\xE9",[t?"RT \xB7 Gatilho":"LT \xB7 Gatilho"],412,56,347)+en(t,111,t?"Metralhadora":"Arma equipada",[t?"RB \xB7 Superior":"LB \xB7 Superior"],394,88,325)+en(t,187,t?"Y  C\xE2mera   X  Especial":"Dire\xE7\xE3o",t?["A  Nitro    B  Drift"]:["Anal\xF3gico L \xB7 L3 rep\xF5e"],t?376:399,172,310)+en(t,278,t?"Olhar ao redor":"Direcional",t?["Anal\xF3gico R \xB7 R3 atr\xE1s"]:["\u2191 M\xFAsica    \u2193 Seguir","\u2194 Esquiva da Vespa"],t?451:456,250,351)+en(t,384,t?"Garagem":"Abrir controles",[t?"Start \xB7 Fora do VR":"Select / View"],544,168,396,384)).join("")}function NM(){let i=[["W","Acelerar"],["S","Frear e dar r\xE9"],["A  D","Virar"],["Shift","Nitro"],["Espa\xE7o","Drift"],["R","Menu de pausa"],["T","Seguir"],["Z  X","Esquiva da Vespa"],["C","Trocar c\xE2mera"],["Q","Olhar para tr\xE1s"],["G","Gravar drone"],["Esc","Garagem"]];return ct("M591 57Q485 64 485 178V279Q488 400 595 401Q699 402 705 277V180Q705 62 591 57Z","url(#face)","#9baec1",3)+ct("M590 63Q490 67 491 175V204L588 196Z","url(#shell)")+ct("M600 63Q701 67 699 175V204L601 196Z","url(#side)")+on(576,98,38,91,19,"#0e1723")+on(583,109,24,60,12,"url(#face)",an)+Array.from({length:6},(t,n)=>ct("M587 "+(117+9*n)+"h16","none","#748191")).join("")+At(537,154,"F",30,"#152034")+At(651,154,"E",30,"#152034")+At(595,253,"V",30,an)+At(595,282,"Especial",21)+At(595,306,"Clique central",19,ts)+At(595,351,"\u2194",31,an)+At(595,374,"Arrastar \xB7 Olhar",17)+At(486,37,"Metralhadora",22,ts)+At(711,37,"Arma equipada",22,an)+ct("M486 50l45 62","none",ts)+ct("M707 50l-53 62","none",an)+i.map(([t,n],s)=>{let r=s<6?20:859,o=34+70*(s%6);return on(r,o-23,100,48,8,"#10192b","#65798c")+on(r+3,o-21,94,39,6,"url(#face)")+At(r+50,o+6,t,22,s<6?ts:an)+At(r+118,o+8,n,23,nr,"start")}).join("")}function FM(){let i=on(295,72,610,300,35,"#111722","#8696ac")+on(306,83,588,278,26,"url(#sunset)")+ct("M306 195l53-34 29 18 54-45 51 45 26-7 52 33 103-61 38 22 41-24 75 32 66-24v179q0 32-26 32H332q-26 0-26-32Z","#964c35")+ct("M306 211l588-9v132q0 27-26 27H332q-26 0-26-27Z","#b97046")+ct("M575 207L414 361H760L618 207Z","#d89a64")+ct("M565 271l10-34h49l12 34","none","#202b3a",6)+on(555,260,90,35,6,"#1c2432")+on(561,265,78,12,3,"#2876e6")+[552,629].map(e=>on(e,270,20,38,3,"#151925")+on(e+1,273,18,5,2,"#ff584b")).join("")+on(332,101,84,30,6,"#141f30")+At(374,122,"DRONE",17)+on(766,101,108,30,6,"#16283e")+At(820,122,"C\xC2MERA",17)+on(788,165,86,32,6,"#123e52")+At(831,187,"SEGUIR",17,ts);for(let[e,t,n,s,r]of[[325,295,54,"\u25C0"],[386,295,54,"\u25B6"],[325,244,54,"\xAB"],[386,244,54,"\xBB"],[665,245,52,"ESP",an],[723,245,45,"TIRO","#c3381b"],[775,245,47,"ITEM","#06657b"],[828,245,54,"N\u2082O"],[690,298,74,"DRIFT"],[772,298,45,"R\xC9"],[823,298,59,"G\xC1S",an]])i+=on(e,t,n,40,9,r||"#1b2330")+At(e+n/2,t+26,s,17,r===an?"#151e2a":nr);return i+en(0,51,"Gravar v\xEDdeo",["Drone \xB7 Sem \xE1udio"],340,112,316)+en(0,154,"Olhar ao redor",["Arraste na pista"],479,201,336)+en(0,260,"Esquiva da Vespa",["\xAB   ou   \xBB"],323,263,312)+en(0,376,"Virar",["Segure \u25C0 ou \u25B6"],334,335,306)+en(1,51,"Trocar c\xE2mera",["Cabine ou externa"],329,114,297)+en(1,163,"Perseguir",["Toque em Seguir"],326,179,299)+en(1,257,"Combate e nitro",["Especial \xB7 Tiro","Arma equipada \xB7 Nitro"],320,265,298)+en(1,376,"Pilotagem",["Drift \xB7 R\xE9 \xB7 G\xE1s"],323,338,298)}var Dc=["Quest 3","GameSir","Teclado e mouse","Celular","Como jogar"],OM=["Menu ou Y pausa. Segure Y para o guia. Para repor o carro, abra o menu de pausa.","\u2190 \u2192 carro\u3000 \xB7\u3000 Anal\xF3gico D gira\u3000 \xB7\u3000 X modo\u3000 \xB7\u3000 Y arma\u3000 \xB7\u3000 A pilotar","Garagem \xB7 \u2190 \u2192 carro \xB7 Arraste para girar \xB7 T modo \xB7 E arma \xB7 Enter pilotar \xB7 H guia \xB7 M m\xFAsica.","Os bot\xF5es de toque aparecem em paisagem quando n\xE3o h\xE1 controle conectado.","Ao vencer ou perder, pressione A ou Enter para a revanche."],BM=[["Coroa","Passe pelo feixe dourado. Some 90 segundos de posse para vencer. Se o l\xEDder explodir, a coroa cai."],["Seguir","Com a dire\xE7\xE3o neutra, acelere at\xE9 9 km/h e mire no rival entre 6 e 135 m. Esterce para retomar o controle."],["Mira","O losango antecipa o disparo. Verde indica alinhamento. Voc\xEA controla os tiros e o acelerador."],["Arsenal","Escolha a arma na garagem. Caixas azuis trocam a carga. Cada carro tem um especial ofensivo com recarga pr\xF3pria."],["Domo","Volte ao centro quando a malha ficar laranja. O contato destr\xF3i o carro e devolve a coroa ao centro."],["Nitro e drone","Solte o nitro para recarregar. No modo tela, use Drone ou G para gravar sem \xE1udio. Salve o v\xEDdeo antes de sair."]];function Bm(i,e){let t=0,n=i.querySelector("nav"),s=i.querySelector("article"),r=i.querySelector("aside"),o=[Om,UM,NM,FM];function a(l){t=(l+Dc.length)%Dc.length,Array.from(n.children).forEach((c,u)=>c.setAttribute("aria-pressed",u===t)),s.innerHTML=t===4?'<div class="rules">'+BM.map(([c,u],h)=>`<div><strong>0${h+1}\u3000${c}</strong><p>${u}</p></div>`).join("")+"</div>":`<svg role="img" aria-label="Comandos de ${Dc[t]}" viewBox="0 0 1200 440" xmlns="http://www.w3.org/2000/svg">${Fm}${o[t]()}</svg>`,r.textContent=OM[t],s.scrollTop=0}return Dc.forEach((l,c)=>{let u=document.createElement("button");u.textContent=l,u.onclick=()=>a(c),n.append(u)}),i.querySelector("#close").onclick=e,{open(l){i.hidden=!1,a(l),i.querySelector("#close").focus({preventScroll:!0})},move:l=>a(t+l)}}function km(){return`<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1280" viewBox="0 0 1200 640">
 ${Fm}${on(2,2,1196,636,35,"#0c1626","#618099")}
 ${At(38,59,"CONTROLES",37,nr,"start")}${At(1162,57,"QUEST 3    /    PAUSA",25,an,"end")}
 ${ct("M38 85H1162M38 550H1162","none","#42546a")}
 <g transform="translate(0 93)">${Om()}</g>
 ${At(38,602,"Teste os bot\xF5es",26,ts,"start")}${At(1162,602,"Y   \u2022   Voltar \xE0 pista",27,an,"end")}
 </svg>`}function zm(i,e){let t=new at,n=[];t.name="Guia Quest",t.visible=!1,e.add(t),t.position.set(0,0,-1.64);let s=null,r=!1,o=!1,a=!1;function l(X,F,C){let V=new Oe(X,new qe({...F,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return V.renderOrder=1e4+C,V.frustumCulled=!1,t.add(V),V}function c(){if(t.children.length)return;l(new Hn(5,16,12),{color:198419,side:Ht,opacity:.69},0);let X="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(km()),F=new qi().load(X,()=>{o=!0});F.colorSpace=ot,F.anisotropy=4,u=l(new St(1.88,1.0026667),{map:F},1);for(let C=0;C<2;C++)for(let[V,Y,$,ee,ie]of[[0,570,156,15,1.95],[1,482,254,24,1.45],[3,460,118,35,1],[4,468,186,22,1],[5,514,145,22,1]]){let A=l(new ks(ee*.001566667,.004,8,40),{color:C?16763698:4258559},2);A.position.set((C?600-Y:Y-600)*.001566667,(227-$)*.001566667,.004),A.scale.y=ie,n.push({ring:A,s:C,i:V})}}let u,h,d,f,m=0,x="",g={},p=!1,S=new Pn,M=new U,y=new Mt,w=["Continuar","Controles","Repor carro","Voltar \xE0 garagem","Sair do VR"],E=new U(0,1,0),b=new at;i.add(b);function P(X,F,C){let V=new Oe(X,new qe({color:F,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return V.renderOrder=1e4+C,V.visible=!1,b.add(V),V}let _=["left","right"].map((X,F)=>{let C=F?16763973:4779775,V=P(new Gn(.0016,.0016,1,8),C,4),Y=P(new Hn(.009,12,8),C,5);return V.name="Raio "+X,Y.name="Cursor "+X,{line:V,dot:Y,side:X,color:C}});function v(){b.visible=!1}function L(X,F,C,V){b.visible=!0,i.updateWorldMatrix(!0,!0);let Y=-1,$=-1;for(let{side:ee,color:ie,line:A,dot:k}of _){A.visible=k.visible=!1;let K=Array.from(X.session.inputSources).find(I=>I.handedness===ee&&I.targetRaySpace&&I.gamepad),se=K&&X.getPose(K.targetRaySpace,F)?.transform;if(!se)continue;M.set(0,0,-1).applyQuaternion(y.copy(se.orientation)),S.ray.set(se.position,M).applyMatrix4(i.matrixWorld);let oe=S.intersectObject(x==="pause"?h:u,!1)[0],de=oe?oe.distance:1.35;if(A.visible=!0,A.scale.y=de,A.position.copy(se.position).addScaledVector(M,de/2),A.quaternion.setFromUnitVectors(E,M),!oe||(k.visible=!0,k.position.copy(se.position).addScaledVector(M,de-.004),k.material.color.setHex(ie),x!=="pause"||oe.uv.x<.064||oe.uv.x>.936))continue;let ne=(1-oe.uv.y)*1100-210;if(ne<0||ne>=w.length*144||ne%144>128)continue;Y=Math.floor(ne/144),k.material.color.setHex(16777215);let Te=ee==="left"?"l":"r";C[Te]&&!V[Te]&&$<0&&($=Y)}return{hover:Y,chosen:$}}function N(X){if(!h){let C=document.createElement("canvas");C.width=1e3,C.height=1100,f=C.getContext("2d"),d=new Nt(C),d.colorSpace=ot,h=l(new St(1.05,1.155),{map:d},3)}let F=f;F.fillStyle="#091626",F.fillRect(0,0,1e3,1100),F.fillStyle="#ffc538",F.fillRect(0,0,12,1100),F.font="bold 34px Bar",F.fillText("CROWN CRASH     /     QUEST 3",64,72),F.fillStyle="white",F.font="88px Race",F.fillText(X?"FIM DE PARTIDA":"PAUSA",64,170),w.forEach((C,V)=>{F.fillStyle=V===m?"#ffc538":"#182e47",F.fillRect(64,210+V*144,872,128),F.fillStyle=V===m?"#081524":"white",F.font="bold 45px Bar",F.fillText((V===m?"\u203A   ":"")+(X&&V===0?"Ver resultado":C),99,291+V*144)}),F.fillStyle="#93e0ff",F.font="bold 31px Bar",F.fillText("Anal\xF3gico + A    /    Aponte e use o gatilho",64,1e3),F.fillText("Menu ou Y para fechar",64,1051),d.needsUpdate=!0}function z(X,F,C,V){v(),x=X,t.visible=!0,p=!0,m=0,x==="pause"&&N(V),u.visible=x==="guide";for(let Y of n)Y.ring.visible=!1;h&&(h.visible=x==="pause"),t.updateWorldMatrix(!0,!0)}function O(){v(),s=null,r=a=t.visible=p=!1,x="",g={}}function G(){v(),x="",t.visible=!1,a=!0}function W(X,F,C,V,Y,$){let ee=!!C?.buttons[5]?.pressed,ie=!!C?.buttons[7]?.pressed,A=!!V?.buttons[4]?.pressed,k=!!V?.buttons[5]?.pressed,K=C?.axes[3]||V?.axes[3]||0,se={down:ee,menu:ie,a:A,b:k,stick:K,l:(C?.buttons[0]?.value||0)>.5,r:(V?.buttons[0]?.value||0)>.5},oe=g;g=se;let de=A||k||ie||ee||[C,V].some(ve=>ve&&(ve.buttons[0]?.value>.12||ve.buttons[3]?.pressed||ve.buttons[4]?.pressed||Math.hypot(ve.axes[2],ve.axes[3])>.3));if(a)return a=!!de,!0;if(!ee&&r&&(r=!1,s=null),Y||ie&&!oe.menu||t.visible&&ee&&!oe.down)return s=null,r=ee,t.visible?G():z(Y&&o?"guide":"pause",X,F,$.winner),!0;if(!t.visible)return ee&&!r?(s??=performance.now(),performance.now()-s>=600&&(r=!0,z(o?"guide":"pause",X,F,$.winner))):!ee&&s!==null&&(s=null,C&&z("pause",X,F,$.winner)),t.visible;let{hover:ne,chosen:Te}=L(X,F,se,oe);if(x==="guide"){for(let{ring:ve,s:ge,i:fe}of n){let me=ge?V:C;ve.visible=!!me&&(me.buttons[fe]?.value>.12||fe===3&&Math.hypot(me.axes[2],me.axes[3])>.35)}return!0}if(p)return p=!!de,!0;if(k&&!oe.b)return G(),!0;se.hover=ne;let I=m;return ne>=0&&ne!==oe.hover&&(I=ne),Math.abs(K)>.65&&Math.abs(oe.stick||0)<.65&&(I=(m+Math.sign(K)+w.length)%w.length),m!==I&&(m=I,N($.winner)),A&&!oe.a&&(Te=m),Te<0||(Te===1?o&&z("guide",X,F,$.winner):(G(),Te===2&&!$.winner&&$.recover(),Te===3&&(O(),$.garage()),Te===4&&$.exit())),!0}return{prepare:c,reset:O,step:W,get visible(){return t.visible},get page(){return x},get selected(){return m}}}var ca=90;function Vm(i){let e=new U,t=new U;return{spot:e,holder:null,winner:null,enabled:!1,reset(s,r,o){this.enabled=o,this.winner=this.holder=null,this.players=[s,r],s.possession=r.possession=0,this.home()},home(){e.set(0,i(0,16)+1,16),t.copy(e)},drop(s,r=!1){this.holder===s&&(this.holder=null,r||Math.hypot(s.p.x,s.p.z)>200?this.home():e.copy(t),e.y=i(e.x,e.z)+1)},step(s){if(!this.enabled||this.winner)return;if(!this.holder){let o=16;for(let a of this.players){let l=a.p.distanceToSquared(e);a.group.visible&&a.dead<=0&&l<o&&(o=l,this.holder=a,t.copy(e))}}let r=this.holder;r&&(e.copy(r.p),r.ground>=2&&r.p.y-i(r.p.x,r.p.z)<2.6&&t.copy(r.p),r.possession+=s,r.possession>=ca-1e-6&&(r.possession=ca,this.winner=r))},bearing(s){let r=this.holder===s?s.enemy.p:e;if(this.holder===s&&!s.enemy.group.visible)return"PROTEJA";let o=r.x-s.p.x,a=r.z-s.p.z,l=Math.atan2(s.dir.x*a-s.dir.z*o,s.dir.x*o+s.dir.z*a);return["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(8+Math.round(l*4/Math.PI))%8]+" "+Math.round(Math.hypot(o,a))+" m"}}}function Gm(i){let e=new at,t=[],n=[];for(let l=0;l<16;l++){let c=l*Math.PI/8,u=l%2?.37:1;t.push(.83*Math.sin(c),0,.83*Math.cos(c),Math.sin(c),u,Math.cos(c));let h=l*2,d=(h+2)%32;n.push(h,d,h+1,h+1,d,d+1)}let s=new _t;s.setAttribute("position",new it(t,3)),s.setIndex(n),s.computeVertexNormals();let r=new Qt({color:16759312,emissive:16755712,emissiveIntensity:1.16,metalness:.61,roughness:.24,side:Vt});e.add(new Oe(s,r));let o=new Oe(new ks(.83,.11,6,32),r);o.rotation.x=Math.PI/2,e.add(o);let a=new Oe(new Gn(.12,1,14,10),new qe({color:16761392,transparent:!0,opacity:.22,depthWrite:!1,blending:xn}));return a.position.y=5,e.add(a),i.add(e),(l,c,u,h)=>{e.visible=u&&l.enabled&&!h,e.visible&&(a.visible=!l.holder,e.position.copy(l.spot),e.position.y+=(l.holder?2.65:1.05)+Math.sin(c*3)*.18,e.scale.setScalar(l.holder?.83:1.35),e.rotation.y=c*1.8)}}function Bh(i,e=!1){let t=document.createElement("canvas");t.width=1024,t.height=160;let n=t.getContext("2d"),s=new Nt(t);s.colorSpace=ot;let r=new Oe(new St(e?.39:.278,e?.061:.06),new qe({map:s,toneMapped:!1,depthTest:!e,depthWrite:!1,transparent:!0}));r.name=e?"Resultado VR":"Placar VR",e?(r.position.set(0,-.108,-.69),r.renderOrder=999):(r.position.set(-.344,-.116,-.695),r.rotation.y=.32),r.visible=!1,i.add(r);let o="";return(a,l,c)=>{r.visible=a,!(!a||o===l+c)&&(o=l+c,n.fillStyle="#091420",n.fillRect(0,0,1024,160),n.textAlign="center",n.font="bold 58px sans-serif",n.fillStyle="#ffcc32",n.fillText(l,512,66,992),n.font="bold 50px sans-serif",n.fillStyle="#baf5ff",n.fillText(c,512,135,992),s.needsUpdate=!0)}}var ua=Ye.clamp;function Nc(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function kM(){let e=Nc(822),t=new Float32Array(256*256),n=new Uint8Array(256*256*4);for(let o=4;o<=128;o*=2){let a=Float32Array.from({length:o*o},()=>e()-.5);for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=c*o/256,h=l*o/256,d=Math.floor(u),f=Math.floor(h),m=u-d,x=h-f,g=m*m*(3-2*m),p=x*x*(3-2*x),S=(d+1)%o,M=(f+1)%o;t[l*256+c]+=((1-p)*((1-g)*a[f*o+d]+g*a[f*o+S])+p*((1-g)*a[M*o+d]+g*a[M*o+S]))*(4/o)**.62}}let s=(o,a)=>t[(o&255)+256*(a&255)];for(let o=0;o<256*256;o++){let a=o%256,l=o>>8;n[o*4]=ua(128+820*(s(a+1,l)-s(a-1,l)),0,255),n[o*4+1]=ua(128+820*(s(a,l+1)-s(a,l-1)),0,255),n[o*4+2]=ua(128+t[o]*178,0,255),n[o*4+3]=ua(128+550*(s(a,l)-s(a+4,l+3)),0,255)}let r=new zn(n,256,256);return r.wrapS=r.wrapT=un,r.generateMipmaps=!0,r.magFilter=Dt,r.minFilter=eh,r.needsUpdate=!0,r}function Hm(i,e,t){let n=e.geometry.attributes.position,s=129,r=new Uint8Array(s*s);for(let m=0;m<n.count;m++){let x=Math.round(n.getX(m)/4)+64,g=Math.round(n.getZ(m)/4)+64;r[g*s+x]=ua(-n.getY(m)*700,0,255)}let o=new zn(r,s,s,Jr);o.magFilter=o.minFilter=Dt,o.needsUpdate=!0;let a=document.createElement("canvas");a.width=a.height=256;let l=a.getContext("2d"),c=new Nt(a);c.flipY=!1,c.generateMipmaps=!1,c.minFilter=Dt,l.fillStyle="black",l.fillRect(0,0,256,256);let u={time:{value:0},bed:{value:o},detail:{value:kM()},tracks:{value:c}};i.material=new Bt({uniforms:u,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 worldPos;
 void main(){worldPos=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);}`,fragmentShader:`varying vec3 worldPos;
 uniform float time;uniform sampler2D bed,detail,tracks;
 void main(){
 vec2 p=worldPos.xz;
 vec3 E=normalize(cameraPosition-worldPos);
 vec4 large=texture2D(detail,p/15.-time*vec2(.025,.014));
 vec4 mid=texture2D(detail,vec2(.81*p.x+.59*p.y,.81*p.y-.59*p.x)/6.-vec2(.041,-.027)*time);
 vec4 fine=texture2D(detail,p/2.4+vec2(.021,-.055)*time);
 float depth=clamp((texture2D(bed,p/516.+.5).r-.32)*1.7,0.,1.);
 float grain=mid.a*.42+fine.a*.36+large.b*.22-.5;
 vec2 slope=(large.rg-.5)*.27+(mid.rg-.5)*.23+(fine.rg-.5)*.15;
 vec2 uv=(p-vec2(27.,4.))/46.+.5;
 float wake=texture2D(tracks,uv+slope*.03).r;
 vec3 N=normalize(vec3(slope.x,1.,slope.y)+wake*vec3(mid.r-.5,.0,mid.g-.5));
 vec3 refl=reflect(-E,N);
 vec3 S=normalize(vec3(-.49,.29,.8));
 float fresnel=.045+.84*pow(1.-max(dot(E,N),0.),4.);
 float sun=max(0.,dot(refl,S));
 vec3 gold=vec3(1.,.714,.39);
 vec3 sky=mix(vec3(1.1,.70,.41),vec3(.1,.43,.79),smoothstep(.0,.68,abs(refl.y)))+gold*.43*pow(sun,9.);
 vec3 water=mix(vec3(.21,.85,.69),vec3(.008,.22,.32),depth);
 water+=vec3(.01,.22,.18)*(.6*large.b-.25+grain)+vec3(.02,.145,.14)*dot(N.xz,S.xz);
 float caustic=1.-smoothstep(0.,.047,abs(mid.b+.28*fine.b-.61));
 water+=caustic*vec3(.096,.215,.166)*(1.-depth*.64);
 float swash=1.-smoothstep(.04,.32,depth+.08*sin(2.*time+large.b*8.)+.08*grain);
 float foam=clamp(swash*(.64+grain*2.)+wake*(1.6+grain*3.),0.,1.);
 vec3 color=mix(water,sky,fresnel);
 color+=gold*(.24*pow(sun,24.)+.53*pow(sun,168.)+2.3*pow(sun,1080.));
 color=mix(color,vec3(.82,.975,1.)+grain*.18,foam);
 gl_FragColor=vec4(color,min(.97,.42+depth*.42+fresnel*.43+foam*.45));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),i.renderOrder=-1;let h=0,d=0,f=new U;return(m,x)=>{if(u.time.value=m,m-h<1/32)return;let g=m-h;h=m,d>0&&(l.fillStyle="rgba(0,0,0,"+(1-Math.exp(-g*2.25))+")",l.fillRect(0,0,256,256),d-=g,c.needsUpdate=!0,d<=0&&(l.fillStyle="black",l.fillRect(0,0,256,256)));for(let p of t){if(!x||!p.group.visible||!p.wet||!p.ground||p.vel.length()<.7)continue;let S=Math.min(1,p.vel.length()/17);for(let M=0;M<4;M++){if(!p.vc.GetWheel(M).HasContact())continue;p.wheels[M].getWorldPosition(f);let y=(f.x-4)*256/46,w=(f.z+19)*256/46;l.save(),l.translate(y,w),l.rotate(-Math.atan2(p.vel.x,p.vel.z)),l.fillStyle="rgba(255,255,255,"+(.27+.68*S)+")",l.beginPath(),l.ellipse(0,-2,p.k?3:2,3+S*6,(M%2?-1:1)*.41,0,Math.PI*2),l.fill(),l.restore()}d=2,c.needsUpdate=!0}}}function Wm(i,e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));for(let[s,[r,o]]of Object.entries(n)){let[a,l]=s.split("/"),c=i[a].getObjectByName(l),u=4+t;u+=r,(c.isMesh?[c]:c.children).forEach(({geometry:d,material:f},m)=>{let x=o[m];if(d.attributes.position.count!==x)throw Error("Bake incompat\xEDvel \u2022 "+s);let g=new Uint8Array(3*x),p=new Uint8Array(e,u,x);for(let S=0;S<x;S++)g.fill(p[S],3*S,3*S+3);u+=x,d.setAttribute("color",new dt(g,3,!0)),f.vertexColors=!0})}}function Xm(){let e=Nc(691),t=new Uint8Array(256*256*4),n=new Float32Array(256*256);for(let a of[4,8,16,32,64,128,256]){let l=Float32Array.from({length:a*a},()=>e()-.5);for(let c=0;c<256;c++)for(let u=0;u<256;u++){let h=u*a/256,d=c*a/256,f=Math.floor(h),m=Math.floor(d),x=(f+1)%a,g=(m+1)%a,p=h-f,S=d-m;p*=p*(3-2*p),S*=S*(3-2*S),n[c*256+u]+=((1-S)*(l[m*a+f]*(1-p)+l[m*a+x]*p)+S*(l[g*a+f]*(1-p)+l[g*a+x]*p))*(4/a)**.46}}let s=(a,l)=>n[(l&255)*256+(a&255)],r=a=>Ye.clamp(a,0,255);for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=4*(a*256+l);t[c]=r(128+(s(l+1,a)-s(l-1,a))*596),t[c+1]=r(128+(s(l,a+1)-s(l,a-1))*596),t[c+2]=r(128+s(l,a)*150),t[c+3]=r(127+170*(e()-.5))}let o=new zn(t,256,256);return o.wrapS=o.wrapT=un,o.generateMipmaps=!0,o.minFilter=_n,o.magFilter=Dt,o.needsUpdate=!0,o}function qm(i,e){let t=i.material,n=i.geometry,s=t.name.startsWith("Strata"),r=["Tread","Rubber"].includes(t.name),o=["Cobalt","Inferno","Ochre","Volta","Laguna","Copper","Sulfur","Pearl"].includes(t.name);if(s||r||o){if(!n.userData.projected){let a=n.attributes.position,l=n.attributes.normal,c=new Float32Array(a.count*2),u=s?.092:r?3.4:1.3;for(let h=0;h<a.count;h++){let d=Math.abs(l.getX(h)),f=Math.abs(l.getY(h)),m=Math.abs(l.getZ(h));c[h*2]=(d>f&&d>m?a.getZ(h):a.getX(h))*u,c[h*2+1]=(f>d&&f>m?a.getZ(h):a.getY(h))*u}n.setAttribute("uv1",new dt(c,2)),n.userData.projected=!0}t.normalMap=e,t.normalScale.setScalar(s?.48:r?.32:.028),t.roughnessMap=e,t.roughness=s?.92:r?.9:t.name==="Sulfur"?.35:.32,t.onBeforeCompile=a=>{kh(a),a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`
   vec4 patchTex=texture2D(roughnessMap,vRoughnessMapUv);
   float roughnessFactor=roughness*(.55+.51*patchTex.b+.15*patchTex.a);
   diffuseColor.rgb*=.99+${s?".48":r?".21":".052"}*(patchTex.b-.5);
  `)},t.customProgramCacheKey=()=>s?"rock12":r?"tyre12":"coat12"}}function Ym(i,e,t,n){let s=new rn(new St(1,1).rotateX(-Math.PI/2),new qe({map:t,transparent:!0,depthWrite:!1,color:1969684,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-2}),e.length*4);s.frustumCulled=!1,s.instanceMatrix.setUsage(ji),i.add(s);let r=new U,o=new Fe;return()=>{s.count=0;for(let a of e)if(a.group.visible&&a.ground){let l=a.k===1?1.32:.84;for(let c=0;c<4;c++){if(!a.vc.GetWheel(c).HasContact())continue;r.copy(a.wheels[c].position).applyQuaternion(a.group.quaternion).add(a.p);let{x:u,z:h}=r,d=n(u,h);r.y-d>1.05||(o.makeScale(l,1,l),o.elements[1]=l*(n(u+.5,h)-n(u-.5,h)),o.elements[9]=l*(n(u,h+.5)-n(u,h-.5)),s.setMatrixAt(s.count++,o.setPosition(u,d+.018,h)))}}s.instanceMatrix.needsUpdate=!0}}function Zm(i,e,t){let n=Nc(831),s=new lt,r=[];for(let u=0;u<8;u++){let h=n()*6.28,d=.22*Math.sin(h),f=.22*Math.cos(h),m=.32+n()*.51;r.push(d-.037,0,f,d+.037,0,f+.041,d*2.1,m,f*2.1)}let o=new _t;o.setAttribute("position",new it(r,3)),o.computeVertexNormals();let a=new rn(o,new mi({color:11963209,side:Vt}),1500),l=new rn(new Zo(1,0),new mi({color:10706491}),800);a.count=l.count=0;let c=new Ue;for(let[u,,h,d,f,m,x=0]of e)if(!(f<15||d<6||m<6))for(let g=0;g<76;g++){let p=n()*6.28,S=1.03+n()**2*.48,M=Math.cos(p)*d*S*.6,y=Math.sin(p)*m*S*.6,w=u+M*Math.cos(x)+y*Math.sin(x),E=h-M*Math.sin(x)+y*Math.cos(x),b=g%3?a:l,P=.32+n()*.85;s.position.set(w,t(w,E)-.063,E),s.rotation.set(0,n()*6.28,0),b===a?s.scale.setScalar(P):s.scale.set(P*.63,P*.33,P*.42),s.updateMatrix(),b.setColorAt(b.count,c.setScalar(.44+n()*.78)),b.setMatrixAt(b.count++,s.matrix)}for(let u of[a,l])u.receiveShadow=!0,i.add(u)}function Km(i,e,t){let n=[[.46,.12,1.982,.46,.38,-1.994],[1.018,.346,2.491,1.161,.66,-2.61],[.731,.31,2.51,.801,.21,-2.522],[.616,.239,2.353,.814,.227,-2.486],[.989,.047,2.32,.66,.43,-2.253]],s=new Ws,r=new St;s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv);let o=()=>new Vn(new Float32Array(128),4).setUsage(ji),a=o(),l=o();s.setAttribute("spot",a),s.setAttribute("rgba",l);let c=new Oe(s,new Bt({uniforms:{halo:{value:t}},transparent:!0,blending:xn,depthWrite:!1,vertexShader:`attribute vec4 spot,rgba;varying vec4 ink;varying vec2 st;
  void main(){vec4 v=viewMatrix*vec4(spot.xyz,1.);v.xy+=position.xy*spot.w;ink=rgba;st=uv;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform sampler2D halo;varying vec4 ink;varying vec2 st;
  void main(){float s=texture2D(halo,st).a;gl_FragColor=vec4(ink.rgb,ink.a*s*s);}`}));c.frustumCulled=!1,i.add(c);let u=new U,h=[],d=[];for(let x of e)x.group.traverse(g=>{g.material?.name==="Tail"&&(h[x.k]=g.material),g.material?.name==="Ion"&&(d[x.k]=g.material)});let f;function m(x,g,p,S,M,y,w,E,b){u.set(g,p,S).applyQuaternion(x.group.quaternion).add(x.p),a.setXYZW(f,u.x,u.y,u.z,M),l.setXYZW(f++,y,w,E,b)}return x=>{f=0;for(let g of e)if(g.group.visible){let[p,S,M,y,w,E]=n[g.k],b=g.dodgeTicks>0||g.nitro;h[g.k]&&(h[g.k].emissiveIntensity=g.brakeLight?5:1.15),d[g.k]&&(d[g.k].emissiveIntensity=b?3.8:1.12);for(let P of[-1,1])m(g,p*P,S,M,.76,.74,.89,1,.37),m(g,y*P,w,E,g.brakeLight?.97:.57,1,.11,.025,g.brakeLight?.88:.42),g.k===1&&m(g,.938*P,1.814,.519,.78,1,.41,.04,.14+.71*Math.pow(.5+.5*P*Math.sin(x*6),4)),g.k===4&&m(g,.658*P,.08,-2.384,b?1.19:.82,.03,.79,1,b?.76:.32)}s.instanceCount=f,a.needsUpdate=l.needsUpdate=!0}}function kh(i){i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",Ze.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z=1.;mapN.xy *= normalScale;"))}function $m(i,e){return i.k!==2||i.dead>0?!1:(i.coolRepair=Math.max(0,(i.coolRepair||0)-e),i.coolRepair||i.hp>=100||i.ground<3||i.vel.lengthSq()>6.25?(i.repair=0,!1):(i.repair=(i.repair||0)+e,i.repair+1e-6<3?!1:(i.hp=Math.min(100,i.hp+22),i.coolRepair=26,i.repair=0,!0)))}var Fc=240,da=[[0,20,1],[-44,-132,1],[56,136,-1],[-112,68,-1],[120,-76,1],[16,-92,1]],ha=new U;function Oc(i){let e=i.p.length();if(e<Fc-65)return Fc-e;ha.copy(i.p).applyQuaternion(i.group.quaternion.clone().invert());let t=Math.abs(ha.x)+(i.k===4?1.29:i.k===3?1.275:i.k===2?1.36:i.k?1.66:1.2),n=Math.abs(ha.z)+(i.k===4?2.43:i.k?2.63:2.08),s=Math.max(ha.y+(i.k===2?2.26:i.k?1.36:1.29),-ha.y+(i.k===4?.98:i.k===3?1.04:i.k===2?1.14:i.k?1.57:.94));return Fc-Math.sqrt(t*t+s*s+n*n)}function jm(i){let e={time:{value:0},danger:{value:0}},t=new Bt({transparent:!0,side:Vt,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 p;
 void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;uniform float time,danger;
 void main(){
 vec3 n=normalize(p);
 float nearWall=1.-smoothstep(2.,76.,distance(cameraPosition,p));
 vec2 uv=68.*n.xz/(1.+n.y);
 vec2 d=vec2(1.,1.73205);
 vec2 a=mod(uv,d)-.5*d,b=mod(uv-.5*d,d)-.5*d;
 vec2 g=abs(dot(a,a)<dot(b,b)?a:b);
 float h=max(dot(g,vec2(.5,.866025)),g.x);
 float edge=smoothstep(.5-clamp(fwidth(h)*1.3,.012,.125),.5,h);
 float band=1.-smoothstep(.08,.27,abs(p.y-1.35));
 float pulse=.5+.5*cos(6.*time-p.y*1.36);
 vec3 color=mix(vec3(.045,.81,1.),vec3(1.,.17,.025),danger);
 float alpha=.008+(.082+.52*nearWall)*edge+nearWall*(.065+.077*pulse)+band*.49;
 gl_FragColor=vec4(color,clamp(alpha,0.,.89));
 #include <colorspace_fragment>
 }`});t.forceSinglePass=!0;let n=new Oe(new Hn(Fc,160,48,0,Math.PI*2,0,Math.PI*.52),t);return n.renderOrder=-2,i.add(n),(s,r)=>{e.time.value=s,e.danger.value=r.dead>0?1:1-Ye.smoothstep(Oc(r),9,49)}}var wi=(...i)=>new U(...i),kc=()=>new Mt,tg=wi(1,0,0),hw=wi(0,1,0),zM=wi(0,0,1),ys=Math.PI,zh=wi(0,-.379,-.458),Bc=kc().setFromAxisAngle(tg,-.29),VM=Bc.clone().invert(),Jm=wi(.416,-.42,-.31),Vh=wi(.416,-.285,-.279),Gh=.181,fa=1.36,pa=Ye.clamp,Qm=i=>Math.atan2(Math.sin(i),Math.cos(i));function GM(){let i=[-1,1].map(t=>({sign:t,held:!1,near:!1,pos:wi(),q:kc(),tracked:!1,anchor:0,releaseTime:0,missing:0,lever:!1})),e={hands:i,angle:0,manual:!1,reset(){e.manual=!1,e.angle=e.pull=0,e.brake=!1;for(let t of i)t.held=t.near=t.tracked=!1,t.grip=t.releaseTime=t.missing=0,t.lever=t.released=!1,t.was=void 0},step(t,n,s,r){let o=0,a=0,l=!1;s=Math.min(s,.05),e.pull=e.pull||0,r&&(e.manual=!1);for(let u of i){let h=t?.[u.sign<0?0:1];if(!h||r){if(u.missing+=s,!r&&u.tracked&&u.missing<.35)continue;u.held=u.lever=u.tracked=u.near=!1,u.grip=u.releaseTime=u.trigger=0,u.touch=!1;continue}let d=u.missing>0;u.missing=0,u.tracked=!0,u.pos.copy(h.pos),u.q.copy(h.q),u.grip=h.grip,u.trigger=h.trigger,u.touch=h.touch,u.releaseTime=u.grip<.28?u.releaseTime+s:0,u.grip<.28&&(u.lever=u.released=!1,u.releaseTime>=.055&&(u.held=!1));let f=u.sign===1&&u.pos.distanceTo(Vh)<.105;if(f&&!u.released&&!u.held&&!u.lever&&u.grip>.58&&(u.lever=!0,u.startZ=u.pos.z,e.manual=!0,h.pulse?.()),u.lever&&u.pos.distanceTo(Vh)>.28&&(u.lever=!1,u.released=!0),u.lever){u.near=!0;continue}let m=u.pos.clone().sub(zh).applyQuaternion(VM),x=Math.atan2(m.y,m.x),g=Math.hypot(m.x,m.y),p=Math.hypot(g-Gh,m.z);if(u.near=f||p<(u.near?.13:.115)&&g>.085,u.held&&p>.3&&(u.held=!1),!u.released&&!f&&!u.held&&u.near&&u.grip>.58){let S=i[u.sign<0?1:0];(!S.held||Math.abs(Qm(x-S.anchor-e.angle))>.61)&&(u.held=!0,u.rebase=!1,u.anchor=u.reference=x-e.angle,e.manual=!0,h.pulse?.())}if(u.held){if(g<.055||u.releaseTime){u.rebase=!0;continue}let S=Qm(x-u.reference-e.angle);d||u.rebase?(u.reference=x-e.angle,u.rebase=!1,l=!0):o+=pa(S,-.5,.5),a++}}let c=i[1];if(e.pull=Ye.damp(e.pull,c.lever?pa((c.pos.z-c.startZ-.01)/.09,0,1):0,28,s),e.brake=c.lever&&e.pull>(e.brake?.25:.48),a){let u=l?0:o/a,h=Math.sign(u)*Math.max(0,Math.abs(u)-.024),d=1-Math.exp(-s*(18+Math.min(32,Math.abs(h)*190)));e.angle=pa(e.angle+pa(h*d,-8*s,8*s),-fa,fa)}else{if(i.some(u=>u.held))return-e.angle/fa;e.angle=Ye.damp(e.angle,-fa*n,17,s)}return a?-e.angle/fa:n}};return e}function ng(i,e,t){let n=i.geometry,s=n.attributes.position;n.computeBoundingBox();let r=n.boundingBox.max.x,o=n.boundingBox.max.y,a=[];for(let u=0;u<s.count;u++)a.push(.5+.5*s.getX(u)/r,.5+.5*s.getY(u)/o);n.setAttribute("uv",new it(a,2));let l=document.createElement("canvas");l.width=e,l.height=t;let c=new Nt(l);return c.colorSpace=ot,c.anisotropy=4,i.material=new qe({map:c,toneMapped:!1}),{c:l.getContext("2d"),map:c}}function wn(i,e,t,n,s,r="#edf7ff",o="Bar"){i.fillStyle=r,i.font=s+"px "+o+",sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}function eg(i,e){let{c:t,map:n}=ng(i,512,512),s=e?8:200,r=document.createElement("canvas");r.width=r.height=512;let o=r.getContext("2d"),a="";return function(l,c,u){if(u){t.fillStyle="#071118",t.fillRect(0,0,512,512);let h=e?u.heat:1-(u.recharge||0)/13,d=e?u.hot?"#ff4826":c:"#73f9ff";t.lineWidth=29;for(let f=0;f<30;f++){let m=ys*(.72+f*.052);t.strokeStyle=f/30<h?d:"#223844",t.beginPath(),t.arc(256,256,214,m,m+.041*ys),t.stroke()}wn(t,e?"CALOR":"DESVIO",256,152,50,d),wn(t,e?Math.round(h*100)+"%":u.recharge>0?Math.ceil(u.recharge)+"s":"OK",256,264,137,"#ffffff","Race"),wn(t,e?"CANH\xD5ES":"VETOR",256,363,37,d),n.needsUpdate=!0;return}if(a!==c){a=c,o.fillStyle="#07101b",o.fillRect(0,0,512,512),o.save(),o.translate(256,256);for(let h=0;h<=40;h++){let d=ys*(.74+1.52*h/40),f=Math.cos(d),m=Math.sin(d),x=h%5===0;o.strokeStyle=h>32?"#ff5334":x?"#f5fcff":a,o.lineWidth=x?9:4,o.beginPath(),o.moveTo(f*236,m*236),o.lineTo(f*(x?197:216),m*(x?197:216)),o.stroke(),x&&wn(o,String(s*h/40),f*162,m*162,38)}o.restore(),wn(o,e?"RPM \xD7 1000":"KM/H",256,364,28,c),wn(o,e?"TWIN TAILS":"RACING",256,406,22,"#a9b8c4")}t.drawImage(r,0,0),t.save(),t.translate(256,256),t.rotate(ys*(.74+1.52*pa(l/s,0,1))),t.fillStyle="#ff5237",t.beginPath(),t.moveTo(-37,-11),t.lineTo(220,0),t.lineTo(-37,11),t.fill(),t.restore(),t.fillStyle="#b0c1ca",t.beginPath(),t.arc(256,256,19,0,2*ys),t.fill(),n.needsUpdate=!0}}function ig(i,e){let t=new at,n=new at,s=i.getObjectByName("Rim"),r=i.getObjectByName("Interior"),o=i.getObjectByName("Shaft"),a=i.getObjectByName("Display"),l=i.getObjectByName("Dial"),c=l.clone();t.name="Cabine",t.rotation.y=ys,t.add(r,n,a,l,c),n.position.copy(zh),n.quaternion.copy(Bc),n.add(o,s),a.position.set(0,-.211,-.615),l.position.set(-.315,-.365,-.56),c.position.set(.315,-.365,-.56);let u=eg(l,!0),h=eg(c,!1),{c:d,map:f}=ng(a,1024,320),m=new Set,x=new Set;for(let b of[r,s,o])b.traverse(P=>{if(!P.isMesh)return;let _=P.material,v={Carbon:"weave",Hide:"hide",Grip:"hide",Treadplate:"tread",Nickel:"brushed",Gunmetal:"brushed"}[_.name];if(v){let L=so(v);_.map=L.map,_.roughnessMap=L.map,_.normalMap=L.normalMap,_.normalScale.setScalar(v==="tread"?.95:v==="brushed"?.33:.49)}_.name==="Trim"&&m.add(_),_.name==="Signal"&&x.add(_),_.envMapIntensity=.64});let g=i.getObjectByName("Handbrake");g&&t.add(g);let p=GM();for(let b of p.hands){let P=new at,_=new at;t.add(P,_),b.animate=vm(e,P,_),b.glove=P,b.arm=_,b.snap=wi(),b.free=wi(),b.target=kc(),b.seatPos=wi(),b.seatQ=kc()}let S=-1,M,y=-1;function w(b){if(b.group!==t.parent&&b.group.add(t),t.position.set(0,b.k===4?.886:b.k===3?.943:b.k===2?1.071:b.k?1.048:.974,b.k===4?-.321:b.k===3?-.501:b.k===2?1.08:-.29),b.k!==S){S=b.k,M=b.k===4?"#ffdf10":b.k===3?"#ffae54":b.k===2?"#62ffcb":b.k?"#ffc342":"#43edff";for(let P of m)P.color.set(b.k===4?16764416:b.k===3?15357473:b.k===2?372116:b.k?16756748:425451);for(let P of x)P.color.set(M),P.emissive.set(M),P.emissiveIntensity=1.1}}function E(b,P,_,v,L,N,z){w(b),s.rotation.z=p.angle;let O=p.hands[1].lever?p.pull:b.brakeLight&&b.handbrake?1:0;g&&(g.rotation.x=Ye.damp(g.rotation.x,.76*O,24,P));for(let C of p.hands){if(C.vrLighting!==v){C.vrLighting=v;for(let A of[C.arm,C.glove])A.traverse(k=>{k.isMesh&&(k.castShadow=k.receiveShadow=!v)})}let V=!v||L||!C.tracked&&!p.manual&&(!C.was||C.was==="wheel"),Y=C.lever||V&&C.sign>0&&b.handbrake;C.arm.visible=C.glove.visible=!0;let $=V||C.held||Y;if(Y)C.target.setFromAxisAngle(tg,g?.rotation.x||0),C.snap.copy(Vh).sub(Jm).applyQuaternion(C.target).add(Jm);else if($){let A=C.held?C.anchor+p.angle:(C.sign<0?ys:0)+p.angle;C.snap.set(Gh*Math.cos(A),Gh*Math.sin(A),0).applyQuaternion(Bc).add(zh),C.target.setFromAxisAngle(zM,A-(C.sign<0?ys:0)).premultiply(Bc)}else{let A=!C.tracked,k=C.was?1-Math.exp(-(A?7:75)*P):1;C.seatPos.lerp(A?C.free.set(.26*C.sign,-.49,-.19):C.pos,k),C.seatQ.slerp(A?C.target.identity():C.q,k),C.target.copy(C.seatQ).premultiply(z),C.snap.copy(C.seatPos).applyQuaternion(z).sub(C.free.set(.046*C.sign,0,.024).applyQuaternion(C.target))}$&&C.tracked&&(C.seatPos.copy(C.pos),C.seatQ.copy(C.q));let ee=Y?"lever":$?"wheel":"free";C.was!==ee&&(C.blend=C.was===void 0?0:.085),C.blend=Math.max(0,C.blend-P);let ie=C.blend?1-Math.exp(-40*P):1;C.glove.position.lerp(C.snap,ie),C.glove.quaternion.slerp(C.target,ie),C.was=ee,C.animate(C.sign,C.trigger||0,C.grip||0,C.touch?1:0,$,Y,C.near,P)}if(_-y<.05)return;y=_;let G=Math.round(b.vel.length()*3.6),W=b.drive.GetEngine().GetCurrentRPM(),X=b.drive.GetTransmission().GetCurrentGear(),F=b.k===4?b:null;h(G,M,F),u(W/1e3,M,F),d.fillStyle="#050f19",d.fillRect(0,0,1024,320),d.fillStyle="#152633",d.fillRect(310,0,404,161),wn(d,String(G),479,77,147,"white","Race"),wn(d,"KM/H",646,107,36),wn(d,b.k===4?"VESPA / 27":b.k===3?"BRASA / 21":b.k===2?"MAR\xC9  /  08":b.k?"TITAN  /  12":"NOMAD  /  07",146,38,42,M),wn(d,"MARCHA",109,119,34),wn(d,X<0?"R":b.k===4?"D":X||"N",229,108,89,M,"Race"),wn(d,b.wallDistance<49?"DOMO "+Math.ceil(b.wallDistance)+" M":Cc(b)||(b.repair?"REPARO "+Math.floor(b.repair*100/3)+"%":N),870,43,42,b.wallDistance<49?"#ff633b":"#ffce54"),wn(d,b.k===3?b.surge>0?"V8  \u2022  BOOST":b.rest>0?"V\xC1CUO "+Math.ceil(b.rest)+"s":"V\xC1CUO OK":F?b.nitro?"BOOST":b.dodgeTicks?"DESVIO":"EV  \u2022  AWD":Math.round(W)+" RPM",870,122,b.k>=3?36:47);for(let C=0;C<2;C++){let V=C?812:12,Y=C?b.hp:b.boost,$=C?"#51ffbb":"#ffbe32";wn(d,(C?"HP ":"N\u2082O ")+Math.round(Y),V+100,186,44,$);for(let ee=0;ee<20;ee++)d.fillStyle=Y>ee*5?$:"#253647",d.fillRect(V+ee*10,216,8,30)}f.needsUpdate=!0}return{root:t,wheel:p,update:E,attach:w}}var oi=(...i)=>new U(...i);function sg(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new Nt(n);return r.colorSpace=ot,r.anisotropy=4,r}function Hh(i){let e=i.geometry,t=e.attributes.position;e.computeBoundingBox();let n=[],s=e.boundingBox.max;for(let r=0;r<t.count;r++)n.push(.5+.5*t.getX(r)/s.x,.5+.5*t.getY(r)/s.y);return e.setAttribute("uv",new it(n,2)),i}function HM(i,e,t,n,s,r,o){i.fillStyle=s,i.fillRect(0,0,e,t),i.save(),i.transform(1,0,-.19,1,t*.1,0),i.fillStyle=r;for(let a of[13,48,83,e-101,e-66,e-31])i.fillRect(a,0,21,t);i.textAlign="center",i.font="italic 1000 139px sans-serif",i.fillText(n,e/2,161,e-266),i.font="bold 33px sans-serif",i.fillStyle="#fff5e1",i.fillText(o,e/2,214),i.restore()}function rg(i,e,t,n,s,r){let o=[["TWIN TAILS","#111623","#ffb920","M O T O R S P O R T"],["RIFT","#dd331d","#fff5d7","OFF-ROAD  \u2022  TIRES"],["VOLTZ","#0d3439","#58ffcf","ENERGY    //    RACING"],["APEX 98","#1e307c","#fff","PERFORMANCE   FUELS"]],a=Hh(e("Board")),l=e("Rail"),c=new Fe;function u(Y,$,ee,ie){let A=new rn(Y.geometry,ee?new qe({map:ee,toneMapped:!1}):Y.material,$.length);$.forEach(([k,K,se,oe],de)=>{c.makeRotationY(oe).setPosition(k,K,se),A.setMatrixAt(de,c.multiply(new Fe().makeTranslation(0,0,ie)))}),i.add(A)}l.traverse(Y=>{Y.isMesh&&u(Y,r,null,0)}),o.forEach((Y,$)=>u(a,r.filter((ee,ie)=>ie%4===$),sg(1024,256,(ee,ie,A)=>HM(ee,ie,A,...Y)),.072));let h=n?448:768,d=h*9/16,f=new kn(h,d,{depthBuffer:!0});f.texture.colorSpace=ot;let m=new Ct(54,16/9,.4,510),x=Hh(e("Screen"));x.material=new qe({map:f.texture,toneMapped:!1});let g=Hh(e("Board"));g.material=new qe({map:sg(768,192,(Y,$,ee)=>{Y.fillStyle="#ca181b",Y.fillRect(0,0,$,ee),Y.fillStyle="white",Y.font="900 104px sans-serif",Y.fillText("\u25CF AO VIVO",49,134)}),toneMapped:!1});let p=new at;i.add(p);for(let[Y,$,ee]of[[35,41,Math.PI+.57],[-32,-57,.51]]){let ie=e("Stage");ie.position.set(Y,10.54,$),ie.rotation.y=ee,i.add(ie);for(let A of[-1,1]){let k=new at,K=x.clone(),se=g.clone();k.position.copy(ie.position),k.rotation.y=ee+(A===1?0:Math.PI),K.position.z=.636,se.position.set(-6.84,4.28,.68),se.scale.setScalar(.303),k.add(K,se),p.add(k)}for(let A of[-1,1])s.push([Y+9.5*A*Math.cos(ee),4,$-9.5*A*Math.sin(ee),2,13,2])}let S=document.getElementById("record"),M=document.getElementById("clip"),y=document.createElement("canvas"),w=y.getContext("2d",{alpha:!1}),E=n?1280:1920,b=E*9/16,P=30,_=null,v,L=0,N=!0,z=0;S.hidden=!(window.MediaRecorder&&y.captureStream);function O(){let Y=_;Y&&(_=null,L=0,f.setSize(h,d),S.textContent="\u25CF Drone",S.classList.remove("live"),Y.rec.state==="recording"?(S.disabled=!0,Y.rec.stop()):Y.stream.getTracks().forEach($=>$.stop()))}S.onclick=()=>{if(_)return O();let Y;try{y.width=E,y.height=b,Y=y.captureStream(P);let $=new MediaRecorder(Y,{videoBitsPerSecond:n?75e5:14e6}),ee={rec:$,stream:Y,seq:0,shown:0,slots:Array.from({length:2},()=>{let A=w.createImageData(E,b);return{pixels:A,bytes:new Uint8Array(A.data.buffer),busy:!1}}),row:new Uint8Array(E*4)},ie=[];$.ondataavailable=A=>{A.data.size&&ie.push(A.data)},$.onstop=()=>{S.disabled=!1,Y.getTracks().forEach(A=>A.stop()),_===ee&&O(),ie.length&&(v&&URL.revokeObjectURL(v),v=URL.createObjectURL(new Blob(ie,{type:$.mimeType})),M.download="Crown-Crash-Drone-"+b+"p."+($.mimeType.includes("mp4")?"mp4":"webm"),M.href=v,M.hidden=!1)},f.setSize(E,b),L=0,_=ee,S.classList.add("live"),S.textContent="\u25A0 Parar \xB7 "+b+"p"}catch($){Y?.getTracks().forEach(ee=>ee.stop()),O(),console.warn("Drone",$),S.hidden=!0}};function G(Y,$){let ee=++Y.seq,{pixels:ie,bytes:A}=$,k=Y.row,K=k.length;$.busy=!0,t.readRenderTargetPixelsAsync(f,0,0,E,b,A).then(()=>{if(!(_!==Y||ee<=Y.shown)){for(let se=0,oe=A.length-K;se<oe;se+=K,oe-=K)k.set(A.subarray(se,se+K)),A.copyWithin(se,oe,oe+K),A.set(k,oe);Y.shown||Y.rec.start(1e3),Y.shown=ee,w.putImageData(ie,0,0)}}).catch(se=>{_===Y&&(console.warn("Drone",se),O())}).finally(()=>$.busy=!1)}let W=oi(),X=oi(),F=oi();function C(){N=!0,L=0,O()}function V(Y,$,ee,ie,A=0){let k=performance.now()/1e3;if(!$.group.visible||k+.001<L)return;let K=_?.slots.find(fe=>!fe.busy);if(_&&!K)return;if(!(ee||p.children.some(fe=>fe.position.clone().sub(ie.position).normalize().dot(ie.getWorldDirection(oi()))>.15))&&!_&&!N){L=k+.12;return}let oe=_?P:ee?7:A===2?5:A===1?8:n?10:15;L=Math.max(L+1/oe,k+.5/oe);let de=.23*Y+.56;F.set(Math.cos(de)*11,8.6,Math.sin(de)*11),X.copy($.p).add(F).addScaledVector($.vel,.085);let ne=N||X.distanceTo(m.position)>32?1:1-Math.exp(-6*(Y-z));z=Y,m.position.lerp(X,ne),W.lerp($.p.clone().addScaledVector($.vel,.19),ne),m.lookAt(W),N=!1;let Te=t.getRenderTarget(),I=t.xr.enabled,ve=t.shadowMap.autoUpdate,ge=t.shadowMap.needsUpdate;try{t.xr.enabled=!1,t.shadowMap.needsUpdate=!1,t.shadowMap.autoUpdate=!1,p.visible=!1,t.setRenderTarget(f),t.render(i,m),_&&G(_,K)}finally{t.setRenderTarget(Te),p.visible=!0,t.xr.enabled=I,t.shadowMap.autoUpdate=ve,t.shadowMap.needsUpdate=ge}}return{reset:C,update:V}}function og(i,e){let n=(x,g)=>new dt(new Float32Array(x*g),g).setUsage(ji),s=new _t,r=n(2400*4,3),o=n(2400*4,2),a=n(2400*4,1),l=[];a.array.fill(-40),s.setAttribute("position",r),s.setAttribute("uv",o),s.setAttribute("birth",a);for(let x=0;x<2400*4;x+=4)l.push(x,x+1,x+2,x+2,x+1,x+3);s.setIndex(l);let c={value:0},u=new Oe(s,new Bt({uniforms:{time:c},side:Vt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:"attribute float birth;uniform float time;varying vec2 road;varying float fade;void main(){road=uv;fade=1.-smoothstep(10.,19.,time-birth);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 road;varying float fade;
 void main(){
 float u=abs(road.x-.5)*2.;
 float block=smoothstep(.24,.33,fract(road.y*4.+u*.49));
 float strength=(1.-smoothstep(.85,1.,u))*(.18+.29*block+.09*smoothstep(.6,.74,u));
 gl_FragColor=vec4(.13,.049,.014,fade*strength);
 #include <colorspace_fragment>
 }`}));u.frustumCulled=!1,i.add(u);let h=0,d=new Map;function f(){d.clear(),a.array.fill(-40),a.needsUpdate=!0}function m(x){c.value=x;let g=!1;for(let p of e)for(let S=0;S<4;S++){let M=p.vc.GetWheel(S),y=p.k*4+S;if(p.wet||!p.group.visible||!M.HasContact()){d.delete(y);continue}let w=M.GetContactPosition(),E=oi(w.GetX(),w.GetY()+.021,w.GetZ()),b=d.get(y),P=b?.p.distanceTo(E)||0;if(b&&P<.17)continue;let _=oi(1,0,0).applyAxisAngle(oi(0,1,0),M.GetSteerAngle()).applyQuaternion(p.group.quaternion).multiplyScalar(p.k===1?.311:p.k===2?.213:.178),v=b&&P<3?b.len+P:0;if(v){for(let L=0;L<4;L++){let N=L%2?1:-1,z=L<2?b.p:E,O=L<2?b.edge:_;r.setXYZ(h+L,z.x+N*O.x,z.y+N*O.y,z.z+N*O.z),o.setXY(h+L,L%2,L<2?b.len:v),a.setX(h+L,x)}h=(h+4)%(2400*4),g=!0}d.set(y,{p:E,edge:_,len:v})}g&&(r.needsUpdate=o.needsUpdate=a.needsUpdate=!0)}return{draw:m,reset:f}}function ag(i){let t=new _t,n=new dt(new Float32Array(750*3),3),s=new dt(new Float32Array(750*3),3),r=new dt(new Float32Array(750),1);t.setAttribute("position",n),t.setAttribute("dust",s),t.setAttribute("radius",r);let o=new Bs(t,new Bt({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 dust;attribute float radius;varying vec3 c;void main(){c=dust;vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(radius*320./max(1.,-v.z),1.,14.);gl_Position=radius>0.?projectionMatrix*v:vec4(3.,3.,3.,1.);}",fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.-smoothstep(.2,.5,length(gl_PointCoord-.5)));
 #include <colorspace_fragment>
 }`}));i.add(o),o.frustumCulled=!1;let a=Array.from({length:750},()=>({vel:oi(),life:0})),l=0;function c(d,f,m,x){let g=l++%750,p=a[g];p.vel.copy(f),p.life=.31+Math.random()*.43,p.r=x,n.setXYZ(g,d.x,d.y,d.z),s.setXYZ(g,...m),s.needsUpdate=!0}function u(d,f=!1){for(let m=0;m<(f?50:18);m++)c(d,oi(Math.random()-.5,Math.random()*.82,Math.random()-.5).multiplyScalar(f?18:10),f?[1,.52,.04]:[.73,.39,.09],.07+Math.random()*.13)}function h(d,f){for(let m of f)if(m.group.visible&&m.vel.length()>3)for(let x=0;x<4;x++){let g=m.vc.GetWheel(x);if(!g.HasContact())continue;let p=g.GetContactPosition(),S=oi(p.GetX(),p.GetY()+.13,p.GetZ()),M=Math.min(1.5,.25+m.vel.length()*.035+Math.abs(m.angle)*.6);for(let y=0;y<Math.floor(Math.random()+d*M*(m.wet?95:48));y++){let w=oi(Math.random()*4-2,Math.random()*(m.wet?6:3),Math.random()*4-2).addScaledVector(m.dir,-2).multiplyScalar(M);c(S,w,m.wet?[.74,.96,1]:[.42,.183,.045],.04+Math.random()*.105)}}a.forEach((m,x)=>{m.life<=0||(m.life-=d,m.vel.y-=14*d,n.setXYZ(x,n.getX(x)+m.vel.x*d,n.getY(x)+m.vel.y*d,n.getZ(x)+m.vel.z*d),r.setX(x,m.r*Math.min(1,Math.max(0,m.life*5))))}),n.needsUpdate=r.needsUpdate=!0}return{draw:h,spray:u}}function lg(i,e,t){let n=[Bn,xn].map(s=>{let r=new St,o=new Ws;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("uv",r.attributes.uv);let a=()=>new Vn(new Float32Array(4*e.length),4).setUsage(ji),l=a(),c=a();o.setAttribute("loc",l),o.setAttribute("ink",c);let u=new Oe(o,new Bt({uniforms:{smoke:{value:t}},transparent:!0,blending:s,depthWrite:!1,vertexShader:`attribute vec4 loc,ink;varying vec4 shade;varying vec2 tex;
  void main(){vec4 a=modelViewMatrix*vec4(loc.xyz,1.);a.xy+=position.xy*loc.w;gl_Position=projectionMatrix*a;shade=ink;tex=uv;}`,fragmentShader:`uniform sampler2D smoke;varying vec4 shade;varying vec2 tex;
  void main(){gl_FragColor=shade*texture2D(smoke,tex);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));return u.frustumCulled=!1,u.renderOrder=s===Bn?2:3,i.add(u),{geo:o,ink:c,loc:l,mesh:u,blending:s}});return()=>{for(let{geo:s,ink:r,loc:o,mesh:a,blending:l}of n){let c=0;for(let{o:u}of e)if(u.visible&&u.material.blending===l){let{r:h,g:d,b:f}=u.material.color;r.setXYZW(c,h,d,f,u.material.opacity),o.setXYZW(c++,u.position.x,u.position.y,u.position.z,u.scale.x)}a.visible=c>0,s.instanceCount=c,o.needsUpdate=r.needsUpdate=!0}}}function Wh(i,e){if(e===lh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Qr||e===oa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Qr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var zc=class extends yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new hd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Yi.extractUrlBase(e);o=Yi.resolveURL(c,this.path)}else o=Yi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new qr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===fg){try{o[et.KHR_BINARY_GLTF]=new dd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case et.KHR_MATERIALS_UNLIT:o[h]=new Kh;break;case et.KHR_DRACO_MESH_COMPRESSION:o[h]=new fd(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[h]=new pd;break;case et.KHR_MESH_QUANTIZATION:o[h]=new md;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function WM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Zh=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ue(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],nn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Mi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new vi(u),c.distance=h;break;case"spot":c=new Gs(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Kh=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return qe}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],nn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ot))}return Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ve(a,a)}return Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Qh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],nn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ot)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},td=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],nn),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},sd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],nn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ot)),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},od=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ad=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ld=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},cd=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ud=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},hd=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Xn.TRIANGLES&&c.mode!==Xn.TRIANGLE_STRIP&&c.mode!==Xn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let m of h){let x=new Fe,g=new U,p=new Mt,S=new U(1,1,1),M=new rn(m.geometry,m.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&S.fromBufferAttribute(l.SCALE,y),M.setMatrixAt(y,x.compose(g,p,S));for(let y in l)if(y==="_COLOR_0"){let w=l[y];M.instanceColor=new Vn(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,l[y]);lt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},fg="glTF",ma=12,cg={JSON:1313821514,BIN:5130562},dd=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ma),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ma,r=new DataView(e,ma),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===cg.JSON){let c=new Uint8Array(e,ma+o,a);this.content=n.decode(c)}else if(l===cg.BIN){let c=ma+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=xd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=xd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=ao[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let x=f.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}h(f)},a,c,nn,d)})})}},pd=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},md=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},Vc=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,m=e*c,x=m-c,g=-2*f+3*d,p=f-d,S=1-g,M=p-d+h;for(let y=0;y!==a;y++){let w=o[x+y+a],E=o[x+y+l]*u,b=o[m+y+a],P=o[m+y]*u;r[y]=S*w+M*E+g*b+p*P}return r}},XM=new Mt,gd=class extends Vc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return XM.fromArray(r).normalize().toArray(r),r}},Xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ao={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ug={9728:tn,9729:Dt,9984:zl,9985:Yr,9986:Ys,9987:_n},hg={33071:fi,33648:Fr,10497:un},Xh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qM={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ls},qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function YM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vn})),i.DefaultMaterial}function ir(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ZM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function KM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $M(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yh(t.attributes):e=i.indices+":"+Yh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Yh(i.targets[n]);return e}function Yh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function _d(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var JM=new Fe,yd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new WM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new qi(this.options.manager):this.textureLoader=new Qo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ir(r,a,s),Ai(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Yi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Xh[s.type],a=ao[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new dt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Xh[s.type],c=ao[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(f&&f!==h){let p=Math.floor(d/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(S);M||(x=new c(a,p*f,s.count*f/u),M=new Fs(x,f/u),t.cache.add(S,M)),g=new ds(M,l,d%f/u,m)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),g=new dt(x,l,m);if(s.sparse!==void 0){let p=Xh.SCALAR,S=ao[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new S(o[1],M,s.sparse.count*p),E=new c(o[2],y,s.sparse.count*l);a!==null&&(g=new dt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,P=w.length;b<P;b++){let _=w[b];if(g.setX(_,E[b*l]),l>=2&&g.setY(_,E[b*l+1]),l>=3&&g.setZ(_,E[b*l+2]),l>=4&&g.setW(_,E[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=ug[d.magFilter]||Dt,u.minFilter=ug[d.minFilter]||_n,u.wrapS=hg[d.wrapS]||un,u.wrapT=hg[d.wrapT]||un,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==tn&&u.minFilter!==Dt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Kt(x);g.needsUpdate=!0,d(g)}),t.load(Yi.resolveURL(h,r.path),m,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Ai(h,o),h.userData.mimeType=o.mimeType||jM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Xr,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ps,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Qt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){let h=s[et.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],nn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,ot)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Vt);let u=r.alphaMode||qh.OPAQUE;if(u===qh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===qh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==qe&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ve(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==qe&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==qe){let h=r.emissiveFactor;a.emissive=new Ue().setRGB(h[0],h[1],h[2],nn)}return r.emissiveTexture!==void 0&&o!==qe&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ot)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ai(h,r),t.associations.set(h,{materials:e}),r.extensions&&ir(s,h,r),h})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return dg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=$M(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=dg(new _t,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?YM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let x=u[f],g=o[f],p,S=c[f];if(g.mode===Xn.TRIANGLES||g.mode===Xn.TRIANGLE_STRIP||g.mode===Xn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Go(x,S):new Oe(x,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Xn.TRIANGLE_STRIP?p.geometry=Wh(p.geometry,oa):g.mode===Xn.TRIANGLE_FAN&&(p.geometry=Wh(p.geometry,Qr));else if(g.mode===Xn.LINES)p=new Wo(x,S);else if(g.mode===Xn.LINE_STRIP)p=new Gi(x,S);else if(g.mode===Xn.LINE_LOOP)p=new Xo(x,S);else if(g.mode===Xn.POINTS)p=new Bs(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&KM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ai(p,r),g.extensions&&ir(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&ir(s,h[0],r),h[0];let d=new at;r.extensions&&ir(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ct(Ye.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Hs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Fe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ho(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],m=s.samplers[f.sampler],x=f.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,S=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(m),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],x=h[3],g=h[4],p=[];for(let M=0,y=d.length;M<y;M++){let w=d[M],E=f[M],b=m[M],P=x[M],_=g[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let v=n._createAnimationTracks(w,E,b,P,_);if(v)for(let L=0;L<v.length;L++)p.push(v[L])}let S=new jo(r,void 0,p);return Ai(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,JM)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Hr:c.length>1?u=new at:c.length===1?u=c[0]:u=new lt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ai(u,r),r.extensions&&ir(n,u,r),r.matrix!==void 0){let h=new Fe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new at;n.name&&(r.name=s.createUniqueName(n.name)),Ai(r,n),n.extensions&&ir(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof dn||d instanceof Kt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];vs[r.path]===vs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(vs[r.path]){case vs.weights:c=gi;break;case vs.rotation:c=xi;break;case vs.translation:case vs.scale:c=_i;break;default:n.itemSize===1?c=gi:c=_i;break}let u=s.interpolation!==void 0?qM[s.interpolation]:Ds,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new c(l[d]+"."+vs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_d(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof xi?gd:Vc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function QM(i,e,t){let n=e.attributes,s=new sn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let u=_d(ao[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,l=new U;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=_d(ao[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Mn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function dg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=xd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return nt.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Ai(i,e),QM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ZM(i,e.targets,t):i})}function pg(i,e,t,n){let s=new ni,r=t.clone();r.material=t.material.clone(),r.material.fragmentShader=r.material.fragmentShader.replace("gl_FragColor=vec4(c,1.);","gl_FragColor=vec4(mix(vec3(.35,.156,.068),c,smoothstep(-.13,.04,v.y)),1.);"),s.add(r);let o=n.getObjectByName("Canyon").clone();o.position.y=-3,o.traverse(l=>{l.isMesh&&(l.material=new qe({color:l.material.color.clone().multiplyScalar(.73)}))}),s.add(o);let a=new gs(e);i.environment=a.fromScene(s,.035,.1,600).texture,i.environmentIntensity=.61,o.traverse(l=>{l.isMesh&&l.material.dispose()}),a.dispose(),r.material.dispose(),Ze.fog_vertex=Ze.fog_vertex.replace("vFogDepth = - mvPosition.z;",`
 float rise=dot(mvPosition.xyz,viewMatrix[1].xyz);
 float h0=max(0.,cameraPosition.y),h1=max(0.,cameraPosition.y+rise);
 float dy=(h1-h0)*.052;
 float rho=exp(-h0*.052)*(abs(dy)<.005?1.-.5*dy:(1.-exp(-dy))/dy);
 vFogDepth=max(0.,-mvPosition.z)*(.48+.52*rho);
 `)}function mg(i,e){let t=0,n=0,s=0,r=0,o=0,a=0,l="\u2026",c=0,u=null,h=null,d=null,f=i.getContext(),m=f.getExtension("EXT_disjoint_timer_query_webgl2"),x=new URLSearchParams(location.search),g=x.has("fixed"),p=document.createElement("div");p.style.cssText="position:fixed;bottom:2%;left:50%;transform:translateX(-50%);background:#091523db;color:#ffd07c;font:12px monospace;padding:5px;pointer-events:none;z-index:12;white-space:nowrap",p.hidden=!x.has("stats"),document.body.append(p),document.addEventListener("visibilitychange",()=>{a=s=n=0}),window.addEventListener("keydown",y=>{y.code==="F3"&&(y.preventDefault(),p.hidden=!p.hidden)}),i.info.autoReset=!1;function S(y,w,E){let b=a?y-a:0;if(a=y,c++,b>0&&E&&!document.hidden&&(n++,s+=b,s>=1200)){l=Number((n*1e3/s).toFixed(1)),r=l<55?r+1:0,o=l>=59?o+1:0;let _=r>=2?Math.min(2,t+1):o>=8?Math.max(0,t-1):t;_!==t&&!g&&(t=_,r=o=0,e(t)),n=s=0}let P=w||t>0;return i.shadowMap.autoUpdate=!P,P&&c%(t===2?3:2)===0&&(i.shadowMap.needsUpdate=!0),h&&f.getQueryParameter(h,f.QUERY_RESULT_AVAILABLE)&&(u=f.getParameter(m.GPU_DISJOINT_EXT)?null:f.getQueryParameter(h,f.QUERY_RESULT)/1e6,f.deleteQuery(h),h=null),!p.hidden&&c%12===0&&(p.textContent=(l===0?"<0,1":l)+" FPS \xB7 GPU "+(u==null?"\u2014":u.toFixed(1)+" ms")+" \xB7 "+i.info.render.calls+" chamadas \xB7 "+(w?"XR":["Alta","M\xE9dia","Leve"][t]),m&&!h&&!w&&!f.getQuery(m.TIME_ELAPSED_EXT,f.CURRENT_QUERY)&&(d=f.createQuery(),f.beginQuery(m.TIME_ELAPSED_EXT,d))),i.info.reset(),t}function M(){d&&(f.endQuery(m.TIME_ELAPSED_EXT),h=d,d=null)}return{begin:S,end:M}}function qn(i,e,t,n,s=!1){let r=new rn(e,t,n);return r.castShadow=s,r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,r.instanceMatrix.setUsage(ji),i.add(r),r}function ns(i,e){i.setMatrixAt(i.count++,e)}function Ms(i){i.visible=i.count>0,i.instanceMatrix.needsUpdate=!0}function gg(i,e,t,n,s,r){let o=_=>e.getObjectByName(_),a=o("Ammo").material;a.normalScale.setScalar(.8),a.map.anisotropy=4;let l=o("Gantry");l.castShadow=l.receiveShadow=!0,i.add(l);let c=new Qt({color:13689325,emissive:16770738,emissiveIntensity:3.1,roughness:.29}),u=qn(i,new bn(1.1,.235,.67),c,6);for(let _ of[-1,1])for(let v=0;v<3;v++)ns(u,new Fe().makeTranslation(_*(7.3-v*2.5),7.96,9));Ms(u);let h=o("Deck"),d=qn(i,h.geometry,a,da.length),f=new lt;for(let[_,v,L]of da)f.position.set(_,s(_,v)-.079,v),f.rotation.set(-Math.atan2(3.08,12),L<0?Math.PI:0,0,"YXZ"),f.scale.z=Math.hypot(3.08,12)/12,f.updateMatrix(),ns(d,f.matrix);Ms(d);let m=qn(i,new St().rotateX(-Math.PI/2),new qe({map:r,color:2166280,transparent:!0,depthWrite:!1,opacity:.83,polygonOffset:!0,polygonOffsetFactor:-2}),128),x=qn(i,new Gn(.095,.11,.13,10),new qe({color:16756002,toneMapped:!1}),40),g=qn(i,new St().rotateX(-Math.PI/2),new qe({color:2211839,transparent:!0,blending:xn,map:r,opacity:.64,depthWrite:!1}),n.length),p=qn(i,new bn(1.12,.041,1.353),new qe({color:6878975,toneMapped:!1}),n.length),S=n.map(_=>({o:_.o,type:"Ammo",kind:_.kind,icon:_.o.children[0]})),M=[];for(let _ of["Missile","Mine","Cannon"])S.find(L=>L.kind===_).icon.traverse(L=>{L.isMesh&&M.push({kind:_,b:qn(i,L.geometry,L.material,n.length)})});let y=new Fe,w=new Fe,E=qn(i,new St().rotateX(-Math.PI/2),new qe({color:16764039,transparent:!0,blending:xn,map:r,opacity:.19,depthWrite:!1}),6);for(let _ of[-1,1])for(let v=0;v<3;v++)P(E,_*(7.3-v*2.5),9,5,9);Ms(E);let b=[];for(let[_,v,L,N,z]of[["Crate",1.32,1.32,1.32,11234361],["Fence",4.5,.49,.21,15492137],["Barrel",1,1.35,1,12137235],["Ammo",1.4,1.4,1.4,1678522]]){let O=_==="Ammo"?S:t.filter(F=>F.type===_),G=qn(i,o(_).geometry,a,O.length,!0),W=_==="Barrel"?new Gn(.5,.5,L,8):new bn(v,L,N),X=qn(i,W,new mi({color:z}),O.length);for(let{o:F}of O)F.removeFromParent();b.push({near:G,far:X,list:O,type:_})}function P(_,v,L,N,z){let O=s(v,L);w.makeScale(N,1,z),w.elements[1]=N*(s(v+.5,L)-s(v-.5,L)),w.elements[9]=z*(s(v,L+.5)-s(v,L-.5)),ns(_,w.setPosition(v,O+.018,L))}return(_,v)=>{m.count=x.count=g.count=p.count=0;for(let{b:L}of M)L.count=0;for(let{near:L,far:N,list:z,type:O}of b){L.count=N.count=0;for(let{o:G,kind:W,icon:X}of z){if(!G.visible)continue;if(G.updateMatrix(),G.position.distanceToSquared(_)>(v?34:49)**2){ns(N,G.matrix);continue}ns(L,G.matrix);let{x:F,z:C}=G.position;if(O==="Fence")for(let V of[-1,1])P(m,F+V*1.88,C,1.55,1.87),ns(x,w.makeTranslation(F+V*1.88,G.position.y+.38,C));else{let V=O==="Barrel"?1.9:2.49;P(m,F,C,V,V)}if(X){X.updateMatrix(),y.multiplyMatrices(G.matrix,X.matrix);for(let V of M)V.kind===W&&ns(V.b,y);P(g,F,C,3.4,3.4),ns(p,y.multiplyMatrices(G.matrix,w.makeTranslation(0,-.426,0)))}}Ms(L),Ms(N)}for(let{b:L}of M)Ms(L);for(let L of[m,g,x,p])Ms(L)}}function xg(i,e){let t=[];for(let n of e){let s=new Map;for(let o of n.group.children)!o.visible||!/^Shock|^Link/.test(o.name)||o.traverse(a=>{if(!a.isMesh)return;let l=a.geometry.uuid+a.material.uuid;s.has(l)||s.set(l,[]),s.get(l).push(a)});for(let o of s.values()){if(o.length<2)continue;let a=qn(i,o[0].geometry,o[0].material,o.length,!1);for(let l of o)l.visible=!1,l.userData.batchPart=!0;t.push({b:a,list:o,car:n})}let r=[];n.wheels[0].traverse(o=>{o.isMesh&&r.push(o)});for(let o of r){let a=n.wheels.map(c=>{let u=[];return c.traverse(h=>{h.isMesh&&u.push(h)}),u[r.indexOf(o)]});if(!a.every(c=>c&&c.geometry===o.geometry&&c.material===o.material))continue;let l=qn(i,o.geometry,o.material,4,o.material.name==="Rubber");for(let c of a)c.visible=!1,c.userData.batchPart=!0;t.push({b:l,list:a,car:n})}}return()=>{for(let n of e)n.group.visible&&n.group.updateMatrixWorld();for(let{b:n,list:s,car:r}of t){if(n.count=0,r.group.visible)for(let o of s)ns(n,o.matrixWorld);Ms(n),n.count&&(n.frustumCulled=!0,n.computeBoundingSphere())}}}import e1 from"./jolt-physics.wasm.js";var Dn=(...i)=>new U(...i),vd=Dn(0,1,0);function _g(i,e,t,n,s){let r=new i.JoltSettings,o=new i.ObjectLayerPairFilterTable(2);o.EnableCollision(0,1),o.EnableCollision(1,1);let a=new i.BroadPhaseLayerInterfaceTable(2,2);for(let w of[0,1])a.MapObjectToBroadPhaseLayer(w,new i.BroadPhaseLayer(w));r.mObjectLayerPairFilter=o,r.mBroadPhaseLayerInterface=a,r.mObjectVsBroadPhaseLayerFilter=new i.ObjectVsBroadPhaseLayerFilterTable(a,2,o,2);let l=new i.JoltInterface(r),c=l.GetPhysicsSystem(),u=c.GetBodyInterface();i.destroy(r);let h=(...w)=>new i.Vec3(...w),d=(w,E=Dn())=>E.set(w.GetX(),w.GetY(),w.GetZ());function f(w,E,b,P,_=0,v=0){let L=new i.RVec3(E,b,P),N=new i.Quat(0,Math.sin(v/2),0,Math.cos(v/2)),z=new i.BodyCreationSettings(w,L,N,_?i.EMotionType_Dynamic:i.EMotionType_Static,+!!_);z.mFriction=_?.39:1.45,_&&(z.mOverrideMassProperties=i.EOverrideMassProperties_CalculateInertia,z.mMassPropertiesOverride.mMass=_,z.mMotionQuality=i.EMotionQuality_LinearCast,z.mInertiaMultiplier=1.55,z.mAngularDamping=.56,z.mLinearDamping=.085);let O=u.CreateBody(z);return u.AddBody(O.GetID(),_?i.EActivation_Activate:i.EActivation_DontActivate),i.destroy(z),i.destroy(L),i.destroy(N),O}for(let w of["Ground","Jumps"]){let E=e.getObjectByName(w);for(let{geometry:b}of E.geometry?[E]:E.children){let P=b.attributes.position,_=b.index.array,v=new i.TriangleList;v.resize(_.length/3);for(let z=0;z<_.length;z++){let O=v.at(Math.floor(z/3)).get_mV(z%3),G=_[z];O.x=P.getX(G),O.y=P.getY(G),O.z=P.getZ(G)}let L=new i.PhysicsMaterialList,N=new i.MeshShapeSettings(v,L);f(N.Create().Get(),0,0,0),i.destroy(v),i.destroy(L)}}for(let[w,E,b,P,_,v,L]of n)f(new i.BoxShape(h(P/2,_/2,v/2)),w,E,b,0,L);let m=h(0,0,0),x=h(0,0,0),g=new i.RVec3,p=new i.Quat;function S(w,E){let b=E===4,P=E===3,_=P||b?0:E,v=ne=>w.getObjectByName(ne),L=_===2,N=b?1530:P?1680:L?2240:_?3200:1390,z=b?.459:P?.469:L?.69:_?.91:.395,O=new i.BoxShapeSettings(h(b?1.062:P?1.028:L?1.02:_?1.08:.875,b?.394:P?.437:L?.87:_?.7:.365,b?2.362:P?2.449:_?2.48:1.94)),G=_?new i.RotatedTranslatedShapeSettings(h(0,L?.66:-.25,0),new i.Quat(0,0,0,1),O):O,W=new i.OffsetCenterOfMassShapeSettings(h(0,-z+(L?-.66:_?.25:0),0),G).Create().Get(),X=f(W,_?8:0,2,-11,N),F=new i.VehicleConstraintSettings,C=new i.WheeledVehicleControllerSettings;F.mMaxPitchRollAngle=.43,F.mWheels.clear();let V=w.children.filter(ne=>ne.name.startsWith("Wheel")),Y=[];for(let[ne,Te]of V.entries()){let I=new i.WheelSettingsWV;I.mPosition=h(Te.position.x,L?-.045:_?-.12:0,Te.position.z),I.mSuspensionMinLength=_?.17:.105,I.mSuspensionMaxLength=L?.61:_?.73:.54,I.mSuspensionSpring.mFrequency=_?2.03:2.24,I.mSuspensionSpring.mDamping=1.08,I.mRadius=b?.449:P?.477:L?.565:_?.78:.46,I.mWidth=L?.44:_?.64:.36,I.mMaxSteerAngle=ne<2?_?.78:.735:0,I.mMaxHandBrakeTorque=ne<2?0:9e3,I.mMaxBrakeTorque=b?5080:P?4930:_?8900:3780,I.mInertia=L?6:_?14:2,F.mWheels.push_back(I);let ve=v("Shock").clone(),ge=v("Link").clone(),fe=ge.clone();w.add(ve,ge,fe),Y.push([ve,ge,fe])}v("Shock").visible=v("Link").visible=!1,C.mEngine.mMaxTorque=b?1250:P?1150:L?1620:_?2670:795,C.mEngine.mMaxTorque*=1.22,C.mTransmission.mClutchStrength=b?27:P?24:_?50:15,C.mDifferentials.clear();for(let ne of[0,2]){let Te=new i.VehicleDifferentialSettings;Te.mLeftWheel=ne,Te.mRightWheel=ne+1,Te.mEngineTorqueRatio=.5,Te.mDifferentialRatio=b?3.16:P?3.31:L?4.37:_?5.8:3.58,Te.mDifferentialRatio*=.9,C.mDifferentials.push_back(Te);let I=new i.VehicleAntiRollBar;I.mLeftWheel=ne,I.mRightWheel=ne+1,I.mStiffness=b?16600:P?17800:L?21300:_?28400:11300,F.mAntiRollBars.push_back(I)}F.mController=C;let $=new i.VehicleConstraint(X,F);$.SetVehicleCollisionTester(new i.VehicleCollisionTesterCastSphere(1,_?.23:.15)),c.AddConstraint($),c.AddStepListener(new i.VehicleConstraintStepListener($));let ee=i.castObject($.GetController(),i.WheeledVehicleController),ie=v("Steer"),A={k:E,b:X,group:w,drive:ee,vc:$,wheels:V,mass:N,vel:Dn(),dir:Dn(),p:w.position,ground:0,boost:100,nitro:!1,angle:0,air:0},k=[2,3].map(ne=>i.castObject($.GetWheel(ne),i.WheelWV).GetSettings().mLateralFriction),K=[0,3,6,10,15,20,30,45,90].map(ne=>[ne,k[0].GetValue(ne)]);for(let ne of[0,1,2,3]){let Te=i.castObject($.GetWheel(ne),i.WheelWV).GetSettings().mLateralFriction;Te.Clear();for(let[I,ve]of K)Te.AddPoint(I,ve*er[E].grip)}let se=0;function oe(ne){if(ne!==se){se=ne;for(let Te of k){Te.Clear();for(let[I,ve]of K)Te.AddPoint(I,ve*er[E].grip*(1-.78*se/10))}}}A.park=()=>{A.reset(13*E,0,0,220),u.SetGravityFactor(X.GetID(),0),ee.SetDriverInput(0,0,1,0)},A.reset=(ne,Te,I=0,ve=0)=>{u.SetGravityFactor(X.GetID(),1),ee.SetDriverInput(0,0,1,0),g.Set(ne,(L?1.32:_?1.74:1.14)+ve,Te),p.Set(0,Math.sin(I/2),0,Math.cos(I/2)),u.SetPositionAndRotation(X.GetID(),g,p,i.EActivation_Activate),X.SetLinearVelocity(m),X.SetAngularVelocity(m);for(let ge=0;ge<4;ge++)$.GetWheel(ge).SetAngularVelocity(0);A.handbrake=!1,oe(0),A.drift=A.dodgeTicks=A.dodgeRequest=A.angle=0,A.read()},A.read=()=>{d(X.GetPosition(),A.p);let ne=X.GetRotation();w.quaternion.set(ne.GetX(),ne.GetY(),ne.GetZ(),ne.GetW()),d(X.GetLinearVelocity(),A.vel),A.dir.set(0,0,1).applyQuaternion(w.quaternion),A.speed=A.vel.dot(A.dir),A.ground=0;for(let Te=0;Te<4;Te++)A.ground+=+$.GetWheel(Te).HasContact();A.wet=Math.hypot(A.p.x-27,A.p.z-4)<18.4+Math.sin(A.p.x*.51)*1.6+Math.sin(A.p.z*.39)*1.4&&A.p.y<(_?1.65:1.1)},A.stabilize=()=>{if(A.p.y>140)return;let ne=X.GetLinearVelocity(),Te=X.GetAngularVelocity(),I=Math.hypot(ne.GetX(),ne.GetZ()),ve=Math.min(.88+.305*Math.max(0,I-3),Math.max(0,A.vel.y)+.64+I*.042);ne.GetY()>ve&&(x.Set(ne.GetX(),ve,ne.GetZ()),X.SetLinearVelocity(x));let ge=Math.hypot(Te.GetX(),Te.GetZ()),fe=Math.min(A.ground<2?.957:.99,(.55+.043*Math.min(I,18))/Math.max(ge,.001)),me=Ye.clamp(Te.GetY(),-1.98,1.98);(fe<1||me!==Te.GetY())&&(x.Set(Te.GetX()*fe,me,Te.GetZ()*fe),X.SetAngularVelocity(x))},A.display=()=>{for(let[ne,Te]of V.entries()){let I=$.GetWheel(ne),ve=Te.position,ge=Math.sign(ve.x);ve.y=(L?-.045:_?-.12:0)-I.GetSuspensionLength(),Te.rotation.set(I.GetRotationAngle(),I.GetSteerAngle(),0,"YXZ"),Y[ne].forEach((fe,me)=>{fe.position.set(ge*(me?.31:_?.86:.615),me?-.18:_?.335:.32,ve.z+(me===1?.22:me===2?-.22:0));let rt=Dn(ve.x-ge*(L?.16:_?.28:.13),ve.y,ve.z).sub(fe.position);fe.scale.y=rt.length()/(me?1:.64),fe.quaternion.setFromUnitVectors(vd,rt.normalize())})}ie.rotation.z=A.angle*2.3},A.force=ne=>{x.Set(ne.x*N,ne.y*N,ne.z*N),X.AddForce(x)};let de=Dn();return A.input=(ne,Te,I,ve)=>{if(b&&(A.recharge=Math.max(0,(A.recharge||0)-1/60),A.dodgeRequest&&!A.recharge&&A.ground>=3&&(de.set(-A.dir.z,0,A.dir.x).normalize().multiplyScalar(A.dodgeRequest),A.dodgeTicks=21,A.recharge=13),A.dodgeRequest=0,A.dodgeTicks)){let Qe=A.vel.dot(de);if(A.ground<2||A.dodgeTicks<17&&Qe<1.5)A.dodgeTicks=0;else{let D=A.dodgeTicks>6?10:1.5*A.dodgeTicks;A.force(de.clone().multiplyScalar(Ye.clamp((D-Qe)*26,-50,96))),A.dodgeTicks--}}u.ActivateBody(X.GetID());let ge=ne*A.speed<-.45;A.handbrake=I,A.brakeLight=I||ge;let fe=Math.abs(A.speed),me=Math.abs(Te),rt=I&&A.speed>0&&A.ground>=2?Ye.smoothstep(fe,6,14)*Ye.smoothstep(me,.08,.55):0;A.drift=Ye.damp(A.drift,rt,rt>A.drift?13:6,1/60);let Ae=Math.abs(A.vel.x*A.dir.z-A.vel.z*A.dir.x),We=Ye.smoothstep(Ae/Math.max(fe,7),.22,.57);if(oe(Math.round(A.drift*10*(1-We))),!ge&&!I&&ne>0&&A.speed>0&&A.ground>=2){let Qe=(b?3.9:P?3.65:L?2.55:_?2.85:3.2)*ne*(1-.88*me)*(1-Ye.smoothstep(fe,39,53));A.force(Dn(A.dir.x,0,A.dir.z).multiplyScalar(Qe*A.ground*.25))}let ft=1/(1+.013*fe+.00125*fe*fe);if(A.angle=Ye.damp(A.angle,Te*ft,17,1/60),A.ground>=2){let Qe=Dn(A.dir.x,0,A.dir.z).normalize(),D=Dn(Qe.z,0,-Qe.x),T=A.ground*.25,Z=A.vel.dot(D),te=Ye.smoothstep(me,.16,.98),ae=A.angle/ft,Q=-(1+A.drift*(.34-.92*We))*ae*Math.sign(A.speed)*Math.min(fe*(_?.225:.265),(_?1.85:2.12)/(1+.017*fe)),De=X.GetAngularVelocity().GetY(),pe=Ye.clamp((Q-De)*8,-8,8);x.Set(0,N*(_?3.45:2.24)*pe*T*(I?.48+.46*A.drift:1),0),X.AddTorque(x);let Ie=A.dodgeTicks?0:I?.16+.8*We:1-.8*A.drift,Le=Ye.clamp(-Z*4.8+Q*A.speed*.36,-19,19);A.force(D.multiplyScalar(Le*T*Ie)),!ve&&!I&&te>0&&fe>9&&(ne*=1-.78*te*Ye.smoothstep(fe,9,20),A.force(Qe.multiplyScalar(-Math.sign(A.speed)*Math.min(10,(fe-9)*.63)*te*T)))}if(ee.SetDriverInput(ge?0:I?ne*.68*rt:ne,A.angle,ge?1:0,I?1-.78*rt:0),A.nitro=ve&&A.boost>1&&A.ground>=2&&A.speed<62,A.boost=Ye.clamp(A.boost+(A.nitro?-28:ve?0:6)/60,0,100),A.nitro&&A.force(Dn(A.dir.x,0,A.dir.z).multiplyScalar(_?12:15)),A.ground>=2){let Qe=Math.min(5.25,.008*A.speed*A.speed)*A.ground*.25;A.force(Dn(0,-Qe,0));let D=Dn(1,0,0).applyQuaternion(w.quaternion).y,T=d(X.GetAngularVelocity()).dot(A.dir),Z=-(_?1.8:1)*N*(Math.sign(D)*Math.max(0,Math.abs(D)-.09)*34+T*3.7);x.Set(A.dir.x*Z,A.dir.y*Z,A.dir.z*Z),X.AddTorque(x)}if(A.ground<2){let D=vd.clone().applyQuaternion(w.quaternion).cross(vd).multiplyScalar(N*(_?19:12));x.Set(D.x,0,D.z),X.AddTorque(x),A.force(Dn(0,-4.2,0))}A.wet&&A.force(A.vel.clone().multiplyScalar(-.57)),A.vel.length()>55&&A.force(A.vel.clone().multiplyScalar(-.17)),A.p.y<-8&&A.reset(0,-10)},s.add(w),A.reset(_?7:0,_?53:-12,_?Math.PI:0,1),A}let M=t.map(S);function y(){l.Step(1/60,2);for(let w of M)w.stabilize(),w.read()}for(let w=0;w<90;w++)y();return{cars:M,step:y}}var _e=i=>document.getElementById(i),Zt=(...i)=>new U(...i),Eg=Ye.clamp,is=Math.PI,xo=matchMedia("(pointer:coarse)").matches,bt=new wc({antialias:!0,powerPreference:"high-performance",alpha:!1});document.body.prepend(bt.domElement);var Pt=new ni,yt=new Ct(59,1,.055,550),An=new at;Pt.add(An);An.add(yt);var ya=new at;An.add(ya);var wa=zm(An,ya),va=!1;bt.xr.enabled=!0;bt.xr.setReferenceSpaceType("local");bt.toneMapping=Ol;bt.toneMappingExposure=1.02;bt.shadowMap.enabled=!0;bt.shadowMap.type=Rl;var yg=0;function $c(i){typeof i=="number"&&(yg=i),!bt.xr.isPresenting&&(yt.aspect=innerWidth/innerHeight,yt.updateProjectionMatrix(),bt.setPixelRatio(Math.min(devicePixelRatio,xo?1.2:1.5)*[1,.85,.7][yg]),bt.setSize(innerWidth,innerHeight))}$c();onresize=$c;var Ii=new Mi(16768942,3.42),t1=new Vs(13032703,15111260,.52);Ii.castShadow=!0;Ii.shadow.mapSize.setScalar(xo?1024:2048);Ii.shadow.normalBias=.028;Ii.shadow.bias=-14e-5;var Rg=new Mi(13426175,.38);Rg.position.set(4,2,4);Pt.add(Ii,Ii.target,t1,Rg);function Cg(i){Object.assign(Ii.shadow.camera,{left:-i,right:i,bottom:-i,top:i,near:.5,far:145}),Ii.shadow.camera.updateProjectionMatrix()}Pt.fog=new Ns(16764333,.00418);var jc=Xm(),Pd=jc.clone();Pd.channel=1;Pd.needsUpdate=!0;var Ld=new Oe(new Hn(436,42,25),new Bt({side:Ht,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",uniforms:{clouds:{value:jc}},fragmentShader:`varying vec3 ray; uniform sampler2D clouds;
void main(){vec3 v=normalize(ray);float h=max(v.y,0.);float d=distance(v,normalize(vec3(-44.,26.,19.)));
vec3 c=mix(vec3(1.48,.68,.29),vec3(.12,.43,.79),smoothstep(-.08,.36,h));c=mix(c,vec3(.012,.088,.30),smoothstep(.28,1.,h));c+=vec3(1.,.68,.23)*(.06/(.02+d*d)+7.*(1.-smoothstep(.047,.051,d)));vec2 uvSky=v.xz*.38/max(.075,h+.03);
float cloud=texture2D(clouds,uvSky*vec2(.34,.76)).b*.78+texture2D(clouds,uvSky*1.48).b*.22;
c=mix(c,vec3(1.65,1.09,.72)+.17/(.07+d*d),smoothstep(.54,.87,cloud)*smoothstep(.02,.23,h)*.72);
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));Pt.add(Ld);var n1=jm(Pt),vg=mg(bt,$c),i1=new zc,s1=0;async function ai(i){let e=(await i1.loadAsync(i+".glb"+(i==="titan"?"?v=0214":i==="brasa"?"?v=0213":i==="vespa"?"?v=0212":i==="interior"?"?v=034":i==="yard"?"?v=028":""))).scene;return _e("loading").textContent="Preparando a arena  "+ ++s1+"/11",e}var[r1,Pi,Dd,Ud,Nd,Fd,Ma,ss,o1,a1,l1,Od,c1]=await Promise.all([e1(),ai("yard"),ai("nomad"),ai("titan"),ai("mare"),ai("brasa"),ai("vespa"),fetch("solid.json?v=028").then(i=>i.json()),ai("event"),ai("interior"),ai("driver"),ai("track"),ai("depot")]);pg(Pt,bt,Ld,Pi);var[Ig,u1]=await Promise.all([new qi().loadAsync("lighting.webp?v=0212"),fetch("occlusion.bin?v=0214").then(i=>i.arrayBuffer())]);Ig.flipY=!1;Wm({nomad:Dd,titan:Ud,mare:Nd,brasa:Fd,vespa:Ma},u1);var Yt=ig(a1,l1),h1=["Crate","Chip","Fence","Barrel"],Aa=Object.fromEntries(h1.map(i=>[i,Pi.getObjectByName(i)]));for(let i of Object.values(Aa))i.removeFromParent();function Pg(i){let e=(i==="Ammo"?Od:o1).getObjectByName(i).clone();return e.position.set(0,0,0),e}for(let i of["Fence","Barrel","Crate"])Aa[i]=Od.getObjectByName(i);var ui=Em(Pi.getObjectByName("Ground"));Zm(Pt,ss,ui);var Lg=rg(Pt,Pg,bt,xo,ss,Rm(ss,ui)),Mg=xs(ss),sr=new Sn,Jc=Pi.getObjectByName("Ground"),d1=Pi.getObjectByName("Pond");for(let i of[Pi,Dd,Ud,Nd,Fd,Ma,...Object.values(Aa)])i.traverse(e=>{if(!e.isMesh)return;let t=e.material;if(["Cobalt","Inferno","Ochre","Laguna","Copper","Volta","Sulfur","Obsidian"].includes(t.name)){let n=new fn;Qt.prototype.copy.call(n,t),n.defines={STANDARD:"",PHYSICAL:""},n.clearcoat=.93,n.clearcoatRoughness=.15,n.envMap=Pt.environment,n.envMapIntensity=t.name==="Obsidian"?1.21:1.04,t=e.material=n}e.castShadow=!["Dirt","Water","Agave"].includes(t.name)&&(!t.name.startsWith("Strata")||e.parent.name==="Outcrops"),e.receiveShadow=!t.name.startsWith("Strata")||e.parent.name==="Outcrops",t.name==="Obsidian"&&(t.side=vn,t.clearcoatRoughness=.08),i===Ma&&(e.castShadow=["Volta","Sulfur","Obsidian"].includes(t.name)),qm(e,Pd),t.shadowSide=vn,t.map&&(t.map.wrapS=t.map.wrapT=un,t.map.anisotropy=4),["Pearl","Chrome"].includes(t.name)&&(t.envMapIntensity=1.35),t.name=="Dirt"&&(t.normalMap=jc,t.normalScale.setScalar(.47),t.color.multiplyScalar(.62))});var f1=Jc.material;f1.onBeforeCompile=i=>{kh(i),i.vertexShader=`varying vec2 yardPos;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
yardPos=position.xz;`),i.uniforms.baked={value:Ig},i.uniforms.grainMap={value:jc},i.fragmentShader=`uniform sampler2D baked,grainMap;varying vec2 yardPos;
`+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 vec2 P=yardPos;
 vec4 microDirt=texture2D(grainMap,P*.18);
 float variation=texture2D(grainMap,P*.009).b;
 float grain=texture2D(map,P*.044).r;
 float shelter=texture2D(baked,P/512.+.5).r;
 float wet=1.-smoothstep(17.,23.,length(P-vec2(27.,4.))+microDirt.b*1.7);
 diffuseColor.rgb*=mix(vec3(.69,.50,.45),vec3(1.17,1.14,.99),variation);
 diffuseColor.rgb*=mix(vec3(.44,.35,.31),vec3(1.),1.-wet)*(.8+.39*microDirt.b);
 diffuseColor.rgb*=mix(vec3(.16,.22,.32),vec3(1.),smoothstep(.14,1.,shelter));
 float turn=abs(length(P*vec2(1.,.93))-71.+grain*2.);
 float bearing=atan(P.y,P.x);
 float ridge=abs(length(P)-173.-14.*sin(3.*bearing)-6.*sin(5.*bearing)+grain*1.8);
 float lane=min(min(turn,ridge),min(abs(P.x+.18*grain),abs(P.y+13.*sin(P.x*.036))));
 
 float track=1.-smoothstep(4.,7.,lane+grain*2.);
 float stripe=1.-smoothstep(.12,.27,abs(lane-1.04));
 diffuseColor.rgb*=mix(vec3(.98,.91,.81),vec3(.62,.46,.37),track*.73+stripe*.22)*(.78+grain*.32);
 `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(.96-.19*track-.09*microDirt.a,.23+.24*microDirt.b,wet);
 `)};Pt.add(Pi);var Qc=_g(r1,Pi,[Dd,Ud,Nd,Fd,Ma],ss,Pt),Gt=Qc.cars,p1=Hm(d1,Jc,Gt),ur=Math.max(0,["nomad","titan","mare","brasa","vespa"].indexOf(new URLSearchParams(location.search).get("car"))),xe,ze,mt=!1,qt=!0,li=!1,st=!1,Ei=0,qc=0,Sa=0,Gc=0,Bd=0,Hc=0,co=0,Dg=["Nomad","Titan","Mar\xE9 Alta","Brasa","Vespa"],m1=Zt(),po=Zt(0,1,0),Kw=new Pn;Jc.updateMatrixWorld();var yo=[],eu=[];for(let[i,e,t]of[["Crate",0,-3],["Fence",-5,5],["Barrel",-3,14],["Crate",4,14],["Barrel",6,17],["Fence",-27,5],["Crate",25.5,26],["Crate",27,26],["Barrel",29,26],["Fence",17,-9],["Barrel",-11,-14],["Crate",-12.34,-14]])ho(i,e,t);for(let[i,e]of[[-86,-104],[84,-93],[140,23],[-96,104],[105,126],[-144,5],[-5,148],[6,-153],[-78,56],[62,-42],[82,38],[-70,-38],[66,64],[-38,-67]]){let t=e<0?1:-1;ho("Fence",i,e+t*8),ho("Barrel",i-3.7,e+t*6),ho("Crate",i+3.7,e+t*6),ho("Crate",i+5.2,e+t*6)}for(let[i,e,t]of da)for(let n of[-1,1])ho("Fence",i+n*7.5,e-t*2);function ho(i,e,t){let n=Aa[i].clone();Pt.add(n),n.position.set(e,ui(e,t)+(i=="Fence"?.94:.69),t),yo.push({type:i,o:n,t:0})}for(let i=0;i<55;i++){let e=Aa.Chip.clone();Pt.add(e),e.visible=!1,eu.push({o:e,v:Zt(),life:0})}function g1(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.5,"#ffffff82"),t.addColorStop(1,"#ffffff00"),e.fillStyle=t,e.fillRect(0,0,64,64),new Nt(i)}var vo=g1(),_o=[],Zn=()=>Math.random()-.5;for(let i of Gt){let e=new Oe(new St(1,1),new qe({map:vo,color:2427909,transparent:!0,opacity:.93,depthWrite:!1}));e.rotation.x=-is/2,e.scale.set(i.k?5.3:3.9,i.k?7.6:6,1),Pt.add(e),i.shadow=e}for(let i=0;i<145;i++){let e=new Os(new fs({map:vo,transparent:!0,depthWrite:!1}));e.visible=!1,_o.push({o:e,v:Zt(),life:0})}var x1=Km(Pt,Gt,vo),_1=Ym(Pt,Gt,vo,ui),Sg=Ma.getObjectByName("Visor"),y1=lg(Pt,_o,vo),v1=0;function ar(i,e,t,n,s,r=!1){let o=_o[v1++%_o.length],a=o.o;a.visible=!0,a.position.copy(i),o.v.copy(e),o.life=o.total=s,o.scale=n,a.scale.setScalar(n*.4),a.material.opacity=.8,a.material.color.set(t),a.material.blending=r?xn:Bn,a.material.rotation=Zn()*6}var kd=ag(Pt),Ug=og(Pt,Gt),Td=!1,wd=!1,M1=Cm(ss,ui,Pi.getObjectByName("Jumps")),Ri=Um({scene:Pt,cars:Gt,kit:Pg,props:yo,solid:ss,hit:Fg,damage:_a,sound:ba,burst:tu,particle:ar,msg:Yn,floor:ui,player:()=>xe,ground:Jc,yard:Pi}),kt=Lm(ss,Ri.clear,S1),Ad=Dm(Pt),ga=0,Ng="",zd=0;function S1(i){Yn(i),Ng=i,zd=Ei+1.4}function Vd(){mt&&qt&&!Ut.winner&&xe.dead<=0&&kt.request()}_e("follow").onclick=Vd;var b1=gg(Pt,Od,yo,Ri.boxes,ui,vo),T1=xg(Pt,Gt);function tu(i,e){kd.spray(i,e);for(let t=0;t<(e?24:7);t++)ar(i,Zt(Zn()*11,Math.random()*9,Zn()*11),t%3?16737300:16768344,e?2.55:.69,.16+Math.random()*.48,!0);if(e)for(let t=0;t<13;t++)ar(i,Zt(Zn()*4,2+Math.random()*4,Zn()*4),3352625,4,1.7)}function Fg(i,e,t=!1){let n=e.o.position,s=e.type=="Barrel";if(e.o.visible=!1,e.t=14,tu(n,s),ba(s?1:.48),i===xe&&(_e("score").textContent=++Sa,Yn(s?"BARRIL EXPLOSIVO":e.type=="Fence"?"BARREIRA QUEBRADA":"CAIXA DESTRU\xCDDA")),s)for(let r of Gt)r.group.visible&&r.p.distanceTo(n)<5.1&&(r.force(Zt(0,14,0)),_a(r,14));for(let r of eu.filter(o=>o.life<=0).slice(0,7))r.life=2.4,r.o.visible=!0,r.o.position.copy(n),r.o.scale.setScalar(.5+Math.random()*.6),r.v.copy(i.vel).multiplyScalar(t?0:.46).add(Zt(Zn()*11,3+Math.random()*8,Zn()*11))}function w1(i){for(let e of eu)if(e.life>0){let t=e.o;e.v.y-=18*i,t.position.addScaledVector(e.v,i),t.rotation.x+=i*6,t.rotation.z+=e.v.x*i,t.position.y<.1&&e.v.y<0&&(e.v.y*=-.32,t.position.y=.1),(e.life-=i)<=0&&(t.visible=!1)}for(let e of _o)if(e.life>0){let t=e.life/e.total;e.o.material.opacity=t*(e.o.material.blending===xn?.54:.83),e.o.scale.setScalar(e.scale*(1.38-t)),e.o.position.addScaledVector(e.v,i),(e.life-=i)<=0&&(e.o.visible=!1)}for(let e of Gt)if(e.group.visible){let t=e.group;if(e.shadow.position.copy(e.p),e.shadow.position.y=ui(e.p.x,e.p.z)+.025,e.shadow.rotation.z=Math.atan2(e.dir.x,e.dir.z),e.shadow.visible=e.group.visible&&e.ground>=2&&e.p.y-e.shadow.position.y<(e.k?1.88:1.24),!mt)continue;e.hp<55&&ar(e.p.clone().addScaledVector(e.dir,1.48).add(po),Zt(Zn(),2,Zn()),3483687,1.4,.92);for(let n of[-1,1])if(e.dodgeTicks>0&&ar(Zt(1.06*n,-.14,-.79).applyQuaternion(t.quaternion).add(e.p),e.vel.clone().multiplyScalar(.27),7596799,.27,.103,!0),(e.nitro||e.surge>0)&&ar(Zt((e.k===4?.65:e.k===3?.539:e.k===1?.356:.33)*n,e.k===3?-.112:.02,e.k===4?-2.425:e.k===1?-2.766:e.k?-2.65:-2.18).applyQuaternion(t.quaternion).add(e.p),e.vel.clone().addScaledVector(e.dir,-10),e.k===4?8716287:Math.random()>.45?16749602:8974079,.83,.155,!0),e.ground&&e.vel.length()>3&&Math.random()<Math.min(1,i*42)){let s=e.wheels[n>0?2:3].getWorldPosition(Zt());s.y-=e.k===4?.31:e.k===3?.33:e.k?.57:.31,ar(s,Zt(Zn()*3,Math.random()*(e.wet?5:2),Zn()*3),e.wet?13236735:13997402,e.wet?.78:1.42+Math.abs(e.angle)*.8,e.wet?.47:.92)}}y1(),p1(Ei,mt),mt&&(Ug.draw(Ei),kd.draw(i,Gt))}var Et,lr,Og,Kn,Ed,mo=2,go,lo,Md=!1;try{let i=localStorage.getItem("cc-mix");["0","1","2","3"].includes(i)&&(mo=Number(i))}catch{}function nu(){let i=["OFF","1","2","3"][mo];for(let t of["music","track"])_e(t).textContent=(t==="track"?"M\xFAsica  ":"\u266B ")+i,_e(t).setAttribute("aria-label","Volume da m\xFAsica "+i);if(!go)return;let e=document.hidden?0:[0,.16,.31,.48][mo]*(mt?1:.55);go.gain.setTargetAtTime(e,Et.currentTime,.09),!lo&&!Md&&e&&(Md=!0,fetch("ferro-e-furia.mp3").then(t=>{if(!t.ok)throw Error(t.status);return t.arrayBuffer()}).then(t=>Et.decodeAudioData(t)).then(t=>{lo=Et.createBufferSource(),lo.buffer=t,lo.loop=!0,lo.connect(go),lo.start()}).catch(t=>console.warn("Trilha indispon\xEDvel",t)).finally(()=>Md=!1))}function Gd(){mo=(mo+1)%4;try{localStorage.setItem("cc-mix",mo)}catch{}Hd(),nu()}_e("music").onclick=_e("track").onclick=Gd;document.addEventListener("visibilitychange",nu);function Bg(){Et?.state==="suspended"&&Et.resume()}window.addEventListener("pointerdown",Bg);window.addEventListener("keydown",Bg);function Hd(){if(Et){Et.resume();return}Et=new AudioContext,go=Et.createGain(),go.gain.value=0,go.connect(Et.destination),lr=Et.createOscillator();let i=Og=Et.createBiquadFilter();i.frequency.value=205,lr.type="sawtooth",Kn=Et.createGain(),Kn.gain.value=0,lr.connect(i).connect(Kn).connect(Et.destination),lr.start(),Ed=Et.createBuffer(1,Et.sampleRate,Et.sampleRate);let e=Ed.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Zn()*2}function ba(i){if(!Et)return;let e=Et.createBufferSource(),t=Et.createGain(),n=Et.createBiquadFilter();n.frequency.value=i>.7?540:1600,e.buffer=Ed,e.connect(n).connect(t).connect(Et.destination),t.gain.setValueAtTime(i*.76,Et.currentTime),t.gain.exponentialRampToValueAtTime(.001,Et.currentTime+i*.75),e.start()}function Yn(i){Bd=1.15,_e("msg").textContent=i}var bs={},Ta={},A1=["special","dleft","dright","fire","alt","gas","reverse","left","rightTurn","boost","brake"],rr=[],or=0,Ss=0,xa=!1,Rd=!1,cr=0,Ci=null,fo=!1,Ut=Vm(ui),E1=Gm(Pt),kg=Bh(Yt.root),zg=Bh(ya,!0),Yc=0,hr=!1,bg=!1,uo=0,Sd=[[50,30],[48,-40],[-39,-48],[-52,27],[0,62]];function Wd(){let[i,e,t]=tr[ur];_e("payload").textContent=la[Lc[Yc]]+"  \u203A",_e("skill").textContent=i+"  /  "+e+" s",_e("hint").textContent=t,_e("mode").textContent=qt?"COROA   /   1 \xD7 1   \u2022   90 S DE POSSE":"TREINO   /   ARENA LIVRE"}function iu(){Yc=(Yc+1)%Lc.length,Wd()}_e("payload").onclick=iu;_e("again").onclick=()=>{ci(),Ca(st)};_e("leave").onclick=()=>ci();var R1=Nm(Yt.root),C1=Nh();function Xd(){R1(xe,st);let i=Ut,e=i.winner===xe,t=Math.floor(xe.possession)+"  \xD7  "+Math.floor(ze.possession),n=i.holder===xe?"SUA COROA":i.holder?"RIVAL":"LIVRE";st||C1(xe,ze,qt,Dg[ur],tr[xe.k][0],Math.ceil(xe.specialCD)),_e("crown").hidden=!qt,qt&&(_e("points").textContent=String(Math.floor(xe.possession)).padStart(2,"0"),_e("rivalTime").textContent=String(Math.floor(ze.possession)).padStart(2,"0"),_e("crown").classList.toggle("theirs",i.holder===ze),_e("owner").textContent=n+"   "+i.bearing(xe),_e("crown").classList.toggle("ours",i.holder===xe),_e("progress").style.width=xe.possession/ca*100+"%",_e("enemyTime").style.width=ze.possession/ca*100+"%");let s=kt.target?(kt.aligned?"NA MIRA":"SEGUINDO")+"  "+Math.round(kt.distance)+" m":"",r=_e("follow");r.hidden=!qt,r.classList.toggle("active",!!kt.target),r.classList.toggle("aligned",!!kt.target&&kt.aligned),r.textContent=s||"\u25CE  SEGUIR";let o=e?"VIT\xD3RIA":"DERROTA";i.winner&&(_e("outcome").textContent=o,_e("finalScore").textContent=t+" s",_e("result").hidden=st,_e("hud").hidden=!0);let a=Ei<zd?Ng:s;kg(st&&!i.winner&&!!(qt||a),qt?t+" / 90   "+n:"SEGUIR",a||(qt?i.bearing(xe):"")),zg(st&&!!i.winner,o+"   "+t,"A  /  REVANCHE      Y  /  MENU")}var su=Am(bt,c1,Dg,i=>{ur=i,ci()}),Ea=bm(bt,su,{change:Ra,weapon:iu,mode:ru,play:()=>{Wc=!0,Ca(!0)},calibrate:Hg}),Vg=0,Wc=!1;function ci(){_e("toolList").hidden=!0,_e("moreHUD").setAttribute("aria-expanded","false"),kt.reset(),ga=zd=0,Ad(kt,!1),_e("result").hidden=!0,kg(!1),zg(!1),hr=!1,Xc=0,Wd(),Yt.wheel.reset(),Yt.root.visible=!1;for(let i of Gt)i.group.getObjectByName("Steer").visible=!0;Lg.reset(),Ug.reset(),Ri.reset(),kd.draw(2,[]),mt=!1,nu(),xe=Gt[ur],ze=Gt[ur===0?1:0];for(let i of Gt)i.group.visible=i.shadow.visible=!1,i.dead=0,i!==xe&&i!==ze&&i.park();Ut.reset(xe,ze,qt),xe.enemy=ze,ze.enemy=xe,xe.group.visible=!0,ze.group.visible=!1,ze.shadow.visible=!1,xe.reset(0,-12),ze.reset(-14,46,is,1);for(let i=0;i<63;i++)Qc.step();xe.display(),_e("menu").hidden=!1,_e("hud").hidden=!0,_e("help").hidden=!0,su.display(xe),yt.fov=36,yt.updateProjectionMatrix(),Cg(8),Kn&&(Kn.gain.value=0)}function ru(){qt=!qt,Wd(),_e("bot").textContent=qt?"Modo \u2022 Coroa":"Modo \u2022 Treino"}function Ra(i=1){ur=(ur+i+Gt.length)%Gt.length,ci()}async function Gg(){try{document.fullscreenElement||await document.documentElement.requestFullscreen(),await Nh.orientation.lock("landscape")}catch{}}function Ca(i=!1){if(!(mt||st&&!i)){Ut.reset(xe,ze,qt),uo=0,hr=!1,Ri.reset(),Ri.equip(xe,Lc[Yc]),Ri.equip(ze,"Missile"),Ri.boxes[0].o.position.set(23,ui(23,-9)+.98,-9),Hd(),_e("evasion").hidden=xe.k!==4,lr&&(lr.type=xe.k===4?"sine":"sawtooth",Og.frequency.value=xe.k===4?680:205),xo&&!i&&Gg(),mt=!0,nu(),li=i,qc=0,Sa=0,Bd=0,Hc=co=Gc=0;for(let e of Gt)e.brakeLight=!1,e.boost=100,e.dead=0,e.hp=100,e.recharge=e.surge=e.charge=e.rest=e.repair=e.coolRepair=0,e.wallDistance=240;for(let e of yo)e.o.visible=!0,e.t=0;for(let e of[..._o,...eu])e.life=0,e.o.visible=!1;ze.group.visible=qt,xe.display(),ze.display(),qt||ze.park(),_e("menu").hidden=_e("help").hidden=!0,_e("hud").hidden=i,_e("score").textContent="0",_e("touch").hidden=!xo||!!Kc(),Xd(),Cg(22),yt.fov=65,yt.updateProjectionMatrix(),Yn(qt?"CAPTURE A COROA  \u2022  90 s":xe.k===4?"DESVIO \u2022 Z / X OU DIRECIONAL":"CAIXAS AZUIS \u2022 ARMAS"),cr=0}}function Zc(){xe.dead>0||Ut.winner||(kt.reset(),Ut.drop(xe),xe.reset(0,-12,0,.5),Yn("NA PISTA"))}function qd(){ga=0,st||(li=!li)}_e("prev").onclick=()=>Ra(-1);_e("next").onclick=()=>Ra();_e("bot").onclick=ru;_e("go").onclick=()=>Ca();_e("fs").onclick=Gg;_e("guide").onclick=_e("helpGame").onclick=Zd;var Yd=Bm(_e("help"),Kd);function Zd(){st||Ut.winner||!_e("load").hidden||(_e("toolList").hidden=!0,_e("moreHUD").setAttribute("aria-expanded","false"),Ci=null,hr=!1,$d(),_e("menu").inert=_e("hud").inert=!0,_e("switchHint").textContent=Kc()?"LB / RB  \u2022  B volta":"\u2190  \u2192   /   ESC",Yd.open(Kc()?1:0),Kn&&(Kn.gain.value=0))}function Kd(){_e("help").hidden=!0,$d(),_e("menu").inert=_e("hud").inert=!1,document.activeElement?.blur()}_e("back").onclick=ci;_e("view").onclick=qd;_e("recover").onclick=Zc;for(let i of A1){let e=_e(i);e.onpointerdown=t=>{e.setPointerCapture(t.pointerId),Ta[i]=1,e.classList.add("on")},e.onlostpointercapture=()=>{Ta[i]=0,e.classList.remove("on")}}onkeydown=i=>{if(!(st&&!mt)){if(!_e("help").hidden){if(i.code==="Tab")return;["ArrowLeft","ArrowRight","Escape","KeyH"].includes(i.code)&&(i.preventDefault(),i.repeat||(i.code.startsWith("Arrow")?Yd.move(i.code==="ArrowRight"?1:-1):Kd()));return}if(i.code==="KeyH"&&!i.repeat){Zd();return}if(bs[i.code]=!0,!i.repeat){if(i.code==="KeyG"&&mt&&!st){_e("record").click();return}if(i.code==="KeyM"){Gd();return}if(Ut.winner&&i.code==="Enter"){i.preventDefault(),_e("again").click();return}if(!mt){i.code==="KeyE"&&iu(),i.code==="KeyT"&&ru(),["ArrowLeft","ArrowRight","KeyA","KeyD"].includes(i.code)&&Ra(["KeyA","ArrowLeft"].includes(i.code)?-1:1),i.code=="Enter"&&(i.preventDefault(),Ca());return}i.code==="KeyT"&&Vd(),i.code=="Escape"&&!st&&ci(),i.code=="KeyR"&&Zc(),i.code=="KeyC"&&qd()}}};onkeyup=i=>bs[i.code]=!1;oncontextmenu=i=>i.preventDefault();addEventListener("pointerdown",i=>{_e("help").hidden&&mt&&i.pointerType==="mouse"&&!i.target.closest("button,a")&&(bs["Mouse"+i.button]=!0)});addEventListener("pointerup",i=>bs["Mouse"+i.button]=!1);onblur=()=>{kt.reset(),$d()};function $d(){for(let i in bs)bs[i]=!1;for(let i in Ta)Ta[i]=0,_e(i)?.classList.remove("on")}onpointerdown=i=>{_e("help").hidden&&!i.target.closest("button")&&(Ci=i.clientX)};onpointermove=i=>{Ci!==null&&(mt?cr+=(i.clientX-Ci)*.009:su.rotate((i.clientX-Ci)*.009),Ci=i.clientX)};onpointerup=onpointercancel=()=>Ci=null;function Kc(){return Array.from(navigator.getGamepads?.()||[]).find(i=>i&&i.connected&&i.mapping!=="xr-standard"&&i.buttons.length>=8&&!(i.id||"").includes("XR Controller"))}var Cd=!1;function I1(i){let e=[null,null];if(!st||!i||Ia)return e;let t=bt.xr.getReferenceSpace(),n=new Mt().setFromAxisAngle(po,-fr);for(let s of bt.xr.getSession().inputSources){if(s.hand&&e[s.handedness==="left"?0:1]||!s.gripSpace||!s.gamepad||s.handedness==="none")continue;let r=i.getPose(s.gripSpace,t);if(!r)continue;let o=s.gamepad,a=s.targetRaySpace&&i.getPose(s.targetRaySpace,t);e[s.handedness==="left"?0:1]={pos:Zt().copy(r.transform.position).sub(dr).applyQuaternion(n),q:ym(new Mt,r.transform.orientation,a?.transform.orientation).premultiply(n),touch:o.buttons[3]?.touched||o.buttons[4]?.touched||o.buttons[5]?.touched||o.buttons[6]?.touched,grip:o.buttons[1]?.value||0,trigger:o.buttons[0]?.value||0,pulse:()=>o.hapticActuators?.[0]?.pulse?.(.32,44)?.catch(()=>{})}}return e}function P1(i,e){let t=Kc(),n=x=>t?.buttons[x]?.value||0,s=x=>Math.abs(x||0)<.12?0:x,r,o;if(st)for(let x of bt.xr.getSession().inputSources)x.handedness=="left"?r=x.gamepad:x.handedness=="right"&&(o=x.gamepad);let a=s(t?.axes[0])||s(r?.axes[2]),l=[n(0)||o?.buttons[4]?.pressed,n(2)||r?.buttons[4]?.pressed,n(3)||r?.buttons[5]?.pressed,n(9),n(10),n(14)||n(15)||Math.abs(a)>.66,n(12),n(3),n(2)||o?.axes[3]>.75,n(13)||o?.axes[3]<-.72,n(8),n(4)||n(14),n(5)||n(15),n(1)],c=x=>l[x]&&!rr[x];if(va=st&&wa.step(e,bt.xr.getReferenceSpace(),r,o,c(10),{recover:Zc,garage:()=>{ci(),Ea.reset(dr,fr)},exit:()=>bt.xr.getSession()?.end().catch(()=>{}),winner:!!Ut.winner}),va){rr=l,hr=!1,Kn&&(Kn.gain.value=0);return}if(Ut.winner){c(0)?_e("again").click():c(3)&&!st&&ci(),rr=l;return}if(!_e("help").hidden){c(10)||c(13)||c(0)?Kd():(c(11)||c(12))&&Yd.move(c(11)?-1:1),rr=l;return}if(!st&&c(10)){Zd(),rr=l;return}if(c(6)&&Gd(),mt?(_e("touch").hidden=!!t||!xo||st,c(3)&&!st&&ci(),(c(4)||c(7)&&st)&&Zc(),c(2)&&!st&&qd()):(Vg=s(t?.axes[2]),c(5)?Ra(n(14)||a<-.66?-1:1):c(1)?ru():c(7)?iu():c(0)&&Ca()),st&&Wc&&(Wc=!!(o?.buttons[4]?.pressed||o?.buttons[0]?.value>.1||r?.buttons[0]?.value>.1),Wc)){or=Ss=0,xa=Rd=Td=wd=!1,rr=l;return}c(9)&&Vd();let u=c(8);rr=l;let h=(...x)=>+x.some(g=>bs[g]||Ta[g]);or=a||h("KeyD","ArrowRight","rightTurn")-h("KeyA","ArrowLeft","left"),Cd=!!t&&(!!s(t.axes[0])||n(7)>.04||n(6)>.04||!st||!r&&!o);let d=!!h("special","KeyV","Mouse1");if(mt&&xe.dead<=0&&(u||d&&!bg)&&(hr=!0),bg=d,mt&&li){let x=or;or=Yt.wheel.step(I1(e),or,i,Cd),kt.target&&Math.abs(x)>.24&&(or=x)}Ss=Math.max(n(7),h("KeyW","ArrowUp","gas"),o?.buttons[0]?.value||0)-Math.max(n(6),h("KeyS","ArrowDown","reverse"),r?.buttons[0]?.value||0),xa=!!(st&&Yt.wheel.brake||n(1)||h("Space","brake")||o?.buttons[5]?.pressed),Rd=!!(l[0]||h("ShiftLeft","ShiftRight","boost")),Td=!!(n(5)||o?.buttons[3]?.pressed||h("fire","KeyF","Mouse0")),wd=!!(n(4)||r?.buttons[3]?.pressed||h("alt","KeyE","Mouse2"));let f=o?.axes[2]||0,m=+(n(15)>.5||f>.7||h("KeyX","dright"))-+(n(14)>.5||f<-.7||h("KeyZ","dleft"));mt&&xe.k===4&&xe.dead<=0&&m&&m!==Tg&&(xe.dodgeRequest=m),Tg=m,fo=!!(n(11)||bs.KeyQ),Ci===null&&(cr=Ye.damp(cr,-s(t?.axes[2])*2.8,8,i))}var Tg=0,bd=Zt(),Un=1/60;function _a(i,e,t=!1,n="weapon"){i.dead>0||(i.repair=0,i.hp-=Tm(i.k,e,t?"wall":n),!(i.hp>0)&&((i===xe||i===kt.target)&&kt.reset(),Ut.drop(i,t),tu(i.p,!0),ba(1),i===xe?Yn(t?"DOMO  /  RETORNO EM 2 S":"DESTRU\xCDDO  /  RETORNO EM 2 S"):t||(Sa+=5,_e("score").textContent=Sa,Yn("RIVAL DESTRU\xCDDO   +5")),i.dead=2,i.group.visible=!1,i.shadow.visible=!1,i.park(),i.hp=100))}function L1(){qc+=Un,Gc-=Un;for(let e of Gt)e.dead>0&&(e.dead-=Un,e.dead<=0&&(e.reset(e===xe?0:-14,e===xe?-12:46,e===xe?0:is,.6),e.group.visible=!0,e.boost=100));if(xe.dead<=0){let e=kt.update(xe,or,Ss,xa,Un);xe.input(Ss,e,xa,Rd),kt.target&&li&&!Yt.wheel.hands.some(t=>t.held)&&(Yt.wheel.angle=-e*1.36)}if(qt&&ze.dead<=0){let e=xe.p.clone().addScaledVector(xe.vel,.35).sub(ze.p);if(!Ut.holder)e.subVectors(Ut.spot,ze.p);else if(Ut.holder===ze){let[r,o]=Sd[uo];(Math.hypot(r-ze.p.x,o-ze.p.z)<14||co>1.5)&&(uo=(uo+1)%Sd.length),e.set(r-ze.p.x,0,o-ze.p.z)}for(let[r,o,a,l,c,u]of ss){if((r-ze.p.x)**2+(a-ze.p.z)**2>256)continue;let h=Zt(r-ze.p.x,0,a-ze.p.z),d=h.length(),f=h.dot(ze.dir);d<16&&f>0&&d<e.length()&&Math.abs(h.x*ze.dir.z-h.z*ze.dir.x)<l/2+2&&e.normalize().addScaledVector(Zt(-ze.dir.z,0,ze.dir.x),h.x*ze.dir.z>h.z*ze.dir.x?1.25:-1.25)}Oc(ze)<40&&e.copy(ze.p).multiplyScalar(-1);let t=Math.atan2(ze.dir.x*e.z-ze.dir.z*e.x,ze.dir.x*e.x+ze.dir.z*e.z),n=ze.speed;co=Math.abs(n)<1.6?co+Un:0,co>1.6&&(Ut.holder===ze&&(uo=(uo+1)%Sd.length),Hc=1.35,co=0),Hc-=Un;let s=Hc>0;ze.input(s?-1:n>Math.max(8,24-Math.abs(t)*9)?.03:.83,Eg(t*1.7,-1,1)*(s?-1:1),!1,!s&&Math.abs(t)<.12&&e.length()>42&&n<20)}M1(xe,Un,Ss,xa)&&Yn("V\xC1CUO \u2022 IMPULSO"),bd.copy(xe.vel),Qc.step();for(let e of Gt)if(e.group.visible&&e.dead<=0){if(e.wallDistance=Oc(e),e.wallDistance<=0){_a(e,e.hp+1,!0);continue}e===xe&&e.wallDistance<49&&Yn("DOMO LETAL  \u2022  "+Math.ceil(e.wallDistance)+" M  /  RETORNE")}if(Ri.step(Un,qc,Td,wd,hr,kt.target),hr=!1,$m(xe,Un)&&Yn("OFICINA \u2022 REPARO CONCLU\xCDDO"),qt&&xe.dead<=0&&ze.dead<=0&&ze.p.distanceTo(xe.p)<5.4&&bd.distanceTo(xe.vel)>2.2&&Gc<0){Gc=.65,tu(xe.p.clone().lerp(ze.p,.5),!1),Yn("IMPACTO!"),ba(.83);let e=bd.distanceTo(xe.vel),t=xe.dir.dot(ze.p.clone().sub(xe.p).normalize());_a(ze,Math.min(85,e*(t>.5?4:2.3)*xe.mass/1500),!1,"impact"),_a(xe,Math.min(70,e*(t>.5?1.65:3)),!1,"impact")}for(let e of yo){if(e.t>0){e.t-=Un,e.t<=0&&(e.o.visible=!0);continue}for(let t of Gt)if(t.group.visible&&t.vel.length()>1.7&&e.o.position.distanceToSquared(t.p)<24){let n=e.o.position.clone().sub(t.p).applyQuaternion(t.group.quaternion.clone().invert());if(Math.abs(n.x)<(e.type=="Fence"?2.75:t.k?1.96:1.58)&&Math.abs(n.z)<(t.k?2.92:2.43)&&Math.abs(n.y)<(t.k?1.78:1.24)){Fg(t,e);break}}}let i=Ut.holder;Ut.step(Un),i!==Ut.holder&&(ba(.35),Yn(Ut.holder===xe?"COROA CAPTURADA":"RIVAL COM A COROA")),Ut.winner&&(kt.reset(),Xd(),Kn&&(Kn.gain.value=0))}function D1(){Xd(),_e("dash").hidden=li,_e("speed").textContent=Math.round(xe.vel.length()*3.6),_e("fill").style.width=xe.boost+"%"}var dr=Zt(),fr=0,Ia=!1;function Hg(i){dr.copy(i.position),fr=new hn().setFromQuaternion(new Mt().copy(i.orientation),"YXZ").y,ya.position.copy(dr),ya.rotation.set(0,fr,0),Ia=!1}function U1(){mt?Ia=!0:Ea.reset()}await navigator.xr?.isSessionSupported("immersive-vr").catch(()=>!1)&&(_e("xr").hidden=!1);_e("xr").onclick=async()=>{try{wa.prepare(),Hd();let i=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});await bt.xr.setSession(i),st=!0,bt.xr.getReferenceSpace().addEventListener("reset",U1),Ea.reset()}catch(i){alert("N\xE3o foi poss\xEDvel abrir o VR. "+i.message)}};bt.xr.addEventListener("sessionend",()=>{Ia=!1,Ea.close(),wa.reset(),va=st=!1,An.position.set(0,0,0),An.quaternion.identity(),yt.scale.setScalar(1),$c(),ci()});var wg=new Mt,N1=new Mt().setFromAxisAngle(po,is),F1=new Mt;function O1(i,e){let{p:t,k:n,dir:s,group:r}=xe,o=Math.atan2(s.x,s.z);if(Yt.root.visible=mt&&li&&xe.dead<=0,xe.group.getObjectByName("Steer").visible=!Yt.root.visible,Yt.root.visible&&(wg.copy(r.quaternion).multiply(N1).invert().multiply(F1.setFromAxisAngle(po,o+is)),Yt.update(xe,i,Ei,st,Cd,Ri.label(xe),wg)),!(mt&&xe.dead>0)){if(li){let a=Yt.root.position.clone().applyQuaternion(r.quaternion).add(t);st?(An.rotation.set(0,o+is-fr,0),An.position.copy(a).sub(dr.clone().applyQuaternion(An.quaternion))):(yt.position.copy(a),yt.quaternion.copy(r.quaternion).multiply(new Mt().setFromAxisAngle(po,is+cr+(fo?is:0))),yt.rotateX(-.313))}else{ga=Ye.damp(ga,kt.target&&!fo&&Ci===null&&Math.abs(cr)<.1?-Eg(kt.angle*.65,-.61,.61):0,7,i);let a=o+cr+(fo?0:ga)+(fo?is:0),l=n?7.75:6.5;yt.position.set(t.x-Math.sin(a)*l,t.y+(n===2?3.64:n?2.9:2.53),t.z-Math.cos(a)*l),sr.origin.copy(t).addScaledVector(po,n?1.38:1.26),sr.direction.subVectors(yt.position,sr.origin).normalize();let c=sr.origin.distanceTo(yt.position);if(Mg(sr,c)){let u=0,h=c;for(let d=0;d<6;d++){let f=(u+h)/2;Mg(sr,f)?h=f:u=f}sr.at(Math.max(.1,u-.28),yt.position),yt.position.y+=1.45*(1-u/c)}yt.position.y=Math.max(yt.position.y,ui(yt.position.x,yt.position.z)+.84),yt.lookAt(m1.copy(t).add(Zt(Math.sin(a)*2,.02,Math.cos(a)*2)))}mt&&!st&&(yt.fov=Ye.damp(yt.fov,li?79:xe.nitro?75:63,5,i),yt.updateProjectionMatrix()),Ii.target.position.copy(t),Ii.position.copy(t).add(Zt(-44,26,19)),Ld.position.copy(t)}}var Ag=0,Xc=0,Id=0;ci();_e("load").hidden=!0;window.lab={manualXR:wa,follow:kt,contest:Ut,cab:Yt,cam:yt,arsenal:Ri,props:yo,cars:Gt,sim:Qc,renderer:bt,get player(){return xe},get state(){return{playing:mt,score:Sa,cockpit:li,bot:qt,elapsed:qc,frames:Id}}};bt.setAnimationLoop((i,e)=>{let t=Math.max(0,Math.min(.09,(i-Ag)*.001));if(Ag=i,Id++,st&&!mt){Ea.draw(e,t);return}if(st&&Ia&&e){let s=e.getViewerPose(bt.xr.getReferenceSpace());if(s){let r=dr.clone().applyQuaternion(An.quaternion).add(An.position),o=fr;Hg(s.transform),An.rotation.y+=o-fr,An.position.copy(r).sub(dr.clone().applyQuaternion(An.quaternion)),Yt.wheel.reset()}}if(P1(t,e),!_e("help").hidden||st&&!mt)return;if(va&&wa.visible){for(let s of Yt.wheel.hands)s.arm.visible=s.glove.visible=!1;bt.render(Pt,yt);return}if(Ei+=t,!mt&&!st){su.draw(t,yt.aspect,Ci,Vg);return}if(mt&&!Ut.winner&&!va){for(Xc+=t;Xc>=Un&&!Ut.winner;)Xc-=Un,L1();for(let s of Gt)s.group.visible&&s.display();(Bd-=t)<=0&&(_e("msg").textContent=""),Id%3==0&&D1(),Et&&(lr.frequency.setTargetAtTime(xe.k===4?78+Math.abs(xe.speed)*8+Math.abs(Ss)*26:34+Math.abs(xe.speed)*1.8+Math.abs(Ss)*13+Math.abs(xe.speed*3)%24,Et.currentTime,.077),Kn.gain.setTargetAtTime(.038+Math.abs(Ss)*.048,Et.currentTime,.07))}w1(t),O1(t,e),E1(Ut,Ei,mt,li&&Ut.holder===xe);let n=vg.begin(i,st,mt);if(n1(Ei,xe),T1(),x1(Ei),_1(),b1(xe.p,st||n>0),mt){let s=Yt.root.visible;Yt.root.visible=!1,Lg.update(Ei,xe,st,yt,n),Yt.root.visible=s}Sg.visible=!(xe.k===4&&Yt.root.visible),Ad(kt,mt&&!fo),bt.render(Pt,yt),Ad(kt,!1),Sg.visible=!0,vg.end()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
