var jf=0,sh=1,Jf=2;var rh=1,Fl=2,Ti=3,Sn=0,Wt=1,Vt=2,ji=0,kn=1,yn=2,oh=3,ah=4,Qf=5,gs=100,ep=101,tp=102,np=103,ip=104,sp=200,rp=201,op=202,ap=203,gl=204,xl=205,lp=206,cp=207,up=208,hp=209,dp=210,fp=211,pp=212,mp=213,gp=214,Ol=0,Bl=1,kl=2,zs=3,zl=4,Vl=5,Gl=6,Hl=7,Wl=0,xp=1,_p=2,Ji=0,yp=1,vp=2,Mp=3,Xl=4,Sp=5,bp=6,Tp=7,qu="attached",wp="detached",lh=300,Qs=301,er=302,ql=303,Yl=304,la=306,hn=1e3,pi=1001,zr=1002,nn=1003,Zl=1004;var tr=1005;var bt=1006,$r=1007;var vn=1008,ch=1008,ri=1009,uh=1010,hh=1011,jr=1012,Kl=1013,vs=1014,Xn=1015,Jr=1016,$l=1017,jl=1018,Qr=1020,dh=35902,fh=35899,ph=1021,mh=1022,Un=1023,Vr=1026,eo=1027,to=1028,Jl=1029,gh=1030,Ql=1031;var ec=1033,ca=33776,ua=33777,ha=33778,da=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,lc=37808,cc=37809,uc=37810,hc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,xc=37817,_c=37818,yc=37819,vc=37820,Mc=37821,Sc=36492,bc=36494,Tc=36495,wc=36283,Ac=36284,Ec=36285,Rc=36286;var Vs=2300,Gs=2301,ml=2302,Yu=2400,Zu=2401,Ku=2402,Ap=2500;var xh=0,fa=1,no=2,Ep=3200,Rp=3201;var Cc=0,Cp=1,Qi="",st="srgb",sn="srgb-linear",Go="linear",St="srgb";var ks=7680;var $u=519,Ip=512,Pp=513,Lp=514,_h=515,Dp=516,Up=517,Np=518,Fp=519,_l=35044,es=35048;var yh="300 es",ni=2e3,Ho=2001;var Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,zo=Math.PI/180,Hs=180/Math.PI;function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function vh(i,e){return(i%e+e)%e}function a0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function l0(i,e,t){return i!==e?(t-i)/(e-i):0}function Vo(i,e,t){return(1-t)*i+t*e}function c0(i,e,t,n){return Vo(i,e,1-Math.exp(-t*n))}function u0(i,e=1){return e-Math.abs(vh(i,e*2)-e)}function h0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function d0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function f0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function p0(i,e){return i+Math.random()*(e-i)}function m0(i){return i*(.5-Math.random())}function g0(i){i!==void 0&&(uf=i);let e=uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function x0(i){return i*zo}function _0(i){return i*Hs}function y0(i){return(i&i-1)===0&&i!==0}function v0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function M0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function S0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var We={DEG2RAD:zo,RAD2DEG:Hs,generateUUID:ii,clamp:Je,euclideanModulo:vh,mapLinear:a0,inverseLerp:l0,lerp:Vo,damp:c0,pingpong:u0,smoothstep:h0,smootherstep:d0,randInt:f0,randFloat:p0,randFloatSpread:m0,seededRandom:g0,degToRad:x0,radToDeg:_0,isPowerOfTwo:y0,ceilPowerOfTwo:v0,floorPowerOfTwo:M0,setQuaternionFromProperEuler:S0,normalize:Mt,denormalize:ti},Ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==p||u!==g){let m=1-a,f=l*d+c*p+u*g+h*x,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let w=Math.sqrt(v),A=Math.atan2(w,f*y);m=Math.sin(m*A)/w,a=Math.sin(a*A)/w}let M=a*y;if(l=l*m+d*M,c=c*m+p*M,u=u*m+g*M,h=h*m+x*M,m===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-a*p,e[t+2]=c*g+u*p+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xu.copy(this).projectOnVector(e),this.sub(xu)}reflect(e){return this.sub(xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xu=new D,hf=new vt,et=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],y=s[1],v=s[4],M=s[7],w=s[2],A=s[5],E=s[8];return r[0]=o*x+a*y+l*w,r[3]=o*m+a*v+l*A,r[6]=o*f+a*M+l*E,r[1]=c*x+u*y+h*w,r[4]=c*m+u*v+h*A,r[7]=c*f+u*M+h*E,r[2]=d*x+p*y+g*w,r[5]=d*m+p*v+g*A,r[8]=d*f+p*M+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,g=t*h+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_u.makeScale(e,t)),this}rotate(e){return this.premultiply(_u.makeRotation(-e)),this}translate(e,t){return this.premultiply(_u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_u=new et;function Mh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Op(){let i=Gr("canvas");return i.style.display="block",i}var df={};function Hr(i){i in df||(df[i]=!0,console.warn(i))}function Bp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ff=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b0(){let i={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sn]:{primaries:e,whitePoint:n,transfer:Go,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:st},outputColorSpaceConfig:{drawingBufferColorSpace:st}},[st]:{primaries:e,whitePoint:n,transfer:St,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:st}}}),i}var at=b0();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yr===void 0&&(yr=Gr("canvas")),yr.width=e.width,yr.height=e.height;let s=yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},T0=0,Wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yu(s[o].image)):r.push(yu(s[o]))}else r=yu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var w0=0,vu=new D,Kt=class i extends Hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pi,s=pi,r=bt,o=vn,a=Un,l=ri,c=i.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=ii(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=lh;Kt.DEFAULT_ANISOTROPY=1;var pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(p+1)/2,w=(f+1)/2,A=(u+d)/4,E=(h+x)/4,T=(g+m)/4;return v>M&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=E/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=E/r,s=T/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Kt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends vl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wo=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Co),Ga.subVectors(this.max,Co),vr.subVectors(e.a,Co),Mr.subVectors(e.b,Co),Sr.subVectors(e.c,Co),us.subVectors(Mr,vr),hs.subVectors(Sr,Mr),Ns.subVectors(vr,Sr);let t=[0,-us.z,us.y,0,-hs.z,hs.y,0,-Ns.z,Ns.y,us.z,0,-us.x,hs.z,0,-hs.x,Ns.z,0,-Ns.x,-us.y,us.x,0,-hs.y,hs.x,0,-Ns.y,Ns.x,0];return!Mu(t,vr,Mr,Sr,Ga)||(t=[1,0,0,0,1,0,0,0,1],!Mu(t,vr,Mr,Sr,Ga))?!1:(Ha.crossVectors(us,hs),t=[Ha.x,Ha.y,Ha.z],Mu(t,vr,Mr,Sr,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new D,new D,new D,new D,new D,new D,new D,new D],Jn=new D,Va=new rn,vr=new D,Mr=new D,Sr=new D,us=new D,hs=new D,Ns=new D,Co=new D,Ga=new D,Ha=new D,Fs=new D;function Mu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fs.fromArray(i,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),u=n.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var A0=new rn,Io=new D,Su=new D,bn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):A0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);let t=Io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Io,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(Su)),this.expandByPoint(Io.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fi=new D,bu=new D,Wa=new D,ds=new D,Tu=new D,Xa=new D,wu=new D,Tn=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bu.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(bu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wa),a=ds.dot(this.direction),l=-ds.dot(Wa),c=ds.lengthSq(),u=Math.abs(1-o*o),h,d,p,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(bu).addScaledVector(Wa,d),p}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){Tu.subVectors(t,e),Xa.subVectors(n,e),wu.crossVectors(Tu,Xa);let o=this.direction.dot(wu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,e);let l=a*this.direction.dot(Xa.crossVectors(ds,Xa));if(l<0)return null;let c=a*this.direction.dot(Tu.cross(ds));if(c<0||l+c>o)return null;let u=-a*ds.dot(wu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,p,g,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),o=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,g=c*u,x=c*h;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,g=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(E0,e,R0)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),fs.crossVectors(n,Pn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),fs.crossVectors(n,Pn)),fs.normalize(),qa.crossVectors(Pn,fs),s[0]=fs.x,s[4]=qa.x,s[8]=Pn.x,s[1]=fs.y,s[5]=qa.y,s[9]=Pn.y,s[2]=fs.z,s[6]=qa.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],y=n[3],v=n[7],M=n[11],w=n[15],A=s[0],E=s[4],T=s[8],_=s[12],S=s[1],U=s[5],N=s[9],B=s[13],z=s[2],G=s[6],H=s[10],$=s[14],W=s[3],O=s[7],K=s[11],se=s[15];return r[0]=o*A+a*S+l*z+c*W,r[4]=o*E+a*U+l*G+c*O,r[8]=o*T+a*N+l*H+c*K,r[12]=o*_+a*B+l*$+c*se,r[1]=u*A+h*S+d*z+p*W,r[5]=u*E+h*U+d*G+p*O,r[9]=u*T+h*N+d*H+p*K,r[13]=u*_+h*B+d*$+p*se,r[2]=g*A+x*S+m*z+f*W,r[6]=g*E+x*U+m*G+f*O,r[10]=g*T+x*N+m*H+f*K,r[14]=g*_+x*B+m*$+f*se,r[3]=y*A+v*S+M*z+w*W,r[7]=y*E+v*U+M*G+w*O,r[11]=y*T+v*N+M*H+w*K,r[15]=y*_+v*B+M*$+w*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*p-n*l*p)+x*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*u-r*l*u)+m*(+t*c*h-t*a*p-r*o*h+n*o*p+r*a*u-n*c*u)+f*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],y=h*m*c-x*d*c+x*l*p-a*m*p-h*l*f+a*d*f,v=g*d*c-u*m*c-g*l*p+o*m*p+u*l*f-o*d*f,M=u*x*c-g*h*c+g*a*p-o*x*p-u*a*f+o*h*f,w=g*h*l-u*x*l-g*a*d+o*x*d+u*a*m-o*h*m,A=t*y+n*v+s*M+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return e[0]=y*E,e[1]=(x*d*r-h*m*r-x*s*p+n*m*p+h*s*f-n*d*f)*E,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*f+n*l*f)*E,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*p-n*l*p)*E,e[4]=v*E,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*E,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*f-t*l*f)*E,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*p+t*l*p)*E,e[8]=M*E,e[9]=(g*h*r-u*x*r-g*n*p+t*x*p+u*n*f-t*h*f)*E,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*f+t*a*f)*E,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*p-t*a*p)*E,e[12]=w*E,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*E,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*E,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,g=r*h,x=o*u,m=o*h,f=a*h,y=l*c,v=l*u,M=l*h,w=n.x,A=n.y,E=n.z;return s[0]=(1-(x+f))*w,s[1]=(p+M)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(d+f))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(g+v)*E,s[9]=(m-y)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),a=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qn.copy(this);let c=1/r,u=1/o,h=1/a;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ni,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ni)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ho)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ni,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ni)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ho)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new D,Qn=new Be,E0=new D(0,0,0),R0=new D(1,1,1),fs=new D,qa=new D,Pn=new D,mf=new Be,gf=new vt,dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gf.setFromEuler(this),this.setFromQuaternion(gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},C0=0,xf=new D,Tr=new vt,Oi=new Be,Ya=new D,Po=new D,I0=new D,P0=new vt,_f=new D(1,0,0),yf=new D(0,1,0),vf=new D(0,0,1),Mf={type:"added"},L0={type:"removed"},wr={type:"childadded",child:null},Au={type:"childremoved",child:null},ht=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new dn,n=new vt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new et}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(_f,e)}rotateY(e){return this.rotateOnAxis(yf,e)}rotateZ(e){return this.rotateOnAxis(vf,e)}translateOnAxis(e,t){return xf.copy(e).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_f,e)}translateY(e){return this.translateOnAxis(yf,e)}translateZ(e){return this.translateOnAxis(vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ya.copy(e):Ya.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Po,Ya,this.up):Oi.lookAt(Ya,Po,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(Oi),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mf),wr.child=e,this.dispatchEvent(wr),wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L0),Au.child=e,this.dispatchEvent(Au),Au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mf),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,I0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,P0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ht.DEFAULT_UP=new D(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new D,Bi=new D,Eu=new D,ki=new D,Ar=new D,Er=new D,Sf=new D,Ru=new D,Cu=new D,Iu=new D,Pu=new pt,Lu=new pt,Du=new pt,Vi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Bi.subVectors(n,t),Eu.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(Bi),l=ei.dot(Eu),c=Bi.dot(Bi),u=Bi.dot(Eu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Pu.setScalar(0),Lu.setScalar(0),Du.setScalar(0),Pu.fromBufferAttribute(e,t),Lu.fromBufferAttribute(e,n),Du.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Pu,r.x),o.addScaledVector(Lu,r.y),o.addScaledVector(Du,r.z),o}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Bi.subVectors(e,t),ei.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ei.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,n),Er.subVectors(r,n),Ru.subVectors(e,n);let l=Ar.dot(Ru),c=Er.dot(Ru);if(l<=0&&c<=0)return t.copy(n);Cu.subVectors(e,s);let u=Ar.dot(Cu),h=Er.dot(Cu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ar,o);Iu.subVectors(e,r);let p=Ar.dot(Iu),g=Er.dot(Iu);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Er,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Sf.subVectors(r,s),a=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Sf,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(Ar,o).addScaledVector(Er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Za={h:0,s:0,l:0};function Uu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=st){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=vh(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Uu(o,r,e+1/3),this.g=Uu(o,r,e),this.b=Uu(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=st){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=st){let n=kp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=st){return at.workingToColorSpace(un.copy(this),e),Math.round(Je(un.r*255,0,255))*65536+Math.round(Je(un.g*255,0,255))*256+Math.round(Je(un.b*255,0,255))}getHexString(e=st){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=st){at.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==st?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL(Za);let n=Vo(ps.h,Za.h,t),s=Vo(ps.s,Za.s,t),r=Vo(ps.l,Za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Ue;Ue.NAMES=kp;var D0=0,fn=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=kn,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=xl,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==kn&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gl&&(n.blendSrc=this.blendSrc),this.blendDst!==xl&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$u&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qe=class extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new D,Ka=new Ge,U0=0,gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_l&&(e.usage=this.usage),e}};var Xo=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qo=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},N0=0,Bn=new Be,Nu=new ht,Rr=new D,Ln=new rn,Lo=new rn,Jt=new D,Tt=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mh(e)?qo:Xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Nu.lookAt(e),Nu.updateMatrix(),this.applyMatrix4(Nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Ln.min,Lo.min),Ln.expandByPoint(Jt),Jt.addVectors(Ln.max,Lo.max),Ln.expandByPoint(Jt)):(Ln.expandByPoint(Lo.min),Ln.expandByPoint(Lo.max))}Ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Jt.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),Jt.add(Rr)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new D,l[T]=new D;let c=new D,u=new D,h=new D,d=new Ge,p=new Ge,g=new Ge,x=new D,m=new D;function f(T,_,S){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,S),u.sub(c),h.sub(c),p.sub(d),g.sub(d);let U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(U),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(U),a[T].add(x),a[_].add(x),a[S].add(x),l[T].add(m),l[_].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,_=y.length;T<_;++T){let S=y[T],U=S.start,N=S.count;for(let B=U,z=U+N;B<z;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new D,M=new D,w=new D,A=new D;function E(T){w.fromBufferAttribute(s,T),A.copy(w);let _=a[T];v.copy(_),v.sub(w.multiplyScalar(w.dot(_))).normalize(),M.crossVectors(A,_);let U=M.dot(l[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,U)}for(let T=0,_=y.length;T<_;++T){let S=y[T],U=S.start,N=S.count;for(let B=U,z=U+N;B<z;B+=3)E(e.getX(B+0)),E(e.getX(B+1)),E(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new gt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bf=new Be,Os=new Tn,$a=new bn,Tf=new D,ja=new D,Ja=new D,Qa=new D,Fu=new D,el=new D,wf=new D,tl=new D,Fe=class extends ht{constructor(e=new Tt,t=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){el.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Fu.fromBufferAttribute(h,e),o?el.addScaledVector(Fu,u):el.addScaledVector(Fu.sub(t),u))}t.add(el)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!($a.containsPoint(Os.origin)===!1&&(Os.intersectSphere($a,Tf)===null||Os.origin.distanceToSquared(Tf)>(e.far-e.near)**2))&&(bf.copy(r).invert(),Os.copy(e.ray).applyMatrix4(bf),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,w=v;M<w;M+=3){let A=a.getX(M),E=a.getX(M+1),T=a.getX(M+2);s=nl(this,f,e,n,c,u,h,A,E,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=nl(this,o,e,n,c,u,h,y,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,w=v;M<w;M+=3){let A=M,E=M+1,T=M+2;s=nl(this,f,e,n,c,u,h,A,E,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=m,v=m+1,M=m+2;s=nl(this,o,e,n,c,u,h,y,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function F0(i,e,t,n,s,r,o,a){let l;if(e.side===Wt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Sn,a),l===null)return null;tl.copy(a),tl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(tl);return c<t.near||c>t.far?null:{distance:c,point:tl.clone(),object:i}}function nl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ja),i.getVertexPosition(l,Ja),i.getVertexPosition(c,Qa);let u=F0(i,e,t,n,ja,Ja,Qa,wf);if(u){let h=new D;Vi.getBarycoord(wf,ja,Ja,Qa,h),s&&(u.uv=Vi.getInterpolatedAttribute(s,a,l,c,h,new Ge)),r&&(u.uv1=Vi.getInterpolatedAttribute(r,a,l,c,h,new Ge)),o&&(u.normal=Vi.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};Vi.getNormal(ja,Ja,Qa,d.normal),u.face=d,u.barycoord=h}return u}var wn=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(h,2));function g(x,m,f,y,v,M,w,A,E,T,_){let S=M/E,U=w/T,N=M/2,B=w/2,z=A/2,G=E+1,H=T+1,$=0,W=0,O=new D;for(let K=0;K<H;K++){let se=K*U-B;for(let ae=0;ae<G;ae++){let ue=ae*S-N;O[x]=ue*y,O[m]=se*v,O[f]=z,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[f]=A>0?1:-1,u.push(O.x,O.y,O.z),h.push(ae/E),h.push(1-K/T),$+=1}}for(let K=0;K<T;K++)for(let se=0;se<E;se++){let ae=d+se+G*K,ue=d+se+G*(K+1),k=d+(se+1)+G*(K+1),R=d+(se+1)+G*K;l.push(ae,ue,R),l.push(ue,k,R),W+=6}a.addGroup(p,W,_),p+=W,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=nr(i[t]);for(let s in n)e[s]=n[s]}return e}function O0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var zp={clone:nr,merge:mn},B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=O0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Yo=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ms=new D,Af=new Ge,Ef=new Ge,Dt=class extends Yo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,Af,Ef),t.subVectors(Ef,Af)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cr=-90,Ir=1,Sl=class extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(Cr,Ir,e,t);s.layers=this.layers,this.add(s);let r=new Dt(Cr,Ir,e,t);r.layers=this.layers,this.add(r);let o=new Dt(Cr,Ir,e,t);o.layers=this.layers,this.add(o);let a=new Dt(Cr,Ir,e,t);a.layers=this.layers,this.add(a);let l=new Dt(Cr,Ir,e,t);l.layers=this.layers,this.add(l);let c=new Dt(Cr,Ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zo=class extends Kt{constructor(e=[],t=Qs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bl=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:ji});r.uniforms.tEquirect.value=t;let o=new Fe(s,r),a=t.minFilter;return t.minFilter===vn&&(t.minFilter=bt),new Sl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ct=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},z0={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ws=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var si=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_l,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new D,xs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},gi=class extends fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pr,Do=new D,Lr=new D,Dr=new D,Ur=new Ge,Uo=new Ge,Vp=new Be,il=new D,No=new D,sl=new D,Rf=new Ge,Ou=new Ge,Cf=new Ge,Wi=class extends ht{constructor(e=new gi){if(super(),this.isSprite=!0,this.type="Sprite",Pr===void 0){Pr=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xs(t,5);Pr.setIndex([0,1,2,0,2,3]),Pr.setAttribute("position",new xs(n,3,0,!1)),Pr.setAttribute("uv",new xs(n,2,3,!1))}this.geometry=Pr,this.material=e,this.center=new Ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),Vp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Dr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;rl(il.set(-.5,-.5,0),Dr,o,Lr,s,r),rl(No.set(.5,-.5,0),Dr,o,Lr,s,r),rl(sl.set(.5,.5,0),Dr,o,Lr,s,r),Rf.set(0,0),Ou.set(1,0),Cf.set(1,1);let a=e.ray.intersectTriangle(il,No,sl,!1,Do);if(a===null&&(rl(No.set(-.5,.5,0),Dr,o,Lr,s,r),Ou.set(0,1),a=e.ray.intersectTriangle(il,sl,No,!1,Do),a===null))return;let l=e.ray.origin.distanceTo(Do);l<e.near||l>e.far||t.push({distance:l,point:Do.clone(),uv:Vi.getInterpolation(Do,il,No,sl,Rf,Ou,Cf,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function rl(i,e,t,n,s,r){Ur.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Uo.x=r*Ur.x-s*Ur.y,Uo.y=s*Ur.x+r*Ur.y):Uo.copy(Ur),i.copy(e),i.x+=Uo.x,i.y+=Uo.y,i.applyMatrix4(Vp)}var If=new D,Pf=new pt,Lf=new pt,V0=new D,Df=new Be,ol=new D,Bu=new bn,Uf=new Be,ku=new Tn,Ko=class extends Fe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qu,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingBox.expandByPoint(ol)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingSphere.expandByPoint(ol)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bu.copy(this.boundingSphere),Bu.applyMatrix4(s),e.ray.intersectsSphere(Bu)!==!1&&(Uf.copy(s).invert(),ku.copy(e.ray).applyMatrix4(Uf),!(this.boundingBox!==null&&ku.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ku)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Pf.fromBufferAttribute(s.attributes.skinIndex,e),Lf.fromBufferAttribute(s.attributes.skinWeight,e),If.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Lf.getComponent(r);if(o!==0){let a=Pf.getComponent(r);Df.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(V0.copy(If).applyMatrix4(Df),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vn=class extends Kt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=nn,u=nn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nf=new Be,G0=new Be,$o=class i{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:G0;Nf.multiplyMatrices(a,t[r]),Nf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vn(t,e,e,Un,Xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Yr),this.bones.push(o),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Gn=class extends gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new Be,Ff=new Be,al=[],Of=new rn,H0=new Be,Fo=new Fe,Oo=new bn,on=class extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Of.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Oo.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(n),e.ray.intersectsSphere(Oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),Ff.multiplyMatrices(n,Nr),Fo.matrixWorld=Ff,Fo.raycast(e,al);for(let o=0,a=al.length;o<a;o++){let l=al[o];l.instanceId=r,l.object=this,t.push(l)}al.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(s*this.count),s,this.count,to,Xn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zu=new D,W0=new D,X0=new et,fi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zu.subVectors(n,t).cross(W0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||X0.getNormalMatrix(e),s=this.coplanarPoint(zu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new bn,q0=new Ge(.5,.5),ll=new D,_s=class{constructor(e=new fi,t=new fi,n=new fi,s=new fi,r=new fi,o=new fi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],y=r[12],v=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,p-u,f-g,w-y).normalize(),s[1].setComponents(c+o,p+u,f+g,w+y).normalize(),s[2].setComponents(c+a,p+h,f+x,w+v).normalize(),s[3].setComponents(c-a,p-h,f-x,w-v).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,p-d,f-m,w-M).normalize();else if(s[4].setComponents(c-l,p-d,f-m,w-M).normalize(),t===ni)s[5].setComponents(c+l,p+d,f+m,w+M).normalize();else if(t===Ho)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=q0.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ll.x=s.normal.x>0?e.max.x:e.min.x,ll.y=s.normal.y>0?e.max.y:e.min.y,ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ys=class extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tl=new D,wl=new D,Bf=new Be,Bo=new Tn,cl=new bn,Vu=new D,kf=new D,Xi=class extends ht{constructor(e=new Tt,t=new ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Tl.fromBufferAttribute(t,s-1),wl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Tl.distanceTo(wl);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,e.ray.intersectsSphere(cl)===!1)return;Bf.copy(s).invert(),Bo.copy(e.ray).applyMatrix4(Bf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=u.getX(x),y=u.getX(x+1),v=ul(this,e,Bo,l,f,y,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),f=ul(this,e,Bo,l,x,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=ul(this,e,Bo,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=ul(this,e,Bo,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ul(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Tl.fromBufferAttribute(a,s),wl.fromBufferAttribute(a,r),t.distanceSqToSegment(Tl,wl,Vu,kf)>n)return;Vu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vu);if(!(c<e.near||c>e.far))return{distance:c,point:kf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var zf=new D,Vf=new D,jo=class extends Xi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)zf.fromBufferAttribute(t,s),Vf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zf.distanceTo(Vf);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jo=class extends Xi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zr=class extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gf=new Be,ju=new Tn,hl=new bn,dl=new D,qs=class extends ht{constructor(e=new Tt,t=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;Gf.copy(s).invert(),ju.copy(e.ray).applyMatrix4(Gf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let m=c.getX(g);dl.fromBufferAttribute(h,m),Hf(dl,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,x=p;g<x;g++)dl.fromBufferAttribute(h,g),Hf(dl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hf(i,e,t,n,s,r,o){let a=ju.distanceSqToPoint(i);if(a<t){let l=new D;ju.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ct=class extends Kt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qo=class extends Kt{constructor(e,t,n=vs,s,r,o,a=nn,l=nn,c,u=Vr,h=1){if(u!==Vr&&u!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ea=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Hn=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],g=0,x=[],m=n/2,f=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new lt(h,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(p,2));function y(){let M=new D,w=new D,A=0,E=(t-e)/n;for(let T=0;T<=r;T++){let _=[],S=T/r,U=S*(t-e)+e;for(let N=0;N<=s;N++){let B=N/s,z=B*l+a,G=Math.sin(z),H=Math.cos(z);w.x=U*G,w.y=-S*n+m,w.z=U*H,h.push(w.x,w.y,w.z),M.set(G,E,H).normalize(),d.push(M.x,M.y,M.z),p.push(B,1-S),_.push(g++)}x.push(_)}for(let T=0;T<s;T++)for(let _=0;_<r;_++){let S=x[_][T],U=x[_+1][T],N=x[_+1][T+1],B=x[_][T+1];(e>0||_!==0)&&(u.push(S,U,B),A+=3),(t>0||_!==r-1)&&(u.push(U,N,B),A+=3)}c.addGroup(f,A,0),f+=A}function v(M){let w=g,A=new Ge,E=new D,T=0,_=M===!0?e:t,S=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),g++;let U=g;for(let N=0;N<=s;N++){let z=N/s*l+a,G=Math.cos(z),H=Math.sin(z);E.x=_*H,E.y=m*S,E.z=_*G,h.push(E.x,E.y,E.z),d.push(0,S,0),A.x=G*.5+.5,A.y=H*.5*S+.5,p.push(A.x,A.y),g++}for(let N=0;N<s;N++){let B=w+N,z=U+N;M===!0?u.push(z,z+1,B):u.push(z+1,z,B),T+=3}c.addGroup(f,T,M===!0?1:2),f+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Al=class i extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new D,M=new D,w=new D;for(let A=0;A<t.length;A+=3)p(t[A+0],v),p(t[A+1],M),p(t[A+2],w),l(v,M,w,y)}function l(y,v,M,w){let A=w+1,E=[];for(let T=0;T<=A;T++){E[T]=[];let _=y.clone().lerp(M,T/A),S=v.clone().lerp(M,T/A),U=A-T;for(let N=0;N<=U;N++)N===0&&T===A?E[T][N]=_:E[T][N]=_.clone().lerp(S,N/U)}for(let T=0;T<A;T++)for(let _=0;_<2*(A-T)-1;_++){let S=Math.floor(_/2);_%2===0?(d(E[T][S+1]),d(E[T+1][S]),d(E[T][S])):(d(E[T][S+1]),d(E[T+1][S+1]),d(E[T+1][S]))}}function c(y){let v=new D;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(y),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function u(){let y=new D;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let M=m(y)/2/Math.PI+.5,w=f(y)/Math.PI+.5;o.push(M,1-w)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let v=o[y+0],M=o[y+2],w=o[y+4],A=Math.max(v,M,w),E=Math.min(v,M,w);A>.9&&E<.1&&(v<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,v){let M=y*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function g(){let y=new D,v=new D,M=new D,w=new D,A=new Ge,E=new Ge,T=new Ge;for(let _=0,S=0;_<r.length;_+=9,S+=6){y.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),A.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),T.set(o[S+4],o[S+5]),w.copy(y).add(v).add(M).divideScalar(3);let U=m(w);x(A,S+0,y,U),x(E,S+2,v,U),x(T,S+4,M,U)}}function x(y,v,M,w){w<0&&y.x===1&&(o[v]=y.x-1),M.x===0&&M.z===0&&(o[v]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ta=class i extends Al{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var xt=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<u;f++){let y=f*d-o;for(let v=0;v<c;v++){let M=v*h-r;g.push(M,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let v=y+c*f,M=y+c*(f+1),w=y+1+c*(f+1),A=y+1+c*f;p.push(v,M,A),p.push(M,w,A)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},na=class i extends Tt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,p=new D,g=new Ge;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let f=r+m/n*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let f=0;f<n;f++){let y=f+m,v=y,M=y+n+1,w=y+n+2,A=y+1;a.push(v,M,A),a.push(M,w,A)}}this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wn=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new D,d=new D,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let y=[],v=f/n,M=0;f===0&&o===0?M=.5/t:f===n&&l===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){let A=w/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(A+M,1-v),y.push(c++)}u.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){let v=u[f][y+1],M=u[f][y],w=u[f+1][y],A=u[f+1][y+1];(f!==0||o>0)&&p.push(v,M,A),(f!==n-1||l<Math.PI)&&p.push(M,w,A)}this.setIndex(p),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(x,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ys=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new D,h=new D,d=new D;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,y=(s+1)*p+g;o.push(x,m,y),o.push(m,f,y)}this.setIndex(o),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Qt=class extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends Qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var xi=class extends fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},El=class extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rl=class extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Z0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Wf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Gp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yu,endingEnd:Yu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zu:r=e,a=2*t-n;break;case Ku:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zu:o=e,l=2*n-t;break;case Ku:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let w=0;w!==a;++w)r[w]=f*o[u+w]+y*o[c+w]+v*o[l+w]+M*o[h+w];return r}},Il=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Pl=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fl(t,this.TimeBufferType),this.values=fl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fl(e.times,Array),values:fl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Y0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,p=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Gs;var Yi=class extends An{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Vs;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};ia.prototype.ValueTypeName="color";var _i=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};_i.prototype.ValueTypeName="number";var Ll=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)vt.slerpFlat(r,0,o,c-a,o,c,l);return r}},yi=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}};yi.prototype.ValueTypeName="quaternion";yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends An{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Vs;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};vi.prototype.ValueTypeName="vector";var sa=class{constructor(e="",t=-1,n=[],s=Ap){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push($0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(An.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Z0(l);l=Wf(l,1,u),c=Wf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new _i(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,p,g,x){if(p.length!==0){let m=[],f=[];Gp(p,m,f,g),m.length!==0&&x.push(new h(d,m,f))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let m=[],f=[];for(let y=0;y!==d[g].morphTargets.length;++y){let v=d[g];m.push(v.time),f.push(v.morphTarget===x?1:0)}s.push(new _i(".morphTargetInfluence["+x+"]",m,f))}l=p.length*o}else{let p=".bones["+t[h].name+"]";n(vi,p+".position",d,"pos",s),n(yi,p+".quaternion",d,"rot",s),n(vi,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function K0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return vi;case"color":return ia;case"quaternion":return yi;case"bool":case"boolean":return Yi;case"string":return Zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function $0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=K0(i.type);if(i.times===void 0){let t=[],n=[];Gp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Dl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hp=new Dl,Mi=class{constructor(e){this.manager=e!==void 0?e:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},Ju=class extends Error{constructor(e,t){super(e),this.response=t}},Kr=class extends Mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=mi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:s});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=zi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,m=new ReadableStream({start(f){y();function y(){h.read().then(({done:v,value:M})=>{if(v)f.close();else{x+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let A=0,E=u.length;A<E;A++){let T=u[A];T.onProgress&&T.onProgress(w)}f.enqueue(M),y()}},v=>{f.error(v)})}}});return new Response(m)}else throw new Ju(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{mi.add(`file:${e}`,c);let u=zi[e];delete zi[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=zi[e];if(u===void 0)throw this.manager.itemError(e),c;delete zi[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fr=new WeakMap,Ul=class extends Mi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Fr.get(o);h===void 0&&(h=[],Fr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Gr("img");function l(){u(),t&&t(this);let h=Fr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}Fr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),mi.remove(`image:${e}`);let d=Fr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(h)}Fr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),mi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ki=class extends Mi{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,o=new Ul(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Zs=class extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ks=class extends Zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gu=new Be,Xf=new D,qf=new D,ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xf),qf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qf),t.updateMatrixWorld(),Gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qu=class extends ra{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Hs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$s=class extends Zs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Qu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Yf=new Be,ko=new D,Hu=new D,eh=class extends ra{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ko.setFromMatrixPosition(e.matrixWorld),n.position.copy(ko),Hu.copy(n.position),Hu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hu),n.updateMatrixWorld(),s.makeTranslation(-ko.x,-ko.y,-ko.z),Yf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yf,n.coordinateSystem,n.reversedDepth)}},Si=class extends Zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},js=class extends Yo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends ra{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bi=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var $i=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Js=class extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Wu=new WeakMap,oa=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Wu.has(o)===!0)s&&s(Wu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return mi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Wu.set(l,c),mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});mi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Nl=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var bh="\\[\\]\\.:\\/",j0=new RegExp("["+bh+"]","g"),Th="[^"+bh+"]",J0="[^"+bh.replace("\\.","")+"]",Q0=/((?:WC+[\/:])*)/.source.replace("WC",Th),ex=/(WCOD+)?/.source.replace("WCOD",J0),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),ix=new RegExp("^"+Q0+ex+tx+nx+"$"),sx=["material","materials","bones","map"],nh=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(j0,"")}static parseTrackName(e){let t=ix.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=nh;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J1=new Float32Array(1);var Zf=new Be,Dn=class{constructor(e,t,n=0,s=1/0){this.ray=new Tn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zf),this}intersectObject(e,t=!0,n=[]){return ih(e,this,n,t),n.sort(Kf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ih(e[s],this,n,t);return n.sort(Kf),n}};function Kf(i,e){return i.distance-e.distance}function ih(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ih(r[o],e,t,!0)}}var $f=new D,pl=new D,Or=new D,Br=new D,Xu=new D,rx=new D,ox=new D,aa=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){$f.subVectors(e,this.start),pl.subVectors(this.end,this.start);let n=pl.dot(pl),r=pl.dot($f)/n;return t&&(r=Je(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=rx,n=ox){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,u=e.end;Or.subVectors(c,a),Br.subVectors(u,l),Xu.subVectors(a,l);let h=Or.dot(Or),d=Br.dot(Br),p=Br.dot(Xu);if(h<=s&&d<=s)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(h<=s)r=0,o=p/d,o=Je(o,0,1);else{let g=Or.dot(Xu);if(d<=s)o=0,r=Je(-g/h,0,1);else{let x=Or.dot(Br),m=h*d-x*x;m!==0?r=Je((x*p-g*d)/m,0,1):r=0,o=(x*r+p)/d,o<0?(o=0,r=Je(-g/h,0,1)):o>1&&(o=1,r=Je((x-g)/h,0,1))}}return t.copy(a).add(Or.multiplyScalar(r)),n.copy(l).add(Br.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function wh(i,e,t,n){let s=ax(n);switch(t){case ph:return i*e;case to:return i*e/s.components*s.byteLength;case Jl:return i*e/s.components*s.byteLength;case gh:return i*e*2/s.components*s.byteLength;case Ql:return i*e*2/s.components*s.byteLength;case mh:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case ec:return i*e*4/s.components*s.byteLength;case ca:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(i,8)*Math.max(e,8)/2;case rc:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sc:case bc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ec:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ax(i){switch(i){case ri:case uh:return{byteLength:1,components:1};case jr:case hh:case Jr:return{byteLength:2,components:1};case $l:case jl:return{byteLength:2,components:4};case vs:case Kl:case Xn:return{byteLength:4,components:1};case dh:case fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function fm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cx(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gx=`#ifdef USE_AOMAP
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
#endif`,xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_x=`#ifdef USE_BATCHING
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
#endif`,yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Tx=`#ifdef USE_BUMPMAP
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Px=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dx=`#define PI 3.141592653589793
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
} // validated`,Ux=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jx=`#ifdef USE_GRADIENTMAP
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
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t_=`uniform bool receiveShadow;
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
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a_=`PhysicalMaterial material;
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
#endif`,l_=`struct PhysicalMaterial {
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
}`,c_=`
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
#endif`,u_=`#if defined( RE_IndirectDiffuse )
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,__=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y_=`#if defined( USE_POINTS_UV )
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
#endif`,v_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w_=`#ifdef USE_MORPHTARGETS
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
#endif`,A_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L_=`#ifdef USE_NORMALMAP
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
#endif`,D_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z_=`float getShadowMask() {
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
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,j_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,Q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#ifdef USE_TRANSMISSION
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uy=`uniform sampler2D t2D;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`#include <common>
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
}`,gy=`#if DEPTH_PACKING == 3200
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
}`,xy=`#define DISTANCE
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
}`,_y=`#define DISTANCE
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`uniform float scale;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,Ty=`uniform vec3 diffuse;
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
}`,wy=`#define LAMBERT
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
}`,Ay=`#define LAMBERT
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
}`,Ey=`#define MATCAP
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
}`,Ry=`#define MATCAP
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
}`,Cy=`#define NORMAL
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
}`,Iy=`#define NORMAL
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
}`,Py=`#define PHONG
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
}`,Ly=`#define PHONG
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
}`,Dy=`#define STANDARD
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
}`,Uy=`#define STANDARD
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
}`,Ny=`#define TOON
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
}`,Fy=`#define TOON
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
}`,Oy=`uniform float size;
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
}`,By=`uniform vec3 diffuse;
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
}`,ky=`#include <common>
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
}`,zy=`uniform vec3 color;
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
}`,Vy=`uniform float rotation;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:ux,alphahash_pars_fragment:hx,alphamap_fragment:dx,alphamap_pars_fragment:fx,alphatest_fragment:px,alphatest_pars_fragment:mx,aomap_fragment:gx,aomap_pars_fragment:xx,batching_pars_vertex:_x,batching_vertex:yx,begin_vertex:vx,beginnormal_vertex:Mx,bsdfs:Sx,iridescence_fragment:bx,bumpmap_pars_fragment:Tx,clipping_planes_fragment:wx,clipping_planes_pars_fragment:Ax,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Rx,color_fragment:Cx,color_pars_fragment:Ix,color_pars_vertex:Px,color_vertex:Lx,common:Dx,cube_uv_reflection_fragment:Ux,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Fx,displacementmap_vertex:Ox,emissivemap_fragment:Bx,emissivemap_pars_fragment:kx,colorspace_fragment:zx,colorspace_pars_fragment:Vx,envmap_fragment:Gx,envmap_common_pars_fragment:Hx,envmap_pars_fragment:Wx,envmap_pars_vertex:Xx,envmap_physical_pars_fragment:n_,envmap_vertex:qx,fog_vertex:Yx,fog_pars_vertex:Zx,fog_fragment:Kx,fog_pars_fragment:$x,gradientmap_pars_fragment:jx,lightmap_pars_fragment:Jx,lights_lambert_fragment:Qx,lights_lambert_pars_fragment:e_,lights_pars_begin:t_,lights_toon_fragment:i_,lights_toon_pars_fragment:s_,lights_phong_fragment:r_,lights_phong_pars_fragment:o_,lights_physical_fragment:a_,lights_physical_pars_fragment:l_,lights_fragment_begin:c_,lights_fragment_maps:u_,lights_fragment_end:h_,logdepthbuf_fragment:d_,logdepthbuf_pars_fragment:f_,logdepthbuf_pars_vertex:p_,logdepthbuf_vertex:m_,map_fragment:g_,map_pars_fragment:x_,map_particle_fragment:__,map_particle_pars_fragment:y_,metalnessmap_fragment:v_,metalnessmap_pars_fragment:M_,morphinstance_vertex:S_,morphcolor_vertex:b_,morphnormal_vertex:T_,morphtarget_pars_vertex:w_,morphtarget_vertex:A_,normal_fragment_begin:E_,normal_fragment_maps:R_,normal_pars_fragment:C_,normal_pars_vertex:I_,normal_vertex:P_,normalmap_pars_fragment:L_,clearcoat_normal_fragment_begin:D_,clearcoat_normal_fragment_maps:U_,clearcoat_pars_fragment:N_,iridescence_pars_fragment:F_,opaque_fragment:O_,packing:B_,premultiplied_alpha_fragment:k_,project_vertex:z_,dithering_fragment:V_,dithering_pars_fragment:G_,roughnessmap_fragment:H_,roughnessmap_pars_fragment:W_,shadowmap_pars_fragment:X_,shadowmap_pars_vertex:q_,shadowmap_vertex:Y_,shadowmask_pars_fragment:Z_,skinbase_vertex:K_,skinning_pars_vertex:$_,skinning_vertex:j_,skinnormal_vertex:J_,specularmap_fragment:Q_,specularmap_pars_fragment:ey,tonemapping_fragment:ty,tonemapping_pars_fragment:ny,transmission_fragment:iy,transmission_pars_fragment:sy,uv_pars_fragment:ry,uv_pars_vertex:oy,uv_vertex:ay,worldpos_vertex:ly,background_vert:cy,background_frag:uy,backgroundCube_vert:hy,backgroundCube_frag:dy,cube_vert:fy,cube_frag:py,depth_vert:my,depth_frag:gy,distanceRGBA_vert:xy,distanceRGBA_frag:_y,equirect_vert:yy,equirect_frag:vy,linedashed_vert:My,linedashed_frag:Sy,meshbasic_vert:by,meshbasic_frag:Ty,meshlambert_vert:wy,meshlambert_frag:Ay,meshmatcap_vert:Ey,meshmatcap_frag:Ry,meshnormal_vert:Cy,meshnormal_frag:Iy,meshphong_vert:Py,meshphong_frag:Ly,meshphysical_vert:Dy,meshphysical_frag:Uy,meshtoon_vert:Ny,meshtoon_frag:Fy,points_vert:Oy,points_frag:By,shadow_vert:ky,shadow_frag:zy,sprite_vert:Vy,sprite_frag:Gy},be={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},wi={basic:{uniforms:mn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:mn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ue(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:mn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:mn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:mn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ue(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:mn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:mn([be.points,be.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:mn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:mn([be.common,be.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:mn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:mn([be.sprite,be.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:mn([be.common,be.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:mn([be.lights,be.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};wi.physical={uniforms:mn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Ic={r:0,b:0,g:0},ir=new dn,Hy=new Be;function Wy(i,e,t,n,s,r,o){let a=new Ue(0),l=r===!0?0:1,c,u,h=null,d=0,p=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?t:e).get(M)),M}function x(v){let M=!1,w=g(v);w===null?f(a,l):w&&w.isColor&&(f(w,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,M){let w=g(M);w&&(w.isCubeTexture||w.mapping===la)?(u===void 0&&(u=new Fe(new wn(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:nr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ir.copy(M.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(ir)),u.material.toneMapped=at.getTransfer(w.colorSpace)!==St,(h!==w||d!==w.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,p=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Fe(new xt(2,2),new Bt({name:"BackgroundMaterial",uniforms:nr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=at.getTransfer(w.colorSpace)!==St,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,M){v.getRGB(Ic,Sh(i)),n.buffers.color.setClear(Ic.r,Ic.g,Ic.b,M,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),l=M,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(a,l)},render:x,addToRenderList:m,dispose:y}}function Xy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,U,N,B,z){let G=!1,H=h(B,N,U);r!==H&&(r=H,c(r.object)),G=p(S,B,N,z),G&&g(S,B,N,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(S,U,N,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,U,N){let B=N.wireframe===!0,z=n[S.id];z===void 0&&(z={},n[S.id]=z);let G=z[U.id];G===void 0&&(G={},z[U.id]=G);let H=G[B];return H===void 0&&(H=d(l()),G[B]=H),H}function d(S){let U=[],N=[],B=[];for(let z=0;z<t;z++)U[z]=0,N[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:B,object:S,attributes:{},index:null}}function p(S,U,N,B){let z=r.attributes,G=U.attributes,H=0,$=N.getAttributes();for(let W in $)if($[W].location>=0){let K=z[W],se=G[W];if(se===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(se=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(se=S.instanceColor)),K===void 0||K.attribute!==se||se&&K.data!==se.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function g(S,U,N,B){let z={},G=U.attributes,H=0,$=N.getAttributes();for(let W in $)if($[W].location>=0){let K=G[W];K===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(K=S.instanceColor));let se={};se.attribute=K,K&&K.data&&(se.data=K.data),z[W]=se,H++}r.attributes=z,r.attributesNum=H,r.index=B}function x(){let S=r.newAttributes;for(let U=0,N=S.length;U<N;U++)S[U]=0}function m(S){f(S,0)}function f(S,U){let N=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;N[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),z[S]!==U&&(i.vertexAttribDivisor(S,U),z[S]=U)}function y(){let S=r.newAttributes,U=r.enabledAttributes;for(let N=0,B=U.length;N<B;N++)U[N]!==S[N]&&(i.disableVertexAttribArray(N),U[N]=0)}function v(S,U,N,B,z,G,H){H===!0?i.vertexAttribIPointer(S,U,N,z,G):i.vertexAttribPointer(S,U,N,B,z,G)}function M(S,U,N,B){x();let z=B.attributes,G=N.getAttributes(),H=U.defaultAttributeValues;for(let $ in G){let W=G[$];if(W.location>=0){let O=z[$];if(O===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),O!==void 0){let K=O.normalized,se=O.itemSize,ae=e.get(O);if(ae===void 0)continue;let ue=ae.buffer,k=ae.type,R=ae.bytesPerElement,I=k===i.INT||k===i.UNSIGNED_INT||O.gpuType===Kl;if(O.isInterleavedBufferAttribute){let F=O.data,Y=F.stride,Q=O.offset;if(F.isInstancedInterleavedBuffer){for(let ne=0;ne<W.locationSize;ne++)f(W.location+ne,F.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ne=0;ne<W.locationSize;ne++)m(W.location+ne);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let ne=0;ne<W.locationSize;ne++)v(W.location+ne,se/W.locationSize,k,K,Y*R,(Q+se/W.locationSize*ne)*R,I)}else{if(O.isInstancedBufferAttribute){for(let F=0;F<W.locationSize;F++)f(W.location+F,O.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let F=0;F<W.locationSize;F++)m(W.location+F);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let F=0;F<W.locationSize;F++)v(W.location+F,se/W.locationSize,k,K,se*R,se/W.locationSize*F*R,I)}}else if(H!==void 0){let K=H[$];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(W.location,K);break;case 3:i.vertexAttrib3fv(W.location,K);break;case 4:i.vertexAttrib4fv(W.location,K);break;default:i.vertexAttrib1fv(W.location,K)}}}}y()}function w(){T();for(let S in n){let U=n[S];for(let N in U){let B=U[N];for(let z in B)u(B[z].object),delete B[z];delete U[N]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let U=n[S.id];for(let N in U){let B=U[N];for(let z in B)u(B[z].object),delete B[z];delete U[N]}delete n[S.id]}function E(S){for(let U in n){let N=n[U];if(N[S.id]===void 0)continue;let B=N[S.id];for(let z in B)u(B[z].object),delete B[z];delete N[S.id]}}function T(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function qy(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function l(c,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Yy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Un&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let T=E===Jr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ri&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Xn&&!T)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:w,maxSamples:A}}function Zy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new fi,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,v=y*4,M=f.clippingState||null;l.value=M,M=u(g,d,v,p);for(let w=0;w!==v;++w)M[w]=t[w];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,M=p;v!==x;++v,M+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Ky(i){let e=new WeakMap;function t(o,a){return a===ql?o.mapping=Qs:a===Yl&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ql||a===Yl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new bl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var so=4,Wp=[.125,.215,.35,.446,.526,.582],or=20,Ah=new js,Xp=new Ue,Eh=null,Rh=0,Ch=0,Ih=!1,rr=(1+Math.sqrt(5))/2,io=1/rr,qp=[new D(-rr,io,0),new D(rr,io,0),new D(-io,0,rr),new D(io,0,rr),new D(0,rr,-io),new D(0,rr,io),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],$y=new D,Ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=$y}=r;Eh=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Eh,Rh,Ch),this._renderer.xr.enabled=Ih,e.scissorTest=!1,Pc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Eh=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:Jr,format:Un,colorSpace:sn,depthBuffer:!1},s=Yp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jy(r)),this._blurMaterial=Jy(r,e,t)}return s}_compileMaterial(e){let t=new Fe(this._lodPlanes[0],e);this._renderer.compile(t,Ah)}_sceneToCubeUV(e,t,n,s,r){let l=new Dt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Xp),h.toneMapping=Ji,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new qe({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),m=new Fe(new wn,x),f=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,f=!0):(x.color.copy(Xp),f=!0);for(let v=0;v<6;v++){let M=v%3;M===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):M===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let w=this._cubeSize;Pc(s,M*w,v>2?w:0,w,w),h.setRenderTarget(s),f&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Qs||e.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Pc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ah)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qp[(s-r-1)%qp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Fe(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*or-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):or;m>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${or}`);let f=[],y=0;for(let E=0;E<or;++E){let T=E/x,_=Math.exp(-T*T/2);f.push(_),E===0?y+=_:E<m&&(y+=2*_)}for(let E=0;E<f.length;E++)f[E]=f[E]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let M=this._sizeLods[s],w=3*M*(s>v-so?s-v+so:0),A=4*(this._cubeSize-M);Pc(t,w,A,3*M,2*M),l.setRenderTarget(t),l.render(h,Ah)}};function jy(i){let e=[],t=[],n=[],s=i,r=i-so+1+Wp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-so?l=Wp[o-i+so-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,m=2,f=1,y=new Float32Array(x*g*p),v=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let A=0;A<p;A++){let E=A%3*2/3-1,T=A>2?0:-1,_=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];y.set(_,x*g*A),v.set(d,m*g*A);let S=[A,A,A,A,A,A];M.set(S,f*g*A)}let w=new Tt;w.setAttribute("position",new gt(y,x)),w.setAttribute("uv",new gt(v,m)),w.setAttribute("faceIndex",new gt(M,f)),e.push(w),s>so&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yp(i,e,t){let n=new zn(i,e,t);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Jy(i,e,t){let n=new Float32Array(or),s=new D(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Zp(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Kp(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function zh(){return`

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
	`}function Qy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ql||l===Yl,u=l===Qs||l===er;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ms(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Ms(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ev(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function tv(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(h){let d=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let v=0,M=y.length;v<M;v+=3){let w=y[v+0],A=y[v+1],E=y[v+2];d.push(w,A,A,E,E,w)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,M=y.length/3-1;v<M;v+=3){let w=v+0,A=v+1,E=v+2;d.push(w,A,A,E,E,w)}}else return;let m=new(Mh(d)?qo:Xo)(d,1);m.version=x;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function nv(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function h(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*x[y];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function iv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sv(i,e,t){let n=new WeakMap,s=new pt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let _=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*w*4*h),E=new Wo(A,M,w,h);E.type=Xn,E.needsUpdate=!0;let T=v*4;for(let S=0;S<h;S++){let U=m[S],N=f[S],B=y[S],z=M*w*4*S;for(let G=0;G<U.count;G++){let H=G*T;p===!0&&(s.fromBufferAttribute(U,G),A[z+H+0]=s.x,A[z+H+1]=s.y,A[z+H+2]=s.z,A[z+H+3]=0),g===!0&&(s.fromBufferAttribute(N,G),A[z+H+4]=s.x,A[z+H+5]=s.y,A[z+H+6]=s.z,A[z+H+7]=0),x===!0&&(s.fromBufferAttribute(B,G),A[z+H+8]=s.x,A[z+H+9]=s.y,A[z+H+10]=s.z,A[z+H+11]=B.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new Ge(M,w)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function rv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var pm=new Kt,$p=new Qo(1,1),mm=new Wo,gm=new Ml,xm=new Zo,jp=[],Jp=[],Qp=new Float32Array(16),em=new Float32Array(9),tm=new Float32Array(4);function oo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=jp[s];if(r===void 0&&(r=new Float32Array(s),jp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uc(i,e){let t=Jp[e];t===void 0&&(t=new Int32Array(e),Jp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;tm.set(n),i.uniformMatrix2fv(this.addr,!1,tm),jt(t,n)}}function hv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;em.set(n),i.uniformMatrix3fv(this.addr,!1,em),jt(t,n)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;Qp.set(n),i.uniformMatrix4fv(this.addr,!1,Qp),jt(t,n)}}function fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function xv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($p.compareFunction=_h,r=$p):r=pm,t.setTexture2D(e||r,s)}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gm,s)}function bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||xm,s)}function Tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mm,s)}function wv(i){switch(i){case 5126:return ov;case 35664:return av;case 35665:return lv;case 35666:return cv;case 35674:return uv;case 35675:return hv;case 35676:return dv;case 5124:case 35670:return fv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return xv;case 36294:return _v;case 36295:return yv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Tv}}function Av(i,e){i.uniform1fv(this.addr,e)}function Ev(i,e){let t=oo(e,this.size,2);i.uniform2fv(this.addr,t)}function Rv(i,e){let t=oo(e,this.size,3);i.uniform3fv(this.addr,t)}function Cv(i,e){let t=oo(e,this.size,4);i.uniform4fv(this.addr,t)}function Iv(i,e){let t=oo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Pv(i,e){let t=oo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lv(i,e){let t=oo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dv(i,e){i.uniform1iv(this.addr,e)}function Uv(i,e){i.uniform2iv(this.addr,e)}function Nv(i,e){i.uniform3iv(this.addr,e)}function Fv(i,e){i.uniform4iv(this.addr,e)}function Ov(i,e){i.uniform1uiv(this.addr,e)}function Bv(i,e){i.uniform2uiv(this.addr,e)}function kv(i,e){i.uniform3uiv(this.addr,e)}function zv(i,e){i.uniform4uiv(this.addr,e)}function Vv(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||pm,r[o])}function Gv(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gm,r[o])}function Hv(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||xm,r[o])}function Wv(i,e,t){let n=this.cache,s=e.length,r=Uc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mm,r[o])}function Xv(i){switch(i){case 5126:return Av;case 35664:return Ev;case 35665:return Rv;case 35666:return Cv;case 35674:return Iv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Uv;case 35668:case 35672:return Nv;case 35669:case 35673:return Fv;case 5125:return Ov;case 36294:return Bv;case 36295:return kv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Wv}}var Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wv(t.type)}},Dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xv(t.type)}},Uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function nm(i,e){i.seq.push(e),i.map[e.id]=e}function qv(i,e,t){let n=i.name,s=n.length;for(Ph.lastIndex=0;;){let r=Ph.exec(n),o=Ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nm(t,c===void 0?new Lh(a,i,e):new Dh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Uh(a),nm(t,h)),t=h}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);qv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function im(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Yv=37297,Zv=0;function Kv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var sm=new et;function $v(i){at._getMatrix(sm,at.workingColorSpace,i);let e=`mat3( ${sm.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Go:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Kv(i.getShaderSource(e),a)}else return r}function jv(i,e){let t=$v(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jv(i,e){let t;switch(e){case yp:t="Linear";break;case vp:t="Reinhard";break;case Mp:t="Cineon";break;case Xl:t="ACESFilmic";break;case bp:t="AgX";break;case Tp:t="Neutral";break;case Sp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lc=new D;function Qv(){at.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),e=Lc.y.toFixed(4),t=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function tM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function pa(i){return i!==""}function om(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function am(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(i){return i.replace(iM,rM)}var sM=new Map;function rM(i,e){let t=$e[e];if(t===void 0){let n=sM.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nh(t)}var oM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(i){return i.replace(oM,aM)}function aM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function lM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function cM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case er:e="ENVMAP_TYPE_CUBE";break;case la:e="ENVMAP_TYPE_CUBE_UV";break}return e}function uM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===er&&(e="ENVMAP_MODE_REFRACTION"),e}function hM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wl:e="ENVMAP_BLENDING_MULTIPLY";break;case xp:e="ENVMAP_BLENDING_MIX";break;case _p:e="ENVMAP_BLENDING_ADD";break}return e}function dM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function fM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=lM(t),c=cM(t),u=uM(t),h=hM(t),d=dM(t),p=eM(t),g=tM(r),x=s.createProgram(),m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pa).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(pa).join(`
`),f.length>0&&(f+=`
`)):(m=[cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),f=[cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?$e.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Jv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,jv("linearToOutputTexel",t.outputColorSpace),Qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pa).join(`
`)),o=Nh(o),o=om(o,t),o=am(o,t),a=Nh(a),a=om(a,t),a=am(a,t),o=lm(o),a=lm(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=y+m+o,M=y+f+a,w=im(s,s.VERTEX_SHADER,v),A=im(s,s.FRAGMENT_SHADER,M);s.attachShader(x,w),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(U){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(w)||"",z=s.getShaderInfoLog(A)||"",G=N.trim(),H=B.trim(),$=z.trim(),W=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,A);else{let K=rm(s,w,"vertex"),se=rm(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+G+`
`+K+`
`+se)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||$==="")&&(O=!1);O&&(U.diagnostics={runnable:W,programLog:G,vertexShader:{log:H,prefix:m},fragmentShader:{log:$,prefix:f}})}s.deleteShader(w),s.deleteShader(A),T=new ro(s,x),_=nM(s,x)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Yv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}var pM=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oh(e),t.set(e,n)),n}},Oh=class{constructor(e){this.id=pM++,this.code=e,this.usedTimes=0}};function mM(i,e,t,n,s,r,o){let a=new Xr,l=new Fh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,S,U,N,B){let z=N.fog,G=B.geometry,H=_.isMeshStandardMaterial?N.environment:null,$=(_.isMeshStandardMaterial?t:e).get(_.envMap||H),W=$&&$.mapping===la?$.image.height:null,O=g[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let K=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,se=K!==void 0?K.length:0,ae=0;G.morphAttributes.position!==void 0&&(ae=1),G.morphAttributes.normal!==void 0&&(ae=2),G.morphAttributes.color!==void 0&&(ae=3);let ue,k,R,I;if(O){let yt=wi[O];ue=yt.vertexShader,k=yt.fragmentShader}else ue=_.vertexShader,k=_.fragmentShader,l.update(_),R=l.getVertexShaderID(_),I=l.getFragmentShaderID(_);let F=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),Q=B.isInstancedMesh===!0,ne=B.isBatchedMesh===!0,j=!!_.map,ce=!!_.matcap,P=!!$,ve=!!_.aoMap,_e=!!_.lightMap,re=!!_.bumpMap,he=!!_.normalMap,Ke=!!_.displacementMap,me=!!_.emissiveMap,Oe=!!_.metalnessMap,it=!!_.roughnessMap,Qe=_.anisotropy>0,L=_.clearcoat>0,b=_.dispersion>0,Z=_.iridescence>0,ie=_.sheen>0,le=_.transmission>0,te=Qe&&!!_.anisotropyMap,De=L&&!!_.clearcoatMap,ye=L&&!!_.clearcoatNormalMap,Ie=L&&!!_.clearcoatRoughnessMap,Le=Z&&!!_.iridescenceMap,ge=Z&&!!_.iridescenceThicknessMap,Ae=ie&&!!_.sheenColorMap,Xe=ie&&!!_.sheenRoughnessMap,Ne=!!_.specularMap,Te=!!_.specularColorMap,tt=!!_.specularIntensityMap,V=le&&!!_.transmissionMap,xe=le&&!!_.thicknessMap,Se=!!_.gradientMap,Re=!!_.alphaMap,de=_.alphaTest>0,oe=!!_.alphaHash,Pe=!!_.extensions,je=Ji;_.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(je=i.toneMapping);let Lt={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:ue,fragmentShader:k,defines:_.defines,customVertexShaderID:R,customFragmentShaderID:I,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:ne,batchingColor:ne&&B._colorsTexture!==null,instancing:Q,instancingColor:Q&&B.instanceColor!==null,instancingMorph:Q&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:F===null?i.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:sn,alphaToCoverage:!!_.alphaToCoverage,map:j,matcap:ce,envMap:P,envMapMode:P&&$.mapping,envMapCubeUVHeight:W,aoMap:ve,lightMap:_e,bumpMap:re,normalMap:he,displacementMap:d&&Ke,emissiveMap:me,normalMapObjectSpace:he&&_.normalMapType===Cp,normalMapTangentSpace:he&&_.normalMapType===Cc,metalnessMap:Oe,roughnessMap:it,anisotropy:Qe,anisotropyMap:te,clearcoat:L,clearcoatMap:De,clearcoatNormalMap:ye,clearcoatRoughnessMap:Ie,dispersion:b,iridescence:Z,iridescenceMap:Le,iridescenceThicknessMap:ge,sheen:ie,sheenColorMap:Ae,sheenRoughnessMap:Xe,specularMap:Ne,specularColorMap:Te,specularIntensityMap:tt,transmission:le,transmissionMap:V,thicknessMap:xe,gradientMap:Se,opaque:_.transparent===!1&&_.blending===kn&&_.alphaToCoverage===!1,alphaMap:Re,alphaTest:de,alphaHash:oe,combine:_.combine,mapUv:j&&x(_.map.channel),aoMapUv:ve&&x(_.aoMap.channel),lightMapUv:_e&&x(_.lightMap.channel),bumpMapUv:re&&x(_.bumpMap.channel),normalMapUv:he&&x(_.normalMap.channel),displacementMapUv:Ke&&x(_.displacementMap.channel),emissiveMapUv:me&&x(_.emissiveMap.channel),metalnessMapUv:Oe&&x(_.metalnessMap.channel),roughnessMapUv:it&&x(_.roughnessMap.channel),anisotropyMapUv:te&&x(_.anisotropyMap.channel),clearcoatMapUv:De&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ye&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&x(_.sheenRoughnessMap.channel),specularMapUv:Ne&&x(_.specularMap.channel),specularColorMapUv:Te&&x(_.specularColorMap.channel),specularIntensityMapUv:tt&&x(_.specularIntensityMap.channel),transmissionMapUv:V&&x(_.transmissionMap.channel),thicknessMapUv:xe&&x(_.thicknessMap.channel),alphaMapUv:Re&&x(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(he||Qe),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(j||Re),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:ae,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:j&&_.map.isVideoTexture===!0&&at.getTransfer(_.map.colorSpace)===St,decodeVideoTextureEmissive:me&&_.emissiveMap.isVideoTexture===!0&&at.getTransfer(_.emissiveMap.colorSpace)===St,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Vt,flipSided:_.side===Wt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&_.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Lt.vertexUv1s=c.has(1),Lt.vertexUv2s=c.has(2),Lt.vertexUv3s=c.has(3),c.clear(),Lt}function f(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)S.push(U),S.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(y(S,_),v(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function y(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function v(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let S=g[_.type],U;if(S){let N=wi[S];U=zp.clone(N.uniforms)}else U=_.uniforms;return U}function w(_,S){let U;for(let N=0,B=u.length;N<B;N++){let z=u[N];if(z.cacheKey===S){U=z,++U.usedTimes;break}}return U===void 0&&(U=new fM(i,S,_,r),u.push(U)),U}function A(_){if(--_.usedTimes===0){let S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function E(_){l.remove(_)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:w,releaseProgram:A,releaseShaderCache:E,programs:u,dispose:T}}function gM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function xM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function um(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,p,g,x,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=x,f.group=m),e++,f}function a(h,d,p,g,x,m){let f=o(h,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(h,d,p,g,x,m){let f=o(h,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||xM),n.length>1&&n.sort(d||um),s.length>1&&s.sort(d||um)}function u(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function _M(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new hm,i.set(n,[o])):s>=r.length?(o=new hm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function yM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ue};break;case"SpotLight":t={position:new D,direction:new D,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function vM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var MM=0;function SM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bM(i){let e=new yM,t=vM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Be,o=new Be;function a(c){let u=0,h=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,y=0,v=0,M=0,w=0,A=0,E=0;c.sort(SM);for(let _=0,S=c.length;_<S;_++){let U=c[_],N=U.color,B=U.intensity,z=U.distance,G=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=N.r*B,h+=N.g*B,d+=N.b*B;else if(U.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(U.sh.coefficients[H],B);E++}else if(U.isDirectionalLight){let H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,W=t.get(U);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=U.shadow.matrix,y++}n.directional[p]=H,p++}else if(U.isSpotLight){let H=e.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(N).multiplyScalar(B),H.distance=z,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,n.spot[x]=H;let $=U.shadow;if(U.map&&(n.spotLightMap[w]=U.map,w++,$.updateMatrices(U),U.castShadow&&A++),n.spotLightMatrix[x]=$.matrix,U.castShadow){let W=t.get(U);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=G,M++}x++}else if(U.isRectAreaLight){let H=e.get(U);H.color.copy(N).multiplyScalar(B),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=H,m++}else if(U.isPointLight){let H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),H.distance=U.distance,H.decay=U.decay,U.castShadow){let $=U.shadow,W=t.get(U);W.shadowIntensity=$.intensity,W.shadowBias=$.bias,W.shadowNormalBias=$.normalBias,W.shadowRadius=$.radius,W.shadowMapSize=$.mapSize,W.shadowCameraNear=$.camera.near,W.shadowCameraFar=$.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=U.shadow.matrix,v++}n.point[g]=H,g++}else if(U.isHemisphereLight){let H=e.get(U);H.skyColor.copy(U.color).multiplyScalar(B),H.groundColor.copy(U.groundColor).multiplyScalar(B),n.hemi[f]=H,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==f||T.numDirectionalShadows!==y||T.numPointShadows!==v||T.numSpotShadows!==M||T.numSpotMaps!==w||T.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,T.directionalLength=p,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=f,T.numDirectionalShadows=y,T.numPointShadows=v,T.numSpotShadows=M,T.numSpotMaps=w,T.numLightProbes=E,n.version=MM++)}function l(c,u){let h=0,d=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let v=c[f];if(v.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(v.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function dm(i){let e=new bM(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function TM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new dm(i),e.set(s,[a])):r>=o.length?(a=new dm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var wM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AM=`uniform sampler2D shadow_pass;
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
}`;function EM(i,e,t){let n=new _s,s=new Ge,r=new Ge,o=new pt,a=new El({depthPacking:Rp}),l=new Rl,c={},u=t.maxTextureSize,h={[Sn]:Wt,[Wt]:Sn,[Vt]:Vt},d=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:wM,fragmentShader:AM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Fe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rh;let f=this.type;this.render=function(A,E,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let _=i.getRenderTarget(),S=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ji),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=f!==Ti&&this.type===Ti,z=f===Ti&&this.type!==Ti;for(let G=0,H=A.length;G<H;G++){let $=A[G],W=$.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let O=W.getFrameExtents();if(s.multiply(O),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,W.mapSize.y=r.y)),W.map===null||B===!0||z===!0){let se=this.type!==Ti?{minFilter:nn,magFilter:nn}:{};W.map!==null&&W.map.dispose(),W.map=new zn(s.x,s.y,se),W.map.texture.name=$.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let K=W.getViewportCount();for(let se=0;se<K;se++){let ae=W.getViewport(se);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),N.viewport(o),W.updateMatrices($,se),n=W.getFrustum(),M(E,T,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===Ti&&y(W,T),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(_,S,U)};function y(A,E){let T=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new zn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,T,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,T,p,x,null)}function v(A,E,T,_){let S=null,U=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)S=U;else if(S=T.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=S.uuid,B=E.uuid,z=c[N];z===void 0&&(z={},c[N]=z);let G=z[B];G===void 0&&(G=S.clone(),z[B]=G,E.addEventListener("dispose",w)),S=G}if(S.visible=E.visible,S.wireframe=E.wireframe,_===Ti?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=i.properties.get(S);N.light=T}return S}function M(A,E,T,_,S){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Ti)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let B=e.update(A),z=A.material;if(Array.isArray(z)){let G=B.groups;for(let H=0,$=G.length;H<$;H++){let W=G[H],O=z[W.materialIndex];if(O&&O.visible){let K=v(A,O,_,S);A.onBeforeShadow(i,A,E,T,B,K,W),i.renderBufferDirect(T,null,B,K,A,W),A.onAfterShadow(i,A,E,T,B,K,W)}}}else if(z.visible){let G=v(A,z,_,S);A.onBeforeShadow(i,A,E,T,B,G,null),i.renderBufferDirect(T,null,B,G,A,null),A.onAfterShadow(i,A,E,T,B,G,null)}}let N=A.children;for(let B=0,z=N.length;B<z;B++)M(N[B],E,T,_,S)}function w(A){A.target.removeEventListener("dispose",w);for(let T in c){let _=c[T],S=A.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}var RM={[Ol]:Bl,[kl]:Gl,[zl]:Hl,[zs]:Vl,[Bl]:Ol,[Gl]:kl,[Hl]:zl,[Vl]:zs};function CM(i,e){function t(){let V=!1,xe=new pt,Se=null,Re=new pt(0,0,0,0);return{setMask:function(de){Se!==de&&!V&&(i.colorMask(de,de,de,de),Se=de)},setLocked:function(de){V=de},setClear:function(de,oe,Pe,je,Lt){Lt===!0&&(de*=je,oe*=je,Pe*=je),xe.set(de,oe,Pe,je),Re.equals(xe)===!1&&(i.clearColor(de,oe,Pe,je),Re.copy(xe))},reset:function(){V=!1,Se=null,Re.set(-1,0,0,0)}}}function n(){let V=!1,xe=!1,Se=null,Re=null,de=null;return{setReversed:function(oe){if(xe!==oe){let Pe=e.get("EXT_clip_control");oe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),xe=oe;let je=de;de=null,this.setClear(je)}},getReversed:function(){return xe},setTest:function(oe){oe?F(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(oe){Se!==oe&&!V&&(i.depthMask(oe),Se=oe)},setFunc:function(oe){if(xe&&(oe=RM[oe]),Re!==oe){switch(oe){case Ol:i.depthFunc(i.NEVER);break;case Bl:i.depthFunc(i.ALWAYS);break;case kl:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case zl:i.depthFunc(i.EQUAL);break;case Vl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=oe}},setLocked:function(oe){V=oe},setClear:function(oe){de!==oe&&(xe&&(oe=1-oe),i.clearDepth(oe),de=oe)},reset:function(){V=!1,Se=null,Re=null,de=null,xe=!1}}}function s(){let V=!1,xe=null,Se=null,Re=null,de=null,oe=null,Pe=null,je=null,Lt=null;return{setTest:function(yt){V||(yt?F(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(yt){xe!==yt&&!V&&(i.stencilMask(yt),xe=yt)},setFunc:function(yt,Ui,di){(Se!==yt||Re!==Ui||de!==di)&&(i.stencilFunc(yt,Ui,di),Se=yt,Re=Ui,de=di)},setOp:function(yt,Ui,di){(oe!==yt||Pe!==Ui||je!==di)&&(i.stencilOp(yt,Ui,di),oe=yt,Pe=Ui,je=di)},setLocked:function(yt){V=yt},setClear:function(yt){Lt!==yt&&(i.clearStencil(yt),Lt=yt)},reset:function(){V=!1,xe=null,Se=null,Re=null,de=null,oe=null,Pe=null,je=null,Lt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,M=null,w=null,A=null,E=new Ue(0,0,0),T=0,_=!1,S=null,U=null,N=null,B=null,z=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=$>=2);let O=null,K={},se=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),ue=new pt().fromArray(se),k=new pt().fromArray(ae);function R(V,xe,Se,Re){let de=new Uint8Array(4),oe=i.createTexture();i.bindTexture(V,oe),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<Se;Pe++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(xe+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return oe}let I={};I[i.TEXTURE_2D]=R(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=R(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=R(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=R(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(zs),re(!1),he(sh),F(i.CULL_FACE),ve(ji);function F(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function Y(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function Q(V,xe){return h[V]!==xe?(i.bindFramebuffer(V,xe),h[V]=xe,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=xe),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function ne(V,xe){let Se=p,Re=!1;if(V){Se=d.get(xe),Se===void 0&&(Se=[],d.set(xe,Se));let de=V.textures;if(Se.length!==de.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Pe=de.length;oe<Pe;oe++)Se[oe]=i.COLOR_ATTACHMENT0+oe;Se.length=de.length,Re=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Re=!0);Re&&i.drawBuffers(Se)}function j(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let ce={[gs]:i.FUNC_ADD,[ep]:i.FUNC_SUBTRACT,[tp]:i.FUNC_REVERSE_SUBTRACT};ce[np]=i.MIN,ce[ip]=i.MAX;let P={[sp]:i.ZERO,[rp]:i.ONE,[op]:i.SRC_COLOR,[gl]:i.SRC_ALPHA,[dp]:i.SRC_ALPHA_SATURATE,[up]:i.DST_COLOR,[lp]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[hp]:i.ONE_MINUS_DST_COLOR,[cp]:i.ONE_MINUS_DST_ALPHA,[fp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[mp]:i.CONSTANT_ALPHA,[gp]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(V,xe,Se,Re,de,oe,Pe,je,Lt,yt){if(V===ji){x===!0&&(Y(i.BLEND),x=!1);return}if(x===!1&&(F(i.BLEND),x=!0),V!==Qf){if(V!==m||yt!==_){if((f!==gs||M!==gs)&&(i.blendEquation(i.FUNC_ADD),f=gs,M=gs),yt)switch(V){case kn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.ONE,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case kn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,v=null,w=null,A=null,E.set(0,0,0),T=0,m=V,_=yt}return}de=de||xe,oe=oe||Se,Pe=Pe||Re,(xe!==f||de!==M)&&(i.blendEquationSeparate(ce[xe],ce[de]),f=xe,M=de),(Se!==y||Re!==v||oe!==w||Pe!==A)&&(i.blendFuncSeparate(P[Se],P[Re],P[oe],P[Pe]),y=Se,v=Re,w=oe,A=Pe),(je.equals(E)===!1||Lt!==T)&&(i.blendColor(je.r,je.g,je.b,Lt),E.copy(je),T=Lt),m=V,_=!1}function _e(V,xe){V.side===Vt?Y(i.CULL_FACE):F(i.CULL_FACE);let Se=V.side===Wt;xe&&(Se=!Se),re(Se),V.blending===kn&&V.transparent===!1?ve(ji):ve(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Re=V.stencilWrite;a.setTest(Re),Re&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),me(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(V){S!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),S=V)}function he(V){V!==jf?(F(i.CULL_FACE),V!==U&&(V===sh?i.cullFace(i.BACK):V===Jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),U=V}function Ke(V){V!==N&&(H&&i.lineWidth(V),N=V)}function me(V,xe,Se){V?(F(i.POLYGON_OFFSET_FILL),(B!==xe||z!==Se)&&(i.polygonOffset(xe,Se),B=xe,z=Se)):Y(i.POLYGON_OFFSET_FILL)}function Oe(V){V?F(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function it(V){V===void 0&&(V=i.TEXTURE0+G-1),O!==V&&(i.activeTexture(V),O=V)}function Qe(V,xe,Se){Se===void 0&&(O===null?Se=i.TEXTURE0+G-1:Se=O);let Re=K[Se];Re===void 0&&(Re={type:void 0,texture:void 0},K[Se]=Re),(Re.type!==V||Re.texture!==xe)&&(O!==Se&&(i.activeTexture(Se),O=Se),i.bindTexture(V,xe||I[V]),Re.type=V,Re.texture=xe)}function L(){let V=K[O];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ye(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(V){ue.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ue.copy(V))}function Xe(V){k.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),k.copy(V))}function Ne(V,xe){let Se=c.get(xe);Se===void 0&&(Se=new WeakMap,c.set(xe,Se));let Re=Se.get(V);Re===void 0&&(Re=i.getUniformBlockIndex(xe,V.name),Se.set(V,Re))}function Te(V,xe){let Re=c.get(xe).get(V);l.get(xe)!==Re&&(i.uniformBlockBinding(xe,Re,V.__bindingPointIndex),l.set(xe,Re))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},O=null,K={},h={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,M=null,w=null,A=null,E=new Ue(0,0,0),T=0,_=!1,S=null,U=null,N=null,B=null,z=null,ue.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:Y,bindFramebuffer:Q,drawBuffers:ne,useProgram:j,setBlending:ve,setMaterial:_e,setFlipSided:re,setCullFace:he,setLineWidth:Ke,setPolygonOffset:me,setScissorTest:Oe,activeTexture:it,bindTexture:Qe,unbindTexture:L,compressedTexImage2D:b,compressedTexImage3D:Z,texImage2D:Le,texImage3D:ge,updateUBOMapping:Ne,uniformBlockBinding:Te,texStorage2D:ye,texStorage3D:Ie,texSubImage2D:ie,texSubImage3D:le,compressedTexSubImage2D:te,compressedTexSubImage3D:De,scissor:Ae,viewport:Xe,reset:tt}}function IM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return p?new OffscreenCanvas(L,b):Gr("canvas")}function x(L,b,Z){let ie=1,le=Qe(L);if((le.width>Z||le.height>Z)&&(ie=Z/Math.max(le.width,le.height)),ie<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let te=Math.floor(ie*le.width),De=Math.floor(ie*le.height);h===void 0&&(h=g(te,De));let ye=b?g(te,De):h;return ye.width=te,ye.height=De,ye.getContext("2d").drawImage(L,0,0,te,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+te+"x"+De+")."),ye}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,b,Z,ie,le=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let te=b;if(b===i.RED&&(Z===i.FLOAT&&(te=i.R32F),Z===i.HALF_FLOAT&&(te=i.R16F),Z===i.UNSIGNED_BYTE&&(te=i.R8)),b===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(te=i.R8UI),Z===i.UNSIGNED_SHORT&&(te=i.R16UI),Z===i.UNSIGNED_INT&&(te=i.R32UI),Z===i.BYTE&&(te=i.R8I),Z===i.SHORT&&(te=i.R16I),Z===i.INT&&(te=i.R32I)),b===i.RG&&(Z===i.FLOAT&&(te=i.RG32F),Z===i.HALF_FLOAT&&(te=i.RG16F),Z===i.UNSIGNED_BYTE&&(te=i.RG8)),b===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(te=i.RG8UI),Z===i.UNSIGNED_SHORT&&(te=i.RG16UI),Z===i.UNSIGNED_INT&&(te=i.RG32UI),Z===i.BYTE&&(te=i.RG8I),Z===i.SHORT&&(te=i.RG16I),Z===i.INT&&(te=i.RG32I)),b===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(te=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(te=i.RGB16UI),Z===i.UNSIGNED_INT&&(te=i.RGB32UI),Z===i.BYTE&&(te=i.RGB8I),Z===i.SHORT&&(te=i.RGB16I),Z===i.INT&&(te=i.RGB32I)),b===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),Z===i.UNSIGNED_INT&&(te=i.RGBA32UI),Z===i.BYTE&&(te=i.RGBA8I),Z===i.SHORT&&(te=i.RGBA16I),Z===i.INT&&(te=i.RGBA32I)),b===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),b===i.RGBA){let De=le?Go:at.getTransfer(ie);Z===i.FLOAT&&(te=i.RGBA32F),Z===i.HALF_FLOAT&&(te=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(te=De===St?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function M(L,b){let Z;return L?b===null||b===vs||b===Qr?Z=i.DEPTH24_STENCIL8:b===Xn?Z=i.DEPTH32F_STENCIL8:b===jr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vs||b===Qr?Z=i.DEPTH_COMPONENT24:b===Xn?Z=i.DEPTH_COMPONENT32F:b===jr&&(Z=i.DEPTH_COMPONENT16),Z}function w(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==bt?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function A(L){let b=L.target;b.removeEventListener("dispose",A),T(b),b.isVideoTexture&&u.delete(b)}function E(L){let b=L.target;b.removeEventListener("dispose",E),S(b)}function T(L){let b=n.get(L);if(b.__webglInit===void 0)return;let Z=L.source,ie=d.get(Z);if(ie){let le=ie[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&_(L),Object.keys(ie).length===0&&d.delete(Z)}n.remove(L)}function _(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let Z=L.source,ie=d.get(Z);delete ie[b.__cacheKey],o.memory.textures--}function S(L){let b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(b.__webglFramebuffer[ie]))for(let le=0;le<b.__webglFramebuffer[ie].length;le++)i.deleteFramebuffer(b.__webglFramebuffer[ie][le]);else i.deleteFramebuffer(b.__webglFramebuffer[ie]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ie])}else{if(Array.isArray(b.__webglFramebuffer))for(let ie=0;ie<b.__webglFramebuffer.length;ie++)i.deleteFramebuffer(b.__webglFramebuffer[ie]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ie=0;ie<b.__webglColorRenderbuffer.length;ie++)b.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ie]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Z=L.textures;for(let ie=0,le=Z.length;ie<le;ie++){let te=n.get(Z[ie]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(Z[ie])}n.remove(L)}let U=0;function N(){U=0}function B(){let L=U;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),U+=1,L}function z(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function G(L,b){let Z=n.get(L);if(L.isVideoTexture&&Oe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let ie=L.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(Z,L,b);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+b)}function H(L,b){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){I(Z,L,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+b)}function $(L,b){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){I(Z,L,b);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+b)}function W(L,b){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){F(Z,L,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+b)}let O={[hn]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[zr]:i.MIRRORED_REPEAT},K={[nn]:i.NEAREST,[Zl]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[$r]:i.LINEAR_MIPMAP_NEAREST,[vn]:i.LINEAR_MIPMAP_LINEAR},se={[Ip]:i.NEVER,[Fp]:i.ALWAYS,[Pp]:i.LESS,[_h]:i.LEQUAL,[Lp]:i.EQUAL,[Np]:i.GEQUAL,[Dp]:i.GREATER,[Up]:i.NOTEQUAL};function ae(L,b){if(b.type===Xn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===bt||b.magFilter===$r||b.magFilter===tr||b.magFilter===vn||b.minFilter===bt||b.minFilter===$r||b.minFilter===tr||b.minFilter===vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,O[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,O[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,O[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,K[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,K[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,se[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==tr&&b.minFilter!==vn||b.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ue(L,b){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",A));let ie=b.source,le=d.get(ie);le===void 0&&(le={},d.set(ie,le));let te=z(b);if(te!==L.__cacheKey){le[te]===void 0&&(le[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),le[te].usedTimes++;let De=le[L.__cacheKey];De!==void 0&&(le[L.__cacheKey].usedTimes--,De.usedTimes===0&&_(b)),L.__cacheKey=te,L.__webglTexture=le[te].texture}return Z}function k(L,b,Z){return Math.floor(Math.floor(L/Z)/b)}function R(L,b,Z,ie){let te=L.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Z,ie,b.data);else{te.sort((ge,Ae)=>ge.start-Ae.start);let De=0;for(let ge=1;ge<te.length;ge++){let Ae=te[De],Xe=te[ge],Ne=Ae.start+Ae.count,Te=k(Xe.start,b.width,4),tt=k(Ae.start,b.width,4);Xe.start<=Ne+1&&Te===tt&&k(Xe.start+Xe.count-1,b.width,4)===Te?Ae.count=Math.max(Ae.count,Xe.start+Xe.count-Ae.start):(++De,te[De]=Xe)}te.length=De+1;let ye=i.getParameter(i.UNPACK_ROW_LENGTH),Ie=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ge=0,Ae=te.length;ge<Ae;ge++){let Xe=te[ge],Ne=Math.floor(Xe.start/4),Te=Math.ceil(Xe.count/4),tt=Ne%b.width,V=Math.floor(Ne/b.width),xe=Te,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,tt,V,xe,Se,Z,ie,b.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function I(L,b,Z){let ie=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=i.TEXTURE_3D);let le=ue(L,b),te=b.source;t.bindTexture(ie,L.__webglTexture,i.TEXTURE0+Z);let De=n.get(te);if(te.version!==De.__version||le===!0){t.activeTexture(i.TEXTURE0+Z);let ye=at.getPrimaries(at.workingColorSpace),Ie=b.colorSpace===Qi?null:at.getPrimaries(b.colorSpace),Le=b.colorSpace===Qi||ye===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ge=x(b.image,!1,s.maxTextureSize);ge=it(b,ge);let Ae=r.convert(b.format,b.colorSpace),Xe=r.convert(b.type),Ne=v(b.internalFormat,Ae,Xe,b.colorSpace,b.isVideoTexture);ae(ie,b);let Te,tt=b.mipmaps,V=b.isVideoTexture!==!0,xe=De.__version===void 0||le===!0,Se=te.dataReady,Re=w(b,ge);if(b.isDepthTexture)Ne=M(b.format===eo,b.type),xe&&(V?t.texStorage2D(i.TEXTURE_2D,1,Ne,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Ne,ge.width,ge.height,0,Ae,Xe,null));else if(b.isDataTexture)if(tt.length>0){V&&xe&&t.texStorage2D(i.TEXTURE_2D,Re,Ne,tt[0].width,tt[0].height);for(let de=0,oe=tt.length;de<oe;de++)Te=tt[de],V?Se&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Te.width,Te.height,Ae,Xe,Te.data):t.texImage2D(i.TEXTURE_2D,de,Ne,Te.width,Te.height,0,Ae,Xe,Te.data);b.generateMipmaps=!1}else V?(xe&&t.texStorage2D(i.TEXTURE_2D,Re,Ne,ge.width,ge.height),Se&&R(b,ge,Ae,Xe)):t.texImage2D(i.TEXTURE_2D,0,Ne,ge.width,ge.height,0,Ae,Xe,ge.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){V&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ne,tt[0].width,tt[0].height,ge.depth);for(let de=0,oe=tt.length;de<oe;de++)if(Te=tt[de],b.format!==Un)if(Ae!==null)if(V){if(Se)if(b.layerUpdates.size>0){let Pe=wh(Te.width,Te.height,b.format,b.type);for(let je of b.layerUpdates){let Lt=Te.data.subarray(je*Pe/Te.data.BYTES_PER_ELEMENT,(je+1)*Pe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,je,Te.width,Te.height,1,Ae,Lt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Te.width,Te.height,ge.depth,Ae,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Ne,Te.width,Te.height,ge.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Te.width,Te.height,ge.depth,Ae,Xe,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Ne,Te.width,Te.height,ge.depth,0,Ae,Xe,Te.data)}else{V&&xe&&t.texStorage2D(i.TEXTURE_2D,Re,Ne,tt[0].width,tt[0].height);for(let de=0,oe=tt.length;de<oe;de++)Te=tt[de],b.format!==Un?Ae!==null?V?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Te.width,Te.height,Ae,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Ne,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Se&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Te.width,Te.height,Ae,Xe,Te.data):t.texImage2D(i.TEXTURE_2D,de,Ne,Te.width,Te.height,0,Ae,Xe,Te.data)}else if(b.isDataArrayTexture)if(V){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ne,ge.width,ge.height,ge.depth),Se)if(b.layerUpdates.size>0){let de=wh(ge.width,ge.height,b.format,b.type);for(let oe of b.layerUpdates){let Pe=ge.data.subarray(oe*de/ge.data.BYTES_PER_ELEMENT,(oe+1)*de/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,ge.width,ge.height,1,Ae,Xe,Pe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ae,Xe,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,ge.width,ge.height,ge.depth,0,Ae,Xe,ge.data);else if(b.isData3DTexture)V?(xe&&t.texStorage3D(i.TEXTURE_3D,Re,Ne,ge.width,ge.height,ge.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ae,Xe,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,ge.width,ge.height,ge.depth,0,Ae,Xe,ge.data);else if(b.isFramebufferTexture){if(xe)if(V)t.texStorage2D(i.TEXTURE_2D,Re,Ne,ge.width,ge.height);else{let de=ge.width,oe=ge.height;for(let Pe=0;Pe<Re;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ne,de,oe,0,Ae,Xe,null),de>>=1,oe>>=1}}else if(tt.length>0){if(V&&xe){let de=Qe(tt[0]);t.texStorage2D(i.TEXTURE_2D,Re,Ne,de.width,de.height)}for(let de=0,oe=tt.length;de<oe;de++)Te=tt[de],V?Se&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ae,Xe,Te):t.texImage2D(i.TEXTURE_2D,de,Ne,Ae,Xe,Te);b.generateMipmaps=!1}else if(V){if(xe){let de=Qe(ge);t.texStorage2D(i.TEXTURE_2D,Re,Ne,de.width,de.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Xe,ge)}else t.texImage2D(i.TEXTURE_2D,0,Ne,Ae,Xe,ge);m(b)&&f(ie),De.__version=te.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function F(L,b,Z){if(b.image.length!==6)return;let ie=ue(L,b),le=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let te=n.get(le);if(le.version!==te.__version||ie===!0){t.activeTexture(i.TEXTURE0+Z);let De=at.getPrimaries(at.workingColorSpace),ye=b.colorSpace===Qi?null:at.getPrimaries(b.colorSpace),Ie=b.colorSpace===Qi||De===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Le=b.isCompressedTexture||b.image[0].isCompressedTexture,ge=b.image[0]&&b.image[0].isDataTexture,Ae=[];for(let oe=0;oe<6;oe++)!Le&&!ge?Ae[oe]=x(b.image[oe],!0,s.maxCubemapSize):Ae[oe]=ge?b.image[oe].image:b.image[oe],Ae[oe]=it(b,Ae[oe]);let Xe=Ae[0],Ne=r.convert(b.format,b.colorSpace),Te=r.convert(b.type),tt=v(b.internalFormat,Ne,Te,b.colorSpace),V=b.isVideoTexture!==!0,xe=te.__version===void 0||ie===!0,Se=le.dataReady,Re=w(b,Xe);ae(i.TEXTURE_CUBE_MAP,b);let de;if(Le){V&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,tt,Xe.width,Xe.height);for(let oe=0;oe<6;oe++){de=Ae[oe].mipmaps;for(let Pe=0;Pe<de.length;Pe++){let je=de[Pe];b.format!==Un?Ne!==null?V?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,je.width,je.height,Ne,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,tt,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,0,0,je.width,je.height,Ne,Te,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe,tt,je.width,je.height,0,Ne,Te,je.data)}}}else{if(de=b.mipmaps,V&&xe){de.length>0&&Re++;let oe=Qe(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,tt,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(ge){V?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ae[oe].width,Ae[oe].height,Ne,Te,Ae[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,tt,Ae[oe].width,Ae[oe].height,0,Ne,Te,Ae[oe].data);for(let Pe=0;Pe<de.length;Pe++){let Lt=de[Pe].image[oe].image;V?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,Lt.width,Lt.height,Ne,Te,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,tt,Lt.width,Lt.height,0,Ne,Te,Lt.data)}}else{V?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ne,Te,Ae[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,tt,Ne,Te,Ae[oe]);for(let Pe=0;Pe<de.length;Pe++){let je=de[Pe];V?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,0,0,Ne,Te,je.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Pe+1,tt,Ne,Te,je.image[oe])}}}m(b)&&f(i.TEXTURE_CUBE_MAP),te.__version=le.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Y(L,b,Z,ie,le,te){let De=r.convert(Z.format,Z.colorSpace),ye=r.convert(Z.type),Ie=v(Z.internalFormat,De,ye,Z.colorSpace),Le=n.get(b),ge=n.get(Z);if(ge.__renderTarget=b,!Le.__hasExternalTextures){let Ae=Math.max(1,b.width>>te),Xe=Math.max(1,b.height>>te);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,te,Ie,Ae,Xe,b.depth,0,De,ye,null):t.texImage2D(le,te,Ie,Ae,Xe,0,De,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),me(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,le,ge.__webglTexture,0,Ke(b)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,le,ge.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(L,b,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let ie=b.depthTexture,le=ie&&ie.isDepthTexture?ie.type:null,te=M(b.stencilBuffer,le),De=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=Ke(b);me(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,te,b.width,b.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,te,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,L)}else{let ie=b.textures;for(let le=0;le<ie.length;le++){let te=ie[le],De=r.convert(te.format,te.colorSpace),ye=r.convert(te.type),Ie=v(te.internalFormat,De,ye,te.colorSpace),Le=Ke(b);Z&&me(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Ie,b.width,b.height):me(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,Ie,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(b.depthTexture);ie.__renderTarget=b,(!ie.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);let le=ie.__webglTexture,te=Ke(b);if(b.depthTexture.format===Vr)me(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(b.depthTexture.format===eo)me(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function j(L){let b=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let ie=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){let le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",le)};ie.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=ie}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let ie=L.texture.mipmaps;ie&&ie.length>0?ne(b.__webglFramebuffer[0],L):ne(b.__webglFramebuffer,L)}else if(Z){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=i.createRenderbuffer(),Q(b.__webglDepthbuffer[ie],L,!1);else{let le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,te)}}else{let ie=L.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Q(b.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(L,b,Z){let ie=n.get(L);b!==void 0&&Y(ie.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&j(L)}function P(L){let b=L.texture,Z=n.get(L),ie=n.get(b);L.addEventListener("dispose",E);let le=L.textures,te=L.isWebGLCubeRenderTarget===!0,De=le.length>1;if(De||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=b.version,o.memory.textures++),te){Z.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(b.mipmaps&&b.mipmaps.length>0){Z.__webglFramebuffer[ye]=[];for(let Ie=0;Ie<b.mipmaps.length;Ie++)Z.__webglFramebuffer[ye][Ie]=i.createFramebuffer()}else Z.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ye=0;ye<b.mipmaps.length;ye++)Z.__webglFramebuffer[ye]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(De)for(let ye=0,Ie=le.length;ye<Ie;ye++){let Le=n.get(le[ye]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&me(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ye=0;ye<le.length;ye++){let Ie=le[ye];Z.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ye]);let Le=r.convert(Ie.format,Ie.colorSpace),ge=r.convert(Ie.type),Ae=v(Ie.internalFormat,Le,ge,Ie.colorSpace,L.isXRRenderTarget===!0),Xe=Ke(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ae,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),ae(i.TEXTURE_CUBE_MAP,b);for(let ye=0;ye<6;ye++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)Y(Z.__webglFramebuffer[ye][Ie],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ie);else Y(Z.__webglFramebuffer[ye],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(b)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let ye=0,Ie=le.length;ye<Ie;ye++){let Le=le[ye],ge=n.get(Le),Ae=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ae=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ge.__webglTexture),ae(Ae,Le),Y(Z.__webglFramebuffer,L,Le,i.COLOR_ATTACHMENT0+ye,Ae,0),m(Le)&&f(Ae)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ye=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ie.__webglTexture),ae(ye,b),b.mipmaps&&b.mipmaps.length>0)for(let Ie=0;Ie<b.mipmaps.length;Ie++)Y(Z.__webglFramebuffer[Ie],L,b,i.COLOR_ATTACHMENT0,ye,Ie);else Y(Z.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,ye,0);m(b)&&f(ye),t.unbindTexture()}L.depthBuffer&&j(L)}function ve(L){let b=L.textures;for(let Z=0,ie=b.length;Z<ie;Z++){let le=b[Z];if(m(le)){let te=y(L),De=n.get(le).__webglTexture;t.bindTexture(te,De),f(te),t.unbindTexture()}}}let _e=[],re=[];function he(L){if(L.samples>0){if(me(L)===!1){let b=L.textures,Z=L.width,ie=L.height,le=i.COLOR_BUFFER_BIT,te=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(L),ye=b.length>1;if(ye)for(let Le=0;Le<b.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Ie=L.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Le=0;Le<b.length;Le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Le]);let ge=n.get(b[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,Z,ie,0,0,Z,ie,le,i.NEAREST),l===!0&&(_e.length=0,re.length=0,_e.push(i.COLOR_ATTACHMENT0+Le),L.depthBuffer&&L.resolveDepthBuffer===!1&&(_e.push(te),re.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Le=0;Le<b.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,De.__webglColorRenderbuffer[Le]);let ge=n.get(b[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ke(L){return Math.min(s.maxSamples,L.samples)}function me(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Oe(L){let b=o.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function it(L,b){let Z=L.colorSpace,ie=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==sn&&Z!==Qi&&(at.getTransfer(Z)===St?(ie!==Un||le!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),b}function Qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=W,this.rebindTextures=ce,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=me}function PM(i,e){function t(n,s=Qi){let r,o=at.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===$l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uh)return i.BYTE;if(n===hh)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===Jr)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===Un)return i.RGBA;if(n===Vr)return i.DEPTH_COMPONENT;if(n===eo)return i.DEPTH_STENCIL;if(n===to)return i.RED;if(n===Jl)return i.RED_INTEGER;if(n===gh)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===ca||n===ua||n===ha||n===da)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===oc)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===cc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc||n===Mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===bc||n===Tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sc)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Ac||n===Ec||n===Rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var LM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DM=`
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

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bt({vertexShader:LM,fragmentShader:DM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends Hi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Bh,f={},y=t.getContextAttributes(),v=null,M=null,w=[],A=[],E=new Ge,T=null,_=new Dt;_.viewport=new pt;let S=new Dt;S.viewport=new pt;let U=[_,S],N=new Nl,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let F=w[I];return F===void 0&&(F=new qr,w[I]=F),F.getTargetRaySpace()},this.getControllerGrip=function(I){let F=w[I];return F===void 0&&(F=new qr,w[I]=F),F.getGripSpace()},this.getHand=function(I){let F=w[I];return F===void 0&&(F=new qr,w[I]=F),F.getHandSpace()};function G(I){let F=A.indexOf(I.inputSource);if(F===-1)return;let Y=w[F];Y!==void 0&&(Y.update(I.inputSource,I.frame,c||o),Y.dispatchEvent({type:I.type,data:I.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let I=0;I<w.length;I++){let F=A[I];F!==null&&(A[I]=null,w[I].disconnect(F))}B=null,z=null,m.reset();for(let I in f)delete f[I];e.setRenderTarget(v),p=null,d=null,h=null,s=null,M=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,Q=null,ne=null;y.depth&&(ne=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=y.stencil?eo:Vr,Q=y.stencil?Qr:vs);let j={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(j),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new zn(d.textureWidth,d.textureHeight,{format:Un,type:ri,depthTexture:new Qo(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Y={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new zn(p.framebufferWidth,p.framebufferHeight,{format:Un,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),R.setContext(s),R.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(I){for(let F=0;F<I.removed.length;F++){let Y=I.removed[F],Q=A.indexOf(Y);Q>=0&&(A[Q]=null,w[Q].disconnect(Y))}for(let F=0;F<I.added.length;F++){let Y=I.added[F],Q=A.indexOf(Y);if(Q===-1){for(let j=0;j<w.length;j++)if(j>=A.length){A.push(Y),Q=j;break}else if(A[j]===null){A[j]=Y,Q=j;break}if(Q===-1)break}let ne=w[Q];ne&&ne.connect(Y)}}let W=new D,O=new D;function K(I,F,Y){W.setFromMatrixPosition(F.matrixWorld),O.setFromMatrixPosition(Y.matrixWorld);let Q=W.distanceTo(O),ne=F.projectionMatrix.elements,j=Y.projectionMatrix.elements,ce=ne[14]/(ne[10]-1),P=ne[14]/(ne[10]+1),ve=(ne[9]+1)/ne[5],_e=(ne[9]-1)/ne[5],re=(ne[8]-1)/ne[0],he=(j[8]+1)/j[0],Ke=ce*re,me=ce*he,Oe=Q/(-re+he),it=Oe*-re;if(F.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(it),I.translateZ(Oe),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),ne[10]===-1)I.projectionMatrix.copy(F.projectionMatrix),I.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let Qe=ce+Oe,L=P+Oe,b=Ke-it,Z=me+(Q-it),ie=ve*P/L*Qe,le=_e*P/L*Qe;I.projectionMatrix.makePerspective(b,Z,ie,le,Qe,L),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function se(I,F){F===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(F.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let F=I.near,Y=I.far;m.texture!==null&&(m.depthNear>0&&(F=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),N.near=S.near=_.near=F,N.far=S.far=_.far=Y,(B!==N.near||z!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,z=N.far),N.layers.mask=I.layers.mask|6,_.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;let Q=I.parent,ne=N.cameras;se(N,Q);for(let j=0;j<ne.length;j++)se(ne[j],Q);ne.length===2?K(N,_,S):N.projectionMatrix.copy(_.projectionMatrix),ae(I,N,Q)};function ae(I,F,Y){Y===null?I.matrix.copy(F.matrixWorld):(I.matrix.copy(Y.matrixWorld),I.matrix.invert(),I.matrix.multiply(F.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(F.projectionMatrix),I.projectionMatrixInverse.copy(F.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Hs*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(I){l=I,d!==null&&(d.fixedFoveation=I),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=I)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(I){return f[I]};let ue=null;function k(I,F){if(u=F.getViewerPose(c||o),g=F,u!==null){let Y=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Q=!1;Y.length!==N.cameras.length&&(N.cameras.length=0,Q=!0);for(let P=0;P<Y.length;P++){let ve=Y[P],_e=null;if(p!==null)_e=p.getViewport(ve);else{let he=h.getViewSubImage(d,ve);_e=he.viewport,P===0&&(e.setRenderTargetTextures(M,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(M))}let re=U[P];re===void 0&&(re=new Dt,re.layers.enable(P),re.viewport=new pt,U[P]=re),re.matrix.fromArray(ve.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ve.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(_e.x,_e.y,_e.width,_e.height),P===0&&(N.matrix.copy(re.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Q===!0&&N.cameras.push(re)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let P=h.getDepthInformation(Y[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(ne&&ne.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let P=0;P<Y.length;P++){let ve=Y[P].camera;if(ve){let _e=f[ve];_e||(_e=new ea,f[ve]=_e);let re=h.getCameraImage(ve);_e.sourceTexture=re}}}}for(let Y=0;Y<w.length;Y++){let Q=A[Y],ne=w[Y];Q!==null&&ne!==void 0&&ne.update(Q,F,c||o)}ue&&ue(I,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}let R=new fm;R.setAnimationLoop(k),this.setAnimationLoop=function(I){ue=I},this.dispose=function(){}}},sr=new dn,UM=new Be;function NM(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Sh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,v,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Wt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Wt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f),v=y.envMap,M=y.envMapRotation;v&&(m.envMap.value=v,sr.copy(M),sr.x*=-1,sr.y*=-1,sr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),m.envMapRotation.value.setFromMatrix4(UM.makeRotationFromEuler(sr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Wt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function FM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let M=v.program;n.uniformBlockBinding(y,M)}function c(y,v){let M=s[y.id];M===void 0&&(g(y),M=u(y),s[y.id]=M,y.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(y,w);let A=e.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function u(y){let v=h();y.__bindingPointIndex=v;let M=i.createBuffer(),w=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=s[y.id],M=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,E=M.length;A<E;A++){let T=Array.isArray(M[A])?M[A]:[M[A]];for(let _=0,S=T.length;_<S;_++){let U=T[_];if(p(U,A,_,w)===!0){let N=U.__offset,B=Array.isArray(U.value)?U.value:[U.value],z=0;for(let G=0;G<B.length;G++){let H=B[G],$=x(H);typeof H=="number"||typeof H=="boolean"?(U.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,N+z,U.__data)):H.isMatrix3?(U.__data[0]=H.elements[0],U.__data[1]=H.elements[1],U.__data[2]=H.elements[2],U.__data[3]=0,U.__data[4]=H.elements[3],U.__data[5]=H.elements[4],U.__data[6]=H.elements[5],U.__data[7]=0,U.__data[8]=H.elements[6],U.__data[9]=H.elements[7],U.__data[10]=H.elements[8],U.__data[11]=0):(H.toArray(U.__data,z),z+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,v,M,w){let A=y.value,E=v+"_"+M;if(w[E]===void 0)return typeof A=="number"||typeof A=="boolean"?w[E]=A:w[E]=A.clone(),!0;{let T=w[E];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return w[E]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function g(y){let v=y.uniforms,M=0,w=16;for(let E=0,T=v.length;E<T;E++){let _=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,U=_.length;S<U;S++){let N=_[S],B=Array.isArray(N.value)?N.value:[N.value];for(let z=0,G=B.length;z<G;z++){let H=B[z],$=x(H),W=M%w,O=W%$.boundary,K=W+O;M+=O,K!==0&&w-K<$.storage&&(M+=w-K),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=$.storage}}}let A=M%w;return A>0&&(M+=w-A),y.__size=M,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Dc=class{constructor(e={}){let{canvas:t=Op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,w=!1;this._outputColorSpace=st;let A=0,E=0,T=null,_=-1,S=null,U=new pt,N=new pt,B=null,z=new Ue(0),G=0,H=t.width,$=t.height,W=1,O=null,K=null,se=new pt(0,0,H,$),ae=new pt(0,0,H,$),ue=!1,k=new _s,R=!1,I=!1,F=new Be,Y=new D,Q=new pt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function ce(){return T===null?W:1}let P=n;function ve(C,X){return t.getContext(C,X)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",de,!1),P===null){let X="webgl2";if(P=ve(X,C),P===null)throw ve(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let _e,re,he,Ke,me,Oe,it,Qe,L,b,Z,ie,le,te,De,ye,Ie,Le,ge,Ae,Xe,Ne,Te,tt;function V(){_e=new ev(P),_e.init(),Ne=new PM(P,_e),re=new Yy(P,_e,e,Ne),he=new CM(P,_e),re.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),Ke=new iv(P),me=new gM,Oe=new IM(P,_e,he,me,re,Ne,Ke),it=new Ky(M),Qe=new Qy(M),L=new cx(P),Te=new Xy(P,L),b=new tv(P,L,Ke,Te),Z=new rv(P,b,L,Ke),ge=new sv(P,re,Oe),ye=new Zy(me),ie=new mM(M,it,Qe,_e,re,Te,ye),le=new NM(M,me),te=new _M,De=new TM(_e),Le=new Wy(M,it,Qe,he,Z,p,l),Ie=new EM(M,Z,re),tt=new FM(P,Ke,re,he),Ae=new qy(P,_e,Ke),Xe=new nv(P,_e,Ke),Ke.programs=ie.programs,M.capabilities=re,M.extensions=_e,M.properties=me,M.renderLists=te,M.shadowMap=Ie,M.state=he,M.info=Ke}V();let xe=new kh(M,P);this.xr=xe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=_e.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=_e.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(H,$,!1))},this.getSize=function(C){return C.set(H,$)},this.setSize=function(C,X,J=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,$=X,t.width=Math.floor(C*W),t.height=Math.floor(X*W),J===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(H*W,$*W).floor()},this.setDrawingBufferSize=function(C,X,J){H=C,$=X,W=J,t.width=Math.floor(C*J),t.height=Math.floor(X*J),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(se)},this.setViewport=function(C,X,J,ee){C.isVector4?se.set(C.x,C.y,C.z,C.w):se.set(C,X,J,ee),he.viewport(U.copy(se).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(ae)},this.setScissor=function(C,X,J,ee){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,X,J,ee),he.scissor(N.copy(ae).multiplyScalar(W).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(C){he.setScissorTest(ue=C)},this.setOpaqueSort=function(C){O=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,J=!0){let ee=0;if(C){let q=!1;if(T!==null){let fe=T.texture.format;q=fe===ec||fe===Ql||fe===Jl}if(q){let fe=T.texture.type,we=fe===ri||fe===vs||fe===jr||fe===Qr||fe===$l||fe===jl,Ce=Le.getClearColor(),Ee=Le.getClearAlpha(),He=Ce.r,Ye=Ce.g,ke=Ce.b;we?(g[0]=He,g[1]=Ye,g[2]=ke,g[3]=Ee,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=He,x[1]=Ye,x[2]=ke,x[3]=Ee,P.clearBufferiv(P.COLOR,0,x))}else ee|=P.COLOR_BUFFER_BIT}X&&(ee|=P.DEPTH_BUFFER_BIT),J&&(ee|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Le.dispose(),te.dispose(),De.dispose(),me.dispose(),it.dispose(),Qe.dispose(),Z.dispose(),Te.dispose(),tt.dispose(),ie.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",di),xe.removeEventListener("sessionend",sf),Ds.stop()};function Se(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=Ke.autoReset,X=Ie.enabled,J=Ie.autoUpdate,ee=Ie.needsUpdate,q=Ie.type;V(),Ke.autoReset=C,Ie.enabled=X,Ie.autoUpdate=J,Ie.needsUpdate=ee,Ie.type=q}function de(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function oe(C){let X=C.target;X.removeEventListener("dispose",oe),Pe(X)}function Pe(C){je(C),me.remove(C)}function je(C){let X=me.get(C).programs;X!==void 0&&(X.forEach(function(J){ie.releaseProgram(J)}),C.isShaderMaterial&&ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,J,ee,q,fe){X===null&&(X=ne);let we=q.isMesh&&q.matrixWorld.determinant()<0,Ce=t0(C,X,J,ee,q);he.setMaterial(ee,we);let Ee=J.index,He=1;if(ee.wireframe===!0){if(Ee=b.getWireframeAttribute(J),Ee===void 0)return;He=2}let Ye=J.drawRange,ke=J.attributes.position,ot=Ye.start*He,wt=(Ye.start+Ye.count)*He;fe!==null&&(ot=Math.max(ot,fe.start*He),wt=Math.min(wt,(fe.start+fe.count)*He)),Ee!==null?(ot=Math.max(ot,0),wt=Math.min(wt,Ee.count)):ke!=null&&(ot=Math.max(ot,0),wt=Math.min(wt,ke.count));let zt=wt-ot;if(zt<0||zt===1/0)return;Te.setup(q,ee,Ce,J,Ee);let Nt,Et=Ae;if(Ee!==null&&(Nt=L.get(Ee),Et=Xe,Et.setIndex(Nt)),q.isMesh)ee.wireframe===!0?(he.setLineWidth(ee.wireframeLinewidth*ce()),Et.setMode(P.LINES)):Et.setMode(P.TRIANGLES);else if(q.isLine){let ze=ee.linewidth;ze===void 0&&(ze=1),he.setLineWidth(ze*ce()),q.isLineSegments?Et.setMode(P.LINES):q.isLineLoop?Et.setMode(P.LINE_LOOP):Et.setMode(P.LINE_STRIP)}else q.isPoints?Et.setMode(P.POINTS):q.isSprite&&Et.setMode(P.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))Et.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ze=q._multiDrawStarts,Ft=q._multiDrawCounts,ft=q._multiDrawCount,Cn=Ee?L.get(Ee).bytesPerElement:1,_r=me.get(ee).currentProgram.getUniforms();for(let In=0;In<ft;In++)_r.setValue(P,"_gl_DrawID",In),Et.render(ze[In]/Cn,Ft[In])}else if(q.isInstancedMesh)Et.renderInstances(ot,zt,q.count);else if(J.isInstancedBufferGeometry){let ze=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ft=Math.min(J.instanceCount,ze);Et.renderInstances(ot,zt,Ft)}else Et.render(ot,zt)};function Lt(C,X,J){C.transparent===!0&&C.side===Vt&&C.forceSinglePass===!1?(C.side=Wt,C.needsUpdate=!0,za(C,X,J),C.side=Sn,C.needsUpdate=!0,za(C,X,J),C.side=Vt):za(C,X,J)}this.compile=function(C,X,J=null){J===null&&(J=C),f=De.get(J),f.init(X),v.push(f),J.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),C!==J&&C.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights();let ee=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let fe=q.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){let Ce=fe[we];Lt(Ce,J,q),ee.add(Ce)}else Lt(fe,J,q),ee.add(fe)}),f=v.pop(),ee},this.compileAsync=function(C,X,J=null){let ee=this.compile(C,X,J);return new Promise(q=>{function fe(){if(ee.forEach(function(we){me.get(we).currentProgram.isReady()&&ee.delete(we)}),ee.size===0){q(C);return}setTimeout(fe,10)}_e.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let yt=null;function Ui(C){yt&&yt(C)}function di(){Ds.stop()}function sf(){Ds.start()}let Ds=new fm;Ds.setAnimationLoop(Ui),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(C){yt=C,xe.setAnimationLoop(C),C===null?Ds.stop():Ds.start()},xe.addEventListener("sessionstart",di),xe.addEventListener("sessionend",sf),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(X),X=xe.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,X,T),f=De.get(C,v.length),f.init(X),v.push(f),F.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),k.setFromProjectionMatrix(F,ni,X.reversedDepth),I=this.localClippingEnabled,R=ye.init(this.clippingPlanes,I),m=te.get(C,y.length),m.init(),y.push(m),xe.enabled===!0&&xe.isPresenting===!0){let fe=M.xr.getDepthSensingMesh();fe!==null&&mu(fe,X,-1/0,M.sortObjects)}mu(C,X,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(O,K),j=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,j&&Le.addToRenderList(m,C),this.info.render.frame++,R===!0&&ye.beginShadows();let J=f.state.shadowsArray;Ie.render(J,C,X),R===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,q=m.transmissive;if(f.setupLights(),X.isArrayCamera){let fe=X.cameras;if(q.length>0)for(let we=0,Ce=fe.length;we<Ce;we++){let Ee=fe[we];of(ee,q,C,Ee)}j&&Le.render(C);for(let we=0,Ce=fe.length;we<Ce;we++){let Ee=fe[we];rf(m,C,Ee,Ee.viewport)}}else q.length>0&&of(ee,q,C,X),j&&Le.render(C),rf(m,C,X);T!==null&&E===0&&(Oe.updateMultisampleRenderTarget(T),Oe.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(M,C,X),Te.resetDefaultState(),_=-1,S=null,v.pop(),v.length>0?(f=v[v.length-1],R===!0&&ye.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function mu(C,X,J,ee){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||k.intersectsSprite(C)){ee&&Q.setFromMatrixPosition(C.matrixWorld).applyMatrix4(F);let we=Z.update(C),Ce=C.material;Ce.visible&&m.push(C,we,Ce,J,Q.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||k.intersectsObject(C))){let we=Z.update(C),Ce=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Q.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Q.copy(we.boundingSphere.center)),Q.applyMatrix4(C.matrixWorld).applyMatrix4(F)),Array.isArray(Ce)){let Ee=we.groups;for(let He=0,Ye=Ee.length;He<Ye;He++){let ke=Ee[He],ot=Ce[ke.materialIndex];ot&&ot.visible&&m.push(C,we,ot,J,Q.z,ke)}}else Ce.visible&&m.push(C,we,Ce,J,Q.z,null)}}let fe=C.children;for(let we=0,Ce=fe.length;we<Ce;we++)mu(fe[we],X,J,ee)}function rf(C,X,J,ee){let q=C.opaque,fe=C.transmissive,we=C.transparent;f.setupLightsView(J),R===!0&&ye.setGlobalState(M.clippingPlanes,J),ee&&he.viewport(U.copy(ee)),q.length>0&&ka(q,X,J),fe.length>0&&ka(fe,X,J),we.length>0&&ka(we,X,J),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function of(C,X,J,ee){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ee.id]===void 0&&(f.state.transmissionRenderTarget[ee.id]=new zn(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?Jr:ri,minFilter:vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let fe=f.state.transmissionRenderTarget[ee.id],we=ee.viewport||U;fe.setSize(we.z*M.transmissionResolutionScale,we.w*M.transmissionResolutionScale);let Ce=M.getRenderTarget(),Ee=M.getActiveCubeFace(),He=M.getActiveMipmapLevel();M.setRenderTarget(fe),M.getClearColor(z),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),j&&Le.render(J);let Ye=M.toneMapping;M.toneMapping=Ji;let ke=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),f.setupLightsView(ee),R===!0&&ye.setGlobalState(M.clippingPlanes,ee),ka(C,J,ee),Oe.updateMultisampleRenderTarget(fe),Oe.updateRenderTargetMipmap(fe),_e.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let wt=0,zt=X.length;wt<zt;wt++){let Nt=X[wt],Et=Nt.object,ze=Nt.geometry,Ft=Nt.material,ft=Nt.group;if(Ft.side===Vt&&Et.layers.test(ee.layers)){let Cn=Ft.side;Ft.side=Wt,Ft.needsUpdate=!0,af(Et,J,ee,ze,Ft,ft),Ft.side=Cn,Ft.needsUpdate=!0,ot=!0}}ot===!0&&(Oe.updateMultisampleRenderTarget(fe),Oe.updateRenderTargetMipmap(fe))}M.setRenderTarget(Ce,Ee,He),M.setClearColor(z,G),ke!==void 0&&(ee.viewport=ke),M.toneMapping=Ye}function ka(C,X,J){let ee=X.isScene===!0?X.overrideMaterial:null;for(let q=0,fe=C.length;q<fe;q++){let we=C[q],Ce=we.object,Ee=we.geometry,He=we.group,Ye=we.material;Ye.allowOverride===!0&&ee!==null&&(Ye=ee),Ce.layers.test(J.layers)&&af(Ce,X,J,Ee,Ye,He)}}function af(C,X,J,ee,q,fe){C.onBeforeRender(M,X,J,ee,q,fe),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(M,X,J,ee,C,fe),q.transparent===!0&&q.side===Vt&&q.forceSinglePass===!1?(q.side=Wt,q.needsUpdate=!0,M.renderBufferDirect(J,X,ee,q,C,fe),q.side=Sn,q.needsUpdate=!0,M.renderBufferDirect(J,X,ee,q,C,fe),q.side=Vt):M.renderBufferDirect(J,X,ee,q,C,fe),C.onAfterRender(M,X,J,ee,q,fe)}function za(C,X,J){X.isScene!==!0&&(X=ne);let ee=me.get(C),q=f.state.lights,fe=f.state.shadowsArray,we=q.state.version,Ce=ie.getParameters(C,q.state,fe,X,J),Ee=ie.getProgramCacheKey(Ce),He=ee.programs;ee.environment=C.isMeshStandardMaterial?X.environment:null,ee.fog=X.fog,ee.envMap=(C.isMeshStandardMaterial?Qe:it).get(C.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",oe),He=new Map,ee.programs=He);let Ye=He.get(Ee);if(Ye!==void 0){if(ee.currentProgram===Ye&&ee.lightsStateVersion===we)return cf(C,Ce),Ye}else Ce.uniforms=ie.getUniforms(C),C.onBeforeCompile(Ce,M),Ye=ie.acquireProgram(Ce,Ee),He.set(Ee,Ye),ee.uniforms=Ce.uniforms;let ke=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ke.clippingPlanes=ye.uniform),cf(C,Ce),ee.needsLights=i0(C),ee.lightsStateVersion=we,ee.needsLights&&(ke.ambientLightColor.value=q.state.ambient,ke.lightProbe.value=q.state.probe,ke.directionalLights.value=q.state.directional,ke.directionalLightShadows.value=q.state.directionalShadow,ke.spotLights.value=q.state.spot,ke.spotLightShadows.value=q.state.spotShadow,ke.rectAreaLights.value=q.state.rectArea,ke.ltc_1.value=q.state.rectAreaLTC1,ke.ltc_2.value=q.state.rectAreaLTC2,ke.pointLights.value=q.state.point,ke.pointLightShadows.value=q.state.pointShadow,ke.hemisphereLights.value=q.state.hemi,ke.directionalShadowMap.value=q.state.directionalShadowMap,ke.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ke.spotShadowMap.value=q.state.spotShadowMap,ke.spotLightMatrix.value=q.state.spotLightMatrix,ke.spotLightMap.value=q.state.spotLightMap,ke.pointShadowMap.value=q.state.pointShadowMap,ke.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=Ye,ee.uniformsList=null,Ye}function lf(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=ro.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function cf(C,X){let J=me.get(C);J.outputColorSpace=X.outputColorSpace,J.batching=X.batching,J.batchingColor=X.batchingColor,J.instancing=X.instancing,J.instancingColor=X.instancingColor,J.instancingMorph=X.instancingMorph,J.skinning=X.skinning,J.morphTargets=X.morphTargets,J.morphNormals=X.morphNormals,J.morphColors=X.morphColors,J.morphTargetsCount=X.morphTargetsCount,J.numClippingPlanes=X.numClippingPlanes,J.numIntersection=X.numClipIntersection,J.vertexAlphas=X.vertexAlphas,J.vertexTangents=X.vertexTangents,J.toneMapping=X.toneMapping}function t0(C,X,J,ee,q){X.isScene!==!0&&(X=ne),Oe.resetTextureUnits();let fe=X.fog,we=ee.isMeshStandardMaterial?X.environment:null,Ce=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:sn,Ee=(ee.isMeshStandardMaterial?Qe:it).get(ee.envMap||we),He=ee.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ye=!!J.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ke=!!J.morphAttributes.position,ot=!!J.morphAttributes.normal,wt=!!J.morphAttributes.color,zt=Ji;ee.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(zt=M.toneMapping);let Nt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Et=Nt!==void 0?Nt.length:0,ze=me.get(ee),Ft=f.state.lights;if(R===!0&&(I===!0||C!==S)){let xn=C===S&&ee.id===_;ye.setState(ee,C,xn)}let ft=!1;ee.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Ft.state.version||ze.outputColorSpace!==Ce||q.isBatchedMesh&&ze.batching===!1||!q.isBatchedMesh&&ze.batching===!0||q.isBatchedMesh&&ze.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ze.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ze.instancing===!1||!q.isInstancedMesh&&ze.instancing===!0||q.isSkinnedMesh&&ze.skinning===!1||!q.isSkinnedMesh&&ze.skinning===!0||q.isInstancedMesh&&ze.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ze.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ze.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ze.instancingMorph===!1&&q.morphTexture!==null||ze.envMap!==Ee||ee.fog===!0&&ze.fog!==fe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ye.numPlanes||ze.numIntersection!==ye.numIntersection)||ze.vertexAlphas!==He||ze.vertexTangents!==Ye||ze.morphTargets!==ke||ze.morphNormals!==ot||ze.morphColors!==wt||ze.toneMapping!==zt||ze.morphTargetsCount!==Et)&&(ft=!0):(ft=!0,ze.__version=ee.version);let Cn=ze.currentProgram;ft===!0&&(Cn=za(ee,X,q));let _r=!1,In=!1,Ro=!1,Ot=Cn.getUniforms(),Fn=ze.uniforms;if(he.useProgram(Cn.program)&&(_r=!0,In=!0,Ro=!0),ee.id!==_&&(_=ee.id,In=!0),_r||S!==C){he.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ot.setValue(P,"projectionMatrix",C.projectionMatrix),Ot.setValue(P,"viewMatrix",C.matrixWorldInverse);let Mn=Ot.map.cameraPosition;Mn!==void 0&&Mn.setValue(P,Y.setFromMatrixPosition(C.matrixWorld)),re.logarithmicDepthBuffer&&Ot.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ot.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,In=!0,Ro=!0)}if(q.isSkinnedMesh){Ot.setOptional(P,q,"bindMatrix"),Ot.setOptional(P,q,"bindMatrixInverse");let xn=q.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Ot.setValue(P,"boneTexture",xn.boneTexture,Oe))}q.isBatchedMesh&&(Ot.setOptional(P,q,"batchingTexture"),Ot.setValue(P,"batchingTexture",q._matricesTexture,Oe),Ot.setOptional(P,q,"batchingIdTexture"),Ot.setValue(P,"batchingIdTexture",q._indirectTexture,Oe),Ot.setOptional(P,q,"batchingColorTexture"),q._colorsTexture!==null&&Ot.setValue(P,"batchingColorTexture",q._colorsTexture,Oe));let On=J.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&ge.update(q,J,Cn),(In||ze.receiveShadow!==q.receiveShadow)&&(ze.receiveShadow=q.receiveShadow,Ot.setValue(P,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Fn.envMap.value=Ee,Fn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&X.environment!==null&&(Fn.envMapIntensity.value=X.environmentIntensity),In&&(Ot.setValue(P,"toneMappingExposure",M.toneMappingExposure),ze.needsLights&&n0(Fn,Ro),fe&&ee.fog===!0&&le.refreshFogUniforms(Fn,fe),le.refreshMaterialUniforms(Fn,ee,W,$,f.state.transmissionRenderTarget[C.id]),ro.upload(P,lf(ze),Fn,Oe)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ro.upload(P,lf(ze),Fn,Oe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ot.setValue(P,"center",q.center),Ot.setValue(P,"modelViewMatrix",q.modelViewMatrix),Ot.setValue(P,"normalMatrix",q.normalMatrix),Ot.setValue(P,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let xn=ee.uniformsGroups;for(let Mn=0,gu=xn.length;Mn<gu;Mn++){let Us=xn[Mn];tt.update(Us,Cn),tt.bind(Us,Cn)}}return Cn}function n0(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function i0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,X,J){let ee=me.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),me.get(C.texture).__webglTexture=X,me.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:J,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let J=me.get(C);J.__webglFramebuffer=X,J.__useDefaultFramebuffer=X===void 0};let s0=P.createFramebuffer();this.setRenderTarget=function(C,X=0,J=0){T=C,A=X,E=J;let ee=!0,q=null,fe=!1,we=!1;if(C){let Ee=me.get(C);if(Ee.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(P.FRAMEBUFFER,null),ee=!1;else if(Ee.__webglFramebuffer===void 0)Oe.setupRenderTarget(C);else if(Ee.__hasExternalTextures)Oe.rebindTextures(C,me.get(C.texture).__webglTexture,me.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ke=C.depthTexture;if(Ee.__boundDepthTexture!==ke){if(ke!==null&&me.has(ke)&&(C.width!==ke.image.width||C.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(C)}}let He=C.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(we=!0);let Ye=me.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[X])?q=Ye[X][J]:q=Ye[X],fe=!0):C.samples>0&&Oe.useMultisampledRTT(C)===!1?q=me.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?q=Ye[J]:q=Ye,U.copy(C.viewport),N.copy(C.scissor),B=C.scissorTest}else U.copy(se).multiplyScalar(W).floor(),N.copy(ae).multiplyScalar(W).floor(),B=ue;if(J!==0&&(q=s0),he.bindFramebuffer(P.FRAMEBUFFER,q)&&ee&&he.drawBuffers(C,q),he.viewport(U),he.scissor(N),he.setScissorTest(B),fe){let Ee=me.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ee.__webglTexture,J)}else if(we){let Ee=X;for(let He=0;He<C.textures.length;He++){let Ye=me.get(C.textures[He]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+He,Ye.__webglTexture,J,Ee)}}else if(C!==null&&J!==0){let Ee=me.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ee.__webglTexture,J)}_=-1},this.readRenderTargetPixels=function(C,X,J,ee,q,fe,we,Ce=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(Ee=Ee[we]),Ee){he.bindFramebuffer(P.FRAMEBUFFER,Ee);try{let He=C.textures[Ce],Ye=He.format,ke=He.type;if(!re.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-ee&&J>=0&&J<=C.height-q&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ce),P.readPixels(X,J,ee,q,Ne.convert(Ye),Ne.convert(ke),fe))}finally{let He=T!==null?me.get(T).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(C,X,J,ee,q,fe,we,Ce=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&we!==void 0&&(Ee=Ee[we]),Ee)if(X>=0&&X<=C.width-ee&&J>=0&&J<=C.height-q){he.bindFramebuffer(P.FRAMEBUFFER,Ee);let He=C.textures[Ce],Ye=He.format,ke=He.type;if(!re.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ot),P.bufferData(P.PIXEL_PACK_BUFFER,fe.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ce),P.readPixels(X,J,ee,q,Ne.convert(Ye),Ne.convert(ke),0);let wt=T!==null?me.get(T).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,wt);let zt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Bp(P,zt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ot),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,fe),P.deleteBuffer(ot),P.deleteSync(zt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,J=0){let ee=Math.pow(2,-J),q=Math.floor(C.image.width*ee),fe=Math.floor(C.image.height*ee),we=X!==null?X.x:0,Ce=X!==null?X.y:0;Oe.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,J,0,0,we,Ce,q,fe),he.unbindTexture()};let r0=P.createFramebuffer(),o0=P.createFramebuffer();this.copyTextureToTexture=function(C,X,J=null,ee=null,q=0,fe=null){fe===null&&(q!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=q,q=0):fe=0);let we,Ce,Ee,He,Ye,ke,ot,wt,zt,Nt=C.isCompressedTexture?C.mipmaps[fe]:C.image;if(J!==null)we=J.max.x-J.min.x,Ce=J.max.y-J.min.y,Ee=J.isBox3?J.max.z-J.min.z:1,He=J.min.x,Ye=J.min.y,ke=J.isBox3?J.min.z:0;else{let On=Math.pow(2,-q);we=Math.floor(Nt.width*On),Ce=Math.floor(Nt.height*On),C.isDataArrayTexture?Ee=Nt.depth:C.isData3DTexture?Ee=Math.floor(Nt.depth*On):Ee=1,He=0,Ye=0,ke=0}ee!==null?(ot=ee.x,wt=ee.y,zt=ee.z):(ot=0,wt=0,zt=0);let Et=Ne.convert(X.format),ze=Ne.convert(X.type),Ft;X.isData3DTexture?(Oe.setTexture3D(X,0),Ft=P.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Oe.setTexture2DArray(X,0),Ft=P.TEXTURE_2D_ARRAY):(Oe.setTexture2D(X,0),Ft=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,X.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,X.unpackAlignment);let ft=P.getParameter(P.UNPACK_ROW_LENGTH),Cn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),_r=P.getParameter(P.UNPACK_SKIP_PIXELS),In=P.getParameter(P.UNPACK_SKIP_ROWS),Ro=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Nt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Nt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,He),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ye),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ke);let Ot=C.isDataArrayTexture||C.isData3DTexture,Fn=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let On=me.get(C),xn=me.get(X),Mn=me.get(On.__renderTarget),gu=me.get(xn.__renderTarget);he.bindFramebuffer(P.READ_FRAMEBUFFER,Mn.__webglFramebuffer),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,gu.__webglFramebuffer);for(let Us=0;Us<Ee;Us++)Ot&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.get(C).__webglTexture,q,ke+Us),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.get(X).__webglTexture,fe,zt+Us)),P.blitFramebuffer(He,Ye,we,Ce,ot,wt,we,Ce,P.DEPTH_BUFFER_BIT,P.NEAREST);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||me.has(C)){let On=me.get(C),xn=me.get(X);he.bindFramebuffer(P.READ_FRAMEBUFFER,r0),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,o0);for(let Mn=0;Mn<Ee;Mn++)Ot?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,On.__webglTexture,q,ke+Mn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,On.__webglTexture,q),Fn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xn.__webglTexture,fe,zt+Mn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,xn.__webglTexture,fe),q!==0?P.blitFramebuffer(He,Ye,we,Ce,ot,wt,we,Ce,P.COLOR_BUFFER_BIT,P.NEAREST):Fn?P.copyTexSubImage3D(Ft,fe,ot,wt,zt+Mn,He,Ye,we,Ce):P.copyTexSubImage2D(Ft,fe,ot,wt,He,Ye,we,Ce);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Fn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Ft,fe,ot,wt,zt,we,Ce,Ee,Et,ze,Nt.data):X.isCompressedArrayTexture?P.compressedTexSubImage3D(Ft,fe,ot,wt,zt,we,Ce,Ee,Et,Nt.data):P.texSubImage3D(Ft,fe,ot,wt,zt,we,Ce,Ee,Et,ze,Nt):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,fe,ot,wt,we,Ce,Et,ze,Nt.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,fe,ot,wt,Nt.width,Nt.height,Et,Nt.data):P.texSubImage2D(P.TEXTURE_2D,fe,ot,wt,we,Ce,Et,ze,Nt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ft),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Cn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,_r),P.pixelStorei(P.UNPACK_SKIP_ROWS,In),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ro),fe===0&&X.generateMipmaps&&P.generateMipmap(Ft),he.unbindTexture()},this.initRenderTarget=function(C){me.get(C).__webglFramebuffer===void 0&&Oe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Oe.setTextureCube(C,0):C.isData3DTexture?Oe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Oe.setTexture2DArray(C,0):Oe.setTexture2D(C,0),he.unbindTexture()},this.resetState=function(){A=0,E=0,T=null,he.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function _m(i){let e=new Float32Array(16641),t=i.geometry.attributes.position;for(let n=0;n<t.count;n++)e[Math.round(t.getX(n)/4)+64+129*(64+Math.round(t.getZ(n)/4))]=t.getY(n);return function(s,r){let o=We.clamp(s/4+64,0,127.999),a=We.clamp(r/4+64,0,127.999),l=Math.floor(o)+Math.floor(a)*129,c=o%1,u=a%1;return c+u<=1?e[l]*(1-c-u)+c*e[l+1]+u*e[l+129]:e[l+130]*(c+u-1)+(1-c)*e[l+129]+(1-u)*e[l+1]}}function ym(i,e){let t=[];for(let n=0;n<36;n++){let s=2*Math.PI*(n+.5)/36,r=226*Math.sin(s),o=226*Math.cos(s),a=Math.PI+s,l=Math.cos(a),c=-Math.sin(a),u=1/0;for(let d=-6;d<=6;d++)u=Math.min(u,e(r+l*d,o+c*d));let h=u+2.03;t.push([r,h,o,a]),i.push([r,h,o,12.4,3.32,.24,a]);for(let d of[-4.4,4.4])i.push([r+d*l,h-1.7,o+d*c,.23,6.6,.23,a])}return t}function Ss(i){let e=i.map(([s,r,o,a,l,c,u=0])=>{let h=new D(s,r,o),d=new D(a,l,c),p=new rn().setFromCenterAndSize(new D,d),g=new Be().makeRotationY(u).setPosition(h).invert();return{center:h,box:p,inverse:g,radius:d.length()*.5}}),t=new Tn,n=new D;return(s,r)=>{for(let o of e)if(!(s.origin.distanceToSquared(o.center)>(r+o.radius)**2)&&(t.copy(s).applyMatrix4(o.inverse),t.intersectBox(o.box,n)&&t.origin.distanceToSquared(n)<=r*r))return!0;return!1}}var Nc=()=>new D,OM=We.clamp;function ma(i,e,t){let n=t*t-e.lengthSq(),s=i.dot(e);return n<=0?0:(s+Math.sqrt(s*s+n*i.lengthSq()))/n}function vm(i,e,t){let n=Ss(i),s=new Tn,r=Nc(),o=Nc(),a=Nc(),l=null,c=0,u=0,h=!1;function d(g){l=null,c=u=0,h=!1,g&&t(g)}let p={reset:d,request(){h=!0},get target(){return l},point:Nc(),angle:0,aligned:!1,distance:0,update(g,x,m,f,y){if(!l&&!h)return x;let v=N=>(d(N),x);if(!g.group.visible||g.dead>0)return v();if(l&&h)return v("DIRE\xC7\xC3O MANUAL");if(Math.abs(x)>.24||f||m<-.15||g.dodgeRequest||g.dodgeTicks)return v(l?"DIRE\xC7\xC3O MANUAL":"CENTRALIZE A DIRE\xC7\xC3O");if(g.speed<(l?1:2.5))return v("ACELERE PARA SEGUIR");let M=g.enemy;if(!M||!M.group.visible||M.dead>0||l&&l!==M)return v("SEM RIVAL");r.subVectors(M.p,g.p);let w=r.length(),A=g.dir.dot(r)/w;if(!l&&(w<6||w>135||A<.5))return v("MIRE \xC0 FRENTE \u2022 AT\xC9 135 M");if(w>165||A<=0||w<4.5)return v("ALVO PERDIDO");if(!e(g,M))return v("ALVO ENCOBERTO");a.set(g.dir.x,0,g.dir.z).normalize();let E=5+Math.max(0,g.speed)*.79;if(o.copy(g.p).addScaledVector(a,E).length()>234)return v("MANUAL \u2022 DOMO");s.direction.copy(a);let T=g.k===1?1.6:1.1;for(let N of[-T,0,T])if(s.origin.copy(g.p),s.origin.x+=N*a.z,s.origin.z-=N*a.x,n(s,E))return v("MANUAL \u2022 OBST\xC1CULO");l||t("PERSEGUI\xC7\xC3O ATIVA"),l=M,h=!1,c+=y,p.distance=w;let _=ma(r,M.vel,108+g.speed);p.point.copy(M.p).addScaledVector(M.vel,Math.min(1.2,_)),o.subVectors(p.point,g.p),p.aligned=A>.925&&_<1.2,p.angle=Math.atan2(a.x*o.z-a.z*o.x,a.dot(o));let S=.88*Math.min(1,c/.32),U=OM(p.angle*2.25,-S,S);return u=We.damp(u,U,12,y),u}};return p}function Mm(i){let e=new ct;i.add(e);function t(r,o=1){let a=document.createElement("canvas");a.width=a.height=256;let l=a.getContext("2d");for(let[h,d]of[[16,"#051625"],[8,"#fff"]])l.strokeStyle=d,l.lineWidth=h*o,l.beginPath(),r(l),l.stroke();let c=new Ct(a),u=new Wi(new gi({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}));return e.add(u),u}let n=t(r=>{for(let o of[-1,1])for(let a of[-1,1])r.moveTo(128+o*58,128+a*97),r.lineTo(128+o*110,128+a*97),r.lineTo(128+o*110,128+a*53)}),s=t(r=>{r.moveTo(128,22),r.lineTo(234,128),r.lineTo(128,234),r.lineTo(22,128),r.closePath()},3.5);return(r,o)=>{if(e.visible=!!(o&&r.target),!e.visible)return;let a=Math.max(5.8,r.distance*.133);n.position.copy(r.target.p),n.position.y+=.43,n.scale.set(a,a*.79,1),s.scale.setScalar(a*.28),s.position.copy(r.point),s.position.y+=.36,s.material.depthTest=!1,s.renderOrder=18,n.material.color.set(r.aligned?5898204:16760359),s.material.color.copy(n.material.color)}}function Sm(){let i=new D,e=!1,t;return{target:null,point:new D,distance:0,aligned:!0,aiming:!1,reset(){this.target=null,this.aiming=e=!1,t=void 0},read(n,s,r){if(n<.1){this.target=null,this.aiming=e=!1;return}n>=.18&&(this.aiming=!0),this.aiming&&(this.track(s,r),n>=.8&&!e&&(e=!0,t=this.target))},track(n,s){this.target=null;let r=n.enemy;if(!n.ammo||n.kind==="Mine"||!r?.group.visible||r.dead>0||n.dead>0)return;let o=i.subVectors(r.p,n.p).length();if(o<3||o>135||i.dot(n.dir)<o*(n.kind==="Missile"?.45:.925)||!s(n,r))return;this.target=r,this.distance=o;let a=(n.kind==="Missile"?54:139)+Math.max(0,n.speed);this.point.copy(r.p).addScaledVector(r.vel,Math.min(o/a,ma(i,r.vel,a)))},consume(){let n=t;return t=void 0,n}}}function bm(i){let e=new Map,t=new Map,n=i.clone();return Tm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Tm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Tm(i.children[n],e.children[n],t)}var Vh=new Map;function ao(i){if(Vh.has(i))return Vh.get(i);let e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(n.length),r=37491,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296-.5,a=d=>Math.sin(Math.PI*d);for(let d=0;d<e;d++){let p=o();for(let g=0;g<e;g++){let x=d*e+g,m=o(),f=0,y=.83;if(i==="weave"){let v=((g>>4)+(d>>4))%4<2,M=v?g:d,w=v?d:g,A=a((M%16+.5)/16),E=a(M/2),T=A*a((w%16+.5)/16);f=.85*A+.09*E,y=.39+.29*A+.19*T+.08*E+(v?.14:0)+.06*m}else if(i==="tread"){let v=(g+d)%64-32,M=(g-d+288)%64-32;f=Math.max(0,1-Math.hypot(v/23,M/7))*3+.12*m,y=.54+.13*f+.24*m}else if(i==="hide")f=.21*m+.12*Math.sin((g+3*a(d/8))*Math.PI/4)*a(d/4),y=.75+.35*m+.3*f;else if(i==="skin"){let v=Math.min(g,d),M=g===6&&d%32===6||d===6&&g%32===6;f=v===0?-1.15:M?-.6:.045*m,y=v===0?.51:M?.29:.91+.065*m+.028*p}else f=.13*p+.06*m,y=.81+.23*p+.15*m+.045*a(d/32);t[x]=f,n.fill(Math.round(255*We.clamp(y,0,1)),4*x,4*x+3),n[4*x+3]=255}}let l=(d,p)=>t[(p&255)*e+(d&255)],c=new D;for(let d=0;d<e;d++)for(let p=0;p<e;p++){c.set(l(p-1,d)-l(p+1,d),l(p,d-1)-l(p,d+1),1).normalize();let g=(d*e+p)*4;s.set([128+126*c.x,128+126*c.y,128+126*c.z,255],g)}function u(d){let p=new Vn(d,e,e);return p.wrapS=p.wrapT=hn,p.anisotropy=4,p.generateMipmaps=!0,p.minFilter=vn,p.magFilter=bt,p.needsUpdate=!0,p}let h={map:u(n),normalMap:u(s)};return Vh.set(i,h),h}var wm=new D(0,0,1),ar=Math.PI/180,Am=new D(0,0,-1),Em=new D,Rm=new D,Cm=new vt;function Im(i,e,t=e){return Em.copy(Am).applyQuaternion(e),Rm.copy(Am).applyQuaternion(t),Cm.setFromUnitVectors(Em,Rm),i.copy(e).premultiply(Cm)}function Pm(i,e,t){let n=bm(i),s=n.getObjectByName("Jacket"),r=s.position.clone();s.removeFromParent(),s.position.set(0,0,0),t.add(s),e.add(n);for(let d of[n,s])d.traverse(p=>{if(!p.isMesh)return;p.frustumCulled=!1,p.receiveShadow=p.castShadow=!0;let g=p.material;if(g.normalMap)return;let x={FlightHide:"hide",GripRubber:"hide",Webbing:"weave",Nomex:"weave",Knuckle:"brushed",Latch:"brushed"}[g.name];if(x){if(Object.assign(g,ao(x)),x==="weave"){let m=g.name==="Nomex"?6:2;for(let f of["map","normalMap"])g[f]=g[f].clone(),g[f].repeat.set(m,m*.36)}g.normalScale.setScalar(x==="weave"?.48:x==="hide"?.68:.27),g.roughnessMap=g.map,g.envMapIntensity=.74}});let o=Array.from({length:4},(d,p)=>[0,1,2].map(g=>n.getObjectByName("Digit"+p+"_"+g))),a=[0,1,2].map(d=>n.getObjectByName("Thumb"+d)),l=[0,0,0,0,0],c=new D,u=new D,h=n.getObjectByName("Gauntlet").children.find(d=>d.material.name==="Rescue");return h.material=h.material.clone(),function(p,g,x,m,f,y,v,M){e.scale.x=p;let w=1-Math.exp(-M*27);for(let E=0;E<4;E++){let T=E===0?f?y?.88+.12*g:.78+.22*g:.035+.965*g:f?1:.18+E*.055+(.82-E*.055)*x;l[E]+=(T-l[E])*w;let _=o[E],S=l[E];_[0].rotation.set((1.4-E)*.045*(1-S),0,ar*S*(E===0?31:39)),_[1].rotation.z=ar*S*(E===0?44:48),_[2].rotation.z=ar*S*(E===3?40:44)}l[4]+=((f?y?.55+.25*m:.88+.12*m:m*.66+x*.34)-l[4])*w,a[0].rotation.z=ar*(-38+38*l[4]),a[0].rotation.x=ar*(f?-16:-42)*(1-l[4]),a[1].rotation.x=ar*(-9+8*l[4]),a[2].rotation.z=ar*(-17+14*l[4]),h.material.emissive.setHex(f?21560:v?7421960:0),t.position.copy(r),t.position.x*=p,t.position.applyQuaternion(e.quaternion).add(e.position),u.set(p*.302,-.405,-.064),c.subVectors(u,t.position);let A=c.length();A<.015&&c.copy(wm),t.quaternion.setFromUnitVectors(wm,c.normalize()),t.scale.set(p,1,Math.max(.2,Math.min(2.7,A/.268)))}}var BM=new D(0,1,0),Lm=new D(-1.45,2,6.55),Gh=new D(0,.04,0);function Dm(){let i=Lm.clone(),e=new D,t=new D,n=0,s=null,r=0,o=!1;function a(){i.copy(Lm),n=0,s=null,o=!1}function l(h,d,p,g,x,m){!o&&Math.abs(g)>.72&&(n-=Math.sign(g)*Math.PI/6,o=!0),Math.abs(g)<.36&&(o=!1),e.copy(x).setY(0),e.lengthSq()<.001&&e.set(-Math.sin(n),0,-Math.cos(n)),e.normalize(),t.crossVectors(e,BM);let f=Math.min(.055,m)*2.5/Math.max(1,Math.hypot(h,d));i.addScaledVector(e,-d*f).addScaledVector(t,h*f),i.x=We.clamp(i.x,-8,8),i.z=We.clamp(i.z,-5,10),i.y=We.clamp(i.y-p*f*.7,.35,5)}function c(h){(h===void 0||s===h)&&(s=null)}function u(h,d,p,g){d||c(h);let x=g.direction,m=g.origin,f=x.y<-.015?(Gh.y-m.y)/x.y:-1,y=m.x+f*x.x-Gh.x,v=m.z+f*x.z-Gh.z,M=Math.hypot(y,v),w=f>0&&f<40&&M<3.94,A=Math.atan2(y,v);p&&d&&w&&s===null&&(s=h,r=A);let E=0;return s===h&&f>0&&M>.18&&(E=Math.atan2(Math.sin(A-r),Math.cos(A-r)),Math.abs(E)>.75&&(E=0),r=A),{over:w,delta:E,holding:s===h,distance:f}}return{position:i,reset:a,move:l,drag:u,release:c,get yaw(){return n}}}var oi=i=>document.getElementById(i);function Um(i,e,t){let n=new ct,s=new Dt(70,1,.04,70),r=Dm(),o=new D,a=new D(0,1,0),l=new vt,c=new dn,u=new D,h=new Dn,d=new ct;d.add(n),n.add(s);let p=document.createElement("canvas");p.width=960,p.height=1440;let g=p.getContext("2d"),x=new Ct(p);x.colorSpace=st,x.anisotropy=4;let m=new Fe(new xt(1.32,1.98),new qe({map:x,toneMapped:!1}));m.position.set(-2.95,1.93,4.18),m.rotation.y=.565,d.add(m);let f=["left","right"].map(()=>{let N=new Fe(new Hn(.002,.002,1,6),new qe({color:8515071,toneMapped:!1})),B=new Fe(new Wn(.014),new qe({color:16764722,toneMapped:!1}));return d.add(N,B),{line:N,dot:B}}),y=!0,v=0,M="",w={},A=!1,E=!0,T=[];function _(N){let B=oi("menu").style.getPropertyValue("--tone"),z="#bdd6e6",G="#ffcc41";g.setTransform(1.5,0,0,1.5,0,0),T.length=0;function H(K,se,ae,ue,k){g.fillStyle=k,g.fillRect(K,se,ae,ue)}function $(K,se,ae,ue,k="white",R="Bar",I=576){g.font=(R==="Bar"?"bold ":"")+ue+"px "+R,g.fillStyle=k,g.fillText(K,se,ae,I)}function W(K,se,ae,ue,k,R,I=!1){let F=N===T.length;T.push({x:K,y:se,w:ae,h:ue,fn:R}),H(K,se,ae,ue,F?"white":I?G:"#1c354c"),$(k,K+15,se+ue*.68,I?34:26,F||I?"#091827":"white",I?"Race":"Bar",ae-30)}H(0,0,640,960,"#091522"),H(0,0,8,960,B),$("CROWN CRASH   /   GARAGEM",32,46,26,G,"Race"),$(oi("category").textContent.toUpperCase(),32,90,23,B),$(oi("name").textContent,32,169,76,"white","Race",380),W(436,103,78,70,"  \u2039",()=>t.change(-1)),W(525,103,78,70,"  \u203A",()=>t.change(1)),$(oi("stat").textContent,32,208,23,z);let O=263;for(let K of document.querySelectorAll(".metric"))$(K.querySelector("span").textContent,32,O,26),$(K.querySelector("strong").textContent,457,O,26,B,"Bar",150),H(32,O+12,571,7,"#324657"),H(32,O+12,5.71*parseFloat(K.querySelector("i").style.width),7,B),O+=55;$("ESPECIAL     "+oi("skill").textContent,32,553,26,G),$(oi("hint").textContent,32,586,23,z),W(32,611,296,61,"Arma   /   "+oi("payload").textContent,t.weapon),W(340,611,264,61,oi("bot").textContent,t.mode),W(32,688,296,76,"Explorar garagem",()=>{A=!0}),W(340,688,264,76,"PILOTAR    \u203A\u203A",t.play,!0),$("Gatilho na base para girar o carro",32,816,25,B),$("Explorar   /   Esquerdo move \xB7 Direito vira e eleva",32,862,23,z),$("B ou Y volta ao painel",32,904,23,z),x.needsUpdate=!0}function S(N,B){r.reset(),A=!1,y=!N,N&&(o.copy(N),v=-B),w={},M="",E=!0,e.space.add(d)}function U(N,B){let z=i.xr.getReferenceSpace(),G=N.getViewerPose(z);if(!G)return;let H=G.transform;y&&(t.calibrate(H),o.copy(H.position),v=-c.setFromQuaternion(l.copy(H.orientation),"YXZ").y,y=!1);let $={},W={},O=i.xr.getSession().inputSources;for(let P of O)P.gamepad&&(W[P.handedness]=P.gamepad);let K=(P,ve)=>Math.abs(P?.axes[ve]||0)>.2?P.axes[ve]:0,se=(P,ve)=>($[P]=!!ve,$[P]&&!w[P]),ae=W.left,ue=W.right,k=K(ae,2),R=K(ae,3),I=K(ue,2),F=se("a",ue?.buttons[4]?.pressed);se("b",ue?.buttons[5]?.pressed||ae?.buttons[5]?.pressed)&&(A=!1,r.reset()),se("stick",k)&&!A&&t.change(Math.sign(k)),A&&r.move(k,R,K(ue,3),I,u.set(0,0,-1).applyQuaternion(l.copy(H.orientation)).applyAxisAngle(a,v+r.yaw),B),n.rotation.y=v+r.yaw,n.position.copy(o).applyQuaternion(n.quaternion).negate().add(r.position),m.visible=!A,d.updateMatrixWorld(!0);let Y=-1,Q=!1,ne=!1,j=null;for(let[P,ve]of["left","right"].entries()){let _e=Array.from(O).find(Z=>Z.handedness===ve),re=_e&&N.getPose(_e.targetRaySpace,z),{line:he,dot:Ke}=f[P];if(he.visible=Ke.visible=!!re&&!A,!re){r.release(ve);continue}let me=W[ve]?.buttons[0]?.value>.5,Oe=se(ve,me);ne||=me;let it=h.ray;it.origin.copy(re.transform.position).applyMatrix4(n.matrixWorld),it.direction.set(0,0,-1).applyQuaternion(l.copy(re.transform.orientation)).applyQuaternion(n.quaternion);let Qe=!A&&h.intersectObject(m,!1)[0],L=r.drag(ve,me,Oe&&!Qe,it);if(Qe&&!L.holding){let Z=Qe.uv.x*640,ie=(1-Qe.uv.y)*960,le=T.findIndex(te=>Z>te.x&&Z<te.x+te.w&&ie>te.y&&ie<te.y+te.h);le>=0&&(Y=le,Oe&&(j=T[le].fn))}L.holding&&(Q=!0,e.rotate(L.delta));let b=Qe?Qe.distance:L.over?L.distance:1;he.scale.y=b,he.position.copy(it.origin).addScaledVector(it.direction,b/2),he.quaternion.setFromUnitVectors(a,it.direction),Ke.position.copy(it.origin).addScaledVector(it.direction,b-.006)}if(w=$,!ne&&!ue?.buttons[4]?.pressed&&(E=!1),!E&&j===t.play?F=!0:!E&&j&&j(),F&&!E&&!A){d.removeFromParent(),t.play();return}let ce=[Y,oi("name").textContent,oi("payload").textContent,oi("bot").textContent].join();ce!==M&&(_(Y),M=ce),e.spin(B,Q||A,A?0:I),i.render(e.space,s)}return{reset:S,draw:U,close:()=>d.removeFromParent()}}var Fc=class extends si{constructor(){super();let e=new wn;e.deleteAttribute("uv");let t=new Qt({side:Wt}),n=new Qt,s=new Si(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Fe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new on(e,n,6),a=new ht;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Fe(e,lo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Fe(e,lo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Fe(e,lo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Fe(e,lo(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Fe(e,lo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Fe(e,lo(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function lo(i){return new xi({color:0,emissive:16777215,emissiveIntensity:i})}var lr=[{grip:1.16,armor:7,impact:10},{grip:.98,armor:13,impact:25},{grip:1.04,armor:16,impact:17},{grip:.94,armor:9,impact:12},{grip:1.09,armor:4,impact:5}];function kM(i,e,t="weapon"){return e*(1-(t==="weapon"?lr[i].armor:t==="impact"?lr[i].impact:0)/100)}function Hh(i){i.hp=i.maxHP=150,i.shield=i.maxShield=50}function Nm(i,e,t){if(t==="wall"){i.shield=i.hp=0;return}let n=kM(i.k,e,t),s=Math.min(i.shield,n);i.shield-=s,i.hp=Math.max(0,i.hp-(n-s))}var ts=i=>document.getElementById(i),zM=(...i)=>new D(...i),Fm=[["Buggy de trilha","Turbo",183,2.5,"#59ceff"],["Monster truck","V8",188,1.95,"#ffb23a"],["Oficina m\xF3vel","Boxer",195,2.05,"#4eebcf"],["Hot rod","V8",190,2.17,"#ff7042"],["Interceptor","El\xE9trico",198,1.87,"#ffe13a"]];function Wh(i,e,t,n,s,r,o,a){let l=document.createElement("canvas");l.width=768,l.height=192;let c=l.getContext("2d");c.fillStyle="#0a1321",c.fillRect(0,0,768,192),c.fillStyle=a,c.fillRect(0,0,12,192),c.fillRect(756,0,12,192),c.textAlign="center",c.font="italic 900 130px Arial",c.fillText(e,384,141,702);let u=new Ct(l);u.colorSpace=st;let h=new Fe(new xt(r,o),new qe({map:u,toneMapped:!1}));h.position.set(t,n,s),i.add(h)}function Om(i,e,t,n){let s=new si,r=new Dt(31,1,.06,65),o=new ct,a=new Ms(i),l=new Fc;s.environment=a.fromScene(l,.015).texture,a.dispose(),l.dispose(),s.environmentIntensity=.88,s.background=new Ue(792354),s.fog=new Ws(1056824,.035);let c=e.getObjectByName("Turntable");s.add(e,o),o.add(c),e.traverse(z=>{if(!z.isMesh)return;let G=z.material;if(!(G.emissiveIntensity>0&&G.emissive?.getHex())&&["Deck","Beam","Iron","Paint","Tools"].includes(G.name)){let H=ao(G.name==="Deck"?"tread":"brushed");G.map=H.map,G.normalMap=H.normalMap,G.normalScale.setScalar(G.name==="Deck"?.38:.2)}});let u=new $s(16774108,360,18,.73,.65,2);u.position.set(-2.7,6.5,3.8);let h=new bi(9166079,1.9);h.position.set(3,3,-4);let d=new Si(16741689,96,10);d.position.set(-4,2,-3.4);let p=new Si(4636671,110,10);p.position.set(5,2.5,-3.3),s.add(u,h,d,p,new Ks(12769791,6699320,.53)),Wh(s,"CROWN  CRASH",0,4.92,-6.38,5.8,1.07,"#ffc131"),Wh(s,"SERVICE",-6.6,4.89,-6.39,4.6,1.02,"#70d8ff"),Wh(s,"PIT   /   02",6.6,4.89,-6.39,4.6,1.02,"#70d8ff");let g=document.createElement("canvas");g.width=g.height=256;let x=g.getContext("2d"),m=x.createRadialGradient(128,128,0,128,128,128);m.addColorStop(0,"#000"),m.addColorStop(.55,"#000d"),m.addColorStop(1,"#0000"),x.fillStyle=m,x.fillRect(0,0,256,256);let f=new qe({map:new Ct(g),transparent:!0,depthWrite:!1});function y(z,G,H,$){let W=new Fe(new xt(H,$),f);return W.position.set(z,.024,G),W.rotation.x=-Math.PI/2,W}let v=[],M=[],w,A=-.8,E=!matchMedia("(prefers-reduced-motion: reduce)").matches,T=0,_=10,S=1,U=()=>{ts("turn").textContent=E?"\u2161\u3000GIRO 360\xB0":"\u25B6\u3000GIRO 360\xB0",ts("turn").setAttribute("aria-pressed",E)};ts("turn").onclick=()=>{E=!E,T=0,U()},U();for(let[z,G]of t.entries()){let H=document.createElement("button");H.innerHTML="<span>0"+(z+1)+"</span>"+G,H.style.setProperty("--tone",Fm[z][4]),H.onclick=()=>n(z),ts("fleet").append(H),M.push(H)}function N(z){let G=z.k,[H,$,W,O,K]=Fm[G],{grip:se,armor:ae,impact:ue}=lr[G];if(w&&(w.visible=!1),!v[G]){let R=z.group.clone();R.position.set(0,0,0),R.quaternion.identity(),R.visible=!0,R.traverse(Q=>{Q.userData.batchPart&&(Q.visible=!0),Q.name==="Cabine"&&(Q.visible=!1)}),R.updateMatrixWorld(!0);let I=new rn;R.traverseVisible(Q=>{Q.isMesh&&(Q.geometry.boundingBox||Q.geometry.computeBoundingBox(),I.union(Q.geometry.boundingBox.clone().applyMatrix4(Q.matrixWorld)))});let F=I.getSize(zM()),Y=new ct;R.position.y=.025-I.min.y,Y.add(R,y(0,0,F.x*1.58,F.z*1.42));for(let Q of z.wheels)Y.add(y(Q.position.x,Q.position.z,G===1?1.55:1.06,G===1?1.7:1.1));Y.userData.size=F,v[G]=Y,o.add(Y)}w=v[G],w.visible=!0,A=-.84,T=1.1,S=w.userData.size.y*.47,ts("menu").style.setProperty("--tone",K),ts("name").textContent=t[G],ts("category").textContent="0"+(G+1)+"   /   "+H,ts("stat").textContent=z.mass.toLocaleString("pt-BR")+" kg   \u2022   "+$+"   \u2022   4\xD74",ts("metrics").innerHTML=[["Velocidade",W+" km/h",W/210],["0 \u2013 100 km/h",O.toFixed(2).replace(".",",")+" s",1.75/O],["Ader\xEAncia",se.toFixed(2).replace(".",",")+"\xD7",se/1.2],["Defesa \xB7 armas","\u2212"+ae+"%",ae/20],["Resist\xEAncia \xB7 impacto","\u2212"+ue+"%",ue/25]].map(([R,I,F])=>'<div class="metric"><span>'+R+"</span><strong>"+I+'</strong><div><i style="width:'+F*100+'%"></i></div></div>').join(""),M.forEach((R,I)=>R.setAttribute("aria-pressed",I===G))}function B(z,G,H,$){T-=z,(H!==null||$)&&(T=2.6),E&&T<0&&(A+=z*.32),A-=$*z*2.8;let W=w.userData.size;_=Math.max(9.6,W.y*2.15+4,W.z*3.25/G),r.aspect=G,r.position.set(0,S+_*.24,_),r.lookAt(0,S,0),r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=-.285,r.projectionMatrix.elements[9]=-.075,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),o.rotation.y=A,i.render(s,r)}return{space:s,spin(z,G,H){(G||H)&&(T=2.6),T-=z,E&&T<0&&(A+=z*.32),A-=H*z*2.8,o.rotation.y=A},display:N,draw:B,rotate:z=>A+=z}}var Oc=240,xa=[[0,20,1],[-44,-132,1],[56,136,-1],[-112,68,-1],[120,-76,1],[16,-92,1]],ga=new D;function co(i){let e=i.p.length();if(e<Oc-65)return Oc-e;ga.copy(i.p).applyQuaternion(i.group.quaternion.clone().invert());let t=Math.abs(ga.x)+(i.k===4?1.29:i.k===3?1.275:i.k===2?1.36:i.k?1.66:1.2),n=Math.abs(ga.z)+(i.k===4?2.43:i.k?2.63:2.08),s=Math.max(ga.y+(i.k===2?2.26:i.k?1.36:1.29),-ga.y+(i.k===4?.98:i.k===3?1.04:i.k===2?1.14:i.k?1.57:.94));return Oc-Math.sqrt(t*t+s*s+n*n)}function Bm(i){let e={time:{value:0},danger:{value:0}},t=new Bt({transparent:!0,side:Vt,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 p;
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
 }`});t.forceSinglePass=!0;let n=new Fe(new Wn(Oc,96,28,0,Math.PI*2,0,Math.PI*.52),t);return n.name="Arena dome",n.renderOrder=-2,i.add(n),(s,r)=>{e.time.value=s,e.danger.value=r.dead>0?1:1-We.smoothstep(co(r),9,49)}}var Bc=(...i)=>new D(...i);function km(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new Ct(t);return n.colorSpace=st,n.generateMipmaps=!1,n.minFilter=bt,[n,t.getContext("2d")]}var zm=i=>({map:i,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1});function Vm(i){let[e,t]=km(384,144),n=new Fe(new xt(.28,.105),new qe(zm(e)));n.name="Rumo da coroa",n.renderOrder=110,i.add(n),n.visible=!1;let s=Bc(),r=Bc(),o=new vt,a="",l=1;return(c,u,h,d)=>{if(n.visible=!!(d&&c.enabled&&!c.winner&&u.dead<=0&&c.holder!==u),!n.visible)return;r.copy(d.position).applyQuaternion(h.quaternion).add(h.position),n.quaternion.copy(d.orientation).premultiply(h.quaternion),s.subVectors(c.spot,r),s.y+=c.holder?3.9:2.7,s.applyQuaternion(o.copy(n.quaternion).invert());let p=Math.round(u.p.distanceTo(c.spot)),g=s.z>=0;Math.abs(s.x)>.05*Math.abs(s.z)&&(l=Math.sign(s.x));let x=g?l*.64:We.clamp(s.x/-s.z,-.64,.64),m=g?-.07:We.clamp(s.y/-s.z,-.19,.33),f=g?"back":Math.abs(s.x)>-.64*s.z?"side":s.y<.33*-s.z?"down":"up",y=Math.max(2,Math.min(140,s.length()));n.position.set(x,m,-1).multiplyScalar(y).applyQuaternion(n.quaternion).add(r),n.scale.setScalar(y*.64);let v=[p,l,f,!!c.holder].join();a!==v&&(a=v,t.clearRect(0,0,384,144),t.fillStyle="#10141dec",t.beginPath(),t.roundRect(6,6,372,132,26),t.fill(),t.fillStyle="#ffce30",t.textAlign="center",t.font="bold 36px Bar, sans-serif",t.fillText(g?"ATR\xC1S":c.holder?"RIVAL":"LIVRE",242,51),t.font="bold 68px Bar, sans-serif",t.fillText(p+" m",242,117,225),t.save(),t.translate(66,72),t.rotate(f==="down"?Math.PI/2:f==="up"?-Math.PI/2:g?Math.PI/2-l*.67:l<0?Math.PI:0),t.beginPath(),t.moveTo(40,0),t.lineTo(-31,-41),t.lineTo(-14,0),t.lineTo(-31,41),t.fill(),t.restore(),e.needsUpdate=!0)}}function Gm(i){let e=i.getObjectByName("Arena dome"),t=["VOC\xCA","CPU"].map((x,m)=>{let[f,y]=km(256,112);y.fillStyle="#091624",y.fillRect(1,0,254,80),y.fillStyle=m?"#ff8662":"#62efff",y.textAlign="center",y.font="bold 60px Bar, sans-serif",y.fillText(x,128,61),y.beginPath(),y.moveTo(96,80),y.lineTo(128,112),y.lineTo(160,80),y.fill();let v=new Wi(new gi(zm(f)));return v.center.set(.5,0),v.renderOrder=90,v.visible=!1,i.add(v),v}),n=!1,s,r,o=[[[-48,25],[0,62],[60,42],[58,-40],[0,-64],[-50,-40]],[[70,-35],[87,35],[0,86],[-85,30],[-76,-42],[0,-76]]],a=o.map(()=>({index:0,idle:0,reverse:0})),l=Bc(),c=Bc(0,245,408);function u(x,m){x.reset(m?14:-14,m?46:-12,m?Math.PI:0,.6),x.dead=0,x.group.visible=!0}function h(x,m){n=!0,s=i.fog.density,r=x.far,i.fog.density=.00125,x.far=1e3,x.updateProjectionMatrix(),e.visible=!1,m.forEach((f,y)=>{(f.dead>0||!f.group.visible)&&u(f,y),f.surge=0,f.nitro=!1,f.dodgeTicks=f.dodgeRequest=0;let v=a[y];v.index=0,v.idle=v.reverse=0;let M=1/0;o[y].forEach(([w,A],E)=>{let T=(w-f.p.x)**2+(A-f.p.z)**2-48*((w-f.p.x)*f.dir.x+(A-f.p.z)*f.dir.z);T<M&&(M=T,v.index=E)})})}function d(x,m){for(let f=0;f<2;f++){let y=x[f],v=a[f],M=o[f];(co(y)<3||y.p.y<-8||v.idle>4)&&(u(y,f),v.idle=0);let[w,A]=M[v.index];l.set(w-y.p.x,0,A-y.p.z),l.lengthSq()<225&&(v.index=(v.index+1)%M.length),v.idle=Math.abs(y.speed)<1?v.idle+m:0,v.idle>1&&v.reverse<=0&&(v.reverse=1.2,v.index=(v.index+1)%M.length),v.reverse-=m;let E=Math.atan2(y.dir.x*l.z-y.dir.z*l.x,y.dir.x*l.x+y.dir.z*l.z);y.input(v.reverse>0?-1:y.speed>24-Math.min(12,Math.abs(E)*11)?0:.91,We.clamp(E*1.7,-1,1)*(v.reverse>0?-1:1),!1,!1)}}function p(x,m,f,y,v,M,w){v?(m.rotation.set(0,-y,0),m.position.copy(c).sub(l.copy(f).applyQuaternion(m.quaternion))):(x.position.set(0,270,344),x.fov=72,x.lookAt(0,0,0),x.updateProjectionMatrix()),M.position.copy(c),M.scale.setScalar(1.85);let A=w[0].p.distanceToSquared(w[1].p)<2025;for(let E=0;E<2;E++){let T=t[E];T.visible=!0,T.position.copy(w[E].p),T.position.y+=A&&E===0?27:3;let _=T.position.distanceTo(c)*.088;T.scale.set(_,_*.4375,1)}}function g(x,m){if(n){n=!1,i.fog.density=s,x.far=r,x.updateProjectionMatrix(),m.scale.setScalar(1),e.visible=!0;for(let f of t)f.visible=!1}}return{enter:h,step:d,draw:p,leave:g}}var ns=new D,VM=new D,uo=new D,kc=new Dn;function Hm(i,e,t){let n=Ss(i);function s(r,o){if(!o?.group.visible||o.dead>0||r.ground<2||r.speed<8||o.speed<5||r.dir.dot(o.dir)<.82)return!1;ns.subVectors(o.p,r.p);let a=ns.length();if(a<5||a>30||Math.abs(ns.x*o.dir.z-ns.z*o.dir.x)>3.8||ns.dot(r.dir)<.92*a||(uo.copy(r.p),uo.y+=.32,kc.set(uo,ns.normalize()),kc.far=a,n(kc.ray,a)||kc.intersectObject(t,!0).length))return!1;for(let l=1;l<a;l+=1.5)if(e(uo.x+ns.x*l,uo.z+ns.z*l)>uo.y+ns.y*l)return!1;return!0}return(r,o,a,l)=>{if(r.k!==3)return;if(r.rest=Math.max(0,r.rest-o),!(a>.15&&!l&&r.dead<=0&&r.wallDistance>49)){r.charge=r.surge=0;return}if(r.surge>0)r.ground>=2&&r.speed<48&&!r.nitro&&r.force(VM.set(r.dir.x,0,r.dir.z).multiplyScalar(12)),r.surge=r.surge<=o+1e-6?0:r.surge-o;else if(!r.rest&&(r.charge=s(r,r.enemy)?r.charge+o:0,r.charge>=1-1e-6))return r.charge=0,r.surge=1.5,r.rest=16,!0}}function zc(i){return i.surge>0?"V\xC1CUO":i.charge>0?"V\xC1CUO "+Math.floor(i.charge*100)+"%":""}var Ut=i=>document.getElementById(i),GM={crown:"M1 5l6 4 5-7 5 7 6-4-3 12H4zM4 19h16v3H4z",shield:"M12 1l10 4v6q-1 8-10 12Q3 19 2 11V5zm0 3L5 7v4q1 6 7 9z",camera:"M2 6h4l2-3h8l2 3h4v14H2zm10 2a5 5 0 1 0 .01 0zM12 10a3 3 0 1 1-.01 0z",menu:"M2 4h20v3H2zm0 6h20v3H2zm0 6h20v3H2z",bolt:"M12 1h8l-6 8h7L6 23l4-10H3z",boost:"M2 10l10-8 10 8v5l-10-8-10 8zm0 8l10-8 10 8v5l-10-8-10 8z",target:"M11 0h2v3a9 9 0 0 1 8 8h3v2h-3a9 9 0 0 1-8 8v3h-2v-3a9 9 0 0 1-8-8H0v-2h3a9 9 0 0 1 8-8zm1 5a7 7 0 1 0 .01 0zM12 9a3 3 0 1 1-.01 0z",gun:"M2 5l2-4 2 4v12H2zm7 0l2-4 2 4v12H9zm7 0l2-4 2 4v12h-4zM2 19h18v3H2z",left:"M18 2L6 12l12 10v-6l-5-4 5-4z",right:"M6 2l12 10L6 22v-6l5-4-5-4z",reverse:"M2 9l9-7v5h5a7 7 0 0 1 0 14H7v-4h9a3 3 0 0 0 0-6h-5v5z",gas:"M6 1h12v22H6zM8 4v3h8V4zm0 6v3h8v-3zm0 6v3h8v-3z",drift:"M6 1h12l3 7v6H3V8zm2 2L7 7h10l-1-4zm-2 7v2h3v-2zm9 0v2h3v-2zM5 15h3q4 3-2 5l1 3H4q-2-3 2-5zm10 0h3q4 3-2 5l1 3h-3q-2-3 2-5z",missile:"M6 11l-1-4 4-3 2 2Q16 1 23 1q0 7-5 12l2 2-3 4-4-1-5 5-1-6-6-1zM1 23l1-5 4 1zM17 5a2 2 0 1 0 .01 0z",mine:"M1 14l4-4h14l4 4v5l-3 2H4l-3-2zM8 9V6h8v3zm3-5V1h2v3zM3 5l2-1 2 3-2 1zm14 2l2-3 2 1-2 3z",cannon:"M1 17l9-9 6 6-9 9zm10-10q5-6 12-6 0 7-6 12zM2 11H0l7-7h2zm11 11l7-7v2l-7 7z"},Vc=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path fill-rule="evenodd" d="'+GM[i]+'"/></svg>',is=(i,e)=>{let t=Ut(i);t.textContent!==String(e)&&(t.textContent=e)},Wm=(i,e)=>Ut(i).style.width=Math.max(0,Math.min(100,e))+"%";function Xh(){for(let s of Ut("hud").querySelectorAll("[data-art]"))s.innerHTML=Vc(s.dataset.art);for(let s of Ut("hud").querySelectorAll("[data-symbol]"))s.insertAdjacentHTML("afterbegin",Vc(s.dataset.symbol));let i=Ut("ticks");for(let s=0;s<41;s++){let r=-100+5*s;i.insertAdjacentHTML("beforeend",'<path transform="rotate('+r+' 110 113)" d="M107 9h6v'+(s%5?11:19)+'h-6z"/>')}let e=()=>{Ut("toolList").hidden=!0,Ut("moreHUD").setAttribute("aria-expanded","false")};Ut("moreHUD").onclick=()=>{let s=Ut("toolList").hidden;Ut("toolList").hidden=!s,Ut("moreHUD").setAttribute("aria-expanded",String(s))},Ut("toolList").addEventListener("click",e),document.addEventListener("pointerdown",s=>{!s.target.closest(".tools")&&!Ut("toolList").hidden&&e()});let t="",n=-1;return(s,r,o,a,l,c)=>{let u=Math.max(0,Math.ceil(s.hp));is("hp",u),is("pilotName",a+"  \xB7  BL "+Math.ceil(s.shield||0)),Wm("lifeFill",u*100/(s.maxHP||100)),Ut("hud").classList.toggle("critical",u<=(s.maxHP||100)*.3),is("enemyHP",o?"RIVAL  "+Math.max(0,Math.ceil(r.hp*100/(r.maxHP||100)))+"%":"TREINO"),is("extra",zc(s)||(s.repair?"REPARO  "+Math.floor(s.repair*100/3)+"%":s.k===4?"DESVIO  "+(s.recharge>0?Math.ceil(s.recharge)+"s":"OK"):""));let h=s.kind||"Missile",d=s.ammo||0;t!==h&&(t=h,Ut("loadIcon").innerHTML=Vc(h.toLowerCase()),Ut("alt").innerHTML=Vc(h.toLowerCase())+"ARMA",Ut("ammoTicks").innerHTML="<i></i>".repeat({Missile:3,Cannon:5,Mine:4}[h]),Ut("combat").dataset.kind=h);for(let[m,f]of Array.from(Ut("ammoTicks").children).entries())f.classList.toggle("spent",m>=d);is("loadName",d?{Missile:"M\xCDSSEIS",Cannon:"CANH\xC3O",Mine:"MINAS"}[h]:"SEM MUNI\xC7\xC3O"),is("rounds",d),Ut("combat").classList.toggle("empty",!d),Ut("combat").classList.toggle("reloading",s.delay>0&&d>0),Ut("alt").classList.toggle("spent",!d),Ut("special").classList.toggle("spent",!!c);let p=Ut("special").lastChild,g=c?c+" s":"ESPECIAL";p.nodeValue!==g&&(p.nodeValue=g),Wm("heatLevel",100*s.heat),Ut("heatLevel").parentNode.parentNode.classList.toggle("hot",s.hot),is("powerName",l),is("powerTime",c?c+"s":"OK"),Ut("powerTime").parentNode.classList.toggle("charging",!!c),is("n2o",Math.round(s.boost));let x=Math.min(41,Math.round(s.vel.length()*3.6/5.5));if(n!==x){n=x;for(let m=0;m<41;m++)i.children[m].style.fill=m<x?m>34?"#ff653d":"#ffcf44":""}}}function Xm(i,e,t,n){let s=new on(new wn,new Qt({metalness:.55,roughness:.38}),40);s.count=0,s.visible=!1,s.frustumCulled=!1,s.name="AmmoDebris",i.add(s);let r=Array.from({length:40},()=>({o:new ht,v:new D,color:new Ue,life:0})),o=0,a={Mine:16756285,Missile:3337727,Cannon:11897599};function l(u,h){let d=u.o.position;n(.32);for(let p=0;p<8;p++){let g=r[o++%r.length],x=p%4,m=p>=4,f=x*Math.PI/2+u.o.rotation.y,y=Math.sin(f),v=Math.cos(f);g.life=.82+Math.random()*.42,g.o.position.copy(d),g.o.position.x+=y*.57,g.o.position.z+=v*.57,g.o.position.y+=m?.36:-.31,g.o.rotation.set(0,f,0),g.color.set(m?a[u.kind]:1593742),g.v.copy(h.vel).multiplyScalar(.32).add(new D(y*(4+Math.random()*4),m?5+Math.random()*3:2,v*(4+Math.random()*4))),t(g.o.position.clone(),g.v.clone(),a[u.kind],.68,.32,!0)}}function c(u){s.count=0;for(let h of r){if((h.life-=u)<=0)continue;let d=h.o,p=d.position;h.v.y-=19*u,p.addScaledVector(h.v,u);let g=e(p.x,p.z)+.13;p.y<g&&h.v.y<0&&(p.y=g,h.v.multiplyScalar(.56),h.v.y*=-.6),d.rotation.x+=u*h.v.z,d.rotation.z+=u*h.v.x,d.scale.set(.94,.43,.09).multiplyScalar(Math.min(1,h.life*4)),d.updateMatrix(),s.setMatrixAt(s.count,d.matrix),s.setColorAt(s.count++,h.color)}s.visible=s.count>0,s.visible&&(s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0)}return{crack:l,update:c,reset(){for(let u of r)u.life=0;s.visible=!1}}}var ai=(...i)=>new D(...i),cr=[["ESTILHA\xC7O",12,"Leque frontal de 9 disparos"],["TERREMOTO",17,"Onda de impacto em 16 m"],["CAMPO MINADO",15,"Tr\xEAs minas atr\xE1s da Kombi"],["BARRAGEM",18,"Salva de tr\xEAs m\xEDsseis"],["REL\xC2MPAGO",14,"Descarga autom\xE1tica em 42 m"]],Gc=["Missile","Mine","Cannon"],_a={Missile:"M\xEDsseis",Mine:"Minas",Cannon:"Canh\xE3o"};function qm({scene:i,cars:e,kit:t,props:n,solid:s,hit:r,damage:o,sound:a,burst:l,particle:c,msg:u,floor:h,player:d,ground:p,yard:g}){let x=Xm(i,h,c,a),m=null,f=[],y=[],v=ai(0,0,1),M=Ss(s),w=new Dn,A=g.getObjectByName("Jumps");for(let O of e){if(O.k>=3||O.k===1)continue;let K=t("Guns");K.position.set(0,O.k===3?-.045:O.k===2?.58:O.k?.585:.56,O.k===3?1.75:O.k===2?2.19:O.k?1.61:1.01),O.group.add(K)}for(let[O,K]of[["Round",48],["Missile",14],["Mine",20]])for(let se=0;se<K;se++){let ae=t(O);i.add(ae),ae.visible=!1,f.push({o:ae,type:O,life:0,v:ai()})}for(let[O,[K,se]]of[[0,-6],[-6,10],[12,15],[-17,-14],[-26,33],[46,10],[0,52],[27,-23],[-60,-5],[55,-49],[-36,61],[4,-65],[-44,-142],[-112,78],[56,146],[120,-86],[16,-102],[-133,-78],[92,110],[0,172],[-162,24],[152,46],[90,-158],[-8,-174],[-138,123],[-82,-145],[182,-25],[-185,-28]].entries()){let ae=t("Ammo"),ue=O>1&&O%3===2?"Cannon":O%2?"Mine":"Missile",k=t(ue==="Cannon"?"Round":ue);k.scale.setScalar(ue==="Cannon"?2.7:.88),k.position.y=1.35,k.rotation.x=ue==="Mine"?0:-.75,ae.add(k),ae.position.set(K,h(K,se)+.98,se),i.add(ae),y.push({o:ae,kind:ue,icon:k,phase:O*2.4,wait:0})}let E=new Fe(new na(.92,1,64),new qe({color:16744483,side:Vt,transparent:!0,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.visible=!1,i.add(E);let T=new Xi(new Tt().setAttribute("position",new gt(new Float32Array(45),3)),new ys({color:6093823}));T.frustumCulled=!1,T.visible=!1,i.add(T);let _=0,S=0;function U(O,K){O.kind=K,O.ammo={Mine:4,Missile:3,Cannon:5}[K]||0}function N(O,K){let se=K.p.clone().sub(O.p),ae=se.length();if(w.set(O.p,se.normalize()),w.far=ae,M(w.ray,ae)||w.intersectObject(A,!0).length)return!1;for(let ue=1;ue<ae;ue+=1.5){let k=w.ray.at(ue,ai());if(k.y<h(k.x,k.z))return!1}return!0}function B(O){if(O.specialCD>0||!O.group.visible)return!1;let K=O.enemy,se=O.k,ae=O.p.distanceTo(K.p);if(se===4&&(!K.group.visible||ae>42||!N(O,K)))return O===d()&&u("SEM ALVO LIVRE \u2022 42 M"),!1;if(se===0||se===2||se===3){let ue=["Round",null,"Mine","Missile"][se],k=se===0?9:3;if(f.filter(R=>R.type===ue&&R.life<=0).length<k)return!1;for(let R=0;R<k;R++)G(O,ue,R-(k-1)/2,!0)}else if(se===1){E.position.copy(O.p),_=.48,a(.89);for(let ue=0;ue<28;ue++)c(O.p,ai(Math.cos(ue)*25,2,Math.sin(ue)*25),16751154,1.55,.46,!0);K.group.visible&&ae<=16&&N(O,K)&&(l(K.p,!0),o(K,55))}else{S=.32,a(.7);let ue=T.geometry.attributes.position;for(let k=0;k<15;k++){let R=O.p.clone().lerp(K.p,k/14);k&&k!==14&&(R.y+=Math.random()*.95,R.x+=Math.random()-.5),ue.setXYZ(k,R.x,R.y,R.z),c(R,ai(0,2,0),4717311,.84,.32,!0)}ue.needsUpdate=!0,l(K.p,!1),o(K,44)}return O.specialCD=cr[se][1],O===d()&&u(cr[se][0]),!0}function z(){x.reset(),_=S=0,E.visible=T.visible=!1;for(let O of e)Object.assign(O,{specialCD:0,heat:0,hot:!1,burstLeft:0,cool:0,delay:0,ammo:0,kind:null,side:1});for(let O of f)O.life=0,O.o.visible=!1;for(let O of y)O.wait=0,O.o.visible=!0}function G(O,K,se=0,ae=!1,ue=void 0){let k=K==="Cannon";k&&(K="Round");let R=f.find(ce=>ce.type===K&&ce.life<=0);if(!R)return!1;R.power=ae?K==="Round"?10:K==="Mine"?33:23:k?32:K==="Round"?4:42,R.o.scale.setScalar(k?2.9:ae&&K==="Round"?1.7:1);let I=O.enemy,F=K==="Mine",Y=K==="Missile";if(R.owner=O,R.enemy=I,R.o.visible=!0,R.life=F?16:Y?3:1.2,R.o.position.copy(O.p).addScaledVector(O.dir,F?-3.3:O.k===4?2.37:O.k===3?2.54:O.k===2?2.96:O.k?2.516:1.98),F)return R.o.position.addScaledVector(ai(O.dir.z,0,-O.dir.x),se*3.55),R.o.position.y=h(R.o.position.x,R.o.position.z)+.05,R.o.rotation.set(0,0,0),!0;R.o.position.add(ai(O.side*(O.k===4?.585:O.k===1?.573:.48),O.k===4?.161:O.k===3?-.045:O.k===2?.58:O.k?.585:.56,0).applyQuaternion(O.group.quaternion)),O.side*=-1;let Q=O.dir.clone();Q.y-=.026;let ne=I.p.clone().sub(R.o.position),j=(Y?54:k?139:108)+Math.max(0,O.speed);if(R.locked=ue!==void 0?ue===I&&I.group.visible&&N(O,I):I.group.visible&&ne.clone().normalize().dot(Q)>(Y?.45:.925),R.locked){let ce=(m===I||ue===I)&&!Y?ma(ne,I.vel,j):ne.length()/j;Q.copy(ne.addScaledVector(I.vel,ce))}else{let ce=38;for(let P of n)if(P.o.visible){let ve=P.o.position.clone().sub(R.o.position),_e=ve.length(),re=ve.dot(O.dir);re>.4&&_e<ce&&Math.abs(ve.x*O.dir.z-ve.z*O.dir.x)<.9+re*.055&&(Q.copy(ve),ce=_e)}}return ae&&Q.applyAxisAngle(ai(0,1,0),se*(Y?.29:.061)),R.v.copy(Q).normalize().multiplyScalar(j),R.o.quaternion.setFromUnitVectors(v,R.v.clone().normalize()),c(R.o.position,O.vel.clone(),16753452,Y?2:1,.115,!0),se||a(Y||k||ae?.49:.15),!0}function H(O,K,se){O.life=0,O.o.visible=!1;let ae=O.power>=20,ue=O.o.position;se&&r(O.owner,se,!0),ae?(l(ue,!0),a(.84)):se||l(ue,!1),K&&K.dead<=0&&(o(K,O.power),ae&&K.dead<=0&&K.force(ai(0,12,0)),O.owner===d()&&K.dead<=0&&u("ACERTO  \u2212"+O.power))}function $(O,K,se,ae,ue=!1,k=null,R=void 0){x.update(O),m=k,_-=O,S-=O,T.visible=S>0,E.visible=_>0,_>0&&(E.scale.setScalar(16*(1-_/.48)),E.material.opacity=_*2);for(let I of y){if(I.wait>0){I.wait-=O,I.o.visible=I.wait<=0;continue}let F=Math.sin(K*3.4+I.phase);I.o.rotation.y=K*.72+I.phase;let Y=I.o.position;(I.x!==Y.x||I.z!==Y.z)&&(I.x=Y.x,I.z=Y.z,I.baseY=h(Y.x,Y.z)+.98),Y.y=I.baseY+.14*F,I.icon.position.y=1.42+.14*F,I.icon.rotation.y=K*1.65;for(let Q of e)if(Q.group.visible&&!(Q.dead>0)&&I.o.position.distanceToSquared(Q.p)<5.6){x.crack(I,Q),U(Q,I.kind),I.wait=12,I.o.visible=!1,Q===d()&&u(W(Q));break}}for(let I of e)if(I.group.visible){let F=I!==d(),Y=I.enemy,Q=Y.p.clone().sub(I.p),ne=Q.length(),j=Q.normalize().dot(I.dir);I.cool-=O,I.delay-=O,I.specialCD=Math.max(0,I.specialCD-O),(F?K>6&&Y.group.visible&&(I.k===1?ne<15:I.k===2?ne<26&&j<-.4:I.k===4?ne<40:j>.9&&ne<32):ue)&&B(I);let ce=F?Y.group.visible&&K>4&&ne<48&&j>.94:se;if(I.k===4?(I.heat=Math.max(0,I.heat-O*(I.hot||!ce?.54:.08)),I.hot&&I.heat<.18&&(I.hot=!1),ce&&!I.hot&&I.cool<=0&&(G(I,"Round"),I.cool=.066,I.heat=Math.min(1,I.heat+.083),I.heat>=1&&(I.hot=!0,u("ARMAS \u2022 RESFRIANDO")))):I.k===3?(ce&&I.cool<=0&&!I.burstLeft&&(I.burstLeft=3),I.burstLeft&&I.cool<=0&&(G(I,"Round"),I.cool=--I.burstLeft?.083:.23)):I.cool<=0&&(F?Y.group.visible&&K>4&&ne<48&&j>.94:se)&&(G(I,"Round"),I.cool=F?.49:.117),I.delay<=0&&I.ammo&&(F?Y.group.visible&&ne<36&&(I.kind==="Mine"?j<-.6:j>.78):ae)){if(!G(I,I.kind,0,!1,F?void 0:R))continue;I.ammo--,I.delay=F?3.5:.74}}for(let I of f)if(I.life>0){I.life-=O;let F=I.o.position,Y=I.enemy;if(I.life<=0){I.o.visible=!1;continue}if(I.type==="Mine"){Y.group.visible&&F.distanceTo(Y.p)<3.2&&H(I,Y);continue}if(I.type==="Missile"){if(Y.group.visible&&I.locked){let re=I.v.length(),he=Y.p.clone().sub(F).normalize();I.v.lerp(he.multiplyScalar(re),O*5).normalize().multiplyScalar(re),I.o.quaternion.setFromUnitVectors(v,I.v.clone().normalize())}Math.random()<.5&&c(F,ai(0,1,0),13677471,.86,.35)}let Q=I.v.clone().normalize(),ne=I.v.length()*O;if(w.set(F,Q),w.far=ne,M(w.ray,ne)||w.intersectObject(A,!0).length){H(I);continue}let ce=F.clone();if(F.addScaledVector(I.v,O),F.y<h(F.x,F.z)){H(I);continue}let P=new aa(ce,F),ve=re=>P.closestPointToPoint(re,!0,ai()).distanceTo(re),_e=n.find(re=>re.o.visible&&re.o.position.distanceToSquared(F)<17&&ve(re.o.position)<(re.type==="Fence"?1.48:1.09));if(_e){H(I,null,_e);continue}Y.group.visible&&ve(Y.p)<(Y.k?2.02:1.57)&&H(I,Y)}}let W=O=>O.ammo?_a[O.kind].toUpperCase()+" \xD7"+O.ammo:"SEM CARGA";return{clear:N,step:$,reset:z,special:B,equip:U,label:W,rounds:f,boxes:y}}var HM={Missile:"#60ebff",Mine:"#ffb851",Cannon:"#c6a3ff"},WM={Missile:"M8 48 L26 30 L24 19 L34 9 L39 17 Q50 4 65 4 Q65 19 52 30 L60 35 L50 45 L39 43 L21 61 L19 50 Z M5 64 L16 53 L13 63 Z",Mine:"M4 37 L14 27 H54 L64 37 V49 L56 55 H12 L4 49 Z M21 23 V16 H47 V23 Z M31 13 V3 H37 V13 Z M10 8 L19 17 L15 21 L6 12 Z M58 8 L62 12 L53 21 L49 17 Z",Cannon:"M6 47 L28 25 L43 40 L21 62 Z M31 22 L39 14 Q50 4 63 5 Q62 18 54 26 L46 37 Z M1 53 L16 68 L20 64 L5 49 Z"};function Ym(i){let e=document.getElementById("ammoHUD"),t=e.getContext("2d"),n=new Ct(e);n.colorSpace=st,n.generateMipmaps=!1,n.minFilter=bt;let s=new Fe(new xt(.278,.066),new qe({map:n,transparent:!0,toneMapped:!1,depthWrite:!1}));s.position.set(.344,-.116,-.695),s.rotation.y=-.32,s.visible=!1,i.add(s);let r=Object.fromEntries(Object.entries(WM).map(([c,u])=>[c,new Path2D(u)])),o=(c,u,h,d,p)=>{t.fillStyle=p,t.fillRect(c,u,h,d)},a=(c,u,h,d,p,g)=>{t.font="bold "+d+"px Bar,Arial",t.fillStyle=p,t.fillText(c,u,h,g)},l="";return(c,u,h)=>{let d=h?.target?"ALVO TRAVADO":h?.aiming&&c.kind!=="Mine"?"SEM TRAVA":"",p=c.kind||"Missile",g=c.ammo||0,x=Math.ceil(c.specialCD),m=Math.round(c.heat*12),f=Math.max(0,Math.ceil(c.delay*10)),y=[p,g,x,m,c.hot,f,c.k,u,d].join(",");if(s.visible=u,!u||y===l)return;l=y;let v=g?HM[p]:"#ff8466",M="#abc0d6";t.clearRect(0,0,672,160),o(0,0,672,160,"#061222f2"),o(0,0,8,160,v),o(8,0,103,160,"#162938"),t.save(),t.translate(21,35),t.scale(1.14,1.14),t.fillStyle=v,t.fill(r[p]),t.restore(),a(_a[p].toUpperCase(),131,65,49,"white",216),a(String(g),371,67,62,v,56);let w={Mine:4,Missile:3,Cannon:5}[p];for(let A=0;A<w;A++)o(132+A*285/w,81,285/w-6,13,A<g?v:"#36485a");a(g?f?"RECARREGANDO":d||(p==="Mine"?"SOLTAR ATR\xC1S":"DISPARO FRONTAL"):"SEM MUNI\xC7\xC3O",131,135,27,h?.target?"#59ffdc":v,284),o(435,18,2,124,"#384f68"),a(c.hot?"RESFRIANDO":"METRALHADORA",454,42,24,c.hot?"#ff7150":M,200);for(let A=0;A<12;A++)o(455+A*16.6,54,13,12,A<m?A>=8?"#ff6940":"#ffd257":"#33455b");a(cr[c.k][0],454,107,28,"white",199),a(x?"ESPECIAL  "+x+"s":"ESPECIAL OK",454,138,24,x?M:"#62f2b3",195),n.needsUpdate=!0}}var Zm=`<defs>
<linearGradient id="shell" x2=".75" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#dbe4eb"/><stop offset=".8" stop-color="#8c9fae"/><stop offset="1" stop-color="#eef4fb"/></linearGradient>
<linearGradient id="face" x2=".3" y2="1"><stop stop-color="#49596d"/><stop offset=".48" stop-color="#222f41"/><stop offset="1" stop-color="#101621"/></linearGradient>
<linearGradient id="side" x2=".9" y2=".35"><stop stop-color="#eef4ff"/><stop offset=".4" stop-color="#bac8d6"/><stop offset=".8" stop-color="#77899b"/><stop offset="1" stop-color="#d2dfe9"/></linearGradient>
<radialGradient id="cap" cx=".34" cy=".23" r=".79"><stop stop-color="#4d5a6c"/><stop offset=".85" stop-color="#162131"/><stop offset="1" stop-color="#070d17"/></radialGradient>
<pattern id="knurl" width="6" height="6" patternUnits="userSpaceOnUse"><circle r="1.25" cx="2" cy="2" fill="#101929" opacity=".47"/></pattern>
<linearGradient id="sunset" x2="0" y2="1"><stop stop-color="#af623e"/><stop offset="1" stop-color="#ffd893"/></linearGradient>
</defs>`,ln="#ffca38",ss="#63e6fa",ur="#f6f9ff",It=(i,e,t,n=20,s=ur,r="middle",o="Bar,Arial,sans-serif")=>`<text x="${i}" y="${e}" fill="${s}" text-anchor="${r}" font-size="${n}" font-family="${o}" font-weight="700">${t}</text>`,an=(i,e,t,n,s,r,o="none")=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" rx="${s}" fill="${r}" stroke="${o}" stroke-width="2"/>`,Ai=(i,e,t,n,s="none")=>`<circle cx="${i}" cy="${e}" r="${t}" fill="${n}" stroke="${s}" stroke-width="2"/>`,dt=(i,e,t="none",n=2)=>`<path d="${i}" fill="${e}" stroke="${t}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"/>`,Wc=(i,e)=>i?`<g transform="translate(1200 0) scale(-1 1)">${e}</g>`:e,bs=(i,e,t,n,s=ur)=>Ai(i,e+3,t+2,"#050b12")+Ai(i,e,t,"url(#cap)","#627185")+It(i,e+t*.39,n,t*1.12,s),qh=(i,e,t)=>Ai(i,e+5,t+10,"#070e19","#687684")+Ai(i,e+4,t+5,"url(#face)")+Ai(i,e,t,"url(#cap)","#768695")+Ai(i,e,t-6,"url(#knurl)","#121d29"),XM=dt("M584 146l8 7 8-12 8 12 8-7-4 19h-24zM589 169h22",ln,ln);function en(i,e,t,n,s,r,o=337,a=r){let l=i?1182:18,c=i?"end":"start",u=i?ln:ss,h=e===384?"M278 384H487L544 327V168":`M278 ${e}H${o}L${o+Math.min(68,Math.abs(a-e))} ${a}L${s} ${r}`;return'<g class="pin">'+Wc(i,dt(h,"none","#0b1321",5)+dt(h,"none",u,2)+Ai(s,r,5.5,u,"#0e1927"))+It(l,e-(n.length>1?17:4),t,26,ur,c)+n.map((d,p)=>It(l,e+(n.length>1?9:22)+p*24,d,20,u,c)).join("")+"</g>"}function Km(){let i=dt("M434 116Q485 51 532 99Q595 137 557 223L511 276Q475 399 433 414Q367 435 362 370Q360 316 403 210Z","url(#side)","#edf4ff",3)+dt("M410 203Q446 225 485 227Q465 350 421 398Q404 417 381 395Q349 371 410 203","url(#shell)")+dt("M413 227Q447 250 475 242Q444 390 401 401Q363 396 381 325Z","url(#knurl)")+dt("M539 103Q581 101 581 155L574 193L538 208L527 165Z","#798795","#0e1827",3)+dt("M540 112Q570 111 576 141L572 184L545 193Z","url(#shell)")+dt("M482 216L522 212L502 280Q491 308 455 285Q432 261 463 236Z","#334456","#586c82",3)+dt("M484 219L515 214L496 278Q485 299 463 280Q445 260 471 239Z","url(#shell)")+dt("M391 172Q406 89 502 64Q574 46 565 138Q559 221 500 232L431 237Q382 234 391 172Z","url(#shell)","#ecf7ff",3)+dt("M397 166Q418 93 501 70Q566 53 559 128Q551 192 480 215Q389 230 397 166Z","url(#face)","#8694a4",3)+dt("M411 139Q455 68 530 73","none","#93a2b6",2)+qh(460,118,26)+Ai(421,170,12,"#131d2e","#718193")+Ai(533,113,3,"#afffff");return[0,1].map(e=>Wc(e,i)+bs(e?686:514,145,19,e?"B":"Y")+bs(e?732:468,186,19,e?"A":"X")+(e?an(771,166,16,8,4,"none","#dbe5f1"):dt("M415 166h12M415 170h12M415 174h12","none",ur,1.6))+It(e?795:405,32,e?"DIREITO":"ESQUERDO",18,e?ln:ss)+en(e,43,e?"Metralhadora":"Arma equipada",e?["Segure o gatilho"]:["Meio gatilho \xB7 Travar","At\xE9 o fim \xB7 Disparar"],575,142,534,51)+en(e,128,e?"Anal\xF3gico direito":"Dire\xE7\xE3o",e?["\u2191 Seguir    \u2193 Especial","\u2194 Esquiva da Vespa"]:["\u2194 Virar","Clique \xB7 Freio de m\xE3o"],432,117,350)+en(e,230,e?"Frear e dar r\xE9":"Menu de pausa",[e?"Bot\xE3o B":"Menu ou Y \xB7 Segure p/ guia"],498,151,339,151)+en(e,304,e?"Acelerar":"Nitro",[e?"Bot\xE3o A":"Bot\xE3o X"],451,195,331,256)+en(e,389,e?"Volante / alavanca":"Segurar volante",[e?"Lateral \xB7 Puxe para si":"Aperte a lateral"],487,269,316,352)).join("")}function qM(){let i=dt("M388 104Q391 52 415 39H471Q488 48 489 100Z","url(#face)","#8295a8")+dt("M362 143L377 88Q390 65 492 77L511 112Z","#667482","#a9b9cc")+dt("M600 108L502 102C441 74 379 95 359 165C338 243 303 370 350 394C403 425 443 300 479 290L600 288Z","url(#face)","#a9baca",3)+dt("M600 111L506 106Q387 55 359 177L330 309Q326 373 354 380Q383 381 433 288L469 266L600 268Z","url(#shell)")+dt("M600 112L506 107C422 80 367 104 362 184Q355 243 448 261L490 287H600Z","url(#face)")+dt("M351 245Q356 273 422 277Q366 402 344 365Q329 342 351 245","url(#knurl)")+dt("M361 189Q361 252 451 263","none",ln,4),e=dt("M479 212h26v25h25v26h-25v25h-26v-25h-25v-26h25Z","url(#face)","#8b9cb0",2);return Wc(0,i)+Wc(1,i)+an(581,118,38,146,6,"#233044")+XM+qh(435,172,35)+qh(708,250,35)+Ai(492,250,45,"#0b111e")+e+bs(765,131,18,"Y",ln)+bs(723,172,18,"X",ss)+bs(807,172,18,"B","#ff8274")+bs(765,213,18,"A","#95f299")+bs(544,154,12,"\u25E7")+bs(656,154,12,"\u2630")+It(442,64,"LT",17)+It(441,94,"LB",16)+It(758,64,"RT",17)+It(759,94,"RB",16)+[0,1].map(t=>en(t,38,t?"Acelerar":"Frear e dar r\xE9",[t?"RT \xB7 Gatilho":"LT \xB7 Gatilho"],412,56,347)+en(t,111,t?"Metralhadora":"Arma equipada",[t?"RB \xB7 Superior":"LB \xB7 Superior"],394,88,325)+en(t,187,t?"Y  C\xE2mera   X  Especial":"Dire\xE7\xE3o",t?["A  Nitro    B  Drift"]:["Anal\xF3gico L \xB7 L3 rep\xF5e"],t?376:399,172,310)+en(t,278,t?"Olhar ao redor":"Direcional",t?["Anal\xF3gico R \xB7 R3 atr\xE1s"]:["\u2191 M\xFAsica    \u2193 Seguir","\u2194 Esquiva da Vespa"],t?451:456,250,351)+en(t,384,t?"Garagem":"Abrir controles",[t?"Start \xB7 Fora do VR":"Select / View"],544,168,396,384)).join("")}function YM(){let i=[["W","Acelerar"],["S","Frear e dar r\xE9"],["A  D","Virar"],["Shift","Nitro"],["Espa\xE7o","Drift"],["R","Menu de pausa"],["T","Seguir"],["Z  X","Esquiva da Vespa"],["C","Trocar c\xE2mera"],["Q","Olhar para tr\xE1s"],["G","Gravar drone"],["Esc","Garagem"]];return dt("M591 57Q485 64 485 178V279Q488 400 595 401Q699 402 705 277V180Q705 62 591 57Z","url(#face)","#9baec1",3)+dt("M590 63Q490 67 491 175V204L588 196Z","url(#shell)")+dt("M600 63Q701 67 699 175V204L601 196Z","url(#side)")+an(576,98,38,91,19,"#0e1723")+an(583,109,24,60,12,"url(#face)",ln)+Array.from({length:6},(t,n)=>dt("M587 "+(117+9*n)+"h16","none","#748191")).join("")+It(537,154,"F",30,"#152034")+It(651,154,"E",30,"#152034")+It(595,253,"V",30,ln)+It(595,282,"Especial",21)+It(595,306,"Clique central",19,ss)+It(595,351,"\u2194",31,ln)+It(595,374,"Arrastar \xB7 Olhar",17)+It(486,37,"Metralhadora",22,ss)+It(711,37,"Arma equipada",22,ln)+dt("M486 50l45 62","none",ss)+dt("M707 50l-53 62","none",ln)+i.map(([t,n],s)=>{let r=s<6?20:859,o=34+70*(s%6);return an(r,o-23,100,48,8,"#10192b","#65798c")+an(r+3,o-21,94,39,6,"url(#face)")+It(r+50,o+6,t,22,s<6?ss:ln)+It(r+118,o+8,n,23,ur,"start")}).join("")}function ZM(){let i=an(295,72,610,300,35,"#111722","#8696ac")+an(306,83,588,278,26,"url(#sunset)")+dt("M306 195l53-34 29 18 54-45 51 45 26-7 52 33 103-61 38 22 41-24 75 32 66-24v179q0 32-26 32H332q-26 0-26-32Z","#964c35")+dt("M306 211l588-9v132q0 27-26 27H332q-26 0-26-27Z","#b97046")+dt("M575 207L414 361H760L618 207Z","#d89a64")+dt("M565 271l10-34h49l12 34","none","#202b3a",6)+an(555,260,90,35,6,"#1c2432")+an(561,265,78,12,3,"#2876e6")+[552,629].map(e=>an(e,270,20,38,3,"#151925")+an(e+1,273,18,5,2,"#ff584b")).join("")+an(332,101,84,30,6,"#141f30")+It(374,122,"DRONE",17)+an(766,101,108,30,6,"#16283e")+It(820,122,"C\xC2MERA",17)+an(788,165,86,32,6,"#123e52")+It(831,187,"SEGUIR",17,ss);for(let[e,t,n,s,r]of[[325,295,54,"\u25C0"],[386,295,54,"\u25B6"],[325,244,54,"\xAB"],[386,244,54,"\xBB"],[665,245,52,"ESP",ln],[723,245,45,"TIRO","#c3381b"],[775,245,47,"ITEM","#06657b"],[828,245,54,"N\u2082O"],[690,298,74,"DRIFT"],[772,298,45,"R\xC9"],[823,298,59,"G\xC1S",ln]])i+=an(e,t,n,40,9,r||"#1b2330")+It(e+n/2,t+26,s,17,r===ln?"#151e2a":ur);return i+en(0,51,"Gravar v\xEDdeo",["Drone \xB7 Sem \xE1udio"],340,112,316)+en(0,154,"Olhar ao redor",["Arraste na pista"],479,201,336)+en(0,260,"Esquiva da Vespa",["\xAB   ou   \xBB"],323,263,312)+en(0,376,"Virar",["Segure \u25C0 ou \u25B6"],334,335,306)+en(1,51,"Trocar c\xE2mera",["Cabine ou externa"],329,114,297)+en(1,163,"Perseguir",["Toque em Seguir"],326,179,299)+en(1,257,"Combate e nitro",["Especial \xB7 Tiro","Arma equipada \xB7 Nitro"],320,265,298)+en(1,376,"Pilotagem",["Drift \xB7 R\xE9 \xB7 G\xE1s"],323,338,298)}var Hc=["Quest 3","GameSir","Teclado e mouse","Celular","Como jogar"],KM=["Menu ou Y pausa. Segure Y para o guia. Para repor o carro, abra o menu de pausa.","\u2190 \u2192 carro\u3000 \xB7\u3000 Anal\xF3gico D gira\u3000 \xB7\u3000 X modo\u3000 \xB7\u3000 Y arma\u3000 \xB7\u3000 A pilotar","Garagem \xB7 \u2190 \u2192 carro \xB7 Arraste para girar \xB7 T modo \xB7 E arma \xB7 Enter pilotar \xB7 H guia \xB7 M m\xFAsica.","Os bot\xF5es de toque aparecem em paisagem quando n\xE3o h\xE1 controle conectado.","Ao vencer ou perder, pressione A ou Enter para a revanche."],$M=[["Coroa","Passe pelo feixe dourado. Some 90 segundos de posse para vencer. Se o l\xEDder explodir, a coroa cai."],["Seguir","Com a dire\xE7\xE3o neutra, acelere at\xE9 9 km/h e mire no rival entre 6 e 135 m. Esterce para retomar o controle."],["Mira","O losango antecipa o disparo. Verde indica alinhamento. Voc\xEA controla os tiros e o acelerador."],["Arsenal","Escolha a arma na garagem. Caixas azuis trocam a carga. Cada carro tem um especial ofensivo com recarga pr\xF3pria."],["Domo","Volte ao centro quando a malha ficar laranja. O contato destr\xF3i o carro e devolve a coroa ao centro."],["Nitro e drone","Solte o nitro para recarregar. No modo tela, use Drone ou G para gravar sem \xE1udio. Salve o v\xEDdeo antes de sair."]];function $m(i,e){let t=0,n=i.querySelector("nav"),s=i.querySelector("article"),r=i.querySelector("aside"),o=[Km,qM,YM,ZM];function a(l){t=(l+Hc.length)%Hc.length,Array.from(n.children).forEach((c,u)=>c.setAttribute("aria-pressed",u===t)),s.innerHTML=t===4?'<div class="rules">'+$M.map(([c,u],h)=>`<div><strong>0${h+1}\u3000${c}</strong><p>${u}</p></div>`).join("")+"</div>":`<svg role="img" aria-label="Comandos de ${Hc[t]}" viewBox="0 0 1200 440" xmlns="http://www.w3.org/2000/svg">${Zm}${o[t]()}</svg>`,r.textContent=KM[t],s.scrollTop=0}return Hc.forEach((l,c)=>{let u=document.createElement("button");u.textContent=l,u.onclick=()=>a(c),n.append(u)}),i.querySelector("#close").onclick=e,{open(l){i.hidden=!1,a(l),i.querySelector("#close").focus({preventScroll:!0})},move:l=>a(t+l)}}function jm(){return`<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1280" viewBox="0 0 1200 640">
 ${Zm}${an(2,2,1196,636,35,"#0c1626","#618099")}
 ${It(38,59,"CONTROLES",37,ur,"start")}${It(1162,57,"QUEST 3    /    PAUSA",25,ln,"end")}
 ${dt("M38 85H1162M38 550H1162","none","#42546a")}
 <g transform="translate(0 93)">${Km()}</g>
 ${It(38,602,"Teste os bot\xF5es",26,ss,"start")}${It(1162,602,"Y   \u2022   Voltar \xE0 pista",27,ln,"end")}
 </svg>`}function Jm(i,e){let t=new ct,n=[];t.name="Guia Quest",t.visible=!1,e.add(t),t.position.set(0,0,-1.64);let s=null,r=!1,o=!1,a=!1;function l(k,R,I){let F=new Fe(k,new qe({...R,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return F.renderOrder=1e4+I,F.frustumCulled=!1,t.add(F),F}function c(){if(t.children.length)return;l(new Wn(5,16,12),{color:198419,side:Wt,opacity:.69},0);let k="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(jm()),R=new Ki().load(k,()=>{o=!0});R.colorSpace=st,R.anisotropy=4,u=l(new xt(1.88,1.0026667),{map:R},1);for(let I=0;I<2;I++)for(let[F,Y,Q,ne,j]of[[0,570,156,15,1.95],[1,482,254,24,1.45],[3,460,118,35,1],[4,468,186,22,1],[5,514,145,22,1]]){let ce=l(new Ys(ne*.001566667,.004,8,40),{color:I?16763698:4258559},2);ce.position.set((I?600-Y:Y-600)*.001566667,(227-Q)*.001566667,.004),ce.scale.y=j,n.push({ring:ce,s:I,i:F})}}let u,h,d,p,g=0,x="",m={},f=!1,y=new Dn,v=new D,M=new vt,w=["Continuar","Controles","Repor carro","Voltar \xE0 garagem","Sair do VR"],A=new D(0,1,0),E=new ct;i.add(E);function T(k,R,I){let F=new Fe(k,new qe({color:R,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return F.renderOrder=1e4+I,F.visible=!1,E.add(F),F}let _=["left","right"].map((k,R)=>{let I=R?16763973:4779775,F=T(new Hn(.0016,.0016,1,8),I,4),Y=T(new Wn(.009,12,8),I,5);return F.name="Raio "+k,Y.name="Cursor "+k,{line:F,dot:Y,side:k,color:I}});function S(){E.visible=!1}function U(k,R,I,F){E.visible=!0,i.updateWorldMatrix(!0,!0);let Y=-1,Q=-1;for(let{side:ne,color:j,line:ce,dot:P}of _){ce.visible=P.visible=!1;let ve=Array.from(k.session.inputSources).find(me=>me.handedness===ne&&me.targetRaySpace&&me.gamepad),_e=ve&&k.getPose(ve.targetRaySpace,R)?.transform;if(!_e)continue;v.set(0,0,-1).applyQuaternion(M.copy(_e.orientation)),y.ray.set(_e.position,v).applyMatrix4(i.matrixWorld);let re=y.intersectObject(x==="result"?N:x==="pause"?h:u,!1)[0],he=re?re.distance:1.35;if(ce.visible=!0,ce.scale.y=he,ce.position.copy(_e.position).addScaledVector(v,he/2),ce.quaternion.setFromUnitVectors(A,v),!re)continue;if(P.visible=!0,P.position.copy(_e.position).addScaledVector(v,he-.004),P.material.color.setHex(j),x==="result"){let me=re.uv.x*1280-46,Oe=(1-re.uv.y)*464;if(Oe<330||Oe>430||me<0||me>1188||me%608>580)continue;Y=Math.floor(me/608)}else{if(x!=="pause"||re.uv.x<.064||re.uv.x>.936)continue;let me=(1-re.uv.y)*1100-210;if(me<0||me>=w.length*144||me%144>128)continue;Y=Math.floor(me/144)}P.material.color.setHex(16777215);let Ke=ne==="left"?"l":"r";I[Ke]&&!F[Ke]&&Q<0&&(Q=Y)}return{hover:Y,chosen:Q}}let N,B,z,G=["REPETIR","GARAGEM"];function H(k){if(!N){let I=document.createElement("canvas");I.width=1280,I.height=464,z=I.getContext("2d"),B=new Ct(I),B.colorSpace=st,N=l(new xt(1.48,.5365),{map:B},3),N.name="Posse final",N.position.y=.09}let R=z;R.fillStyle="#091523",R.fillRect(0,0,1280,464),R.fillStyle="#ffca32",R.fillRect(0,0,1280,9),R.font="76px Race",R.fillText(k[0].me?"VIT\xD3RIA":"DERROTA",46,93),R.fillStyle="#cbdff2",R.font="bold 33px Bar",R.textAlign="right",R.fillText("COROA    /    TEMPO DE POSSE",1230,81),k.forEach(({me:I,name:F,seconds:Y},Q)=>{let ne=120+Q*94;R.fillStyle="#172c42",R.fillRect(46,ne,1188,84),R.fillStyle=Q?"#acc4d7":"#ffcc39",R.fillRect(46,ne,8,84),R.textAlign="left",R.font="bold 44px Bar",R.fillText(Q+1+"\xBA    "+(I?"VOC\xCA":"CPU")+"   /   "+F.toUpperCase(),82,ne+55,530),R.fillStyle="#091523",R.fillRect(620,ne+35,370,14),R.fillStyle=Q?"#81deff":"#ffcc39",R.fillRect(620,ne+35,370*Y/90,14),R.textAlign="right",R.fillText(Y.toFixed(2).replace(".",",")+" s",1198,ne+55)}),R.textAlign="center",R.font="bold 48px Bar",G.forEach((I,F)=>{R.fillStyle=F===g?"#ffca32":"#294663",R.fillRect(46+F*608,330,580,100),R.fillStyle=F===g?"#081421":"white",R.fillText(I,336+F*608,395)}),R.textAlign="left",B.needsUpdate=!0}function $(k){c(),S(),x="result",g=0,f=!0,t.visible=!0;for(let R of t.children)R.visible=!1;H(k),N.visible=!0}function W(k,R,I,F,Y,Q){let{hover:ne,chosen:j}=U(k,R,{l:I?.buttons[0]?.value>.5,r:F?.buttons[0]?.value>.5},m),ce=!!(F?.buttons[4]?.pressed||Q?.buttons[0]?.pressed),P=!!(F?.buttons[5]?.pressed||Q?.buttons[1]?.pressed),ve=I?.axes[2]||F?.axes[2]||Q?.axes[0]||0,_e={a:ce,b:P,axis:ve,l:I?.buttons[0]?.value>.5,r:F?.buttons[0]?.value>.5,hover:ne},re=m;if(m=_e,f)return f=!!(ce||P||_e.l||_e.r),-1;let he=g;return ne>=0&&ne!==re.hover&&(he=ne),Math.abs(ve)>.62&&Math.abs(re.axis||0)<.62&&(he=ve>0?1:0),he!==g&&(g=he,H(Y)),j>=0?j:P&&!re.b?1:ce&&!re.a?g:-1}function O(k){if(!h){let I=document.createElement("canvas");I.width=1e3,I.height=1100,p=I.getContext("2d"),d=new Ct(I),d.colorSpace=st,h=l(new xt(1.05,1.155),{map:d},3)}let R=p;R.fillStyle="#091626",R.fillRect(0,0,1e3,1100),R.fillStyle="#ffc538",R.fillRect(0,0,12,1100),R.font="bold 34px Bar",R.fillText("CROWN CRASH     /     QUEST 3",64,72),R.fillStyle="white",R.font="88px Race",R.fillText(k?"FIM DE PARTIDA":"PAUSA",64,170),w.forEach((I,F)=>{R.fillStyle=F===g?"#ffc538":"#182e47",R.fillRect(64,210+F*144,872,128),R.fillStyle=F===g?"#081524":"white",R.font="bold 45px Bar",R.fillText((F===g?"\u203A   ":"")+(k&&F===0?"Ver resultado":I),99,291+F*144)}),R.fillStyle="#93e0ff",R.font="bold 31px Bar",R.fillText("Anal\xF3gico + A    /    Aponte e use o gatilho",64,1e3),R.fillText("Menu ou Y para fechar",64,1051),d.needsUpdate=!0}function K(k,R,I,F){S(),t.children[0].visible=!0,N&&(N.visible=!1),x=k,t.visible=!0,f=!0,g=0,x==="pause"&&O(F),u.visible=x==="guide";for(let Y of n)Y.ring.visible=!1;h&&(h.visible=x==="pause"),t.updateWorldMatrix(!0,!0)}function se(){S(),s=null,r=a=t.visible=f=!1,x="",m={}}function ae(){S(),x="",t.visible=!1,a=!0}function ue(k,R,I,F,Y,Q){let ne=!!I?.buttons[5]?.pressed,j=!!I?.buttons[7]?.pressed,ce=!!F?.buttons[4]?.pressed,P=!!F?.buttons[5]?.pressed,ve=I?.axes[3]||F?.axes[3]||0,_e={down:ne,menu:j,a:ce,b:P,stick:ve,l:(I?.buttons[0]?.value||0)>.5,r:(F?.buttons[0]?.value||0)>.5},re=m;m=_e;let he=ce||P||j||ne||[I,F].some(it=>it&&(it.buttons[0]?.value>.12||it.buttons[3]?.pressed||it.buttons[4]?.pressed||Math.hypot(it.axes[2],it.axes[3])>.3));if(a)return a=!!he,!0;if(!ne&&r&&(r=!1,s=null),Y||j&&!re.menu||t.visible&&ne&&!re.down)return s=null,r=ne,t.visible?ae():K(Y&&o?"guide":"pause",k,R,Q.winner),!0;if(!t.visible)return ne&&!r?(s??=performance.now(),performance.now()-s>=600&&(r=!0,K(o?"guide":"pause",k,R,Q.winner))):!ne&&s!==null&&(s=null,I&&K("pause",k,R,Q.winner)),t.visible;let{hover:Ke,chosen:me}=U(k,R,_e,re);if(x==="guide"){for(let{ring:it,s:Qe,i:L}of n){let b=Qe?F:I;it.visible=!!b&&(b.buttons[L]?.value>.12||L===3&&Math.hypot(b.axes[2],b.axes[3])>.35)}return!0}if(f)return f=!!he,!0;if(P&&!re.b)return ae(),!0;_e.hover=Ke;let Oe=g;return Ke>=0&&Ke!==re.hover&&(Oe=Ke),Math.abs(ve)>.65&&Math.abs(re.stick||0)<.65&&(Oe=(g+Math.sign(ve)+w.length)%w.length),g!==Oe&&(g=Oe,O(Q.winner)),ce&&!re.a&&(me=g),me<0||(me===1?o&&K("guide",k,R,Q.winner):(ae(),me===2&&!Q.winner&&Q.recover(),me===3&&(se(),Q.garage()),me===4&&Q.exit())),!0}return{prepare:c,reset:se,step:ue,finish:$,resultInput:W,get visible(){return t.visible},get page(){return x},get selected(){return g}}}var ya=90;function Qm(i){let e=new D,t=new D;return{spot:e,holder:null,winner:null,enabled:!1,reset(s,r,o){this.enabled=o,this.winner=this.holder=null,this.players=[s,r],s.possession=r.possession=0,this.home()},home(){e.set(0,i(0,16)+1,16),t.copy(e)},drop(s,r=!1){this.holder===s&&(this.holder=null,r||Math.hypot(s.p.x,s.p.z)>200?this.home():e.copy(t),e.y=i(e.x,e.z)+1)},step(s){if(!this.enabled||this.winner)return;if(!this.holder){let o=16;for(let a of this.players){let l=a.p.distanceToSquared(e);a.group.visible&&a.dead<=0&&l<o&&(o=l,this.holder=a,t.copy(e))}}let r=this.holder;r&&(e.copy(r.p),r.ground>=2&&r.p.y-i(r.p.x,r.p.z)<2.6&&t.copy(r.p),r.possession+=s,r.possession>=ya-1e-6&&(r.possession=ya,this.winner=r))},bearing(s){let r=this.holder===s?s.enemy.p:e;if(this.holder===s&&!s.enemy.group.visible)return"PROTEJA";let o=r.x-s.p.x,a=r.z-s.p.z,l=Math.atan2(s.dir.x*a-s.dir.z*o,s.dir.x*o+s.dir.z*a);return["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(8+Math.round(l*4/Math.PI))%8]+" "+Math.round(Math.hypot(o,a))+" m"}}}function eg(i){let e=new ct,t=[],n=[];for(let l=0;l<16;l++){let c=l*Math.PI/8,u=l%2?.37:1;t.push(.83*Math.sin(c),0,.83*Math.cos(c),Math.sin(c),u,Math.cos(c));let h=l*2,d=(h+2)%32;n.push(h,d,h+1,h+1,d,d+1)}let s=new Tt;s.setAttribute("position",new lt(t,3)),s.setIndex(n),s.computeVertexNormals();let r=new Qt({color:16759312,emissive:16755712,emissiveIntensity:1.16,metalness:.61,roughness:.24,side:Vt});e.add(new Fe(s,r));let o=new Fe(new Ys(.83,.11,6,32),r);o.rotation.x=Math.PI/2,e.add(o);let a=new Fe(new Hn(.12,1,14,10),new qe({color:16761392,transparent:!0,opacity:.22,depthWrite:!1,blending:yn}));return a.position.y=5,e.add(a),i.add(e),(l,c,u,h)=>{e.visible=u&&l.enabled&&!h,e.visible&&(a.visible=!l.holder,e.position.copy(l.spot),e.position.y+=(l.holder?2.65:1.05)+Math.sin(c*3)*.18,e.scale.setScalar(l.holder?.83:1.35),e.rotation.y=c*1.8)}}function tg(i,e=!1){let t=document.createElement("canvas");t.width=1024,t.height=160;let n=t.getContext("2d"),s=new Ct(t);s.colorSpace=st;let r=new Fe(new xt(e?.39:.278,e?.061:.06),new qe({map:s,toneMapped:!1,depthTest:!e,depthWrite:!1,transparent:!0}));r.name=e?"Resultado VR":"Placar VR",e?(r.position.set(0,-.108,-.69),r.renderOrder=999):(r.position.set(-.344,-.116,-.695),r.rotation.y=.32),r.visible=!1,i.add(r);let o="";return(a,l,c)=>{r.visible=a,!(!a||o===l+c)&&(o=l+c,n.fillStyle="#091420",n.fillRect(0,0,1024,160),n.textAlign="center",n.font="bold 58px sans-serif",n.fillStyle="#ffcc32",n.fillText(l,512,66,992),n.font="bold 50px sans-serif",n.fillStyle="#baf5ff",n.fillText(c,512,135,992),s.needsUpdate=!0)}}var va=We.clamp;function Xc(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function jM(){let e=Xc(822),t=new Float32Array(256*256),n=new Uint8Array(256*256*4);for(let o=4;o<=128;o*=2){let a=Float32Array.from({length:o*o},()=>e()-.5);for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=c*o/256,h=l*o/256,d=Math.floor(u),p=Math.floor(h),g=u-d,x=h-p,m=g*g*(3-2*g),f=x*x*(3-2*x),y=(d+1)%o,v=(p+1)%o;t[l*256+c]+=((1-f)*((1-m)*a[p*o+d]+m*a[p*o+y])+f*((1-m)*a[v*o+d]+m*a[v*o+y]))*(4/o)**.62}}let s=(o,a)=>t[(o&255)+256*(a&255)];for(let o=0;o<256*256;o++){let a=o%256,l=o>>8;n[o*4]=va(128+820*(s(a+1,l)-s(a-1,l)),0,255),n[o*4+1]=va(128+820*(s(a,l+1)-s(a,l-1)),0,255),n[o*4+2]=va(128+t[o]*178,0,255),n[o*4+3]=va(128+550*(s(a,l)-s(a+4,l+3)),0,255)}let r=new Vn(n,256,256);return r.wrapS=r.wrapT=hn,r.generateMipmaps=!0,r.magFilter=bt,r.minFilter=ch,r.needsUpdate=!0,r}function ng(i,e,t){let n=e.geometry.attributes.position,s=129,r=new Uint8Array(s*s);for(let g=0;g<n.count;g++){let x=Math.round(n.getX(g)/4)+64,m=Math.round(n.getZ(g)/4)+64;r[m*s+x]=va(-n.getY(g)*700,0,255)}let o=new Vn(r,s,s,to);o.magFilter=o.minFilter=bt,o.needsUpdate=!0;let a=document.createElement("canvas");a.width=a.height=256;let l=a.getContext("2d"),c=new Ct(a);c.flipY=!1,c.generateMipmaps=!1,c.minFilter=bt,l.fillStyle="black",l.fillRect(0,0,256,256);let u={time:{value:0},bed:{value:o},detail:{value:jM()},tracks:{value:c}};i.material=new Bt({uniforms:u,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 worldPos;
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
 }`}),i.renderOrder=-1;let h=0,d=0,p=new D;return(g,x)=>{if(u.time.value=g,g-h<1/32)return;let m=g-h;h=g,d>0&&(l.fillStyle="rgba(0,0,0,"+(1-Math.exp(-m*2.25))+")",l.fillRect(0,0,256,256),d-=m,c.needsUpdate=!0,d<=0&&(l.fillStyle="black",l.fillRect(0,0,256,256)));for(let f of t){if(!x||!f.group.visible||!f.wet||!f.ground||f.vel.length()<.7)continue;let y=Math.min(1,f.vel.length()/17);for(let v=0;v<4;v++){if(!f.vc.GetWheel(v).HasContact())continue;f.wheels[v].getWorldPosition(p);let M=(p.x-4)*256/46,w=(p.z+19)*256/46;l.save(),l.translate(M,w),l.rotate(-Math.atan2(f.vel.x,f.vel.z)),l.fillStyle="rgba(255,255,255,"+(.27+.68*y)+")",l.beginPath(),l.ellipse(0,-2,f.k?3:2,3+y*6,(v%2?-1:1)*.41,0,Math.PI*2),l.fill(),l.restore()}d=2,c.needsUpdate=!0}}}function ig(i,e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));for(let[s,[r,o]]of Object.entries(n)){let[a,l]=s.split("/"),c=i[a].getObjectByName(l),u=4+t;u+=r,(c.isMesh?[c]:c.children).forEach(({geometry:d,material:p},g)=>{let x=o[g];if(d.attributes.position.count!==x)throw Error("Bake incompat\xEDvel \u2022 "+s);let m=new Uint8Array(3*x),f=new Uint8Array(e,u,x);for(let y=0;y<x;y++)m.fill(f[y],3*y,3*y+3);u+=x,d.setAttribute("color",new gt(m,3,!0)),p.vertexColors=!0})}}function sg(){let e=Xc(691),t=new Uint8Array(256*256*4),n=new Float32Array(256*256);for(let a of[4,8,16,32,64,128,256]){let l=Float32Array.from({length:a*a},()=>e()-.5);for(let c=0;c<256;c++)for(let u=0;u<256;u++){let h=u*a/256,d=c*a/256,p=Math.floor(h),g=Math.floor(d),x=(p+1)%a,m=(g+1)%a,f=h-p,y=d-g;f*=f*(3-2*f),y*=y*(3-2*y),n[c*256+u]+=((1-y)*(l[g*a+p]*(1-f)+l[g*a+x]*f)+y*(l[m*a+p]*(1-f)+l[m*a+x]*f))*(4/a)**.46}}let s=(a,l)=>n[(l&255)*256+(a&255)],r=a=>We.clamp(a,0,255);for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=4*(a*256+l);t[c]=r(128+(s(l+1,a)-s(l-1,a))*596),t[c+1]=r(128+(s(l,a+1)-s(l,a-1))*596),t[c+2]=r(128+s(l,a)*150),t[c+3]=r(127+170*(e()-.5))}let o=new Vn(t,256,256);return o.wrapS=o.wrapT=hn,o.generateMipmaps=!0,o.minFilter=vn,o.magFilter=bt,o.needsUpdate=!0,o}function rg(i,e){let t=i.material,n=i.geometry,s=t.name.startsWith("Strata"),r=["Tread","Rubber"].includes(t.name),o=["Cobalt","Inferno","Ochre","Volta","Laguna","Copper","Sulfur","Pearl"].includes(t.name);if(s||r||o){if(!n.userData.projected){let a=n.attributes.position,l=n.attributes.normal,c=new Float32Array(a.count*2),u=s?.092:r?3.4:1.3;for(let h=0;h<a.count;h++){let d=Math.abs(l.getX(h)),p=Math.abs(l.getY(h)),g=Math.abs(l.getZ(h));c[h*2]=(d>p&&d>g?a.getZ(h):a.getX(h))*u,c[h*2+1]=(p>d&&p>g?a.getZ(h):a.getY(h))*u}n.setAttribute("uv1",new gt(c,2)),n.userData.projected=!0}t.normalMap=e,t.normalScale.setScalar(s?.48:r?.32:.028),t.roughnessMap=e,t.roughness=s?.92:r?.9:t.name==="Sulfur"?.35:.32,t.onBeforeCompile=a=>{Yh(a),a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`
   vec4 patchTex=texture2D(roughnessMap,vRoughnessMapUv);
   float roughnessFactor=roughness*(.55+.51*patchTex.b+.15*patchTex.a);
   diffuseColor.rgb*=.99+${s?".48":r?".21":".052"}*(patchTex.b-.5);
  `)},t.customProgramCacheKey=()=>s?"rock12":r?"tyre12":"coat12"}}function og(i,e,t,n){let s=new on(new xt(1,1).rotateX(-Math.PI/2),new qe({map:t,transparent:!0,depthWrite:!1,color:1969684,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-2}),e.length*4);s.frustumCulled=!1,s.instanceMatrix.setUsage(es),i.add(s);let r=new D,o=new Be;return()=>{s.count=0;for(let a of e)if(a.group.visible&&a.ground){let l=a.k===1?1.32:.84;for(let c=0;c<4;c++){if(!a.vc.GetWheel(c).HasContact())continue;r.copy(a.wheels[c].position).applyQuaternion(a.group.quaternion).add(a.p);let{x:u,z:h}=r,d=n(u,h);r.y-d>1.05||(o.makeScale(l,1,l),o.elements[1]=l*(n(u+.5,h)-n(u-.5,h)),o.elements[9]=l*(n(u,h+.5)-n(u,h-.5)),s.setMatrixAt(s.count++,o.setPosition(u,d+.018,h)))}}s.instanceMatrix.needsUpdate=!0}}function ag(i,e,t){let n=Xc(831),s=new ht,r=[];for(let p=0;p<8;p++){let g=n()*6.28,x=.22*Math.sin(g),m=.22*Math.cos(g),f=.32+n()*.51;r.push(x-.037,0,m,x+.037,0,m+.041,x*2.1,f,m*2.1)}let o=new Tt;o.setAttribute("position",new lt(r,3)),o.computeVertexNormals();let a=new on(o,new xi({color:11963209,side:Vt}),1500),l=new on(new ta(1,0),new xi({color:10706491}),800);a.count=l.count=0;let c=new Ue;for(let[p,,g,x,m,f,y=0]of e)if(!(m<15||x<6||f<6))for(let v=0;v<76;v++){let M=n()*6.28,w=1.03+n()**2*.48,A=Math.cos(M)*x*w*.6,E=Math.sin(M)*f*w*.6,T=p+A*Math.cos(y)+E*Math.sin(y),_=g-A*Math.sin(y)+E*Math.cos(y),S=v%3?a:l,U=.32+n()*.85;s.position.set(T,t(T,_)-.063,_),s.rotation.set(0,n()*6.28,0),S===a?s.scale.setScalar(U):s.scale.set(U*.63,U*.33,U*.42),s.updateMatrix(),S.setColorAt(S.count,c.setScalar(.44+n()*.78)),S.setMatrixAt(S.count++,s.matrix)}let u=[a,l].map(p=>(p.receiveShadow=!0,i.add(p),{b:p,n:p.count,mat:p.instanceMatrix.array.slice(),rgb:p.instanceColor.array.slice()})),h=new D(1/0,0,0),d;return(p,g)=>{if(!(g===d&&(!g||p.distanceToSquared(h)<64))){d=g,h.copy(p);for(let{b:x,n:m,mat:f,rgb:y}of u){let v=0;for(let M=0;M<m;M++){let w=16*M,A=f[w+12]-p.x,E=f[w+14]-p.z;if(!(g&&A*A+E*E>11025)){for(let T=0;T<16;T++)x.instanceMatrix.array[v*16+T]=f[w+T];for(let T=0;T<3;T++)x.instanceColor.array[v*3+T]=y[M*3+T];v++}}x.count=v,x.visible=v>0,x.instanceColor.needsUpdate=x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere()}}}}function lg(i,e,t){let n=[[.46,.12,1.982,.46,.38,-1.994],[1.018,.346,2.491,1.161,.66,-2.61],[.731,.31,2.51,.801,.21,-2.522],[.616,.239,2.353,.814,.227,-2.486],[.989,.047,2.32,.66,.43,-2.253]],s=new Js,r=new xt;s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv);let o=()=>new Gn(new Float32Array(128),4).setUsage(es),a=o(),l=o();s.setAttribute("spot",a),s.setAttribute("rgba",l);let c=new Fe(s,new Bt({uniforms:{halo:{value:t}},transparent:!0,blending:yn,depthWrite:!1,vertexShader:`attribute vec4 spot,rgba;varying vec4 ink;varying vec2 st;
  void main(){vec4 v=viewMatrix*vec4(spot.xyz,1.);v.xy+=position.xy*spot.w;ink=rgba;st=uv;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform sampler2D halo;varying vec4 ink;varying vec2 st;
  void main(){float s=texture2D(halo,st).a;gl_FragColor=vec4(ink.rgb,ink.a*s*s);}`}));c.frustumCulled=!1,i.add(c);let u=new D,h=[],d=[];for(let x of e)x.group.traverse(m=>{m.material?.name==="Tail"&&(h[x.k]=m.material),m.material?.name==="Ion"&&(d[x.k]=m.material)});let p;function g(x,m,f,y,v,M,w,A,E){u.set(m,f,y).applyQuaternion(x.group.quaternion).add(x.p),a.setXYZW(p,u.x,u.y,u.z,v),l.setXYZW(p++,M,w,A,E)}return x=>{p=0;for(let m of e)if(m.group.visible){let[f,y,v,M,w,A]=n[m.k],E=m.dodgeTicks>0||m.nitro;h[m.k]&&(h[m.k].emissiveIntensity=m.brakeLight?5:1.15),d[m.k]&&(d[m.k].emissiveIntensity=E?3.8:1.12);for(let T of[-1,1])g(m,f*T,y,v,.76,.74,.89,1,.37),g(m,M*T,w,A,m.brakeLight?.97:.57,1,.11,.025,m.brakeLight?.88:.42),m.k===1&&g(m,.938*T,1.814,.519,.78,1,.41,.04,.14+.71*Math.pow(.5+.5*T*Math.sin(x*6),4)),m.k===4&&g(m,.658*T,.08,-2.384,E?1.19:.82,.03,.79,1,E?.76:.32)}s.instanceCount=p,a.needsUpdate=l.needsUpdate=!0}}function Yh(i){i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",$e.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z=1.;mapN.xy *= normalScale;"))}function cg(i,e){return i.k!==2||i.dead>0?!1:(i.coolRepair=Math.max(0,(i.coolRepair||0)-e),i.coolRepair||i.hp>=(i.maxHP||100)||i.ground<3||i.vel.lengthSq()>6.25?(i.repair=0,!1):(i.repair=(i.repair||0)+e,i.repair+1e-6<3?!1:(i.hp=Math.min(i.maxHP||100,i.hp+22),i.coolRepair=26,i.repair=0,!0)))}var Ei=(...i)=>new D(...i),Yc=()=>new vt,fg=Ei(1,0,0),Iw=Ei(0,1,0),JM=Ei(0,0,1),Ts=Math.PI,Zh=Ei(0,-.379,-.458),qc=Yc().setFromAxisAngle(fg,-.29),QM=qc.clone().invert(),ug=Ei(.416,-.42,-.31),Kh=Ei(.416,-.285,-.279),$h=.181,Ma=1.36,Sa=We.clamp,hg=i=>Math.atan2(Math.sin(i),Math.cos(i));function e1(){let i=[-1,1].map(t=>({sign:t,held:!1,near:!1,pos:Ei(),q:Yc(),tracked:!1,anchor:0,releaseTime:0,missing:0,lever:!1})),e={hands:i,angle:0,manual:!1,reset(){e.manual=!1,e.angle=e.pull=0,e.brake=!1;for(let t of i)t.held=t.near=t.tracked=!1,t.grip=t.releaseTime=t.missing=0,t.lever=t.released=!1,t.was=void 0},step(t,n,s,r){let o=0,a=0,l=!1;s=Math.min(s,.05),e.pull=e.pull||0,r&&(e.manual=!1);for(let u of i){let h=t?.[u.sign<0?0:1];if(!h||r){if(u.missing+=s,!r&&u.tracked&&u.missing<.35)continue;u.held=u.lever=u.tracked=u.near=!1,u.grip=u.releaseTime=u.trigger=0,u.touch=!1;continue}let d=u.missing>0;u.missing=0,u.tracked=!0,u.pos.copy(h.pos),u.q.copy(h.q),u.grip=h.grip,u.trigger=h.trigger,u.touch=h.touch,u.releaseTime=u.grip<.28?u.releaseTime+s:0,u.grip<.28&&(u.lever=u.released=!1,u.releaseTime>=.055&&(u.held=!1));let p=u.sign===1&&u.pos.distanceTo(Kh)<.105;if(p&&!u.released&&!u.held&&!u.lever&&u.grip>.58&&(u.lever=!0,u.startZ=u.pos.z,e.manual=!0,h.pulse?.()),u.lever&&u.pos.distanceTo(Kh)>.28&&(u.lever=!1,u.released=!0),u.lever){u.near=!0;continue}let g=u.pos.clone().sub(Zh).applyQuaternion(QM),x=Math.atan2(g.y,g.x),m=Math.hypot(g.x,g.y),f=Math.hypot(m-$h,g.z);if(u.near=p||f<(u.near?.13:.115)&&m>.085,u.held&&f>.3&&(u.held=!1),!u.released&&!p&&!u.held&&u.near&&u.grip>.58){let y=i[u.sign<0?1:0];(!y.held||Math.abs(hg(x-y.anchor-e.angle))>.61)&&(u.held=!0,u.rebase=!1,u.anchor=u.reference=x-e.angle,e.manual=!0,h.pulse?.())}if(u.held){if(m<.055||u.releaseTime){u.rebase=!0;continue}let y=hg(x-u.reference-e.angle);d||u.rebase?(u.reference=x-e.angle,u.rebase=!1,l=!0):o+=Sa(y,-.5,.5),a++}}let c=i[1];if(e.pull=We.damp(e.pull,c.lever?Sa((c.pos.z-c.startZ-.01)/.09,0,1):0,28,s),e.brake=c.lever&&e.pull>(e.brake?.25:.48),a){let u=l?0:o/a,h=Math.sign(u)*Math.max(0,Math.abs(u)-.024),d=1-Math.exp(-s*(18+Math.min(32,Math.abs(h)*190)));e.angle=Sa(e.angle+Sa(h*d,-8*s,8*s),-Ma,Ma)}else{if(i.some(u=>u.held))return-e.angle/Ma;e.angle=We.damp(e.angle,-Ma*n,17,s)}return a?-e.angle/Ma:n}};return e}function pg(i,e,t){let n=i.geometry,s=n.attributes.position;n.computeBoundingBox();let r=n.boundingBox.max.x,o=n.boundingBox.max.y,a=[];for(let u=0;u<s.count;u++)a.push(.5+.5*s.getX(u)/r,.5+.5*s.getY(u)/o);n.setAttribute("uv",new lt(a,2));let l=document.createElement("canvas");l.width=e,l.height=t;let c=new Ct(l);return c.colorSpace=st,c.generateMipmaps=!1,c.minFilter=bt,i.material=new qe({map:c,toneMapped:!1}),{c:l.getContext("2d"),map:c}}function En(i,e,t,n,s,r="#edf7ff",o="Bar"){i.fillStyle=r,i.font=s+"px "+o+",sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}function dg(i,e){let{c:t,map:n}=pg(i,512,512),s=e?8:200,r=document.createElement("canvas");r.width=r.height=512;let o=r.getContext("2d"),a="",l="";return function(c,u,h){let d=u+(h?e?Math.round(h.heat*100)+"/"+h.hot:Math.ceil(h.recharge*30/13)+"/"+Math.ceil(h.recharge):Math.round(c*400/s));if(d!==l){if(l=d,h){t.fillStyle="#071118",t.fillRect(0,0,512,512);let p=e?h.heat:1-(h.recharge||0)/13,g=e?h.hot?"#ff4826":u:"#73f9ff";t.lineWidth=29;for(let x=0;x<30;x++){let m=Ts*(.72+x*.052);t.strokeStyle=x/30<p?g:"#223844",t.beginPath(),t.arc(256,256,214,m,m+.041*Ts),t.stroke()}En(t,e?"CALOR":"DESVIO",256,152,50,g),En(t,e?Math.round(p*100)+"%":h.recharge>0?Math.ceil(h.recharge)+"s":"OK",256,264,137,"#ffffff","Race"),En(t,e?"CANH\xD5ES":"VETOR",256,363,37,g),n.needsUpdate=!0;return}if(a!==u){a=u,o.fillStyle="#07101b",o.fillRect(0,0,512,512),o.save(),o.translate(256,256);for(let p=0;p<=40;p++){let g=Ts*(.74+1.52*p/40),x=Math.cos(g),m=Math.sin(g),f=p%5===0;o.strokeStyle=p>32?"#ff5334":f?"#f5fcff":a,o.lineWidth=f?9:4,o.beginPath(),o.moveTo(x*236,m*236),o.lineTo(x*(f?197:216),m*(f?197:216)),o.stroke(),f&&En(o,String(s*p/40),x*162,m*162,38)}o.restore(),En(o,e?"RPM \xD7 1000":"KM/H",256,364,28,u),En(o,e?"TWIN TAILS":"RACING",256,406,22,"#a9b8c4")}t.drawImage(r,0,0),t.save(),t.translate(256,256),t.rotate(Ts*(.74+1.52*Sa(c/s,0,1))),t.fillStyle="#ff5237",t.beginPath(),t.moveTo(-37,-11),t.lineTo(220,0),t.lineTo(-37,11),t.fill(),t.restore(),t.fillStyle="#b0c1ca",t.beginPath(),t.arc(256,256,19,0,2*Ts),t.fill(),n.needsUpdate=!0}}}function mg(i,e){let t=new ct,n=new ct,s=i.getObjectByName("Rim"),r=i.getObjectByName("Interior"),o=i.getObjectByName("Shaft"),a=i.getObjectByName("Display"),l=i.getObjectByName("Dial"),c=l.clone();t.name="Cabine",t.rotation.y=Ts,t.add(r,n,a,l,c),n.position.copy(Zh),n.quaternion.copy(qc),n.add(o,s),a.position.set(0,-.211,-.615),l.position.set(-.315,-.365,-.56),c.position.set(.315,-.365,-.56);let u=dg(l,!0),h=dg(c,!1),{c:d,map:p}=pg(a,1024,320),g=new Set,x=new Set;for(let T of[r,s,o])T.traverse(_=>{if(!_.isMesh)return;let S=_.material,U={Carbon:"weave",Hide:"hide",Grip:"hide",Treadplate:"tread",Nickel:"brushed",Gunmetal:"brushed"}[S.name];if(U){let N=ao(U);S.map=N.map,S.roughnessMap=N.map,S.normalMap=N.normalMap,S.normalScale.setScalar(U==="tread"?.95:U==="brushed"?.33:.49)}S.name==="Trim"&&g.add(S),S.name==="Signal"&&x.add(S),S.envMapIntensity=.64});let m=i.getObjectByName("Handbrake");m&&t.add(m);let f=e1();for(let T of f.hands){let _=new ct,S=new ct;t.add(_,S),T.animate=Pm(e,_,S),T.glove=_,T.arm=S,T.snap=Ei(),T.free=Ei(),T.target=Yc(),T.seatPos=Ei(),T.seatQ=Yc()}let y=-1,v,M=-1,w="";function A(T){if(T.group!==t.parent&&T.group.add(t),t.position.set(0,T.k===4?.886:T.k===3?.943:T.k===2?1.071:T.k?1.048:.974,T.k===4?-.321:T.k===3?-.501:T.k===2?1.08:-.29),T.k!==y){y=T.k,v=T.k===4?"#ffdf10":T.k===3?"#ffae54":T.k===2?"#62ffcb":T.k?"#ffc342":"#43edff";for(let _ of g)_.color.set(T.k===4?16764416:T.k===3?15357473:T.k===2?372116:T.k?16756748:425451);for(let _ of x)_.color.set(v),_.emissive.set(v),_.emissiveIntensity=1.1}}function E(T,_,S,U,N,B,z){A(T),s.rotation.z=f.angle;let G=f.hands[1].lever?f.pull:T.brakeLight&&T.handbrake?1:0;m&&(m.rotation.x=We.damp(m.rotation.x,.76*G,24,_));for(let k of f.hands){if(k.vrLighting!==U){k.vrLighting=U;for(let ne of[k.arm,k.glove])ne.traverse(j=>{j.isMesh&&(j.castShadow=j.receiveShadow=!U)})}let R=!U||N||!k.tracked&&!f.manual&&(!k.was||k.was==="wheel"),I=k.lever||R&&k.sign>0&&T.handbrake;k.arm.visible=k.glove.visible=!0;let F=R||k.held||I;if(I)k.target.setFromAxisAngle(fg,m?.rotation.x||0),k.snap.copy(Kh).sub(ug).applyQuaternion(k.target).add(ug);else if(F){let ne=k.held?k.anchor+f.angle:(k.sign<0?Ts:0)+f.angle;k.snap.set($h*Math.cos(ne),$h*Math.sin(ne),0).applyQuaternion(qc).add(Zh),k.target.setFromAxisAngle(JM,ne-(k.sign<0?Ts:0)).premultiply(qc)}else{let ne=!k.tracked,j=k.was?1-Math.exp(-(ne?7:75)*_):1;k.seatPos.lerp(ne?k.free.set(.26*k.sign,-.49,-.19):k.pos,j),k.seatQ.slerp(ne?k.target.identity():k.q,j),k.target.copy(k.seatQ).premultiply(z),k.snap.copy(k.seatPos).applyQuaternion(z).sub(k.free.set(.046*k.sign,0,.024).applyQuaternion(k.target))}F&&k.tracked&&(k.seatPos.copy(k.pos),k.seatQ.copy(k.q));let Y=I?"lever":F?"wheel":"free";k.was!==Y&&(k.blend=k.was===void 0?0:.085),k.blend=Math.max(0,k.blend-_);let Q=k.blend?1-Math.exp(-40*_):1;k.glove.position.lerp(k.snap,Q),k.glove.quaternion.slerp(k.target,Q),k.was=Y,k.animate(k.sign,k.trigger||0,k.grip||0,k.touch?1:0,F,I,k.near,_)}if(S-M<.05)return;M=S;let H=Math.round(T.vel.length()*3.6),$=T.drive.GetEngine().GetCurrentRPM(),W=T.drive.GetTransmission().GetCurrentGear(),O=T.k===4?T:null;h(H,v,O),u($/1e3,v,O);let K=T.wallDistance<49?"DOMO "+Math.ceil(T.wallDistance)+" M":zc(T)||(T.repair?"REPARO "+Math.floor(T.repair*100/3)+"%":B),se=T.k===3?T.surge>0?"V8  \u2022  BOOST":T.rest>0?"V\xC1CUO "+Math.ceil(T.rest)+"s":"V\xC1CUO OK":O?T.nitro?"BOOST":T.dodgeTicks?"DESVIO":"EV  \u2022  AWD":Math.round($)+" RPM",ae=[T.k,H,W,K,se,Math.ceil(T.shield),Math.ceil(T.hp),Math.round(T.boost),Math.ceil(T.hp/5),Math.ceil(T.boost/5)].join("|");if(ae===w)return;w=ae,d.fillStyle="#050f19",d.fillRect(0,0,1024,320),d.fillStyle="#152633",d.fillRect(310,0,404,161),En(d,String(H),479,77,147,"white","Race"),En(d,"KM/H",646,107,36),En(d,T.k===4?"VESPA / 27":T.k===3?"BRASA / 21":T.k===2?"MAR\xC9  /  08":T.k?"TITAN  /  12":"NOMAD  /  07",146,38,42,v),En(d,"MARCHA",109,119,34),En(d,W<0?"R":T.k===4?"D":W||"N",229,108,89,v,"Race"),En(d,K,870,43,42,T.wallDistance<49?"#ff633b":"#ffce54"),En(d,se,870,122,T.k>=3?36:47);function ue(k,R,I,F,Y){En(d,R+Math.ceil(I),k+95,182,38,Y);for(let Q=0;Q<19;Q++)d.fillStyle=I>Q*F/19?Y:"#253647",d.fillRect(k+Q*10,208,8,26)}ue(12,"N\u2082O ",T.boost,100,"#ffbe32"),ue(613,"HP ",T.hp,T.maxHP,"#51ffbb"),ue(820,"BL ",T.shield,T.maxShield,"#6edfff"),p.needsUpdate=!0}return{root:t,wheel:f,update:E,attach:A}}var Ri=(...i)=>new D(...i);function gg(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new Ct(n);return r.colorSpace=st,r.anisotropy=4,r}function jh(i){let e=i.geometry,t=e.attributes.position;e.computeBoundingBox();let n=[],s=e.boundingBox.max;for(let r=0;r<t.count;r++)n.push(.5+.5*t.getX(r)/s.x,.5+.5*t.getY(r)/s.y);return e.setAttribute("uv",new lt(n,2)),i}function t1(i,e,t,n,s,r,o){i.fillStyle=s,i.fillRect(0,0,e,t),i.save(),i.transform(1,0,-.19,1,t*.1,0),i.fillStyle=r;for(let a of[13,48,83,e-101,e-66,e-31])i.fillRect(a,0,21,t);i.textAlign="center",i.font="italic 1000 139px sans-serif",i.fillText(n,e/2,161,e-266),i.font="bold 33px sans-serif",i.fillStyle="#fff5e1",i.fillText(o,e/2,214),i.restore()}function xg(i,e,t,n,s,r){let o=[["TWIN TAILS","#111623","#ffb920","M O T O R S P O R T"],["RIFT","#dd331d","#fff5d7","OFF-ROAD  \u2022  TIRES"],["VOLTZ","#0d3439","#58ffcf","ENERGY    //    RACING"],["APEX 98","#1e307c","#fff","PERFORMANCE   FUELS"]],a=jh(e("Board")),l=e("Rail"),c=new Be;function u(k,R,I,F){let Y=new on(k.geometry,I?new qe({map:I,toneMapped:!1}):k.material,R.length);R.forEach(([Q,ne,j,ce],P)=>{c.makeRotationY(ce).setPosition(Q,ne,j),Y.setMatrixAt(P,c.multiply(new Be().makeTranslation(0,0,F)))}),i.add(Y)}l.traverse(k=>{k.isMesh&&u(k,r,null,0)}),o.forEach((k,R)=>u(a,r.filter((I,F)=>F%4===R),gg(1024,256,(I,F,Y)=>t1(I,F,Y,...k)),.072));let h=n?448:768,d=h*9/16,p=new zn(h,d,{depthBuffer:!0});p.texture.colorSpace=st;let g=new Dt(54,16/9,.4,510),x=jh(e("Screen"));x.material=new qe({map:p.texture,toneMapped:!1});let m=jh(e("Board"));m.material=new qe({map:gg(768,192,(k,R,I)=>{k.fillStyle="#ca181b",k.fillRect(0,0,R,I),k.fillStyle="white",k.font="900 104px sans-serif",k.fillText("\u25CF AO VIVO",49,134)}),toneMapped:!1});let f=new ct;i.add(f);for(let[k,R,I]of[[35,41,Math.PI+.57],[-32,-57,.51]]){let F=e("Stage");F.position.set(k,10.54,R),F.rotation.y=I,i.add(F);for(let Y of[-1,1]){let Q=new ct,ne=x.clone(),j=m.clone();Q.position.copy(F.position),Q.rotation.y=I+(Y===1?0:Math.PI),ne.position.z=.636,j.position.set(-6.84,4.28,.68),j.scale.setScalar(.303),Q.add(ne,j),f.add(Q)}for(let Y of[-1,1])s.push([k+9.5*Y*Math.cos(I),4,R-9.5*Y*Math.sin(I),2,13,2])}let y=document.getElementById("record"),v=document.getElementById("clip"),M=document.createElement("canvas"),w=M.getContext("2d",{alpha:!1}),A=n?1280:1920,E=A*9/16,T=30,_=null,S,U=0,N=!0,B=0;y.hidden=!(window.MediaRecorder&&M.captureStream);function z(){let k=_;k&&(_=null,U=0,p.setSize(h,d),y.textContent="\u25CF Drone",y.classList.remove("live"),k.rec.state==="recording"?(y.disabled=!0,k.rec.stop()):k.stream.getTracks().forEach(R=>R.stop()))}y.onclick=()=>{if(_)return z();let k;try{M.width=A,M.height=E,k=M.captureStream(T);let R=new MediaRecorder(k,{videoBitsPerSecond:n?75e5:14e6}),I={rec:R,stream:k,seq:0,shown:0,slots:Array.from({length:2},()=>{let Y=w.createImageData(A,E);return{pixels:Y,bytes:new Uint8Array(Y.data.buffer),busy:!1}}),row:new Uint8Array(A*4)},F=[];R.ondataavailable=Y=>{Y.data.size&&F.push(Y.data)},R.onstop=()=>{y.disabled=!1,k.getTracks().forEach(Y=>Y.stop()),_===I&&z(),F.length&&(S&&URL.revokeObjectURL(S),S=URL.createObjectURL(new Blob(F,{type:R.mimeType})),v.download="Crown-Crash-Drone-"+E+"p."+(R.mimeType.includes("mp4")?"mp4":"webm"),v.href=S,v.hidden=!1)},p.setSize(A,E),U=0,_=I,y.classList.add("live"),y.textContent="\u25A0 Parar \xB7 "+E+"p"}catch(R){k?.getTracks().forEach(I=>I.stop()),z(),console.warn("Drone",R),y.hidden=!0}};function G(k,R){let I=++k.seq,{pixels:F,bytes:Y}=R,Q=k.row,ne=Q.length;R.busy=!0,t.readRenderTargetPixelsAsync(p,0,0,A,E,Y).then(()=>{if(!(_!==k||I<=k.shown)){for(let j=0,ce=Y.length-ne;j<ce;j+=ne,ce-=ne)Q.set(Y.subarray(j,j+ne)),Y.copyWithin(j,ce,ce+ne),Y.set(Q,ce);k.shown||k.rec.start(1e3),k.shown=I,w.putImageData(F,0,0)}}).catch(j=>{_===k&&(console.warn("Drone",j),z())}).finally(()=>R.busy=!1)}let H=Ri(),$=Ri(),W=Ri();function O(){N=!0,U=0,z()}let K=new _s,se=new Be;function ae(k,R){if(!R)return f.children.some(F=>W.subVectors(F.position,k.position).normalize().dot(k.getWorldDirection(H))>.15);let I=t.xr.getCamera().cameras;for(let F of I){K.setFromProjectionMatrix(se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse));for(let Y of f.children)if(K.intersectsObject(Y.children[0]))return!0}return!1}function ue(k,R,I,F,Y=0){let Q=performance.now()/1e3;if(!R.group.visible||Q+.001<U)return;let ne=_?.slots.find(me=>!me.busy);if(_&&!ne)return;if(!(_||ae(F,I))){U=Q+.08,N=!0;return}if(I&&!_&&!N&&t.shadowMap.needsUpdate)return;let ce=_?T:I?Y===2?4:7:Y===2?5:Y===1?8:n?10:15;U=I&&!_?Q+1/ce:Math.max(U+1/ce,Q+.5/ce);let P=.23*k+.56;W.set(Math.cos(P)*11,8.6,Math.sin(P)*11),$.copy(R.p).add(W).addScaledVector(R.vel,.085);let ve=N||$.distanceTo(g.position)>32?1:1-Math.exp(-6*(k-B));B=k,g.position.lerp($,ve),H.lerp(R.p.clone().addScaledVector(R.vel,.19),ve),g.lookAt(H),N=!1;let _e=t.getRenderTarget(),re=t.xr.enabled,he=t.shadowMap.autoUpdate,Ke=t.shadowMap.needsUpdate;try{t.xr.enabled=!1,t.shadowMap.needsUpdate=!1,t.shadowMap.autoUpdate=!1,f.visible=!1,t.setRenderTarget(p),t.render(i,g),_&&G(_,ne)}finally{t.setRenderTarget(_e),f.visible=!0,t.xr.enabled=re,t.shadowMap.autoUpdate=he,t.shadowMap.needsUpdate=Ke}}return{reset:O,update:ue}}function _g(i,e){let n=(m,f)=>new gt(new Float32Array(m*f),f).setUsage(es),s=new Tt,r=n(2400*4,3),o=n(2400*4,2),a=n(2400*4,1),l=[];a.array.fill(-40),s.setAttribute("position",r),s.setAttribute("uv",o),s.setAttribute("birth",a);for(let m=0;m<2400*4;m+=4)l.push(m,m+1,m+2,m+2,m+1,m+3);s.setIndex(l);let c={value:0},u=new Fe(s,new Bt({uniforms:{time:c},side:Vt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:"attribute float birth;uniform float time;varying vec2 road;varying float fade;void main(){road=uv;fade=1.-smoothstep(10.,19.,time-birth);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 road;varying float fade;
 void main(){
 float u=abs(road.x-.5)*2.;
 float block=smoothstep(.24,.33,fract(road.y*4.+u*.49));
 float strength=(1.-smoothstep(.85,1.,u))*(.18+.29*block+.09*smoothstep(.6,.74,u));
 gl_FragColor=vec4(.13,.049,.014,fade*strength);
 #include <colorspace_fragment>
 }`}));u.frustumCulled=!1,u.material.forceSinglePass=!0,i.add(u);let h=0,d=0,p=new Map;function g(){p.clear(),h=d=0,u.visible=!1,s.setDrawRange(0,0)}function x(m){c.value=m;let f=h;for(let y of e)if(y.group.visible)for(let v=0;v<4;v++){let M=y.vc.GetWheel(v),w=y.k*4+v;if(y.wet||!y.group.visible||!M.HasContact()){p.delete(w);continue}let A=M.GetContactPosition(),E=Ri(A.GetX(),A.GetY()+.021,A.GetZ()),T=p.get(w),_=T?.p.distanceTo(E)||0;if(T&&_<.17)continue;let S=Ri(1,0,0).applyAxisAngle(Ri(0,1,0),M.GetSteerAngle()).applyQuaternion(y.group.quaternion).multiplyScalar(y.k===1?.311:y.k===2?.213:.178),U=T&&_<3?T.len+_:0;if(U){for(let N=0;N<4;N++){let B=N%2?1:-1,z=N<2?T.p:E,G=N<2?T.edge:S;r.setXYZ(h+N,z.x+B*G.x,z.y+B*G.y,z.z+B*G.z),o.setXY(h+N,N%2,N<2?T.len:U),a.setX(h+N,m)}h=(h+4)%(2400*4),d=Math.min(2400,d+1)}p.set(w,{p:E,edge:S,len:U})}if(f!==h){u.visible=!0,s.setDrawRange(0,d*6);for(let y of[r,o,a]){let v=y.itemSize;y.clearUpdateRanges(),y.addUpdateRange(f*v,((h>f?h:2400*4)-f)*v),h<f&&h&&y.addUpdateRange(0,h*v),y.needsUpdate=!0}}}return{draw:x,reset:g}}function yg(i){let t=new Tt,n=new gt(new Float32Array(750*3),3),s=new gt(new Float32Array(750*3),3),r=new gt(new Float32Array(750),1);t.setAttribute("position",n),t.setAttribute("dust",s),t.setAttribute("radius",r);let o=new qs(t,new Bt({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 dust;attribute float radius;varying vec3 c;void main(){c=dust;vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(radius*320./max(1.,-v.z),1.,14.);gl_Position=radius>0.?projectionMatrix*v:vec4(3.,3.,3.,1.);}",fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.-smoothstep(.2,.5,length(gl_PointCoord-.5)));
 #include <colorspace_fragment>
 }`}));i.add(o),o.frustumCulled=!1;let a=Array.from({length:750},()=>({vel:Ri(),life:0})),l=0;function c(d,p,g,x){let m=l++%750,f=a[m];f.vel.copy(p),f.life=.31+Math.random()*.43,f.r=x,n.setXYZ(m,d.x,d.y,d.z),s.setXYZ(m,...g),s.needsUpdate=!0}function u(d,p=!1){for(let g=0;g<(p?50:18);g++)c(d,Ri(Math.random()-.5,Math.random()*.82,Math.random()-.5).multiplyScalar(p?18:10),p?[1,.52,.04]:[.73,.39,.09],.07+Math.random()*.13)}function h(d,p){for(let g of p)if(g.group.visible&&g.vel.length()>3)for(let x=0;x<4;x++){let m=g.vc.GetWheel(x);if(!m.HasContact())continue;let f=m.GetContactPosition(),y=Ri(f.GetX(),f.GetY()+.13,f.GetZ()),v=Math.min(1.5,.25+g.vel.length()*.035+Math.abs(g.angle)*.6);for(let M=0;M<Math.floor(Math.random()+d*v*(g.wet?95:48));M++){let w=Ri(Math.random()*4-2,Math.random()*(g.wet?6:3),Math.random()*4-2).addScaledVector(g.dir,-2).multiplyScalar(v);c(y,w,g.wet?[.74,.96,1]:[.42,.183,.045],.04+Math.random()*.105)}}a.forEach((g,x)=>{g.life<=0||(g.life-=d,g.vel.y-=14*d,n.setXYZ(x,n.getX(x)+g.vel.x*d,n.getY(x)+g.vel.y*d,n.getZ(x)+g.vel.z*d),r.setX(x,g.r*Math.min(1,Math.max(0,g.life*5))))}),n.needsUpdate=r.needsUpdate=!0}return{draw:h,spray:u}}function vg(i,e,t){let n=[kn,yn].map(s=>{let r=new xt,o=new Js;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("uv",r.attributes.uv);let a=()=>new Gn(new Float32Array(4*e.length),4).setUsage(es),l=a(),c=a();o.setAttribute("loc",l),o.setAttribute("ink",c);let u=new Fe(o,new Bt({uniforms:{smoke:{value:t}},transparent:!0,blending:s,depthWrite:!1,vertexShader:`attribute vec4 loc,ink;varying vec4 shade;varying vec2 tex;
  void main(){vec4 a=modelViewMatrix*vec4(loc.xyz,1.);a.xy+=position.xy*loc.w;gl_Position=projectionMatrix*a;shade=ink;tex=uv;}`,fragmentShader:`uniform sampler2D smoke;varying vec4 shade;varying vec2 tex;
  void main(){gl_FragColor=shade*texture2D(smoke,tex);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));return u.frustumCulled=!1,u.renderOrder=s===kn?2:3,i.add(u),{geo:o,ink:c,loc:l,mesh:u,blending:s}});return()=>{for(let{geo:s,ink:r,loc:o,mesh:a,blending:l}of n){let c=0;for(let{o:u}of e)if(u.visible&&u.material.blending===l){let{r:h,g:d,b:p}=u.material.color;r.setXYZW(c,h,d,p,u.material.opacity),o.setXYZW(c++,u.position.x,u.position.y,u.position.z,u.scale.x)}a.visible=c>0,s.instanceCount=c,o.needsUpdate=r.needsUpdate=!0}}}function Jh(i,e){if(e===xh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===no||e===fa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===no)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Zc=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new yd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=$i.extractUrlBase(e);o=$i.resolveURL(c,this.path)}else o=$i.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Kr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===wg){try{o[rt.KHR_BINARY_GLTF]=new vd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ed(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:o[h]=new id;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Md(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[h]=new Sd;break;case rt.KHR_MESH_QUANTIZATION:o[h]=new bd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function n1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nd=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ue(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],sn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new bi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Si(u),c.distance=h;break;case"spot":c=new $s(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ci(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},id=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return qe}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],sn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,st))}return Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},rd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(a,a)}return Promise.all(r)}},od=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},ad=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ld=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],sn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,st)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},cd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ud=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],sn),Promise.all(r)}},hd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},dd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],sn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,st)),Promise.all(r)}},fd=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},pd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},md=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},gd=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},xd=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},_d=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}},yd=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==qn.TRIANGLES&&c.mode!==qn.TRIANGLE_STRIP&&c.mode!==qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(let g of h){let x=new Be,m=new D,f=new vt,y=new D(1,1,1),v=new on(g.geometry,g.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,x.compose(m,f,y));for(let M in l)if(M==="_COLOR_0"){let w=l[M];v.instanceColor=new Gn(w.array,w.itemSize,w.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);ht.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},wg="glTF",ba=12,Mg={JSON:1313821514,BIN:5130562},vd=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ba),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ba,r=new DataView(e,ba),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Mg.JSON){let c=new Uint8Array(e,ba+o,a);this.content=n.decode(c)}else if(l===Mg.BIN){let c=ba+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Md=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=wd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=wd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],p=ho[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(p)},a,c,sn,d)})})}},Sd=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},bd=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Kc=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,p=d*h,g=e*c,x=g-c,m=-2*p+3*d,f=p-d,y=1-m,v=f-d+h;for(let M=0;M!==a;M++){let w=o[x+M+a],A=o[x+M+l]*u,E=o[g+M+a],T=o[g+M]*u;r[M]=y*w+v*A+m*E+f*T}return r}},i1=new vt,Td=class extends Kc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return i1.fromArray(r).normalize().toArray(r),r}},qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ho={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sg={9728:nn,9729:bt,9984:Zl,9985:$r,9986:tr,9987:vn},bg={33071:pi,33648:zr,10497:hn},Qh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},s1={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Vs},ed={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function r1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Sn})),i.DefaultMaterial}function hr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function o1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function a1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function l1(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+td(t.attributes):e=i.indices+":"+td(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+td(i.targets[n]);return e}function td(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ad(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function c1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var u1=new Be,Ed=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new n1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Ki(this.options.manager):this.textureLoader=new oa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return hr(r,a,s),Ci(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load($i.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Qh[s.type],a=ho[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new gt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Qh[s.type],c=ho[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(p&&p!==h){let f=Math.floor(d/p),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,v=t.cache.get(y);v||(x=new c(a,f*p,s.count*p/u),v=new Xs(x,p/u),t.cache.add(y,v)),m=new xs(v,l,d%p/u,g)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),m=new gt(x,l,g);if(s.sparse!==void 0){let f=Qh.SCALAR,y=ho[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,w=new y(o[1],v,s.sparse.count*f),A=new c(o[2],M,s.sparse.count*l);a!==null&&(m=new gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,T=w.length;E<T;E++){let _=w[E];if(m.setX(_,A[E*l]),l>=2&&m.setY(_,A[E*l+1]),l>=3&&m.setZ(_,A[E*l+2]),l>=4&&m.setW(_,A[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Sg[d.magFilter]||bt,u.minFilter=Sg[d.minFilter]||vn,u.wrapS=bg[d.wrapS]||hn,u.wrapT=bg[d.wrapT]||hn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==nn&&u.minFilter!==bt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Kt(x);m.needsUpdate=!0,d(m)}),t.load($i.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Ci(h,o),h.userData.mimeType=o.mimeType||c1(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zr,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ys,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Qt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let h=s[rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],sn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,st)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Vt);let u=r.alphaMode||ed.OPAQUE;if(u===ed.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ed.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==qe&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ge(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==qe&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==qe){let h=r.emissiveFactor;a.emissive=new Ue().setRGB(h[0],h[1],h[2],sn)}return r.emissiveTexture!==void 0&&o!==qe&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,st)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ci(h,r),t.associations.set(h,{materials:e}),r.extensions&&hr(s,h,r),h})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Tg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=l1(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Tg(new Tt,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?r1(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,g=u.length;p<g;p++){let x=u[p],m=o[p],f,y=c[p];if(m.mode===qn.TRIANGLES||m.mode===qn.TRIANGLE_STRIP||m.mode===qn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new Ko(x,y):new Fe(x,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===qn.TRIANGLE_STRIP?f.geometry=Jh(f.geometry,fa):m.mode===qn.TRIANGLE_FAN&&(f.geometry=Jh(f.geometry,no));else if(m.mode===qn.LINES)f=new jo(x,y);else if(m.mode===qn.LINE_STRIP)f=new Xi(x,y);else if(m.mode===qn.LINE_LOOP)f=new Jo(x,y);else if(m.mode===qn.POINTS)f=new qs(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&a1(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Ci(f,r),m.extensions&&hr(s,f,m),t.assignFinalMaterial(f),h.push(f)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&hr(s,h[0],r),h[0];let d=new ct;r.extensions&&hr(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Dt(We.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new js(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Be;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new $o(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let p=s.channels[h],g=s.samplers[p.sampler],x=p.target,m=x.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],p=h[1],g=h[2],x=h[3],m=h[4],f=[];for(let v=0,M=d.length;v<M;v++){let w=d[v],A=p[v],E=g[v],T=x[v],_=m[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let S=n._createAnimationTracks(w,A,E,T,_);if(S)for(let U=0;U<S.length;U++)f.push(S[U])}let y=new sa(r,void 0,f);return Ci(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,u1)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Yr:c.length>1?u=new ct:c.length===1?u=c[0]:u=new ht,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ci(u,r),r.extensions&&hr(n,u,r),r.matrix!==void 0){let h=new Be;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ct;n.name&&(r.name=s.createUniqueName(n.name)),Ci(r,n),n.extensions&&hr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,p]of s.associations)(d instanceof fn||d instanceof Kt)&&h.set(d,p);return u.traverse(d=>{let p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ws[r.path]===ws.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ws[r.path]){case ws.weights:c=_i;break;case ws.rotation:c=yi;break;case ws.translation:case ws.scale:c=vi;break;default:n.itemSize===1?c=_i:c=vi;break}let u=s.interpolation!==void 0?s1[s.interpolation]:Gs,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+ws[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ad(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof yi?Td:Kc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function h1(i,e,t){let n=e.attributes,s=new rn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let u=Ad(ho[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let x=Ad(ho[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new bn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Tg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=wd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return at.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Ci(i,e),h1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?o1(i,e.targets,t):i})}function Ag(i,e,t,n){let s=new si,r=t.clone();r.material=t.material.clone(),r.material.fragmentShader=r.material.fragmentShader.replace("gl_FragColor=vec4(c,1.);","gl_FragColor=vec4(mix(vec3(.35,.156,.068),c,smoothstep(-.13,.04,v.y)),1.);"),s.add(r);let o=n.getObjectByName("Canyon").clone();o.position.y=-3,o.traverse(l=>{l.isMesh&&(l.material=new qe({color:l.material.color.clone().multiplyScalar(.73)}))}),s.add(o);let a=new Ms(e);i.environment=a.fromScene(s,.035,.1,600).texture,i.environmentIntensity=.61,o.traverse(l=>{l.isMesh&&l.material.dispose()}),a.dispose(),r.material.dispose(),$e.fog_vertex=$e.fog_vertex.replace("vFogDepth = - mvPosition.z;",`
 float rise=dot(mvPosition.xyz,viewMatrix[1].xyz);
 float h0=max(0.,cameraPosition.y),h1=max(0.,cameraPosition.y+rise);
 float dy=(h1-h0)*.052;
 float rho=exp(-h0*.052)*(abs(dy)<.005?1.-.5*dy:(1.-exp(-dy))/dy);
 vFogDepth=max(0.,-mvPosition.z)*(.48+.52*rho);
 `)}function Eg(i,e){let t=0,n=0,s=0,r=0,o=0,a=0,l="\u2026",c=0,u=null,h=null,d=null,p=i.getContext(),g=p.getExtension("EXT_disjoint_timer_query_webgl2"),x=new URLSearchParams(location.search),m=x.has("fixed"),f=document.createElement("div");f.style.cssText="position:fixed;bottom:2%;left:50%;transform:translateX(-50%);background:#091523db;color:#ffd07c;font:12px monospace;padding:5px;pointer-events:none;z-index:12;white-space:nowrap",f.hidden=!x.has("stats"),document.body.append(f),document.addEventListener("visibilitychange",()=>{a=s=n=0}),window.addEventListener("keydown",M=>{M.code==="F3"&&(M.preventDefault(),f.hidden=!f.hidden)}),i.info.autoReset=!1;function y(M,w,A){let E=a?M-a:0;if(a=M,c++,E>0&&A&&!document.hidden&&(n++,s+=E,s>=1200)){l=Number((n*1e3/s).toFixed(1)),r=l<55?r+1:0,o=l>=59?o+1:0;let _=r>=2?Math.min(2,t+1):o>=8?Math.max(0,t-1):t;_!==t&&!m&&(t=_,r=o=0,e(t)),n=s=0}let T=w||t>0;return i.shadowMap.autoUpdate=!T,T&&c%(t===2?3:2)===0&&(i.shadowMap.needsUpdate=!0),h&&p.getQueryParameter(h,p.QUERY_RESULT_AVAILABLE)&&(u=p.getParameter(g.GPU_DISJOINT_EXT)?null:p.getQueryParameter(h,p.QUERY_RESULT)/1e6,p.deleteQuery(h),h=null),!f.hidden&&c%12===0&&(f.textContent=(l===0?"<0,1":l)+" FPS \xB7 GPU "+(u==null?"\u2014":u.toFixed(1)+" ms")+" \xB7 "+i.info.render.calls+" chamadas \xB7 "+(w?"XR":["Alta","M\xE9dia","Leve"][t]),g&&!h&&!w&&!p.getQuery(g.TIME_ELAPSED_EXT,p.CURRENT_QUERY)&&(d=p.createQuery(),p.beginQuery(g.TIME_ELAPSED_EXT,d))),i.info.reset(),t}function v(){d&&(p.endQuery(g.TIME_ELAPSED_EXT),h=d,d=null)}return{begin:y,end:v}}function Yn(i,e,t,n,s=!1){let r=new on(e,t,n);return r.castShadow=s,r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,r.instanceMatrix.setUsage(es),i.add(r),r}function As(i,e){i.setMatrixAt(i.count++,e)}function Es(i){i.visible=i.count>0,i.visible&&(i.instanceMatrix.needsUpdate=!0)}function d1(i,e,t,n){let s=i==="Barrel"?new Hn(.5,.5,t,10):new wn(e,t,n),{uv:r,normal:o}=s.attributes;for(let a=0;a<r.count;a++){let l=Math.abs(o.getY(a))>.8,c=i==="Ammo"?l?7:5:i==="Fence"?6:i==="Barrel"?l?1:4:0,u=r.getX(a),h=r.getY(a);r.setXY(a,(c%4+.012+.976*u)/4,1-(Math.floor(c/4)+.012+.976*h)/2)}return s}function Rg(i,e,t,n,s,r){let o=N=>e.getObjectByName(N),a=o("Ammo").material;a.normalScale.setScalar(.8),a.map.anisotropy=4;let l=o("Gantry");l.castShadow=l.receiveShadow=!0,i.add(l);let c=new Qt({color:13689325,emissive:16770738,emissiveIntensity:3.1,roughness:.29}),u=Yn(i,new wn(1.1,.235,.67),c,6);for(let N of[-1,1])for(let B=0;B<3;B++)As(u,new Be().makeTranslation(N*(7.3-B*2.5),7.96,9));Es(u);let h=o("Deck"),d=Yn(i,h.geometry,a,xa.length),p=new ht;for(let[N,B,z]of xa)p.position.set(N,s(N,B)-.079,B),p.rotation.set(-Math.atan2(3.08,12),z<0?Math.PI:0,0,"YXZ"),p.scale.z=Math.hypot(3.08,12)/12,p.updateMatrix(),As(d,p.matrix);Es(d);let g=Yn(i,new xt().rotateX(-Math.PI/2),new qe({map:r,color:2166280,transparent:!0,depthWrite:!1,opacity:.83,polygonOffset:!0,polygonOffsetFactor:-2}),128),x=Yn(i,new Hn(.095,.11,.13,10),new qe({color:16756002,toneMapped:!1}),40),m=Yn(i,new xt().rotateX(-Math.PI/2),new qe({color:2211839,transparent:!0,blending:yn,map:r,opacity:.64,depthWrite:!1}),n.length),f=Yn(i,new wn(1.12,.041,1.353),new qe({color:6878975,toneMapped:!1}),n.length),y=n.map(N=>({o:N.o,type:"Ammo",kind:N.kind,icon:N.o.children[0]})),v=[];for(let N of["Missile","Mine","Cannon"])y.find(z=>z.kind===N).icon.traverse(z=>{z.isMesh&&v.push({kind:N,b:Yn(i,z.geometry,z.material,n.length)})});let M=new Be,w=new Be,A=Yn(i,new xt().rotateX(-Math.PI/2),new qe({color:16764039,transparent:!0,blending:yn,map:r,opacity:.19,depthWrite:!1}),6);for(let N of[-1,1])for(let B=0;B<3;B++)_(A,N*(7.3-B*2.5),9,5,9);Es(A);let E=new xi({map:a.map}),T=[];for(let[N,B,z,G,H]of[["Crate",1.32,1.32,1.32,11234361],["Fence",4.5,.49,.21,15492137],["Barrel",1,1.35,1,12137235],["Ammo",1.4,1.4,1.4,1678522]]){let $=N==="Ammo"?y:t.filter(se=>se.type===N),W=Yn(i,o(N).geometry,a,$.length,!0),O=d1(N,B,z,G),K=Yn(i,O,E,$.length);for(let{o:se}of $)se.removeFromParent(),se.updateMatrix();W.name=N+" near",K.name=N+" distant",T.push({near:W,far:K,list:$,type:N})}function _(N,B,z,G,H){let $=s(B,z);w.makeScale(G,1,H),w.elements[1]=G*(s(B+.5,z)-s(B-.5,z)),w.elements[9]=H*(s(B,z+.5)-s(B,z-.5)),As(N,w.setPosition(B,$+.018,z))}let S=new D(1/0,0,0),U;return(N,B)=>{let z=S.distanceToSquared(N)>4||U!==B;z&&(S.copy(N),U=B),g.count=x.count=m.count=f.count=0;for(let{b:G}of v)G.count=0;for(let G of T){let{near:H,far:$,list:W,type:O}=G,K=O==="Ammo",se=K||z||W.some(ae=>ae.drawn!==ae.o.visible);H.count=$.count=0;for(let ae of W){let{o:ue,kind:k,icon:R}=ae;if(ae.drawn=ue.visible,!ue.visible)continue;K&&ue.updateMatrix();let I=ue.position.distanceToSquared(S),F=I<=(B?34:49)**2,Y=F?H:$;if(se?As(Y,ue.matrix):Y.count++,!F&&(!R||I>19600))continue;let{x:Q,z:ne}=ue.position;if(O==="Fence")for(let j of[-1,1])_(g,Q+j*1.88,ne,1.55,1.87),As(x,w.makeTranslation(Q+j*1.88,ue.position.y+.38,ne));else if(F){let j=O==="Barrel"?1.9:2.49;_(g,Q,ne,j,j)}if(R){R.updateMatrix(),M.multiplyMatrices(ue.matrix,R.matrix);for(let j of v)j.kind===k&&As(j.b,M);I<6400&&_(m,Q,ne,3.4,3.4),As(f,M.multiplyMatrices(ue.matrix,w.makeTranslation(0,-.426,0)))}}se&&(Es(H),Es($))}for(let{b:G}of v)Es(G);for(let G of[g,m,x,f])Es(G)}}function Cg(i,e){let t=[];for(let n of e){let s=new Map;for(let o of n.group.children)!o.visible||!/^Shock|^Link/.test(o.name)||o.traverse(a=>{if(!a.isMesh)return;let l=a.geometry.uuid+a.material.uuid;s.has(l)||s.set(l,[]),s.get(l).push(a)});for(let o of s.values()){if(o.length<2)continue;let a=Yn(i,o[0].geometry,o[0].material,o.length,!1);for(let l of o)l.visible=!1,l.userData.batchPart=!0;t.push({b:a,list:o,car:n})}let r=[];n.wheels[0].traverse(o=>{o.isMesh&&r.push(o)});for(let o of r){let a=n.wheels.map(c=>{let u=[];return c.traverse(h=>{h.isMesh&&u.push(h)}),u[r.indexOf(o)]});if(!a.every(c=>c&&c.geometry===o.geometry&&c.material===o.material))continue;let l=Yn(i,o.geometry,o.material,4,o.material.name==="Rubber");for(let c of a)c.visible=!1,c.userData.batchPart=!0;t.push({b:l,list:a,car:n})}}return()=>{for(let n of e)n.group.visible&&n.group.updateMatrixWorld();for(let{b:n,list:s,car:r}of t){if(n.count=0,r.group.visible)for(let o of s)As(n,o.matrixWorld);Es(n),n.count&&(n.frustumCulled=!0,n.computeBoundingSphere())}}}import f1 from"./jolt-physics.wasm.js";var Nn=(...i)=>new D(...i),Rd=Nn(0,1,0);function Ig(i,e,t,n,s){let r=new i.JoltSettings,o=new i.ObjectLayerPairFilterTable(2);o.EnableCollision(0,1),o.EnableCollision(1,1);let a=new i.BroadPhaseLayerInterfaceTable(2,2);for(let w of[0,1])a.MapObjectToBroadPhaseLayer(w,new i.BroadPhaseLayer(w));r.mObjectLayerPairFilter=o,r.mBroadPhaseLayerInterface=a,r.mObjectVsBroadPhaseLayerFilter=new i.ObjectVsBroadPhaseLayerFilterTable(a,2,o,2);let l=new i.JoltInterface(r),c=l.GetPhysicsSystem(),u=c.GetBodyInterface();i.destroy(r);let h=(...w)=>new i.Vec3(...w),d=(w,A=Nn())=>A.set(w.GetX(),w.GetY(),w.GetZ());function p(w,A,E,T,_=0,S=0){let U=new i.RVec3(A,E,T),N=new i.Quat(0,Math.sin(S/2),0,Math.cos(S/2)),B=new i.BodyCreationSettings(w,U,N,_?i.EMotionType_Dynamic:i.EMotionType_Static,+!!_);B.mFriction=_?.39:1.45,_&&(B.mOverrideMassProperties=i.EOverrideMassProperties_CalculateInertia,B.mMassPropertiesOverride.mMass=_,B.mMotionQuality=i.EMotionQuality_LinearCast,B.mInertiaMultiplier=1.55,B.mAngularDamping=.56,B.mLinearDamping=.085);let z=u.CreateBody(B);return u.AddBody(z.GetID(),_?i.EActivation_Activate:i.EActivation_DontActivate),i.destroy(B),i.destroy(U),i.destroy(N),z}for(let w of["Ground","Jumps"]){let A=e.getObjectByName(w);for(let{geometry:E}of A.geometry?[A]:A.children){let T=E.attributes.position,_=E.index.array,S=new i.TriangleList;S.resize(_.length/3);for(let B=0;B<_.length;B++){let z=S.at(Math.floor(B/3)).get_mV(B%3),G=_[B];z.x=T.getX(G),z.y=T.getY(G),z.z=T.getZ(G)}let U=new i.PhysicsMaterialList,N=new i.MeshShapeSettings(S,U);p(N.Create().Get(),0,0,0),i.destroy(S),i.destroy(U)}}for(let[w,A,E,T,_,S,U]of n)p(new i.BoxShape(h(T/2,_/2,S/2)),w,A,E,0,U);let g=h(0,0,0),x=h(0,0,0),m=new i.RVec3,f=new i.Quat;function y(w,A){let E=A===4,T=A===3,_=T||E?0:A,S=j=>w.getObjectByName(j),U=_===2,N=E?1530:T?1680:U?2240:_?3200:1390,B=E?.459:T?.469:U?.69:_?.91:.395,z=new i.BoxShapeSettings(h(E?1.062:T?1.028:U?1.02:_?1.08:.875,E?.394:T?.437:U?.87:_?.7:.365,E?2.362:T?2.449:_?2.48:1.94)),G=_?new i.RotatedTranslatedShapeSettings(h(0,U?.66:-.25,0),new i.Quat(0,0,0,1),z):z,H=new i.OffsetCenterOfMassShapeSettings(h(0,-B+(U?-.66:_?.25:0),0),G).Create().Get(),$=p(H,_?8:0,2,-11,N),W=new i.VehicleConstraintSettings,O=new i.WheeledVehicleControllerSettings;W.mMaxPitchRollAngle=.43,W.mWheels.clear();let K=w.children.filter(j=>j.name.startsWith("Wheel")),se=[];for(let[j,ce]of K.entries()){let P=new i.WheelSettingsWV;P.mPosition=h(ce.position.x,U?-.045:_?-.12:0,ce.position.z),P.mSuspensionMinLength=_?.17:.105,P.mSuspensionMaxLength=U?.61:_?.73:.54,P.mSuspensionSpring.mFrequency=_?2.03:2.24,P.mSuspensionSpring.mDamping=1.08,P.mRadius=E?.449:T?.477:U?.565:_?.78:.46,P.mWidth=U?.44:_?.64:.36,P.mMaxSteerAngle=j<2?_?.78:.735:0,P.mMaxHandBrakeTorque=j<2?0:9e3,P.mMaxBrakeTorque=E?5080:T?4930:_?8900:3780,P.mInertia=U?6:_?14:2,W.mWheels.push_back(P);let ve=S("Shock").clone(),_e=S("Link").clone(),re=_e.clone();w.add(ve,_e,re),se.push([ve,_e,re])}S("Shock").visible=S("Link").visible=!1,O.mEngine.mMaxTorque=E?1250:T?1150:U?1620:_?2670:795,O.mEngine.mMaxTorque*=1.22,O.mTransmission.mClutchStrength=E?27:T?24:_?50:15,O.mDifferentials.clear();for(let j of[0,2]){let ce=new i.VehicleDifferentialSettings;ce.mLeftWheel=j,ce.mRightWheel=j+1,ce.mEngineTorqueRatio=.5,ce.mDifferentialRatio=E?3.16:T?3.31:U?4.37:_?5.8:3.58,ce.mDifferentialRatio*=.9,O.mDifferentials.push_back(ce);let P=new i.VehicleAntiRollBar;P.mLeftWheel=j,P.mRightWheel=j+1,P.mStiffness=E?16600:T?17800:U?21300:_?28400:11300,W.mAntiRollBars.push_back(P)}W.mController=O;let ae=new i.VehicleConstraint($,W);ae.SetVehicleCollisionTester(new i.VehicleCollisionTesterCastSphere(1,_?.23:.15)),c.AddConstraint(ae),c.AddStepListener(new i.VehicleConstraintStepListener(ae));let ue=i.castObject(ae.GetController(),i.WheeledVehicleController),k=S("Steer"),R={k:A,b:$,group:w,drive:ue,vc:ae,wheels:K,mass:N,vel:Nn(),dir:Nn(),p:w.position,ground:0,boost:100,nitro:!1,angle:0,air:0},I=[2,3].map(j=>i.castObject(ae.GetWheel(j),i.WheelWV).GetSettings().mLateralFriction),F=[0,3,6,10,15,20,30,45,90].map(j=>[j,I[0].GetValue(j)]);for(let j of[0,1,2,3]){let ce=i.castObject(ae.GetWheel(j),i.WheelWV).GetSettings().mLateralFriction;ce.Clear();for(let[P,ve]of F)ce.AddPoint(P,ve*lr[A].grip)}let Y=0;function Q(j){if(j!==Y){Y=j;for(let ce of I){ce.Clear();for(let[P,ve]of F)ce.AddPoint(P,ve*lr[A].grip*(1-.78*Y/10))}}}R.park=()=>{R.reset(13*A,0,0,220),u.SetGravityFactor($.GetID(),0),ue.SetDriverInput(0,0,1,0)},R.reset=(j,ce,P=0,ve=0)=>{u.SetGravityFactor($.GetID(),1),ue.SetDriverInput(0,0,1,0),m.Set(j,(U?1.32:_?1.74:1.14)+ve,ce),f.Set(0,Math.sin(P/2),0,Math.cos(P/2)),u.SetPositionAndRotation($.GetID(),m,f,i.EActivation_Activate),$.SetLinearVelocity(g),$.SetAngularVelocity(g);for(let _e=0;_e<4;_e++)ae.GetWheel(_e).SetAngularVelocity(0);R.handbrake=!1,Q(0),R.drift=R.dodgeTicks=R.dodgeRequest=R.angle=0,R.read()},R.read=()=>{d($.GetPosition(),R.p);let j=$.GetRotation();w.quaternion.set(j.GetX(),j.GetY(),j.GetZ(),j.GetW()),d($.GetLinearVelocity(),R.vel),R.dir.set(0,0,1).applyQuaternion(w.quaternion),R.speed=R.vel.dot(R.dir),R.ground=0;for(let ce=0;ce<4;ce++)R.ground+=+ae.GetWheel(ce).HasContact();R.wet=Math.hypot(R.p.x-27,R.p.z-4)<18.4+Math.sin(R.p.x*.51)*1.6+Math.sin(R.p.z*.39)*1.4&&R.p.y<(_?1.65:1.1)},R.stabilize=()=>{if(R.p.y>140)return;let j=$.GetLinearVelocity(),ce=$.GetAngularVelocity(),P=Math.hypot(j.GetX(),j.GetZ()),ve=Math.min(.88+.305*Math.max(0,P-3),Math.max(0,R.vel.y)+.64+P*.042);j.GetY()>ve&&(x.Set(j.GetX(),ve,j.GetZ()),$.SetLinearVelocity(x));let _e=Math.hypot(ce.GetX(),ce.GetZ()),re=Math.min(R.ground<2?.957:.99,(.55+.043*Math.min(P,18))/Math.max(_e,.001)),he=We.clamp(ce.GetY(),-1.98,1.98);(re<1||he!==ce.GetY())&&(x.Set(ce.GetX()*re,he,ce.GetZ()*re),$.SetAngularVelocity(x))},R.display=()=>{for(let[j,ce]of K.entries()){let P=ae.GetWheel(j),ve=ce.position,_e=Math.sign(ve.x);ve.y=(U?-.045:_?-.12:0)-P.GetSuspensionLength(),ce.rotation.set(P.GetRotationAngle(),P.GetSteerAngle(),0,"YXZ"),se[j].forEach((re,he)=>{re.position.set(_e*(he?.31:_?.86:.615),he?-.18:_?.335:.32,ve.z+(he===1?.22:he===2?-.22:0));let Ke=Nn(ve.x-_e*(U?.16:_?.28:.13),ve.y,ve.z).sub(re.position);re.scale.y=Ke.length()/(he?1:.64),re.quaternion.setFromUnitVectors(Rd,Ke.normalize())})}k.rotation.z=R.angle*2.3},R.force=j=>{x.Set(j.x*N,j.y*N,j.z*N),$.AddForce(x)};let ne=Nn();return R.input=(j,ce,P,ve)=>{if(E&&(R.recharge=Math.max(0,(R.recharge||0)-1/60),R.dodgeRequest&&!R.recharge&&R.ground>=3&&(ne.set(-R.dir.z,0,R.dir.x).normalize().multiplyScalar(R.dodgeRequest),R.dodgeTicks=21,R.recharge=13),R.dodgeRequest=0,R.dodgeTicks)){let Qe=R.vel.dot(ne);if(R.ground<2||R.dodgeTicks<17&&Qe<1.5)R.dodgeTicks=0;else{let L=R.dodgeTicks>6?10:1.5*R.dodgeTicks;R.force(ne.clone().multiplyScalar(We.clamp((L-Qe)*26,-50,96))),R.dodgeTicks--}}u.ActivateBody($.GetID());let _e=j*R.speed<-.45;R.handbrake=P,R.brakeLight=P||_e;let re=Math.abs(R.speed),he=Math.abs(ce),Ke=P&&R.speed>0&&R.ground>=2?We.smoothstep(re,6,14)*We.smoothstep(he,.08,.55):0;R.drift=We.damp(R.drift,Ke,Ke>R.drift?13:6,1/60);let me=Math.abs(R.vel.x*R.dir.z-R.vel.z*R.dir.x),Oe=We.smoothstep(me/Math.max(re,7),.22,.57);if(Q(Math.round(R.drift*10*(1-Oe))),!_e&&!P&&j>0&&R.speed>0&&R.ground>=2){let Qe=(E?3.9:T?3.65:U?2.55:_?2.85:3.2)*j*(1-.88*he)*(1-We.smoothstep(re,39,53));R.force(Nn(R.dir.x,0,R.dir.z).multiplyScalar(Qe*R.ground*.25))}let it=1/(1+.013*re+.00125*re*re);if(R.angle=We.damp(R.angle,ce*it,17,1/60),R.ground>=2){let Qe=Nn(R.dir.x,0,R.dir.z).normalize(),L=Nn(Qe.z,0,-Qe.x),b=R.ground*.25,Z=R.vel.dot(L),ie=We.smoothstep(he,.16,.98),le=R.angle/it,te=-(1+R.drift*(.34-.92*Oe))*le*Math.sign(R.speed)*Math.min(re*(_?.225:.265),(_?1.85:2.12)/(1+.017*re)),De=$.GetAngularVelocity().GetY(),ye=We.clamp((te-De)*8,-8,8);x.Set(0,N*(_?3.45:2.24)*ye*b*(P?.48+.46*R.drift:1),0),$.AddTorque(x);let Ie=R.dodgeTicks?0:P?.16+.8*Oe:1-.8*R.drift,Le=We.clamp(-Z*4.8+te*R.speed*.36,-19,19);R.force(L.multiplyScalar(Le*b*Ie)),!ve&&!P&&ie>0&&re>9&&(j*=1-.78*ie*We.smoothstep(re,9,20),R.force(Qe.multiplyScalar(-Math.sign(R.speed)*Math.min(10,(re-9)*.63)*ie*b)))}if(ue.SetDriverInput(_e?0:P?j*.68*Ke:j,R.angle,_e?1:0,P?1-.78*Ke:0),R.nitro=ve&&R.boost>1&&R.ground>=2&&R.speed<62,R.boost=We.clamp(R.boost+(R.nitro?-28:ve?0:6)/60,0,100),R.nitro&&R.force(Nn(R.dir.x,0,R.dir.z).multiplyScalar(_?12:15)),R.ground>=2){let Qe=Math.min(5.25,.008*R.speed*R.speed)*R.ground*.25;R.force(Nn(0,-Qe,0));let L=Nn(1,0,0).applyQuaternion(w.quaternion).y,b=d($.GetAngularVelocity()).dot(R.dir),Z=-(_?1.8:1)*N*(Math.sign(L)*Math.max(0,Math.abs(L)-.09)*34+b*3.7);x.Set(R.dir.x*Z,R.dir.y*Z,R.dir.z*Z),$.AddTorque(x)}if(R.ground<2){let L=Rd.clone().applyQuaternion(w.quaternion).cross(Rd).multiplyScalar(N*(_?19:12));x.Set(L.x,0,L.z),$.AddTorque(x),R.force(Nn(0,-4.2,0))}R.wet&&R.force(R.vel.clone().multiplyScalar(-.57)),R.vel.length()>55&&R.force(R.vel.clone().multiplyScalar(-.17)),R.p.y<-8&&R.reset(0,-10)},s.add(w),R.reset(_?7:0,_?53:-12,_?Math.PI:0,1),R}let v=t.map(y);function M(){l.Step(1/60,2);for(let w of v)w.stabilize(),w.read()}for(let w=0;w<90;w++)M();return{cars:v,step:M}}var Me=i=>document.getElementById(i),Zt=(...i)=>new D(...i),zg=We.clamp,rs=Math.PI,bo=matchMedia("(pointer:coarse)").matches,_t=new Dc({antialias:!0,powerPreference:"high-performance",alpha:!1});document.body.prepend(_t.domElement);var At=new si,mt=new Dt(59,1,.055,550),tn=new ct;At.add(tn);tn.add(mt);var Jc=new ct;tn.add(Jc);var Ps=Jm(tn,Jc),yo=!1;_t.xr.enabled=!0;_t.xr.setReferenceSpaceType("local");_t.toneMapping=Xl;_t.toneMappingExposure=1.02;_t.shadowMap.enabled=!0;_t.shadowMap.type=Fl;var Pg=0;function su(i){typeof i=="number"&&(Pg=i),!_t.xr.isPresenting&&(mt.aspect=innerWidth/innerHeight,mt.updateProjectionMatrix(),_t.setPixelRatio(Math.min(devicePixelRatio,bo?1.2:1.5)*[1,.85,.7][Pg]),_t.setSize(innerWidth,innerHeight))}su();onresize=su;var Li=new bi(16768942,3.42),p1=new Ks(13032703,15111260,.52);Li.castShadow=!0;Li.shadow.mapSize.setScalar(bo?1024:2048);Li.shadow.normalBias=.028;Li.shadow.bias=-14e-5;var Vg=new bi(13426175,.38);Vg.position.set(4,2,4);At.add(Li,Li.target,p1,Vg);function Gg(i){Object.assign(Li.shadow.camera,{left:-i,right:i,bottom:-i,top:i,near:.5,far:145}),Li.shadow.camera.updateProjectionMatrix()}At.fog=new Ws(16764333,.00418);var ru=sg(),Bd=ru.clone();Bd.channel=1;Bd.needsUpdate=!0;var Ca=new Fe(new Wn(436,42,25),new Bt({side:Wt,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",uniforms:{clouds:{value:ru}},fragmentShader:`varying vec3 ray; uniform sampler2D clouds;
void main(){vec3 v=normalize(ray);float h=max(v.y,0.);float d=distance(v,normalize(vec3(-44.,26.,19.)));
vec3 c=mix(vec3(1.48,.68,.29),vec3(.12,.43,.79),smoothstep(-.08,.36,h));c=mix(c,vec3(.012,.088,.30),smoothstep(.28,1.,h));c+=vec3(1.,.68,.23)*(.06/(.02+d*d)+7.*(1.-smoothstep(.047,.051,d)));vec2 uvSky=v.xz*.38/max(.075,h+.03);
float cloud=texture2D(clouds,uvSky*vec2(.34,.76)).b*.78+texture2D(clouds,uvSky*1.48).b*.22;
c=mix(c,vec3(1.65,1.09,.72)+.17/(.07+d*d),smoothstep(.54,.87,cloud)*smoothstep(.02,.23,h)*.72);
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));At.add(Ca);var m1=Bm(At),Lg=Eg(_t,su),g1=new Zc,x1=0;async function li(i){let e=(await g1.loadAsync(i+".glb"+(i==="titan"?"?v=0214":i==="brasa"?"?v=0213":i==="vespa"?"?v=0212":i==="interior"?"?v=034":i==="yard"?"?v=028":""))).scene;return Me("loading").textContent="Preparando a arena  "+ ++x1+"/11",e}var[_1,Di,kd,zd,Vd,Gd,Ia,as,y1,v1,M1,ou,S1,Hg,b1]=await Promise.all([f1(),li("yard"),li("nomad"),li("titan"),li("mare"),li("brasa"),li("vespa"),fetch("solid.json?v=028").then(i=>i.json()),li("event"),li("interior"),li("driver"),li("track"),li("depot"),new Ki().loadAsync("lighting.webp?v=0212"),fetch("occlusion.bin?v=0214").then(i=>i.arrayBuffer())]);Ag(At,_t,Ca,Di);Hg.flipY=!1;ig({nomad:kd,titan:zd,mare:Vd,brasa:Gd,vespa:Ia},b1);var qt=mg(v1,M1),T1=["Crate","Chip","Fence","Barrel"],Ua=Object.fromEntries(T1.map(i=>[i,Di.getObjectByName(i)]));for(let i of Object.values(Ua))i.removeFromParent();function Wg(i){let e=(i==="Ammo"?ou:y1).getObjectByName(i).clone();return e.position.set(0,0,0),e}for(let i of["Fence","Barrel","Crate"])Ua[i]=ou.getObjectByName(i);var hi=_m(Di.getObjectByName("Ground")),w1=ag(At,as,hi),Dg=[...new Set(Object.values(ou.getObjectByName("Ammo").material).filter(i=>i?.isTexture))],Xg=xg(At,Wg,_t,bo,as,ym(as,hi)),Ug=Ss(as),dr=new Tn,au=Di.getObjectByName("Ground"),A1=Di.getObjectByName("Pond");for(let i of[Di,kd,zd,Vd,Gd,Ia,...Object.values(Ua)])i.traverse(e=>{if(!e.isMesh)return;let t=e.material;if(["Cobalt","Inferno","Ochre","Laguna","Copper","Volta","Sulfur","Obsidian"].includes(t.name)){let n=new pn;Qt.prototype.copy.call(n,t),n.defines={STANDARD:"",PHYSICAL:""},n.clearcoat=.93,n.clearcoatRoughness=.15,n.envMap=At.environment,n.envMapIntensity=t.name==="Obsidian"?1.21:1.04,t=e.material=n}e.castShadow=!["Dirt","Water","Agave"].includes(t.name)&&(!t.name.startsWith("Strata")||e.parent.name==="Outcrops"),e.receiveShadow=!t.name.startsWith("Strata")||e.parent.name==="Outcrops",t.name==="Obsidian"&&(t.side=Sn,t.clearcoatRoughness=.08),i===Ia&&(e.castShadow=["Volta","Sulfur","Obsidian"].includes(t.name)),rg(e,Bd),t.shadowSide=Sn,t.map&&(t.map.wrapS=t.map.wrapT=hn,t.map.anisotropy=4),["Pearl","Chrome"].includes(t.name)&&(t.envMapIntensity=1.35),t.name=="Dirt"&&(t.normalMap=ru,t.normalScale.setScalar(.47),t.color.multiplyScalar(.62))});var E1=au.material;E1.onBeforeCompile=i=>{Yh(i),i.vertexShader=`varying vec2 yardPos;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
yardPos=position.xz;`),i.uniforms.baked={value:Hg},i.uniforms.grainMap={value:ru},i.fragmentShader=`uniform sampler2D baked,grainMap;varying vec2 yardPos;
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
 `)};At.add(Di);var Na=Ig(_1,Di,[kd,zd,Vd,Gd,Ia],as,At),Ht=Na.cars,R1=ng(A1,au,Ht),xr=Math.max(0,["nomad","titan","mare","brasa","vespa"].indexOf(new URLSearchParams(location.search).get("car"))),pe,Ve,ut=!1,Xt=!0,ci=!1,Ze=!1,Ii=0,Qc=0,Pa=0,$c=0,Hd=0,jc=0,po=0,Wd=["Nomad","Titan","Mar\xE9 Alta","Brasa","Vespa"],C1=Zt(),vo=Zt(0,1,0),gA=new Dn;au.updateMatrixWorld();var Ao=[],lu=[];for(let[i,e,t]of[["Crate",0,-3],["Fence",-5,5],["Barrel",-3,14],["Crate",4,14],["Barrel",6,17],["Fence",-27,5],["Crate",25.5,26],["Crate",27,26],["Barrel",29,26],["Fence",17,-9],["Barrel",-11,-14],["Crate",-12.34,-14]])go(i,e,t);for(let[i,e]of[[-86,-104],[84,-93],[140,23],[-96,104],[105,126],[-144,5],[-5,148],[6,-153],[-78,56],[62,-42],[82,38],[-70,-38],[66,64],[-38,-67]]){let t=e<0?1:-1;go("Fence",i,e+t*8),go("Barrel",i-3.7,e+t*6),go("Crate",i+3.7,e+t*6),go("Crate",i+5.2,e+t*6)}for(let[i,e,t]of xa)for(let n of[-1,1])go("Fence",i+n*7.5,e-t*2);function go(i,e,t){let n=Ua[i].clone();At.add(n),n.position.set(e,hi(e,t)+(i=="Fence"?.94:.69),t),Ao.push({type:i,o:n,t:0})}for(let i=0;i<55;i++){let e=Ua.Chip.clone();At.add(e),e.visible=!1,lu.push({o:e,v:Zt(),life:0})}function I1(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.5,"#ffffff82"),t.addColorStop(1,"#ffffff00"),e.fillStyle=t,e.fillRect(0,0,64,64),new Ct(i)}var Eo=I1(),To=[],Kn=()=>Math.random()-.5;for(let i of Ht){let e=new Fe(new xt(1,1),new qe({map:Eo,color:2427909,transparent:!0,opacity:.93,depthWrite:!1}));e.rotation.x=-rs/2,e.scale.set(i.k?5.3:3.9,i.k?7.6:6,1),At.add(e),i.shadow=e}for(let i=0;i<145;i++){let e=new Wi(new gi({map:Eo,transparent:!0,depthWrite:!1}));e.visible=!1,To.push({o:e,v:Zt(),life:0})}var P1=lg(At,Ht,Eo),L1=og(At,Ht,Eo,hi),Ng=Ia.getObjectByName("Visor"),D1=vg(At,To,Eo),U1=0;function pr(i,e,t,n,s,r=!1){let o=To[U1++%To.length],a=o.o;a.visible=!0,a.position.copy(i),o.v.copy(e),o.life=o.total=s,o.scale=n,a.scale.setScalar(n*.4),a.material.opacity=.8,a.material.color.set(t),a.material.blending=r?yn:kn,a.material.rotation=Kn()*6}var Xd=yg(At),qg=_g(At,Ht),ui=Sm(),Ta=!1,wa=!1,N1=Hm(as,hi,Di.getObjectByName("Jumps")),$n=qm({scene:At,cars:Ht,kit:Wg,props:Ao,solid:as,hit:Zg,damage:Ra,sound:La,burst:cu,particle:pr,msg:Zn,floor:hi,player:()=>pe,ground:au,yard:Di}),kt=vm(as,$n.clear,F1),Ld=Mm(At),Aa=0,Yg="",qd=0;function F1(i){Zn(i),Yg=i,qd=Ii+1.4}function Yd(){ut&&Xt&&!nt.winner&&pe.dead<=0&&kt.request()}Me("follow").onclick=Yd;var O1=Rg(At,ou,Ao,$n.boxes,hi,Eo),B1=Cg(At,Ht);function cu(i,e){Xd.spray(i,e);for(let t=0;t<(e?24:7);t++)pr(i,Zt(Kn()*11,Math.random()*9,Kn()*11),t%3?16737300:16768344,e?2.55:.69,.16+Math.random()*.48,!0);if(e)for(let t=0;t<13;t++)pr(i,Zt(Kn()*4,2+Math.random()*4,Kn()*4),3352625,4,1.7)}function Zg(i,e,t=!1){let n=e.o.position,s=e.type=="Barrel";if(e.o.visible=!1,e.t=14,cu(n,s),La(s?1:.48),i===pe&&(Me("score").textContent=++Pa,Zn(s?"BARRIL EXPLOSIVO":e.type=="Fence"?"BARREIRA QUEBRADA":"CAIXA DESTRU\xCDDA")),s)for(let r of Ht)r.group.visible&&r.p.distanceTo(n)<5.1&&(r.force(Zt(0,14,0)),Ra(r,14));for(let r of lu.filter(o=>o.life<=0).slice(0,7))r.life=2.4,r.o.visible=!0,r.o.position.copy(n),r.o.scale.setScalar(.5+Math.random()*.6),r.v.copy(i.vel).multiplyScalar(t?0:.46).add(Zt(Kn()*11,3+Math.random()*8,Kn()*11))}function k1(i){for(let e of lu)if(e.life>0){let t=e.o;e.v.y-=18*i,t.position.addScaledVector(e.v,i),t.rotation.x+=i*6,t.rotation.z+=e.v.x*i,t.position.y<.1&&e.v.y<0&&(e.v.y*=-.32,t.position.y=.1),(e.life-=i)<=0&&(t.visible=!1)}for(let e of To)if(e.life>0){let t=e.life/e.total;e.o.material.opacity=t*(e.o.material.blending===yn?.54:.83),e.o.scale.setScalar(e.scale*(1.38-t)),e.o.position.addScaledVector(e.v,i),(e.life-=i)<=0&&(e.o.visible=!1)}for(let e of Ht)if(e.group.visible){let t=e.group;if(e.shadow.position.copy(e.p),e.shadow.position.y=hi(e.p.x,e.p.z)+.025,e.shadow.rotation.z=Math.atan2(e.dir.x,e.dir.z),e.shadow.visible=e.group.visible&&e.ground>=2&&e.p.y-e.shadow.position.y<(e.k?1.88:1.24),!ut)continue;e.hp<55&&pr(e.p.clone().addScaledVector(e.dir,1.48).add(vo),Zt(Kn(),2,Kn()),3483687,1.4,.92);for(let n of[-1,1])if(e.dodgeTicks>0&&pr(Zt(1.06*n,-.14,-.79).applyQuaternion(t.quaternion).add(e.p),e.vel.clone().multiplyScalar(.27),7596799,.27,.103,!0),(e.nitro||e.surge>0)&&pr(Zt((e.k===4?.65:e.k===3?.539:e.k===1?.356:.33)*n,e.k===3?-.112:.02,e.k===4?-2.425:e.k===1?-2.766:e.k?-2.65:-2.18).applyQuaternion(t.quaternion).add(e.p),e.vel.clone().addScaledVector(e.dir,-10),e.k===4?8716287:Math.random()>.45?16749602:8974079,.83,.155,!0),e.ground&&e.vel.length()>3&&Math.random()<Math.min(1,i*42)){let s=e.wheels[n>0?2:3].getWorldPosition(Zt());s.y-=e.k===4?.31:e.k===3?.33:e.k?.57:.31,pr(s,Zt(Kn()*3,Math.random()*(e.wet?5:2),Kn()*3),e.wet?13236735:13997402,e.wet?.78:1.42+Math.abs(e.angle)*.8,e.wet?.47:.92)}}D1(),R1(Ii,ut),ut&&(qg.draw(Ii),Xd.draw(i,Ht))}var Pt,mr,Kg,Rn,Dd,Mo=2,So,fo,Cd=!1;try{let i=localStorage.getItem("cc-mix");["0","1","2","3"].includes(i)&&(Mo=Number(i))}catch{}function uu(){let i=["OFF","1","2","3"][Mo];for(let t of["music","track"])Me(t).textContent=(t==="track"?"M\xFAsica  ":"\u266B ")+i,Me(t).setAttribute("aria-label","Volume da m\xFAsica "+i);if(!So)return;let e=document.hidden?0:[0,.16,.31,.48][Mo]*(ut?1:.55);So.gain.setTargetAtTime(e,Pt.currentTime,.09),!fo&&!Cd&&e&&(Cd=!0,fetch("ferro-e-furia.mp3").then(t=>{if(!t.ok)throw Error(t.status);return t.arrayBuffer()}).then(t=>Pt.decodeAudioData(t)).then(t=>{fo=Pt.createBufferSource(),fo.buffer=t,fo.loop=!0,fo.connect(So),fo.start()}).catch(t=>console.warn("Trilha indispon\xEDvel",t)).finally(()=>Cd=!1))}function Zd(){Mo=(Mo+1)%4;try{localStorage.setItem("cc-mix",Mo)}catch{}Kd(),uu()}Me("music").onclick=Me("track").onclick=Zd;document.addEventListener("visibilitychange",uu);function $g(){Pt?.state==="suspended"&&Pt.resume()}window.addEventListener("pointerdown",$g);window.addEventListener("keydown",$g);function Kd(){if(Pt){Pt.resume();return}Pt=new AudioContext,So=Pt.createGain(),So.gain.value=0,So.connect(Pt.destination),mr=Pt.createOscillator();let i=Kg=Pt.createBiquadFilter();i.frequency.value=205,mr.type="sawtooth",Rn=Pt.createGain(),Rn.gain.value=0,mr.connect(i).connect(Rn).connect(Pt.destination),mr.start(),Dd=Pt.createBuffer(1,Pt.sampleRate,Pt.sampleRate);let e=Dd.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Kn()*2}function La(i){if(!Pt)return;let e=Pt.createBufferSource(),t=Pt.createGain(),n=Pt.createBiquadFilter();n.frequency.value=i>.7?540:1600,e.buffer=Dd,e.connect(n).connect(t).connect(Pt.destination),t.gain.setValueAtTime(i*.76,Pt.currentTime),t.gain.exponentialRampToValueAtTime(.001,Pt.currentTime+i*.75),e.start()}function Zn(i){Hd=1.15,Me("msg").textContent=i}var Ls={},Da={},z1=["special","dleft","dright","fire","alt","gas","reverse","left","rightTurn","boost","brake"],Rs=[],Cs=0,os=0,xo=!1,eu=!1,gr=0,Pi=null,_o=!1,nt=Qm(hi),V1=eg(At),jg=tg(qt.root),Ud=Vm(At),hu=Gm(At),Nd=[],tu=0,Is=!1,Fg=!1,mo=0,Id=[[50,30],[48,-40],[-39,-48],[-52,27],[0,62]];function $d(){let[i,e,t]=cr[xr];Me("payload").textContent=_a[Gc[tu]]+"  \u203A",Me("skill").textContent=i+"  /  "+e+" s",Me("hint").textContent=t,Me("mode").textContent=Xt?"COROA   /   1 \xD7 1   \u2022   90 S DE POSSE":"TREINO   /   ARENA LIVRE"}function du(){tu=(tu+1)%Gc.length,$d()}Me("payload").onclick=du;Me("again").onclick=()=>{jn(),Ea=Ze,Oa(Ze)};Me("leave").onclick=()=>jn();var G1=Ym(qt.root),H1=Xh();function jd(){G1(pe,Ze,ui);let i=nt,e=i.winner===pe,t=Math.floor(pe.possession)+"  \xD7  "+Math.floor(Ve.possession),n=i.holder===pe?"SUA COROA":i.holder?"RIVAL":"LIVRE";Ze||H1(pe,Ve,Xt,Wd[xr],cr[pe.k][0],Math.ceil(pe.specialCD)),Ze||(Me("crown").hidden=!Xt),Xt&&!Ze&&(Me("points").textContent=String(Math.floor(pe.possession)).padStart(2,"0"),Me("rivalTime").textContent=String(Math.floor(Ve.possession)).padStart(2,"0"),Me("crown").classList.toggle("theirs",i.holder===Ve),Me("owner").textContent=n+"   "+i.bearing(pe),Me("crown").classList.toggle("ours",i.holder===pe),Me("progress").style.width=pe.possession/ya*100+"%",Me("enemyTime").style.width=Ve.possession/ya*100+"%");let s=kt.target?(kt.aligned?"NA MIRA":"SEGUINDO")+"  "+Math.round(kt.distance)+" m":"";if(!Ze){let a=Me("follow");a.hidden=!Xt,a.classList.toggle("active",!!kt.target),a.classList.toggle("aligned",!!kt.target&&kt.aligned),a.textContent=s||"\u25CE  SEGUIR"}let r=e?"VIT\xD3RIA":"DERROTA";i.winner&&(Me("outcome").textContent=r,Me("finalScore").textContent=t+" s",Me("result").hidden=Ze,Me("hud").hidden=!0);let o=Ii<qd?Yg:s;jg(Ze&&!i.winner&&!!(Xt||o),Xt?t+" / 90   "+n:"SEGUIR",o||(Xt?i.bearing(pe):""))}var fu=Om(_t,S1,Wd,i=>{xr=i,jn()}),wo=Um(_t,fu,{change:Fa,weapon:du,mode:pu,play:()=>{Ea=!0,Oa(!0)},calibrate:e0}),Jg=0,Ea=!1;function jn(){ui.reset(),Me("toolList").hidden=!0,Me("moreHUD").setAttribute("aria-expanded","false"),kt.reset(),Aa=qd=0,Ld(kt,!1),Me("result").hidden=!0,jg(!1),hu.leave(mt,Ca),Ps.reset(),Ud(nt,pe,tn,null),Is=!1,fr=0,$d(),qt.wheel.reset(),qt.root.visible=!1;for(let i of Ht)i.group.getObjectByName("Steer").visible=!0;Xg.reset(),qg.reset(),$n.reset(),Xd.draw(2,[]),ut=!1,uu(),pe=Ht[xr],Ve=Ht[xr===0?1:0];for(let i of Ht)i.group.visible=i.shadow.visible=!1,i.dead=0,i!==pe&&i!==Ve&&i.park();nt.reset(pe,Ve,Xt),pe.enemy=Ve,Ve.enemy=pe,pe.group.visible=!0,Ve.group.visible=!1,Ve.shadow.visible=!1,pe.reset(0,-12),Ve.reset(-14,46,rs,1);for(let i=0;i<63;i++)Na.step();pe.display(),Me("menu").hidden=!1,Me("hud").hidden=!0,Me("help").hidden=!0,fu.display(pe),mt.fov=36,mt.updateProjectionMatrix(),Gg(8),Rn&&(Rn.gain.value=0)}function pu(){Xt=!Xt,$d(),Me("bot").textContent=Xt?"Modo \u2022 Coroa":"Modo \u2022 Treino"}function Fa(i=1){xr=(xr+i+Ht.length)%Ht.length,jn()}async function Qg(){try{document.fullscreenElement||await document.documentElement.requestFullscreen(),await Xh.orientation.lock("landscape")}catch{}}function Oa(i=!1){if(!(ut||Ze&&!i)){nt.reset(pe,Ve,Xt),mo=0,Is=!1,$n.reset(),$n.equip(pe,Gc[tu]),$n.equip(Ve,"Missile"),$n.boxes[0].o.position.set(23,hi(23,-9)+.98,-9),Kd(),Me("evasion").hidden=pe.k!==4,mr&&(mr.type=pe.k===4?"sine":"sawtooth",Kg.frequency.value=pe.k===4?680:205),bo&&!i&&Qg(),ut=!0,uu(),ci=i,Qc=0,Pa=0,Hd=0,jc=po=$c=0;for(let e of Ht)e.brakeLight=!1,e.boost=100,e.dead=0,Hh(e),e.recharge=e.surge=e.charge=e.rest=e.repair=e.coolRepair=0,e.wallDistance=240;for(let e of Ao)e.o.visible=!0,e.t=0;for(let e of[...To,...lu])e.life=0,e.o.visible=!1;Ve.group.visible=Xt,pe.display(),Ve.display(),Xt||Ve.park(),Me("menu").hidden=Me("help").hidden=!0,Me("hud").hidden=i,Me("score").textContent="0",Me("touch").hidden=!bo||!!iu(),jd(),Gg(22),mt.fov=65,mt.updateProjectionMatrix(),Zn(Xt?"CAPTURE A COROA  \u2022  90 s":pe.k===4?"DESVIO \u2022 Z / X OU DIRECIONAL":"CAIXAS AZUIS \u2022 ARMAS"),gr=0}}function nu(){pe.dead>0||nt.winner||(kt.reset(),nt.drop(pe),pe.reset(0,-12,0,.5),Zn("NA PISTA"))}function Jd(){Aa=0,Ze||(ci=!ci)}Me("prev").onclick=()=>Fa(-1);Me("next").onclick=()=>Fa();Me("bot").onclick=pu;Me("go").onclick=()=>Oa();Me("fs").onclick=Qg;Me("guide").onclick=Me("helpGame").onclick=ef;var Qd=$m(Me("help"),tf);function ef(){Ze||nt.winner||!Me("load").hidden||(Me("toolList").hidden=!0,Me("moreHUD").setAttribute("aria-expanded","false"),Pi=null,Is=!1,nf(),Me("menu").inert=Me("hud").inert=!0,Me("switchHint").textContent=iu()?"LB / RB  \u2022  B volta":"\u2190  \u2192   /   ESC",Qd.open(iu()?1:0),Rn&&(Rn.gain.value=0))}function tf(){Me("help").hidden=!0,nf(),Me("menu").inert=Me("hud").inert=!1,document.activeElement?.blur()}Me("back").onclick=jn;Me("view").onclick=Jd;Me("recover").onclick=nu;for(let i of z1){let e=Me(i);e.onpointerdown=t=>{e.setPointerCapture(t.pointerId),Da[i]=1,e.classList.add("on")},e.onlostpointercapture=()=>{Da[i]=0,e.classList.remove("on")}}onkeydown=i=>{if(!(Ze&&!ut)){if(!Me("help").hidden){if(i.code==="Tab")return;["ArrowLeft","ArrowRight","Escape","KeyH"].includes(i.code)&&(i.preventDefault(),i.repeat||(i.code.startsWith("Arrow")?Qd.move(i.code==="ArrowRight"?1:-1):tf()));return}if(i.code==="KeyH"&&!i.repeat){ef();return}if(Ls[i.code]=!0,!i.repeat){if(i.code==="KeyG"&&ut&&!Ze){Me("record").click();return}if(i.code==="KeyM"){Zd();return}if(nt.winner&&i.code==="Enter"){i.preventDefault(),Me("again").click();return}if(!ut){i.code==="KeyE"&&du(),i.code==="KeyT"&&pu(),["ArrowLeft","ArrowRight","KeyA","KeyD"].includes(i.code)&&Fa(["KeyA","ArrowLeft"].includes(i.code)?-1:1),i.code=="Enter"&&(i.preventDefault(),Oa());return}i.code==="KeyT"&&Yd(),i.code=="Escape"&&!Ze&&jn(),i.code=="KeyR"&&nu(),i.code=="KeyC"&&Jd()}}};onkeyup=i=>Ls[i.code]=!1;oncontextmenu=i=>i.preventDefault();addEventListener("pointerdown",i=>{Me("help").hidden&&ut&&i.pointerType==="mouse"&&!i.target.closest("button,a")&&(Ls["Mouse"+i.button]=!0)});addEventListener("pointerup",i=>Ls["Mouse"+i.button]=!1);onblur=()=>{kt.reset(),nf()};function nf(){ui.reset();for(let i in Ls)Ls[i]=!1;for(let i in Da)Da[i]=0,Me(i)?.classList.remove("on")}onpointerdown=i=>{Me("help").hidden&&!i.target.closest("button")&&(Pi=i.clientX)};onpointermove=i=>{Pi!==null&&(ut?gr+=(i.clientX-Pi)*.009:fu.rotate((i.clientX-Pi)*.009),Pi=i.clientX)};onpointerup=onpointercancel=()=>Pi=null;function iu(){return Array.from(navigator.getGamepads?.()||[]).find(i=>i&&i.connected&&i.mapping!=="xr-standard"&&i.buttons.length>=8&&!(i.id||"").includes("XR Controller"))}var Fd=!1;function W1(i){let e=[null,null];if(!Ze||!i||Ba)return e;let t=_t.xr.getReferenceSpace(),n=new vt().setFromAxisAngle(vo,-cs);for(let s of _t.xr.getSession().inputSources){if(s.hand&&e[s.handedness==="left"?0:1]||!s.gripSpace||!s.gamepad||s.handedness==="none")continue;let r=i.getPose(s.gripSpace,t);if(!r)continue;let o=s.gamepad,a=s.targetRaySpace&&i.getPose(s.targetRaySpace,t);e[s.handedness==="left"?0:1]={pos:Zt().copy(r.transform.position).sub(ls).applyQuaternion(n),q:Im(new vt,r.transform.orientation,a?.transform.orientation).premultiply(n),touch:o.buttons[3]?.touched||o.buttons[4]?.touched||o.buttons[5]?.touched||o.buttons[6]?.touched,grip:o.buttons[1]?.value||0,trigger:o.buttons[0]?.value||0,pulse:()=>o.hapticActuators?.[0]?.pulse?.(.32,44)?.catch(()=>{})}}return e}function X1(i,e){let t=iu(),n=f=>t?.buttons[f]?.value||0,s=f=>Math.abs(f||0)<.12?0:f,r,o;if(Ze)for(let f of _t.xr.getSession().inputSources)f.handedness=="left"?r=f.gamepad:f.handedness=="right"&&(o=f.gamepad);let a=s(t?.axes[0])||s(r?.axes[2]),l=[n(0)||o?.buttons[4]?.pressed,n(2)||r?.buttons[4]?.pressed,n(3)||r?.buttons[5]?.pressed,n(9),n(10),n(14)||n(15)||Math.abs(a)>.66,n(12),n(3),n(2)||o?.axes[3]>.75,n(13)||o?.axes[3]<-.72,n(8),n(4)||n(14),n(5)||n(15),n(1)],c=f=>l[f]&&!Rs[f];if(Ze&&nt.winner){yo=!1,Rs=l;let f=Ps.resultInput(e,_t.xr.getReferenceSpace(),r,o,Nd,t);f===0&&Me("again").click(),f===1&&(jn(),wo.reset(ls,cs));return}if(yo=Ze&&Ps.step(e,_t.xr.getReferenceSpace(),r,o,c(10),{recover:nu,garage:()=>{jn(),wo.reset(ls,cs)},exit:()=>_t.xr.getSession()?.end().catch(()=>{}),winner:!!nt.winner}),yo){ui.reset(),Ta=wa=!1,Rs=l,Is=!1,Rn&&(Rn.gain.value=0);return}if(nt.winner){c(0)?Me("again").click():c(3)&&!Ze&&jn(),Rs=l;return}if(!Me("help").hidden){c(10)||c(13)||c(0)?tf():(c(11)||c(12))&&Qd.move(c(11)?-1:1),Rs=l;return}if(!Ze&&c(10)){ef(),Rs=l;return}if(c(6)&&Zd(),ut?(Me("touch").hidden=!!t||!bo||Ze,c(3)&&!Ze&&jn(),(c(4)||c(7)&&Ze)&&nu(),c(2)&&!Ze&&Jd()):(Jg=s(t?.axes[2]),c(5)?Fa(n(14)||a<-.66?-1:1):c(1)?pu():c(7)?du():c(0)&&Oa()),Ze&&Ea&&(Ea=!!(o?.buttons[4]?.pressed||o?.buttons[5]?.pressed||o?.buttons[0]?.value>.1||r?.buttons[0]?.value>.1),Ea)){Cs=os=0,xo=eu=Ta=wa=!1,Rs=l;return}c(9)&&Yd();let u=c(8);Rs=l;let h=(...f)=>+f.some(y=>Ls[y]||Da[y]);Cs=a||h("KeyD","ArrowRight","rightTurn")-h("KeyA","ArrowLeft","left"),Fd=!!t&&(!!s(t.axes[0])||n(7)>.04||n(6)>.04||!Ze||!r&&!o);let d=!!h("special","KeyV","Mouse1");if(ut&&pe.dead<=0&&(u||d&&!Fg)&&(Is=!0),Fg=d,ut&&ci){let f=Cs;Cs=qt.wheel.step(W1(e),Cs,i,Fd),kt.target&&Math.abs(f)>.24&&(Cs=f)}let p=o?.buttons[4]?.pressed,g=o?.buttons[5]?.pressed;os=g?-1:Math.max(n(7),h("KeyW","ArrowUp","gas"),p?1:0)-Math.max(n(6),h("KeyS","ArrowDown","reverse")),xo=!!(Ze&&qt.wheel.brake||n(1)||h("Space","brake")||r?.buttons[3]?.pressed),eu=!g&&!!(n(0)||r?.buttons[4]?.pressed||h("ShiftLeft","ShiftRight","boost")),Ta=!!(n(5)||(o?.buttons[0]?.value||0)>.15||h("fire","KeyF","Mouse0")),wa=!!(n(4)||h("alt","KeyE","Mouse2")),Ze&&ut&&pe.dead<=0?ui.read(r?.buttons[0]?.value||0,pe,$n.clear):ui.reset();let x=o?.axes[2]||0,m=+(n(15)>.5||x>.7||h("KeyX","dright"))-+(n(14)>.5||x<-.7||h("KeyZ","dleft"));ut&&pe.k===4&&pe.dead<=0&&m&&m!==Og&&(pe.dodgeRequest=m),Og=m,_o=!!(n(11)||Ls.KeyQ),Pi===null&&(gr=We.damp(gr,-s(t?.axes[2])*2.8,8,i))}var Og=0,Pd=Zt(),gn=1/60;function Ra(i,e,t=!1,n="weapon"){i.dead>0||(i.repair=0,Nm(i,e,t?"wall":n),!(i.hp>0)&&((i===pe||i===kt.target)&&kt.reset(),nt.drop(i,t),cu(i.p,!0),La(1),i===pe?Zn(t?"DOMO  /  RETORNO EM 2 S":"DESTRU\xCDDO  /  RETORNO EM 2 S"):t||(Pa+=5,Me("score").textContent=Pa,Zn("RIVAL DESTRU\xCDDO   +5")),i.dead=2,i.group.visible=!1,i.shadow.visible=!1,i.park(),Hh(i)))}function q1(){Qc+=gn,$c-=gn;for(let t of Ht)t.dead>0&&(t.dead-=gn,t.dead<=0&&(t.reset(t===pe?0:-14,t===pe?-12:46,t===pe?0:rs,.6),t.group.visible=!0,t.boost=100));if(pe.dead<=0){let t=kt.update(pe,Cs,os,xo,gn);pe.input(os,t,xo,eu),kt.target&&ci&&!qt.wheel.hands.some(n=>n.held)&&(qt.wheel.angle=-t*1.36)}if(Xt&&Ve.dead<=0){let t=pe.p.clone().addScaledVector(pe.vel,.35).sub(Ve.p);if(!nt.holder)t.subVectors(nt.spot,Ve.p);else if(nt.holder===Ve){let[o,a]=Id[mo];(Math.hypot(o-Ve.p.x,a-Ve.p.z)<14||po>1.5)&&(mo=(mo+1)%Id.length),t.set(o-Ve.p.x,0,a-Ve.p.z)}for(let[o,a,l,c,u,h]of as){if((o-Ve.p.x)**2+(l-Ve.p.z)**2>256)continue;let d=Zt(o-Ve.p.x,0,l-Ve.p.z),p=d.length(),g=d.dot(Ve.dir);p<16&&g>0&&p<t.length()&&Math.abs(d.x*Ve.dir.z-d.z*Ve.dir.x)<c/2+2&&t.normalize().addScaledVector(Zt(-Ve.dir.z,0,Ve.dir.x),d.x*Ve.dir.z>d.z*Ve.dir.x?1.25:-1.25)}co(Ve)<40&&t.copy(Ve.p).multiplyScalar(-1);let n=Math.atan2(Ve.dir.x*t.z-Ve.dir.z*t.x,Ve.dir.x*t.x+Ve.dir.z*t.z),s=Ve.speed;po=Math.abs(s)<1.6?po+gn:0,po>1.6&&(nt.holder===Ve&&(mo=(mo+1)%Id.length),jc=1.35,po=0),jc-=gn;let r=jc>0;Ve.input(r?-1:s>Math.max(8,24-Math.abs(n)*9)?.03:.83,zg(n*1.7,-1,1)*(r?-1:1),!1,!r&&Math.abs(n)<.12&&t.length()>42&&s<20)}N1(pe,gn,os,xo)&&Zn("V\xC1CUO \u2022 IMPULSO"),Pd.copy(pe.vel),Na.step();for(let t of Ht)if(t.group.visible&&t.dead<=0){if(t.wallDistance=co(t),t.wallDistance<=0){Ra(t,t.hp+1,!0);continue}t===pe&&t.wallDistance<49&&Zn("DOMO LETAL  \u2022  "+Math.ceil(t.wallDistance)+" M  /  RETORNE")}let i=ui.consume();if($n.step(gn,Qc,Ta,wa||i!==void 0,Is,kt.target,i),Is=!1,cg(pe,gn)&&Zn("OFICINA \u2022 REPARO CONCLU\xCDDO"),Xt&&pe.dead<=0&&Ve.dead<=0&&Ve.p.distanceTo(pe.p)<5.4&&Pd.distanceTo(pe.vel)>2.2&&$c<0){$c=.65,cu(pe.p.clone().lerp(Ve.p,.5),!1),Zn("IMPACTO!"),La(.83);let t=Pd.distanceTo(pe.vel),n=pe.dir.dot(Ve.p.clone().sub(pe.p).normalize());Ra(Ve,Math.min(85,t*(n>.5?4:2.3)*pe.mass/1500),!1,"impact"),Ra(pe,Math.min(70,t*(n>.5?1.65:3)),!1,"impact")}for(let t of Ao){if(t.t>0){t.t-=gn,t.t<=0&&(t.o.visible=!0);continue}for(let n of Ht)if(n.group.visible&&n.vel.length()>1.7&&t.o.position.distanceToSquared(n.p)<24){let s=t.o.position.clone().sub(n.p).applyQuaternion(n.group.quaternion.clone().invert());if(Math.abs(s.x)<(t.type=="Fence"?2.75:n.k?1.96:1.58)&&Math.abs(s.z)<(n.k?2.92:2.43)&&Math.abs(s.y)<(n.k?1.78:1.24)){Zg(n,t);break}}}let e=nt.holder;nt.step(gn),e!==nt.holder&&(La(.35),Zn(nt.holder===pe?"COROA CAPTURADA":"RIVAL COM A COROA")),nt.winner&&(kt.reset(),ui.reset(),jd(),Rn&&(Rn.gain.value=0),Nd=nt.players.map(t=>({name:Wd[t.k],me:t===pe,seconds:t.possession})).sort((t,n)=>n.seconds-t.seconds),Ze&&Ps.finish(Nd),hu.enter(mt,nt.players),$n.reset(),Is=Ta=wa=eu=xo=!1,Cs=os=0)}function Y1(){jd(),!Ze&&(Me("dash").hidden=ci,Me("speed").textContent=Math.round(pe.vel.length()*3.6),Me("fill").style.width=pe.boost+"%")}var ls=Zt(),cs=0,Ba=!1;function e0(i){ls.copy(i.position),cs=new dn().setFromQuaternion(new vt().copy(i.orientation),"YXZ").y,Jc.position.copy(ls),Jc.rotation.set(0,cs,0),Ba=!1}function Z1(){ut?Ba=!0:wo.reset()}await navigator.xr?.isSessionSupported("immersive-vr").catch(()=>!1)&&(Me("xr").hidden=!1);Me("xr").onclick=async()=>{try{Ps.prepare(),Kd();let i=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});await _t.xr.setSession(i),Ze=!0,_t.xr.getReferenceSpace().addEventListener("reset",Z1),wo.reset()}catch(i){alert("N\xE3o foi poss\xEDvel abrir o VR. "+i.message)}};_t.xr.addEventListener("sessionend",()=>{Ba=!1,wo.close(),Ps.reset(),yo=Ze=!1,tn.position.set(0,0,0),tn.quaternion.identity(),mt.scale.setScalar(1),su(),jn()});var Bg=new vt,K1=new vt().setFromAxisAngle(vo,rs),$1=new vt;function j1(i,e){let{p:t,k:n,dir:s,group:r}=pe,o=Math.atan2(s.x,s.z);if(nt.winner){qt.root.visible=!1,r.getObjectByName("Steer").visible=!0,hu.draw(mt,tn,ls,cs,Ze,Ca,nt.players);return}if(qt.root.visible=ut&&ci&&pe.dead<=0,pe.group.getObjectByName("Steer").visible=!qt.root.visible,qt.root.visible&&(Bg.copy(r.quaternion).multiply(K1).invert().multiply($1.setFromAxisAngle(vo,o+rs)),qt.update(pe,i,Ii,Ze,Fd,$n.label(pe),Bg)),!(ut&&pe.dead>0)){if(ci){let a=qt.root.position.clone().applyQuaternion(r.quaternion).add(t);Ze?(tn.rotation.set(0,o+rs-cs,0),tn.position.copy(a).sub(ls.clone().applyQuaternion(tn.quaternion))):(mt.position.copy(a),mt.quaternion.copy(r.quaternion).multiply(new vt().setFromAxisAngle(vo,rs+gr+(_o?rs:0))),mt.rotateX(-.313))}else{Aa=We.damp(Aa,kt.target&&!_o&&Pi===null&&Math.abs(gr)<.1?-zg(kt.angle*.65,-.61,.61):0,7,i);let a=o+gr+(_o?0:Aa)+(_o?rs:0),l=n?7.75:6.5;mt.position.set(t.x-Math.sin(a)*l,t.y+(n===2?3.64:n?2.9:2.53),t.z-Math.cos(a)*l),dr.origin.copy(t).addScaledVector(vo,n?1.38:1.26),dr.direction.subVectors(mt.position,dr.origin).normalize();let c=dr.origin.distanceTo(mt.position);if(Ug(dr,c)){let u=0,h=c;for(let d=0;d<6;d++){let p=(u+h)/2;Ug(dr,p)?h=p:u=p}dr.at(Math.max(.1,u-.28),mt.position),mt.position.y+=1.45*(1-u/c)}mt.position.y=Math.max(mt.position.y,hi(mt.position.x,mt.position.z)+.84),mt.lookAt(C1.copy(t).add(Zt(Math.sin(a)*2,.02,Math.cos(a)*2)))}ut&&!Ze&&(mt.fov=We.damp(mt.fov,ci?79:pe.nitro?75:63,5,i),mt.updateProjectionMatrix()),Li.target.position.copy(t),Li.position.copy(t).add(Zt(-44,26,19)),Ca.position.copy(t)}}var kg=0,fr=0,Od=0;jn();Me("load").hidden=!0;window.lab={touchAim:ui,manualXR:Ps,follow:kt,contest:nt,cab:qt,cam:mt,arsenal:$n,props:Ao,cars:Ht,sim:Na,renderer:_t,get player(){return pe},get state(){return{playing:ut,score:Pa,cockpit:ci,bot:Xt,elapsed:Qc,frames:Od}}};_t.setAnimationLoop((i,e)=>{let t=Math.max(0,Math.min(.09,(i-kg)*.001));if(kg=i,Od++,!ut&&Dg.length&&_t.initTexture(Dg.pop()),Ze&&!ut){wo.draw(e,t);return}if(Ze&&Ba&&e){let r=e.getViewerPose(_t.xr.getReferenceSpace());if(r){let o=ls.clone().applyQuaternion(tn.quaternion).add(tn.position),a=cs;e0(r.transform),tn.rotation.y+=a-cs,tn.position.copy(o).sub(ls.clone().applyQuaternion(tn.quaternion)),qt.wheel.reset()}}if(X1(t,e),!Me("help").hidden||Ze&&!ut)return;if(yo&&Ps.visible){for(let r of qt.wheel.hands)r.arm.visible=r.glove.visible=!1;_t.render(At,mt);return}if(Ii+=t,!ut&&!Ze){fu.draw(t,mt.aspect,Pi,Jg);return}if(ut&&!nt.winner&&!yo){for(fr+=t;fr>=gn&&!nt.winner;)fr-=gn,q1();for(let r of Ht)r.group.visible&&r.display();(Hd-=t)<=0&&(Me("msg").textContent=""),Od%3==0&&Y1(),Pt&&(mr.frequency.setTargetAtTime(pe.k===4?78+Math.abs(pe.speed)*8+Math.abs(os)*26:34+Math.abs(pe.speed)*1.8+Math.abs(os)*13+Math.abs(pe.speed*3)%24,Pt.currentTime,.077),Rn.gain.setTargetAtTime(.038+Math.abs(os)*.048,Pt.currentTime,.07))}if(ut&&nt.winner){for(fr+=t;fr>=gn;)fr-=gn,hu.step(nt.players,gn),Na.step();for(let r of nt.players)r.display();nt.spot.copy(nt.winner.p),Rn&&(Rn.gain.value=0)}k1(t),j1(t,e);let n=Ze&&ut&&!nt.winner&&Xt&&pe.dead<=0&&e?.getViewerPose(_t.xr.getReferenceSpace())?.transform;V1(nt,Ii,ut,!nt.winner&&ci&&nt.holder===pe);let s=Lg.begin(i,Ze,ut);if(m1(Ii,pe),w1(pe.p,Ze||s>0),B1(),P1(Ii),L1(),O1(pe.p,Ze||s>0),ut&&!nt.winner){let r=qt.root.visible;qt.root.visible=!1,Ud(nt,pe,tn,null),Xg.update(Ii,pe,Ze,mt,s),qt.root.visible=r}Ng.visible=!(pe.k===4&&qt.root.visible),Ud(nt,pe,tn,n),Ld(ui.target?ui:kt,ut&&!_o),_t.render(At,mt),Ld(kt,!1),Ng.visible=!0,Lg.end()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
