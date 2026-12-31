var Jf=0,oh=1,Qf=2;var ah=1,Bl=2,wi=3,Mn=0,Wt=1,Gt=2,Ji=0,Vn=1,_n=2,lh=3,ch=4,ep=5,gs=100,tp=101,np=102,ip=103,sp=104,rp=200,op=201,ap=202,lp=203,_l=204,yl=205,cp=206,up=207,hp=208,dp=209,fp=210,pp=211,mp=212,gp=213,xp=214,kl=0,zl=1,Vl=2,zs=3,Gl=4,Hl=5,Wl=6,Xl=7,ql=0,_p=1,yp=2,Qi=0,vp=1,Mp=2,bp=3,Yl=4,Sp=5,Tp=6,wp=7,Zu="attached",Ap="detached",uh=300,Qs=301,er=302,Zl=303,Kl=304,ca=306,hn=1e3,gi=1001,Hr=1002,tn=1003,$l=1004;var tr=1005;var St=1006,Qr=1007;var yn=1008,hh=1008,ai=1009,dh=1010,fh=1011,eo=1012,jl=1013,vs=1014,Zn=1015,to=1016,Jl=1017,Ql=1018,no=1020,ph=35902,mh=35899,gh=1021,xh=1022,Nn=1023,Wr=1026,io=1027,so=1028,ec=1029,_h=1030,tc=1031;var nc=1033,ua=33776,ha=33777,da=33778,fa=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,lc=37492,cc=37496,uc=37808,hc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,xc=37815,_c=37816,yc=37817,vc=37818,Mc=37819,bc=37820,Sc=37821,Tc=36492,wc=36494,Ac=36495,Ec=36283,Rc=36284,Cc=36285,Ic=36286;var Vs=2300,Gs=2301,xl=2302,Ku=2400,$u=2401,ju=2402,Ep=2500;var yh=0,pa=1,ro=2,Rp=3200,Cp=3201;var Pc=0,Ip=1,es="",it="srgb",nn="srgb-linear",Ho="linear",bt="srgb";var ks=7680;var Ju=519,Pp=512,Lp=513,Dp=514,vh=515,Up=516,Np=517,Fp=518,Op=519,vl=35044,ts=35048;var Mh="300 es",si=2e3,Wo=2001;var Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hf=1234567,Vo=Math.PI/180,Hs=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function bh(i,e){return(i%e+e)%e}function d0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function f0(i,e,t){return i!==e?(t-i)/(e-i):0}function Go(i,e,t){return(1-t)*i+t*e}function p0(i,e,t,n){return Go(i,e,1-Math.exp(-t*n))}function m0(i,e=1){return e-Math.abs(bh(i,e*2)-e)}function g0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function x0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function y0(i,e){return i+Math.random()*(e-i)}function v0(i){return i*(.5-Math.random())}function M0(i){i!==void 0&&(hf=i);let e=hf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function b0(i){return i*Vo}function S0(i){return i*Hs}function T0(i){return(i&i-1)===0&&i!==0}function w0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function A0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function E0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ge={DEG2RAD:Vo,RAD2DEG:Hs,generateUUID:ri,clamp:Je,euclideanModulo:bh,mapLinear:d0,inverseLerp:f0,lerp:Go,damp:p0,pingpong:m0,smoothstep:g0,smootherstep:x0,randInt:_0,randFloat:y0,randFloatSpread:v0,seededRandom:M0,degToRad:b0,radToDeg:S0,isPowerOfTwo:T0,ceilPowerOfTwo:w0,floorPowerOfTwo:A0,setQuaternionFromProperEuler:E0,normalize:Mt,denormalize:ii},He=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==p||u!==g){let m=1-a,f=l*d+c*p+u*g+h*x,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let A=Math.sqrt(v),E=Math.atan2(A,f*y);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let _=a*y;if(l=l*m+d*_,c=c*m+p*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-a*p,e[t+2]=c*g+u*p+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yu.copy(this).projectOnVector(e),this.sub(yu)}reflect(e){return this.sub(yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yu=new P,df=new vt,Qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],y=s[1],v=s[4],_=s[7],A=s[2],E=s[5],R=s[8];return r[0]=o*x+a*y+l*A,r[3]=o*m+a*v+l*E,r[6]=o*f+a*_+l*R,r[1]=c*x+u*y+h*A,r[4]=c*m+u*v+h*E,r[7]=c*f+u*_+h*R,r[2]=d*x+p*y+g*A,r[5]=d*m+p*v+g*E,r[8]=d*f+p*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,g=t*h+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vu.makeScale(e,t)),this}rotate(e){return this.premultiply(vu.makeRotation(-e)),this}translate(e,t){return this.premultiply(vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vu=new Qe;function Sh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bp(){let i=Xr("canvas");return i.style.display="block",i}var ff={};function qr(i){i in ff||(ff[i]=!0,console.warn(i))}function kp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pf=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R0(){let i={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?Ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nn]:{primaries:e,whitePoint:n,transfer:Ho,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:it},outputColorSpaceConfig:{drawingBufferColorSpace:it}},[it]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:it}}}),i}var ot=R0();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,Ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{br===void 0&&(br=Xr("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},C0=0,Yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mu(s[o].image)):r.push(Mu(s[o]))}else r=Mu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Mu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var I0=0,bu=new P,Yt=class i extends Wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gi,s=gi,r=St,o=yn,a=Nn,l=ai,c=i.DEFAULT_ANISOTROPY,u=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=ri(),this.name="",this.source=new Yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bu).x}get height(){return this.source.getSize(bu).y}get depth(){return this.source.getSize(bu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=uh;Yt.DEFAULT_ANISOTROPY=1;var ft=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(p+1)/2,A=(f+1)/2,E=(u+d)/4,R=(h+x)/4,w=(g+m)/4;return v>_&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=R/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=w/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends Wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Yt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xo=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Io),Wa.subVectors(this.max,Io),Sr.subVectors(e.a,Io),Tr.subVectors(e.b,Io),wr.subVectors(e.c,Io),us.subVectors(Tr,Sr),hs.subVectors(wr,Tr),Ns.subVectors(Sr,wr);let t=[0,-us.z,us.y,0,-hs.z,hs.y,0,-Ns.z,Ns.y,us.z,0,-us.x,hs.z,0,-hs.x,Ns.z,0,-Ns.x,-us.y,us.x,0,-hs.y,hs.x,0,-Ns.y,Ns.x,0];return!Su(t,Sr,Tr,wr,Wa)||(t=[1,0,0,0,1,0,0,0,1],!Su(t,Sr,Tr,wr,Wa))?!1:(Xa.crossVectors(us,hs),t=[Xa.x,Xa.y,Xa.z],Su(t,Sr,Tr,wr,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new P,new P,new P,new P,new P,new P,new P,new P],ei=new P,Ha=new sn,Sr=new P,Tr=new P,wr=new P,us=new P,hs=new P,Ns=new P,Io=new P,Wa=new P,Xa=new P,Fs=new P;function Su(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fs.fromArray(i,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),u=n.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var P0=new sn,Po=new P,Tu=new P,bn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):P0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Po.subVectors(e,this.center);let t=Po.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Po,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Po.copy(e.center).add(Tu)),this.expandByPoint(Po.copy(e.center).sub(Tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Oi=new P,wu=new P,qa=new P,ds=new P,Au=new P,Ya=new P,Eu=new P,Sn=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wu.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(wu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(qa),a=ds.dot(this.direction),l=-ds.dot(qa),c=ds.lengthSq(),u=Math.abs(1-o*o),h,d,p,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(wu).addScaledVector(qa,d),p}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){Au.subVectors(t,e),Ya.subVectors(n,e),Eu.crossVectors(Au,Ya);let o=this.direction.dot(Eu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,e);let l=a*this.direction.dot(Ya.crossVectors(ds,Ya));if(l<0)return null;let c=a*this.direction.dot(Au.cross(ds));if(c<0||l+c>o)return null;let u=-a*ds.dot(Eu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,p,g,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ar.setFromMatrixColumn(e,0).length(),r=1/Ar.setFromMatrixColumn(e,1).length(),o=1/Ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,g=c*u,x=c*h;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,g=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(L0,e,D0)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),fs.crossVectors(n,Ln),fs.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),fs.crossVectors(n,Ln)),fs.normalize(),Za.crossVectors(Ln,fs),s[0]=fs.x,s[4]=Za.x,s[8]=Ln.x,s[1]=fs.y,s[5]=Za.y,s[9]=Ln.y,s[2]=fs.z,s[6]=Za.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],y=n[3],v=n[7],_=n[11],A=n[15],E=s[0],R=s[4],w=s[8],S=s[12],b=s[1],U=s[5],D=s[9],F=s[13],z=s[2],H=s[6],W=s[10],Q=s[14],G=s[3],O=s[7],K=s[11],ie=s[15];return r[0]=o*E+a*b+l*z+c*G,r[4]=o*R+a*U+l*H+c*O,r[8]=o*w+a*D+l*W+c*K,r[12]=o*S+a*F+l*Q+c*ie,r[1]=u*E+h*b+d*z+p*G,r[5]=u*R+h*U+d*H+p*O,r[9]=u*w+h*D+d*W+p*K,r[13]=u*S+h*F+d*Q+p*ie,r[2]=g*E+x*b+m*z+f*G,r[6]=g*R+x*U+m*H+f*O,r[10]=g*w+x*D+m*W+f*K,r[14]=g*S+x*F+m*Q+f*ie,r[3]=y*E+v*b+_*z+A*G,r[7]=y*R+v*U+_*H+A*O,r[11]=y*w+v*D+_*W+A*K,r[15]=y*S+v*F+_*Q+A*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*p-n*l*p)+x*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*u-r*l*u)+m*(+t*c*h-t*a*p-r*o*h+n*o*p+r*a*u-n*c*u)+f*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],y=h*m*c-x*d*c+x*l*p-a*m*p-h*l*f+a*d*f,v=g*d*c-u*m*c-g*l*p+o*m*p+u*l*f-o*d*f,_=u*x*c-g*h*c+g*a*p-o*x*p-u*a*f+o*h*f,A=g*h*l-u*x*l-g*a*d+o*x*d+u*a*m-o*h*m,E=t*y+n*v+s*_+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=y*R,e[1]=(x*d*r-h*m*r-x*s*p+n*m*p+h*s*f-n*d*f)*R,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*f+n*l*f)*R,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*p-n*l*p)*R,e[4]=v*R,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*f-t*l*f)*R,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*p+t*l*p)*R,e[8]=_*R,e[9]=(g*h*r-u*x*r-g*n*p+t*x*p+u*n*f-t*h*f)*R,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*f+t*a*f)*R,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*p-t*a*p)*R,e[12]=A*R,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*R,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*R,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,g=r*h,x=o*u,m=o*h,f=a*h,y=l*c,v=l*u,_=l*h,A=n.x,E=n.y,R=n.z;return s[0]=(1-(x+f))*A,s[1]=(p+_)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(p-_)*E,s[5]=(1-(d+f))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+v)*R,s[9]=(m-y)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ar.set(s[0],s[1],s[2]).length(),o=Ar.set(s[4],s[5],s[6]).length(),a=Ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let c=1/r,u=1/o,h=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,t.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=si,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===si)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Wo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=si,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===si)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Wo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ar=new P,ti=new Be,L0=new P(0,0,0),D0=new P(1,1,1),fs=new P,Za=new P,Ln=new P,gf=new Be,xf=new vt,dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xf.setFromEuler(this),this.setFromQuaternion(xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},U0=0,_f=new P,Er=new vt,Bi=new Be,Ka=new P,Lo=new P,N0=new P,F0=new vt,yf=new P(1,0,0),vf=new P(0,1,0),Mf=new P(0,0,1),bf={type:"added"},O0={type:"removed"},Rr={type:"childadded",child:null},Ru={type:"childremoved",child:null},ut=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new dn,n=new vt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Qe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(yf,e)}rotateY(e){return this.rotateOnAxis(vf,e)}rotateZ(e){return this.rotateOnAxis(Mf,e)}translateOnAxis(e,t){return _f.copy(e).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yf,e)}translateY(e){return this.translateOnAxis(vf,e)}translateZ(e){return this.translateOnAxis(Mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Lo,Ka,this.up):Bi.lookAt(Ka,Lo,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Bi),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bf),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O0),Ru.child=e,this.dispatchEvent(Ru),Ru.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bf),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,e,N0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,F0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ut.DEFAULT_UP=new P(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new P,ki=new P,Cu=new P,zi=new P,Cr=new P,Ir=new P,Sf=new P,Iu=new P,Pu=new P,Lu=new P,Du=new ft,Uu=new ft,Nu=new ft,Gi=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),ki.subVectors(n,t),Cu.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(ki),l=ni.dot(Cu),c=ki.dot(ki),u=ki.dot(Cu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Du.setScalar(0),Uu.setScalar(0),Nu.setScalar(0),Du.fromBufferAttribute(e,t),Uu.fromBufferAttribute(e,n),Nu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Du,r.x),o.addScaledVector(Uu,r.y),o.addScaledVector(Nu,r.z),o}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),ki.subVectors(e,t),ni.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ni.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Cr.subVectors(s,n),Ir.subVectors(r,n),Iu.subVectors(e,n);let l=Cr.dot(Iu),c=Ir.dot(Iu);if(l<=0&&c<=0)return t.copy(n);Pu.subVectors(e,s);let u=Cr.dot(Pu),h=Ir.dot(Pu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Cr,o);Lu.subVectors(e,r);let p=Cr.dot(Lu),g=Ir.dot(Lu);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ir,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Sf.subVectors(r,s),a=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Sf,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(Cr,o).addScaledVector(Ir,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Fu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=it){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=bh(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Fu(o,r,e+1/3),this.g=Fu(o,r,e),this.b=Fu(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=it){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=it){let n=zp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=it){return ot.workingToColorSpace(un.copy(this),e),Math.round(Je(un.r*255,0,255))*65536+Math.round(Je(un.g*255,0,255))*256+Math.round(Je(un.b*255,0,255))}getHexString(e=it){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=it){ot.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==it?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL($a);let n=Go(ps.h,$a.h,t),s=Go(ps.s,$a.s,t),r=Go(ps.l,$a.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new De;De.NAMES=zp;var B0=0,fn=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Vn,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=yl,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vn&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_l&&(n.blendSrc=this.blendSrc),this.blendDst!==yl&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ju&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qe=class extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new P,ja=new He,k0=0,mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vl&&(e.usage=this.usage),e}};var qo=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Yo=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},z0=0,zn=new Be,Ou=new ut,Pr=new P,Dn=new sn,Do=new sn,$t=new P,gt=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sh(e)?Yo:qo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return Ou.lookAt(e),Ou.updateMatrix(),this.applyMatrix4(Ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Dn.min,Do.min),Dn.expandByPoint($t),$t.addVectors(Dn.max,Do.max),Dn.expandByPoint($t)):(Dn.expandByPoint(Do.min),Dn.expandByPoint(Do.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$t.fromBufferAttribute(a,c),l&&(Pr.fromBufferAttribute(e,c),$t.add(Pr)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new P,l[w]=new P;let c=new P,u=new P,h=new P,d=new He,p=new He,g=new He,x=new P,m=new P;function f(w,S,b){c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),p.sub(d),g.sub(d);let U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(U),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(U),a[w].add(x),a[S].add(x),a[b].add(x),l[w].add(m),l[S].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let w=0,S=y.length;w<S;++w){let b=y[w],U=b.start,D=b.count;for(let F=U,z=U+D;F<z;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new P,_=new P,A=new P,E=new P;function R(w){A.fromBufferAttribute(s,w),E.copy(A);let S=a[w];v.copy(S),v.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(E,S);let U=_.dot(l[w])<0?-1:1;o.setXYZW(w,v.x,v.y,v.z,U)}for(let w=0,S=y.length;w<S;++w){let b=y[w],U=b.start,D=b.count;for(let F=U,z=U+D;F<z;F+=3)R(e.getX(F+0)),R(e.getX(F+1)),R(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new mt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tf=new Be,Os=new Sn,Ja=new bn,wf=new P,Qa=new P,el=new P,tl=new P,Bu=new P,nl=new P,Af=new P,il=new P,Fe=class extends ut{constructor(e=new gt,t=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){nl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Bu.fromBufferAttribute(h,e),o?nl.addScaledVector(Bu,u):nl.addScaledVector(Bu.sub(t),u))}t.add(nl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(Ja.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Ja,wf)===null||Os.origin.distanceToSquared(wf)>(e.far-e.near)**2))&&(Tf.copy(r).invert(),Os.copy(e.ray).applyMatrix4(Tf),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,A=v;_<A;_+=3){let E=a.getX(_),R=a.getX(_+1),w=a.getX(_+2);s=sl(this,f,e,n,c,u,h,E,R,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=sl(this,o,e,n,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,A=v;_<A;_+=3){let E=_,R=_+1,w=_+2;s=sl(this,f,e,n,c,u,h,E,R,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=m,v=m+1,_=m+2;s=sl(this,o,e,n,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function V0(i,e,t,n,s,r,o,a){let l;if(e.side===Wt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Mn,a),l===null)return null;il.copy(a),il.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(il);return c<t.near||c>t.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Qa),i.getVertexPosition(l,el),i.getVertexPosition(c,tl);let u=V0(i,e,t,n,Qa,el,tl,Af);if(u){let h=new P;Gi.getBarycoord(Af,Qa,el,tl,h),s&&(u.uv=Gi.getInterpolatedAttribute(s,a,l,c,h,new He)),r&&(u.uv1=Gi.getInterpolatedAttribute(r,a,l,c,h,new He)),o&&(u.normal=Gi.getInterpolatedAttribute(o,a,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};Gi.getNormal(Qa,el,tl,d.normal),u.face=d,u.barycoord=h}return u}var Tn=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2));function g(x,m,f,y,v,_,A,E,R,w,S){let b=_/R,U=A/w,D=_/2,F=A/2,z=E/2,H=R+1,W=w+1,Q=0,G=0,O=new P;for(let K=0;K<W;K++){let ie=K*U-F;for(let fe=0;fe<H;fe++){let re=fe*b-D;O[x]=re*y,O[m]=ie*v,O[f]=z,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[f]=E>0?1:-1,u.push(O.x,O.y,O.z),h.push(fe/R),h.push(1-K/w),Q+=1}}for(let K=0;K<w;K++)for(let ie=0;ie<R;ie++){let fe=d+ie+H*K,re=d+ie+H*(K+1),B=d+(ie+1)+H*(K+1),k=d+(ie+1)+H*K;l.push(fe,re,k),l.push(re,B,k),G+=6}a.addGroup(p,G,S),p+=G,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=nr(i[t]);for(let s in n)e[s]=n[s]}return e}function G0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Vp={clone:nr,merge:mn},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=G0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Zo=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ms=new P,Ef=new He,Rf=new He,Lt=class extends Zo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,Rf),t.subVectors(Rf,Ef)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lr=-90,Dr=1,Tl=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Lt(Lr,Dr,e,t);s.layers=this.layers,this.add(s);let r=new Lt(Lr,Dr,e,t);r.layers=this.layers,this.add(r);let o=new Lt(Lr,Dr,e,t);o.layers=this.layers,this.add(o);let a=new Lt(Lr,Dr,e,t);a.layers=this.layers,this.add(a);let l=new Lt(Lr,Dr,e,t);l.layers=this.layers,this.add(l);let c=new Lt(Lr,Dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ko=class extends Yt{constructor(e=[],t=Qs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wl=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ko(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Ji});r.uniforms.tEquirect.value=t;let o=new Fe(s,r),a=t.minFilter;return t.minFilter===yn&&(t.minFilter=St),new Tl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},at=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},X0={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(X0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ws=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var oi=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new P,xs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ii(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_i=class extends fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ur,Uo=new P,Nr=new P,Fr=new P,Or=new He,No=new He,Gp=new Be,rl=new P,Fo=new P,ol=new P,Cf=new He,ku=new He,If=new He,Xi=class extends ut{constructor(e=new _i){if(super(),this.isSprite=!0,this.type="Sprite",Ur===void 0){Ur=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xs(t,5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute("position",new xs(n,3,0,!1)),Ur.setAttribute("uv",new xs(n,2,3,!1))}this.geometry=Ur,this.material=e,this.center=new He(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),Gp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;al(rl.set(-.5,-.5,0),Fr,o,Nr,s,r),al(Fo.set(.5,-.5,0),Fr,o,Nr,s,r),al(ol.set(.5,.5,0),Fr,o,Nr,s,r),Cf.set(0,0),ku.set(1,0),If.set(1,1);let a=e.ray.intersectTriangle(rl,Fo,ol,!1,Uo);if(a===null&&(al(Fo.set(-.5,.5,0),Fr,o,Nr,s,r),ku.set(0,1),a=e.ray.intersectTriangle(rl,ol,Fo,!1,Uo),a===null))return;let l=e.ray.origin.distanceTo(Uo);l<e.near||l>e.far||t.push({distance:l,point:Uo.clone(),uv:Gi.getInterpolation(Uo,rl,Fo,ol,Cf,ku,If,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function al(i,e,t,n,s,r){Or.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(No.x=r*Or.x-s*Or.y,No.y=s*Or.x+r*Or.y):No.copy(Or),i.copy(e),i.x+=No.x,i.y+=No.y,i.applyMatrix4(Gp)}var Pf=new P,Lf=new ft,Df=new ft,q0=new P,Uf=new Be,ll=new P,zu=new bn,Nf=new Be,Vu=new Sn,$o=class extends Fe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zu,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ll),this.boundingBox.expandByPoint(ll)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ll),this.boundingSphere.expandByPoint(ll)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zu.copy(this.boundingSphere),zu.applyMatrix4(s),e.ray.intersectsSphere(zu)!==!1&&(Nf.copy(s).invert(),Vu.copy(e.ray).applyMatrix4(Nf),!(this.boundingBox!==null&&Vu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Lf.fromBufferAttribute(s.attributes.skinIndex,e),Df.fromBufferAttribute(s.attributes.skinWeight,e),Pf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Df.getComponent(r);if(o!==0){let a=Lf.getComponent(r);Uf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(q0.copy(Pf).applyMatrix4(Uf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},$r=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hn=class extends Yt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=tn,u=tn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ff=new Be,Y0=new Be,jo=class i{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Y0;Ff.multiplyMatrices(a,t[r]),Ff.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hn(t,e,e,Nn,Zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new $r),this.bones.push(o),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Wn=class extends mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Br=new Be,Of=new Be,cl=[],Bf=new sn,Z0=new Be,Oo=new Fe,Bo=new bn,rn=class extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Z0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Bf.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(Bf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Bo.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(n),e.ray.intersectsSphere(Bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),Of.multiplyMatrices(n,Br),Oo.matrixWorld=Of,Oo.raycast(e,cl);for(let o=0,a=cl.length;o<a;o++){let l=cl[o];l.instanceId=r,l.object=this,t.push(l)}cl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hn(new Float32Array(s*this.count),s,this.count,so,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gu=new P,K0=new P,$0=new Qe,mi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gu.subVectors(n,t).cross(K0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$0.getNormalMatrix(e),s=this.coplanarPoint(Gu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new bn,j0=new He(.5,.5),ul=new P,_s=class{constructor(e=new mi,t=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],y=r[12],v=r[13],_=r[14],A=r[15];if(s[0].setComponents(c-o,p-u,f-g,A-y).normalize(),s[1].setComponents(c+o,p+u,f+g,A+y).normalize(),s[2].setComponents(c+a,p+h,f+x,A+v).normalize(),s[3].setComponents(c-a,p-h,f-x,A-v).normalize(),n)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,p-d,f-m,A-_).normalize();else if(s[4].setComponents(c-l,p-d,f-m,A-_).normalize(),t===si)s[5].setComponents(c+l,p+d,f+m,A+_).normalize();else if(t===Wo)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=j0.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ul.x=s.normal.x>0?e.max.x:e.min.x,ul.y=s.normal.y>0?e.max.y:e.min.y,ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ys=class extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Al=new P,El=new P,kf=new Be,ko=new Sn,hl=new bn,Hu=new P,zf=new P,qi=class extends ut{constructor(e=new gt,t=new ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Al.fromBufferAttribute(t,s-1),El.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Al.distanceTo(El);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;kf.copy(s).invert(),ko.copy(e.ray).applyMatrix4(kf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=u.getX(x),y=u.getX(x+1),v=dl(this,e,ko,l,f,y,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),f=dl(this,e,ko,l,x,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=dl(this,e,ko,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=dl(this,e,ko,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function dl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Al.fromBufferAttribute(a,s),El.fromBufferAttribute(a,r),t.distanceSqToSegment(Al,El,Hu,zf)>n)return;Hu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Hu);if(!(c<e.near||c>e.far))return{distance:c,point:zf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Vf=new P,Gf=new P,Jo=class extends qi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vf.fromBufferAttribute(t,s),Gf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vf.distanceTo(Gf);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Qo=class extends qi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},jr=class extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hf=new Be,Qu=new Sn,fl=new bn,pl=new P,qs=class extends ut{constructor(e=new gt,t=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,e.ray.intersectsSphere(fl)===!1)return;Hf.copy(s).invert(),Qu.copy(e.ray).applyMatrix4(Hf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let m=c.getX(g);pl.fromBufferAttribute(h,m),Wf(pl,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,x=p;g<x;g++)pl.fromBufferAttribute(h,g),Wf(pl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wf(i,e,t,n,s,r,o){let a=Qu.distanceSqToPoint(i);if(a<t){let l=new P;Qu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Rt=class extends Yt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ea=class extends Yt{constructor(e,t,n=vs,s,r,o,a=tn,l=tn,c,u=Wr,h=1){if(u!==Wr&&u!==io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ta=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Xn=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],g=0,x=[],m=n/2,f=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(p,2));function y(){let _=new P,A=new P,E=0,R=(t-e)/n;for(let w=0;w<=r;w++){let S=[],b=w/r,U=b*(t-e)+e;for(let D=0;D<=s;D++){let F=D/s,z=F*l+a,H=Math.sin(z),W=Math.cos(z);A.x=U*H,A.y=-b*n+m,A.z=U*W,h.push(A.x,A.y,A.z),_.set(H,R,W).normalize(),d.push(_.x,_.y,_.z),p.push(F,1-b),S.push(g++)}x.push(S)}for(let w=0;w<s;w++)for(let S=0;S<r;S++){let b=x[S][w],U=x[S+1][w],D=x[S+1][w+1],F=x[S][w+1];(e>0||S!==0)&&(u.push(b,U,F),E+=3),(t>0||S!==r-1)&&(u.push(U,D,F),E+=3)}c.addGroup(f,E,0),f+=E}function v(_){let A=g,E=new He,R=new P,w=0,S=_===!0?e:t,b=_===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),g++;let U=g;for(let D=0;D<=s;D++){let z=D/s*l+a,H=Math.cos(z),W=Math.sin(z);R.x=S*W,R.y=m*b,R.z=S*H,h.push(R.x,R.y,R.z),d.push(0,b,0),E.x=H*.5+.5,E.y=W*.5*b+.5,p.push(E.x,E.y),g++}for(let D=0;D<s;D++){let F=A+D,z=U+D;_===!0?u.push(z,z+1,F):u.push(z+1,z,F),w+=3}c.addGroup(f,w,_===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Rl=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new P,_=new P,A=new P;for(let E=0;E<t.length;E+=3)p(t[E+0],v),p(t[E+1],_),p(t[E+2],A),l(v,_,A,y)}function l(y,v,_,A){let E=A+1,R=[];for(let w=0;w<=E;w++){R[w]=[];let S=y.clone().lerp(_,w/E),b=v.clone().lerp(_,w/E),U=E-w;for(let D=0;D<=U;D++)D===0&&w===E?R[w][D]=S:R[w][D]=S.clone().lerp(b,D/U)}for(let w=0;w<E;w++)for(let S=0;S<2*(E-w)-1;S++){let b=Math.floor(S/2);S%2===0?(d(R[w][b+1]),d(R[w+1][b]),d(R[w][b])):(d(R[w][b+1]),d(R[w+1][b+1]),d(R[w+1][b]))}}function c(y){let v=new P;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let y=new P;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,A=f(y)/Math.PI+.5;o.push(_,1-A)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],A=o[y+4],E=Math.max(v,_,A),R=Math.min(v,_,A);E>.9&&R<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let y=new P,v=new P,_=new P,A=new P,E=new He,R=new He,w=new He;for(let S=0,b=0;S<r.length;S+=9,b+=6){y.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),E.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),w.set(o[b+4],o[b+5]),A.copy(y).add(v).add(_).divideScalar(3);let U=m(A);x(E,b+0,y,U),x(R,b+2,v,U),x(w,b+4,_,U)}}function x(y,v,_,A){A<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var na=class i extends Rl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var xt=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<u;f++){let y=f*d-o;for(let v=0;v<c;v++){let _=v*h-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let v=y+c*f,_=y+c*(f+1),A=y+1+c*(f+1),E=y+1+c*f;p.push(v,_,E),p.push(_,A,E)}this.setIndex(p),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ia=class i extends gt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,p=new P,g=new He;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let f=r+m/n*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let f=0;f<n;f++){let y=f+m,v=y,_=y+n+1,A=y+n+2,E=y+1;a.push(v,_,E),a.push(_,A,E)}}this.setIndex(a),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var qn=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new P,d=new P,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let y=[],v=f/n,_=0;f===0&&o===0?_=.5/t:f===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let E=A/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(E+_,1-v),y.push(c++)}u.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){let v=u[f][y+1],_=u[f][y],A=u[f+1][y],E=u[f+1][y+1];(f!==0||o>0)&&p.push(v,_,E),(f!==n-1||l<Math.PI)&&p.push(_,A,E)}this.setIndex(p),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ys=class i extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new P,h=new P,d=new P;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,y=(s+1)*p+g;o.push(x,m,y),o.push(m,f,y)}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var jt=class extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yn=class extends fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cl=class extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Il=class extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ml(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function J0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Q0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Xf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Hp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ku,endingEnd:Ku}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $u:r=e,a=2*t-n;break;case ju:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $u:o=e,l=2*n-t;break;case ju:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let A=0;A!==a;++A)r[A]=f*o[u+A]+y*o[c+A]+v*o[l+A]+_*o[h+A];return r}},Ll=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Dl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ml(t,this.TimeBufferType),this.values=ml(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ml(e.times,Array),values:ml(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&J0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,p=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Gs;var Zi=class extends wn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Vs;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};sa.prototype.ValueTypeName="color";var yi=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};yi.prototype.ValueTypeName="number";var Ul=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)vt.slerpFlat(r,0,o,c-a,o,c,l);return r}},vi=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}};vi.prototype.ValueTypeName="quaternion";vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends wn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Vs;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Mi.prototype.ValueTypeName="vector";var ra=class{constructor(e="",t=-1,n=[],s=Ep){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(tx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Q0(l);l=Xf(l,1,u),c=Xf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new yi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,p,g,x){if(p.length!==0){let m=[],f=[];Hp(p,m,f,g),m.length!==0&&x.push(new h(d,m,f))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let m=[],f=[];for(let y=0;y!==d[g].morphTargets.length;++y){let v=d[g];m.push(v.time),f.push(v.morphTarget===x?1:0)}s.push(new yi(".morphTargetInfluence["+x+"]",m,f))}l=p.length*o}else{let p=".bones["+t[h].name+"]";n(Mi,p+".position",d,"pos",s),n(vi,p+".quaternion",d,"rot",s),n(Mi,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ex(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yi;case"vector":case"vector2":case"vector3":case"vector4":return Mi;case"color":return sa;case"quaternion":return vi;case"bool":case"boolean":return Zi;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function tx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ex(i.type);if(i.times===void 0){let t=[],n=[];Hp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var xi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Nl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wp=new Nl,bi=class{constructor(e){this.manager=e!==void 0?e:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vi={},eh=class extends Error{constructor(e,t){super(e),this.response=t}},Jr=class extends bi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=xi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Vi[e]!==void 0){Vi[e].push({onLoad:t,onProgress:n,onError:s});return}Vi[e]=[],Vi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Vi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,m=new ReadableStream({start(f){y();function y(){h.read().then(({done:v,value:_})=>{if(v)f.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let E=0,R=u.length;E<R;E++){let w=u[E];w.onProgress&&w.onProgress(A)}f.enqueue(_),y()}},v=>{f.error(v)})}}});return new Response(m)}else throw new eh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{xi.add(`file:${e}`,c);let u=Vi[e];delete Vi[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Vi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Vi[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var kr=new WeakMap,Fl=class extends bi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=xi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=kr.get(o);h===void 0&&(h=[],kr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Xr("img");function l(){u(),t&&t(this);let h=kr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}kr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),xi.remove(`image:${e}`);let d=kr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(h)}kr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),xi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var $i=class extends bi{constructor(e){super(e)}load(e,t,n,s){let r=new Yt,o=new Fl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Zs=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ks=class extends Zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wu=new Be,qf=new P,Yf=new P,oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;qf.setFromMatrixPosition(e.matrixWorld),t.position.copy(qf),Yf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yf),t.updateMatrixWorld(),Wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},th=class extends oa{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Hs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$s=class extends Zs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new th}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Zf=new Be,zo=new P,Xu=new P,nh=class extends oa{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zo.setFromMatrixPosition(e.matrixWorld),n.position.copy(zo),Xu.copy(n.position),Xu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xu),n.updateMatrixWorld(),s.makeTranslation(-zo.x,-zo.y,-zo.z),Zf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zf,n.coordinateSystem,n.reversedDepth)}},Si=class extends Zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},js=class extends Zo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ih=class extends oa{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ti=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new ih}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Js=class extends gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var qu=new WeakMap,aa=class extends bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=xi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(qu.has(o)===!0)s&&s(qu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return xi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),qu.set(l,c),xi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});xi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ol=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wh="\\[\\]\\.:\\/",nx=new RegExp("["+wh+"]","g"),Ah="[^"+wh+"]",ix="[^"+wh.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",Ah),rx=/(WCOD+)?/.source.replace("WCOD",ix),ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),lx=new RegExp("^"+sx+rx+ox+ax+"$"),cx=["material","materials","bones","map"],sh=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(e){let t=lx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=sh;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rb=new Float32Array(1);var Kf=new Be,Un=class{constructor(e,t,n=0,s=1/0){this.ray=new Sn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kf),this}intersectObject(e,t=!0,n=[]){return rh(e,this,n,t),n.sort($f),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)rh(e[s],this,n,t);return n.sort($f),n}};function $f(i,e){return i.distance-e.distance}function rh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)rh(r[o],e,t,!0)}}var jf=new P,gl=new P,zr=new P,Vr=new P,Yu=new P,ux=new P,hx=new P,la=class{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){jf.subVectors(e,this.start),gl.subVectors(this.end,this.start);let n=gl.dot(gl),r=gl.dot(jf)/n;return t&&(r=Je(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=ux,n=hx){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,u=e.end;zr.subVectors(c,a),Vr.subVectors(u,l),Yu.subVectors(a,l);let h=zr.dot(zr),d=Vr.dot(Vr),p=Vr.dot(Yu);if(h<=s&&d<=s)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(h<=s)r=0,o=p/d,o=Je(o,0,1);else{let g=zr.dot(Yu);if(d<=s)o=0,r=Je(-g/h,0,1);else{let x=zr.dot(Vr),m=h*d-x*x;m!==0?r=Je((x*p-g*d)/m,0,1):r=0,o=(x*r+p)/d,o<0?(o=0,r=Je(-g/h,0,1)):o>1&&(o=1,r=Je((x-g)/h,0,1))}}return t.copy(a).add(zr.multiplyScalar(r)),n.copy(l).add(Vr.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Eh(i,e,t,n){let s=dx(n);switch(t){case gh:return i*e;case so:return i*e/s.components*s.byteLength;case ec:return i*e/s.components*s.byteLength;case _h:return i*e*2/s.components*s.byteLength;case tc:return i*e*2/s.components*s.byteLength;case xh:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case nc:return i*e*4/s.components*s.byteLength;case ua:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:case oc:return Math.max(i,16)*Math.max(e,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tc:case wc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ec:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dx(i){switch(i){case ai:case dh:return{byteLength:1,components:1};case eo:case fh:case to:return{byteLength:2,components:1};case Jl:case Ql:return{byteLength:2,components:4};case vs:case jl:case Zn:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function px(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gx=`#ifdef USE_ALPHAHASH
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
#endif`,xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mx=`#ifdef USE_AOMAP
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
#endif`,bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sx=`#ifdef USE_BATCHING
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
#endif`,Tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ex=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rx=`#ifdef USE_IRIDESCENCE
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
#endif`,Cx=`#ifdef USE_BUMPMAP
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bx=`#define PI 3.141592653589793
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
} // validated`,kx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zx=`vec3 transformedNormal = objectNormal;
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
#endif`,Vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n_=`#ifdef USE_GRADIENTMAP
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
}`,i_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o_=`uniform bool receiveShadow;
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
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,l_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d_=`PhysicalMaterial material;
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
#endif`,f_=`struct PhysicalMaterial {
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
}`,p_=`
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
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
#endif`,g_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,__=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T_=`#if defined( USE_POINTS_UV )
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
#endif`,w_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`#ifdef USE_MORPHTARGETS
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
#endif`,P_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O_=`#ifdef USE_NORMALMAP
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
#endif`,B_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q_=`float getShadowMask() {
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
}`,ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,sy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,my=`uniform sampler2D t2D;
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`#include <common>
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
}`,My=`#if DEPTH_PACKING == 3200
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
}`,by=`#define DISTANCE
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
}`,Sy=`#define DISTANCE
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Iy=`#define LAMBERT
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
}`,Py=`#define LAMBERT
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
}`,Ly=`#define MATCAP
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
}`,Dy=`#define MATCAP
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
}`,Uy=`#define NORMAL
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
}`,Ny=`#define NORMAL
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
}`,Fy=`#define PHONG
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
}`,Oy=`#define PHONG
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
}`,By=`#define STANDARD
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
}`,ky=`#define STANDARD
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
}`,zy=`#define TOON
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
}`,Vy=`#define TOON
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
}`,Gy=`uniform float size;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,Xy=`uniform vec3 color;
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
}`,qy=`uniform float rotation;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:mx,alphahash_pars_fragment:gx,alphamap_fragment:xx,alphamap_pars_fragment:_x,alphatest_fragment:yx,alphatest_pars_fragment:vx,aomap_fragment:Mx,aomap_pars_fragment:bx,batching_pars_vertex:Sx,batching_vertex:Tx,begin_vertex:wx,beginnormal_vertex:Ax,bsdfs:Ex,iridescence_fragment:Rx,bumpmap_pars_fragment:Cx,clipping_planes_fragment:Ix,clipping_planes_pars_fragment:Px,clipping_planes_pars_vertex:Lx,clipping_planes_vertex:Dx,color_fragment:Ux,color_pars_fragment:Nx,color_pars_vertex:Fx,color_vertex:Ox,common:Bx,cube_uv_reflection_fragment:kx,defaultnormal_vertex:zx,displacementmap_pars_vertex:Vx,displacementmap_vertex:Gx,emissivemap_fragment:Hx,emissivemap_pars_fragment:Wx,colorspace_fragment:Xx,colorspace_pars_fragment:qx,envmap_fragment:Yx,envmap_common_pars_fragment:Zx,envmap_pars_fragment:Kx,envmap_pars_vertex:$x,envmap_physical_pars_fragment:a_,envmap_vertex:jx,fog_vertex:Jx,fog_pars_vertex:Qx,fog_fragment:e_,fog_pars_fragment:t_,gradientmap_pars_fragment:n_,lightmap_pars_fragment:i_,lights_lambert_fragment:s_,lights_lambert_pars_fragment:r_,lights_pars_begin:o_,lights_toon_fragment:l_,lights_toon_pars_fragment:c_,lights_phong_fragment:u_,lights_phong_pars_fragment:h_,lights_physical_fragment:d_,lights_physical_pars_fragment:f_,lights_fragment_begin:p_,lights_fragment_maps:m_,lights_fragment_end:g_,logdepthbuf_fragment:x_,logdepthbuf_pars_fragment:__,logdepthbuf_pars_vertex:y_,logdepthbuf_vertex:v_,map_fragment:M_,map_pars_fragment:b_,map_particle_fragment:S_,map_particle_pars_fragment:T_,metalnessmap_fragment:w_,metalnessmap_pars_fragment:A_,morphinstance_vertex:E_,morphcolor_vertex:R_,morphnormal_vertex:C_,morphtarget_pars_vertex:I_,morphtarget_vertex:P_,normal_fragment_begin:L_,normal_fragment_maps:D_,normal_pars_fragment:U_,normal_pars_vertex:N_,normal_vertex:F_,normalmap_pars_fragment:O_,clearcoat_normal_fragment_begin:B_,clearcoat_normal_fragment_maps:k_,clearcoat_pars_fragment:z_,iridescence_pars_fragment:V_,opaque_fragment:G_,packing:H_,premultiplied_alpha_fragment:W_,project_vertex:X_,dithering_fragment:q_,dithering_pars_fragment:Y_,roughnessmap_fragment:Z_,roughnessmap_pars_fragment:K_,shadowmap_pars_fragment:$_,shadowmap_pars_vertex:j_,shadowmap_vertex:J_,shadowmask_pars_fragment:Q_,skinbase_vertex:ey,skinning_pars_vertex:ty,skinning_vertex:ny,skinnormal_vertex:iy,specularmap_fragment:sy,specularmap_pars_fragment:ry,tonemapping_fragment:oy,tonemapping_pars_fragment:ay,transmission_fragment:ly,transmission_pars_fragment:cy,uv_pars_fragment:uy,uv_pars_vertex:hy,uv_vertex:dy,worldpos_vertex:fy,background_vert:py,background_frag:my,backgroundCube_vert:gy,backgroundCube_frag:xy,cube_vert:_y,cube_frag:yy,depth_vert:vy,depth_frag:My,distanceRGBA_vert:by,distanceRGBA_frag:Sy,equirect_vert:Ty,equirect_frag:wy,linedashed_vert:Ay,linedashed_frag:Ey,meshbasic_vert:Ry,meshbasic_frag:Cy,meshlambert_vert:Iy,meshlambert_frag:Py,meshmatcap_vert:Ly,meshmatcap_frag:Dy,meshnormal_vert:Uy,meshnormal_frag:Ny,meshphong_vert:Fy,meshphong_frag:Oy,meshphysical_vert:By,meshphysical_frag:ky,meshtoon_vert:zy,meshtoon_frag:Vy,points_vert:Gy,points_frag:Hy,shadow_vert:Wy,shadow_frag:Xy,sprite_vert:qy,sprite_frag:Yy},Se={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Ai={basic:{uniforms:mn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:mn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new De(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:mn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:mn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:mn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new De(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:mn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:mn([Se.points,Se.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:mn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:mn([Se.common,Se.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:mn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:mn([Se.sprite,Se.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:mn([Se.common,Se.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:mn([Se.lights,Se.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ai.physical={uniforms:mn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Lc={r:0,b:0,g:0},ir=new dn,Zy=new Be;function Ky(i,e,t,n,s,r,o){let a=new De(0),l=r===!0?0:1,c,u,h=null,d=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,A=g(v);A===null?f(a,l):A&&A.isColor&&(f(A,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===ca)?(u===void 0&&(u=new Fe(new Tn(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:nr(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ir.copy(_.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(ir)),u.material.toneMapped=ot.getTransfer(A.colorSpace)!==bt,(h!==A||d!==A.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=A,d=A.version,p=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Fe(new xt(2,2),new kt({name:"BackgroundMaterial",uniforms:nr(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ot.getTransfer(A.colorSpace)!==bt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,d=A.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,_){v.getRGB(Lc,Th(i)),n.buffers.color.setClear(Lc.r,Lc.g,Lc.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(a,l)},render:x,addToRenderList:m,dispose:y}}function $y(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,U,D,F,z){let H=!1,W=h(F,D,U);r!==W&&(r=W,c(r.object)),H=p(b,F,D,z),H&&g(b,F,D,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(b,U,D,F),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,U,D){let F=D.wireframe===!0,z=n[b.id];z===void 0&&(z={},n[b.id]=z);let H=z[U.id];H===void 0&&(H={},z[U.id]=H);let W=H[F];return W===void 0&&(W=d(l()),H[F]=W),W}function d(b){let U=[],D=[],F=[];for(let z=0;z<t;z++)U[z]=0,D[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:F,object:b,attributes:{},index:null}}function p(b,U,D,F){let z=r.attributes,H=U.attributes,W=0,Q=D.getAttributes();for(let G in Q)if(Q[G].location>=0){let K=z[G],ie=H[G];if(ie===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),K===void 0||K.attribute!==ie||ie&&K.data!==ie.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function g(b,U,D,F){let z={},H=U.attributes,W=0,Q=D.getAttributes();for(let G in Q)if(Q[G].location>=0){let K=H[G];K===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(K=b.instanceColor));let ie={};ie.attribute=K,K&&K.data&&(ie.data=K.data),z[G]=ie,W++}r.attributes=z,r.attributesNum=W,r.index=F}function x(){let b=r.newAttributes;for(let U=0,D=b.length;U<D;U++)b[U]=0}function m(b){f(b,0)}function f(b,U){let D=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;D[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),z[b]!==U&&(i.vertexAttribDivisor(b,U),z[b]=U)}function y(){let b=r.newAttributes,U=r.enabledAttributes;for(let D=0,F=U.length;D<F;D++)U[D]!==b[D]&&(i.disableVertexAttribArray(D),U[D]=0)}function v(b,U,D,F,z,H,W){W===!0?i.vertexAttribIPointer(b,U,D,z,H):i.vertexAttribPointer(b,U,D,F,z,H)}function _(b,U,D,F){x();let z=F.attributes,H=D.getAttributes(),W=U.defaultAttributeValues;for(let Q in H){let G=H[Q];if(G.location>=0){let O=z[Q];if(O===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(O=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(O=b.instanceColor)),O!==void 0){let K=O.normalized,ie=O.itemSize,fe=e.get(O);if(fe===void 0)continue;let re=fe.buffer,B=fe.type,k=fe.bytesPerElement,M=B===i.INT||B===i.UNSIGNED_INT||O.gpuType===jl;if(O.isInterleavedBufferAttribute){let N=O.data,Z=N.stride,j=O.offset;if(N.isInstancedInterleavedBuffer){for(let te=0;te<G.locationSize;te++)f(G.location+te,N.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let te=0;te<G.locationSize;te++)m(G.location+te);i.bindBuffer(i.ARRAY_BUFFER,re);for(let te=0;te<G.locationSize;te++)v(G.location+te,ie/G.locationSize,B,K,Z*k,(j+ie/G.locationSize*te)*k,M)}else{if(O.isInstancedBufferAttribute){for(let N=0;N<G.locationSize;N++)f(G.location+N,O.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let N=0;N<G.locationSize;N++)m(G.location+N);i.bindBuffer(i.ARRAY_BUFFER,re);for(let N=0;N<G.locationSize;N++)v(G.location+N,ie/G.locationSize,B,K,ie*k,ie/G.locationSize*N*k,M)}}else if(W!==void 0){let K=W[Q];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(G.location,K);break;case 3:i.vertexAttrib3fv(G.location,K);break;case 4:i.vertexAttrib4fv(G.location,K);break;default:i.vertexAttrib1fv(G.location,K)}}}}y()}function A(){w();for(let b in n){let U=n[b];for(let D in U){let F=U[D];for(let z in F)u(F[z].object),delete F[z];delete U[D]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let U=n[b.id];for(let D in U){let F=U[D];for(let z in F)u(F[z].object),delete F[z];delete U[D]}delete n[b.id]}function R(b){for(let U in n){let D=n[U];if(D[b.id]===void 0)continue;let F=D[b.id];for(let z in F)u(F[z].object),delete F[z];delete D[b.id]}}function w(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function jy(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function l(c,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Nn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let w=R===to&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ai&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Zn&&!w)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:E}}function Qy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new mi,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,v=y*4,_=f.clippingState||null;l.value=_,_=u(g,d,v,p);for(let A=0;A!==v;++A)_[A]=t[A];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,_=p;v!==x;++v,_+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function ev(i){let e=new WeakMap;function t(o,a){return a===Zl?o.mapping=Qs:a===Kl&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zl||a===Kl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new wl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ao=4,Xp=[.125,.215,.35,.446,.526,.582],or=20,Rh=new js,qp=new De,Ch=null,Ih=0,Ph=0,Lh=!1,rr=(1+Math.sqrt(5))/2,oo=1/rr,Yp=[new P(-rr,oo,0),new P(rr,oo,0),new P(-oo,0,rr),new P(oo,0,rr),new P(0,rr,-oo),new P(0,rr,oo),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],tv=new P,Ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=tv}=r;Ch=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ch,Ih,Ph),this._renderer.xr.enabled=Lh,e.scissorTest=!1,Dc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qs||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ch=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:St,minFilter:St,generateMipmaps:!1,type:to,format:Nn,colorSpace:nn,depthBuffer:!1},s=Zp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nv(r)),this._blurMaterial=iv(r,e,t)}return s}_compileMaterial(e){let t=new Fe(this._lodPlanes[0],e);this._renderer.compile(t,Rh)}_sceneToCubeUV(e,t,n,s,r){let l=new Lt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(qp),h.toneMapping=Qi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new qe({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),m=new Fe(new Tn,x),f=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,f=!0):(x.color.copy(qp),f=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let A=this._cubeSize;Dc(s,_*A,v>2?A:0,A,A),h.setRenderTarget(s),f&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Qs||e.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$p()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Dc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Rh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yp[(s-r-1)%Yp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Fe(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*or-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):or;m>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${or}`);let f=[],y=0;for(let R=0;R<or;++R){let w=R/x,S=Math.exp(-w*w/2);f.push(S),R===0?y+=S:R<m&&(y+=2*S)}for(let R=0;R<f.length;R++)f[R]=f[R]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let _=this._sizeLods[s],A=3*_*(s>v-ao?s-v+ao:0),E=4*(this._cubeSize-_);Dc(t,A,E,3*_,2*_),l.setRenderTarget(t),l.render(h,Rh)}};function nv(i){let e=[],t=[],n=[],s=i,r=i-ao+1+Xp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ao?l=Xp[o-i+ao-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,m=2,f=1,y=new Float32Array(x*g*p),v=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let E=0;E<p;E++){let R=E%3*2/3-1,w=E>2?0:-1,S=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];y.set(S,x*g*E),v.set(d,m*g*E);let b=[E,E,E,E,E,E];_.set(b,f*g*E)}let A=new gt;A.setAttribute("position",new mt(y,x)),A.setAttribute("uv",new mt(v,m)),A.setAttribute("faceIndex",new mt(_,f)),e.push(A),s>ao&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zp(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function iv(i,e,t){let n=new Float32Array(or),s=new P(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Kp(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function $p(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function sv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Zl||l===Kl,u=l===Qs||l===er;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ms(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Ms(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function rv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ov(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(h){let d=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let v=0,_=y.length;v<_;v+=3){let A=y[v+0],E=y[v+1],R=y[v+2];d.push(A,E,E,R,R,A)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let A=v+0,E=v+1,R=v+2;d.push(A,E,E,R,R,A)}}else return;let m=new(Sh(d)?Yo:qo)(d,1);m.version=x;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function av(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function h(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*x[y];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function lv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cv(i,e,t){let n=new WeakMap,s=new ft;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*A*4*h),R=new Xo(E,_,A,h);R.type=Zn,R.needsUpdate=!0;let w=v*4;for(let b=0;b<h;b++){let U=m[b],D=f[b],F=y[b],z=_*A*4*b;for(let H=0;H<U.count;H++){let W=H*w;p===!0&&(s.fromBufferAttribute(U,H),E[z+W+0]=s.x,E[z+W+1]=s.y,E[z+W+2]=s.z,E[z+W+3]=0),g===!0&&(s.fromBufferAttribute(D,H),E[z+W+4]=s.x,E[z+W+5]=s.y,E[z+W+6]=s.z,E[z+W+7]=0),x===!0&&(s.fromBufferAttribute(F,H),E[z+W+8]=s.x,E[z+W+9]=s.y,E[z+W+10]=s.z,E[z+W+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new He(_,A)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function uv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var mm=new Yt,jp=new ea(1,1),gm=new Xo,xm=new Sl,_m=new Ko,Jp=[],Qp=[],em=new Float32Array(16),tm=new Float32Array(9),nm=new Float32Array(4);function co(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jp[s];if(r===void 0&&(r=new Float32Array(s),Jp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fc(i,e){let t=Qp[e];t===void 0&&(t=new Int32Array(e),Qp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;nm.set(n),i.uniformMatrix2fv(this.addr,!1,nm),Kt(t,n)}}function gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;tm.set(n),i.uniformMatrix3fv(this.addr,!1,tm),Kt(t,n)}}function xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;em.set(n),i.uniformMatrix4fv(this.addr,!1,em),Kt(t,n)}}function _v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function Av(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(jp.compareFunction=vh,r=jp):r=mm,t.setTexture2D(e||r,s)}function Ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xm,s)}function Rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_m,s)}function Cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gm,s)}function Iv(i){switch(i){case 5126:return hv;case 35664:return dv;case 35665:return fv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return vv;case 35669:case 35673:return Mv;case 5125:return bv;case 36294:return Sv;case 36295:return Tv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}function Pv(i,e){i.uniform1fv(this.addr,e)}function Lv(i,e){let t=co(e,this.size,2);i.uniform2fv(this.addr,t)}function Dv(i,e){let t=co(e,this.size,3);i.uniform3fv(this.addr,t)}function Uv(i,e){let t=co(e,this.size,4);i.uniform4fv(this.addr,t)}function Nv(i,e){let t=co(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fv(i,e){let t=co(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ov(i,e){let t=co(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bv(i,e){i.uniform1iv(this.addr,e)}function kv(i,e){i.uniform2iv(this.addr,e)}function zv(i,e){i.uniform3iv(this.addr,e)}function Vv(i,e){i.uniform4iv(this.addr,e)}function Gv(i,e){i.uniform1uiv(this.addr,e)}function Hv(i,e){i.uniform2uiv(this.addr,e)}function Wv(i,e){i.uniform3uiv(this.addr,e)}function Xv(i,e){i.uniform4uiv(this.addr,e)}function qv(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||mm,r[o])}function Yv(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xm,r[o])}function Zv(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_m,r[o])}function Kv(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gm,r[o])}function $v(i){switch(i){case 5126:return Pv;case 35664:return Lv;case 35665:return Dv;case 35666:return Uv;case 35674:return Nv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return Bv;case 35667:case 35671:return kv;case 35668:case 35672:return zv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Hv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Kv}}var Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Iv(t.type)}},Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$v(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function im(i,e){i.seq.push(e),i.map[e.id]=e}function jv(i,e,t){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),o=Dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){im(t,c===void 0?new Uh(a,i,e):new Nh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Fh(a),im(t,h)),t=h}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);jv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function sm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Jv=37297,Qv=0;function eM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var rm=new Qe;function tM(i){ot._getMatrix(rm,ot.workingColorSpace,i);let e=`mat3( ${rm.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Ho:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function om(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+eM(i.getShaderSource(e),a)}else return r}function nM(i,e){let t=tM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function iM(i,e){let t;switch(e){case vp:t="Linear";break;case Mp:t="Reinhard";break;case bp:t="Cineon";break;case Yl:t="ACESFilmic";break;case Tp:t="AgX";break;case wp:t="Neutral";break;case Sp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uc=new P;function sM(){ot.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),e=Uc.y.toFixed(4),t=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function oM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function aM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ma(i){return i!==""}function am(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(lM,uM)}var cM=new Map;function uM(i,e){let t=$e[e];if(t===void 0){let n=cM.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Oh(t)}var hM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cm(i){return i.replace(hM,dM)}function dM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function um(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function fM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ah?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function pM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case er:e="ENVMAP_TYPE_CUBE";break;case ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===er&&(e="ENVMAP_MODE_REFRACTION"),e}function gM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ql:e="ENVMAP_BLENDING_MULTIPLY";break;case _p:e="ENVMAP_BLENDING_MIX";break;case yp:e="ENVMAP_BLENDING_ADD";break}return e}function xM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _M(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=fM(t),c=pM(t),u=mM(t),h=gM(t),d=xM(t),p=rM(t),g=oM(r),x=s.createProgram(),m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ma).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ma).join(`
`),f.length>0&&(f+=`
`)):(m=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),f=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?$e.tonemapping_pars_fragment:"",t.toneMapping!==Qi?iM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,nM("linearToOutputTexel",t.outputColorSpace),sM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),o=Oh(o),o=am(o,t),o=lm(o,t),a=Oh(a),a=am(a,t),a=lm(a,t),o=cm(o),a=cm(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=y+m+o,_=y+f+a,A=sm(s,s.VERTEX_SHADER,v),E=sm(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(U){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(A)||"",z=s.getShaderInfoLog(E)||"",H=D.trim(),W=F.trim(),Q=z.trim(),G=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,E);else{let K=om(s,A,"vertex"),ie=om(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+H+`
`+K+`
`+ie)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(W===""||Q==="")&&(O=!1);O&&(U.diagnostics={runnable:G,programLog:H,vertexShader:{log:W,prefix:m},fragmentShader:{log:Q,prefix:f}})}s.deleteShader(A),s.deleteShader(E),w=new lo(s,x),S=aM(s,x)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Jv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}var yM=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kh(e),t.set(e,n)),n}},kh=class{constructor(e){this.id=yM++,this.code=e,this.usedTimes=0}};function vM(i,e,t,n,s,r,o){let a=new Zr,l=new Bh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,U,D,F){let z=D.fog,H=F.geometry,W=S.isMeshStandardMaterial?D.environment:null,Q=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),G=Q&&Q.mapping===ca?Q.image.height:null,O=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let K=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ie=K!==void 0?K.length:0,fe=0;H.morphAttributes.position!==void 0&&(fe=1),H.morphAttributes.normal!==void 0&&(fe=2),H.morphAttributes.color!==void 0&&(fe=3);let re,B,k,M;if(O){let yt=Ai[O];re=yt.vertexShader,B=yt.fragmentShader}else re=S.vertexShader,B=S.fragmentShader,l.update(S),k=l.getVertexShaderID(S),M=l.getFragmentShaderID(S);let N=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),j=F.isInstancedMesh===!0,te=F.isBatchedMesh===!0,ce=!!S.map,se=!!S.matcap,I=!!Q,ue=!!S.aoMap,ge=!!S.lightMap,he=!!S.bumpMap,le=!!S.normalMap,Te=!!S.displacementMap,de=!!S.emissiveMap,ke=!!S.metalnessMap,tt=!!S.roughnessMap,ct=S.anisotropy>0,L=S.clearcoat>0,T=S.dispersion>0,Y=S.iridescence>0,ne=S.sheen>0,ae=S.transmission>0,ee=ct&&!!S.anisotropyMap,Ue=L&&!!S.clearcoatMap,ve=L&&!!S.clearcoatNormalMap,Pe=L&&!!S.clearcoatRoughnessMap,Ne=Y&&!!S.iridescenceMap,xe=Y&&!!S.iridescenceThicknessMap,Ee=ne&&!!S.sheenColorMap,Xe=ne&&!!S.sheenRoughnessMap,Oe=!!S.specularMap,we=!!S.specularColorMap,et=!!S.specularIntensityMap,V=ae&&!!S.transmissionMap,ye=ae&&!!S.thicknessMap,be=!!S.gradientMap,Ce=!!S.alphaMap,pe=S.alphaTest>0,oe=!!S.alphaHash,Le=!!S.extensions,je=Qi;S.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(je=i.toneMapping);let Pt={shaderID:O,shaderType:S.type,shaderName:S.name,vertexShader:re,fragmentShader:B,defines:S.defines,customVertexShaderID:k,customFragmentShaderID:M,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:te,batchingColor:te&&F._colorsTexture!==null,instancing:j,instancingColor:j&&F.instanceColor!==null,instancingMorph:j&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:nn,alphaToCoverage:!!S.alphaToCoverage,map:ce,matcap:se,envMap:I,envMapMode:I&&Q.mapping,envMapCubeUVHeight:G,aoMap:ue,lightMap:ge,bumpMap:he,normalMap:le,displacementMap:d&&Te,emissiveMap:de,normalMapObjectSpace:le&&S.normalMapType===Ip,normalMapTangentSpace:le&&S.normalMapType===Pc,metalnessMap:ke,roughnessMap:tt,anisotropy:ct,anisotropyMap:ee,clearcoat:L,clearcoatMap:Ue,clearcoatNormalMap:ve,clearcoatRoughnessMap:Pe,dispersion:T,iridescence:Y,iridescenceMap:Ne,iridescenceThicknessMap:xe,sheen:ne,sheenColorMap:Ee,sheenRoughnessMap:Xe,specularMap:Oe,specularColorMap:we,specularIntensityMap:et,transmission:ae,transmissionMap:V,thicknessMap:ye,gradientMap:be,opaque:S.transparent===!1&&S.blending===Vn&&S.alphaToCoverage===!1,alphaMap:Ce,alphaTest:pe,alphaHash:oe,combine:S.combine,mapUv:ce&&x(S.map.channel),aoMapUv:ue&&x(S.aoMap.channel),lightMapUv:ge&&x(S.lightMap.channel),bumpMapUv:he&&x(S.bumpMap.channel),normalMapUv:le&&x(S.normalMap.channel),displacementMapUv:Te&&x(S.displacementMap.channel),emissiveMapUv:de&&x(S.emissiveMap.channel),metalnessMapUv:ke&&x(S.metalnessMap.channel),roughnessMapUv:tt&&x(S.roughnessMap.channel),anisotropyMapUv:ee&&x(S.anisotropyMap.channel),clearcoatMapUv:Ue&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ve&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&x(S.sheenRoughnessMap.channel),specularMapUv:Oe&&x(S.specularMap.channel),specularColorMapUv:we&&x(S.specularColorMap.channel),specularIntensityMapUv:et&&x(S.specularIntensityMap.channel),transmissionMapUv:V&&x(S.transmissionMap.channel),thicknessMapUv:ye&&x(S.thicknessMap.channel),alphaMapUv:Ce&&x(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(le||ct),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(ce||Ce),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Z,skinning:F.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:fe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:ce&&S.map.isVideoTexture===!0&&ot.getTransfer(S.map.colorSpace)===bt,decodeVideoTextureEmissive:de&&S.emissiveMap.isVideoTexture===!0&&ot.getTransfer(S.emissiveMap.colorSpace)===bt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Gt,flipSided:S.side===Wt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Le&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&S.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function f(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)b.push(U),b.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(y(b,S),v(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=g[S.type],U;if(b){let D=Ai[b];U=Vp.clone(D.uniforms)}else U=S.uniforms;return U}function A(S,b){let U;for(let D=0,F=u.length;D<F;D++){let z=u[D];if(z.cacheKey===b){U=z,++U.usedTimes;break}}return U===void 0&&(U=new _M(i,b,S,r),u.push(U)),U}function E(S){if(--S.usedTimes===0){let b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function R(S){l.remove(S)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:A,releaseProgram:E,releaseShaderCache:R,programs:u,dispose:w}}function MM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function bM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function hm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,p,g,x,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=x,f.group=m),e++,f}function a(h,d,p,g,x,m){let f=o(h,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(h,d,p,g,x,m){let f=o(h,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||bM),n.length>1&&n.sort(d||hm),s.length>1&&s.sort(d||hm)}function u(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function SM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new dm,i.set(n,[o])):s>=r.length?(o=new dm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function TM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new De};break;case"SpotLight":t={position:new P,direction:new P,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function wM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var AM=0;function EM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function RM(i){let e=new TM,t=wM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Be,o=new Be;function a(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,y=0,v=0,_=0,A=0,E=0,R=0;c.sort(EM);for(let S=0,b=c.length;S<b;S++){let U=c[S],D=U.color,F=U.intensity,z=U.distance,H=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=D.r*F,h+=D.g*F,d+=D.b*F;else if(U.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(U.sh.coefficients[W],F);R++}else if(U.isDirectionalLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,G=t.get(U);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=U.shadow.matrix,y++}n.directional[p]=W,p++}else if(U.isSpotLight){let W=e.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(D).multiplyScalar(F),W.distance=z,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,n.spot[x]=W;let Q=U.shadow;if(U.map&&(n.spotLightMap[A]=U.map,A++,Q.updateMatrices(U),U.castShadow&&E++),n.spotLightMatrix[x]=Q.matrix,U.castShadow){let G=t.get(U);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=H,_++}x++}else if(U.isRectAreaLight){let W=e.get(U);W.color.copy(D).multiplyScalar(F),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=W,m++}else if(U.isPointLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){let Q=U.shadow,G=t.get(U);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=U.shadow.matrix,v++}n.point[g]=W,g++}else if(U.isHemisphereLight){let W=e.get(U);W.skyColor.copy(U.color).multiplyScalar(F),W.groundColor.copy(U.groundColor).multiplyScalar(F),n.hemi[f]=W,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let w=n.hash;(w.directionalLength!==p||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==m||w.hemiLength!==f||w.numDirectionalShadows!==y||w.numPointShadows!==v||w.numSpotShadows!==_||w.numSpotMaps!==A||w.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,w.directionalLength=p,w.pointLength=g,w.spotLength=x,w.rectAreaLength=m,w.hemiLength=f,w.numDirectionalShadows=y,w.numPointShadows=v,w.numSpotShadows=_,w.numSpotMaps=A,w.numLightProbes=R,n.version=AM++)}function l(c,u){let h=0,d=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let v=c[f];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(v.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function fm(i){let e=new RM(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function CM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new fm(i),e.set(s,[a])):r>=o.length?(a=new fm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var IM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PM=`uniform sampler2D shadow_pass;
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
}`;function LM(i,e,t){let n=new _s,s=new He,r=new He,o=new ft,a=new Cl({depthPacking:Cp}),l=new Il,c={},u=t.maxTextureSize,h={[Mn]:Wt,[Wt]:Mn,[Gt]:Gt},d=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:IM,fragmentShader:PM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new gt;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Fe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let f=this.type;this.render=function(E,R,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ji),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=f!==wi&&this.type===wi,z=f===wi&&this.type!==wi;for(let H=0,W=E.length;H<W;H++){let Q=E[H],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let O=G.getFrameExtents();if(s.multiply(O),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,G.mapSize.y=r.y)),G.map===null||F===!0||z===!0){let ie=this.type!==wi?{minFilter:tn,magFilter:tn}:{};G.map!==null&&G.map.dispose(),G.map=new Gn(s.x,s.y,ie),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let K=G.getViewportCount();for(let ie=0;ie<K;ie++){let fe=G.getViewport(ie);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),D.viewport(o),G.updateMatrices(Q,ie),n=G.getFrustum(),_(R,w,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===wi&&y(G,w),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,U)};function y(E,R){let w=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Gn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,w,d,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,w,p,x,null)}function v(E,R,w,S){let b=null,U=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)b=U;else if(b=w.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=b.uuid,F=R.uuid,z=c[D];z===void 0&&(z={},c[D]=z);let H=z[F];H===void 0&&(H=b.clone(),z[F]=H,R.addEventListener("dispose",A)),b=H}if(b.visible=R.visible,b.wireframe=R.wireframe,S===wi?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:h[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=w}return b}function _(E,R,w,S,b){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===wi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let F=e.update(E),z=E.material;if(Array.isArray(z)){let H=F.groups;for(let W=0,Q=H.length;W<Q;W++){let G=H[W],O=z[G.materialIndex];if(O&&O.visible){let K=v(E,O,S,b);E.onBeforeShadow(i,E,R,w,F,K,G),i.renderBufferDirect(w,null,F,K,E,G),E.onAfterShadow(i,E,R,w,F,K,G)}}}else if(z.visible){let H=v(E,z,S,b);E.onBeforeShadow(i,E,R,w,F,H,null),i.renderBufferDirect(w,null,F,H,E,null),E.onAfterShadow(i,E,R,w,F,H,null)}}let D=E.children;for(let F=0,z=D.length;F<z;F++)_(D[F],R,w,S,b)}function A(E){E.target.removeEventListener("dispose",A);for(let w in c){let S=c[w],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var DM={[kl]:zl,[Vl]:Wl,[Gl]:Xl,[zs]:Hl,[zl]:kl,[Wl]:Vl,[Xl]:Gl,[Hl]:zs};function UM(i,e){function t(){let V=!1,ye=new ft,be=null,Ce=new ft(0,0,0,0);return{setMask:function(pe){be!==pe&&!V&&(i.colorMask(pe,pe,pe,pe),be=pe)},setLocked:function(pe){V=pe},setClear:function(pe,oe,Le,je,Pt){Pt===!0&&(pe*=je,oe*=je,Le*=je),ye.set(pe,oe,Le,je),Ce.equals(ye)===!1&&(i.clearColor(pe,oe,Le,je),Ce.copy(ye))},reset:function(){V=!1,be=null,Ce.set(-1,0,0,0)}}}function n(){let V=!1,ye=!1,be=null,Ce=null,pe=null;return{setReversed:function(oe){if(ye!==oe){let Le=e.get("EXT_clip_control");oe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ye=oe;let je=pe;pe=null,this.setClear(je)}},getReversed:function(){return ye},setTest:function(oe){oe?N(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(oe){be!==oe&&!V&&(i.depthMask(oe),be=oe)},setFunc:function(oe){if(ye&&(oe=DM[oe]),Ce!==oe){switch(oe){case kl:i.depthFunc(i.NEVER);break;case zl:i.depthFunc(i.ALWAYS);break;case Vl:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case Gl:i.depthFunc(i.EQUAL);break;case Hl:i.depthFunc(i.GEQUAL);break;case Wl:i.depthFunc(i.GREATER);break;case Xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=oe}},setLocked:function(oe){V=oe},setClear:function(oe){pe!==oe&&(ye&&(oe=1-oe),i.clearDepth(oe),pe=oe)},reset:function(){V=!1,be=null,Ce=null,pe=null,ye=!1}}}function s(){let V=!1,ye=null,be=null,Ce=null,pe=null,oe=null,Le=null,je=null,Pt=null;return{setTest:function(yt){V||(yt?N(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(yt){ye!==yt&&!V&&(i.stencilMask(yt),ye=yt)},setFunc:function(yt,Ni,pi){(be!==yt||Ce!==Ni||pe!==pi)&&(i.stencilFunc(yt,Ni,pi),be=yt,Ce=Ni,pe=pi)},setOp:function(yt,Ni,pi){(oe!==yt||Le!==Ni||je!==pi)&&(i.stencilOp(yt,Ni,pi),oe=yt,Le=Ni,je=pi)},setLocked:function(yt){V=yt},setClear:function(yt){Pt!==yt&&(i.clearStencil(yt),Pt=yt)},reset:function(){V=!1,ye=null,be=null,Ce=null,pe=null,oe=null,Le=null,je=null,Pt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,_=null,A=null,E=null,R=new De(0,0,0),w=0,S=!1,b=null,U=null,D=null,F=null,z=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=Q>=2);let O=null,K={},ie=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),re=new ft().fromArray(ie),B=new ft().fromArray(fe);function k(V,ye,be,Ce){let pe=new Uint8Array(4),oe=i.createTexture();i.bindTexture(V,oe),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<be;Le++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ye+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return oe}let M={};M[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),M[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),M[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),M[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(i.DEPTH_TEST),o.setFunc(zs),he(!1),le(oh),N(i.CULL_FACE),ue(Ji);function N(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function Z(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function j(V,ye){return h[V]!==ye?(i.bindFramebuffer(V,ye),h[V]=ye,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ye),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function te(V,ye){let be=p,Ce=!1;if(V){be=d.get(ye),be===void 0&&(be=[],d.set(ye,be));let pe=V.textures;if(be.length!==pe.length||be[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Le=pe.length;oe<Le;oe++)be[oe]=i.COLOR_ATTACHMENT0+oe;be.length=pe.length,Ce=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(be)}function ce(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let se={[gs]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};se[ip]=i.MIN,se[sp]=i.MAX;let I={[rp]:i.ZERO,[op]:i.ONE,[ap]:i.SRC_COLOR,[_l]:i.SRC_ALPHA,[fp]:i.SRC_ALPHA_SATURATE,[hp]:i.DST_COLOR,[cp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[yl]:i.ONE_MINUS_SRC_ALPHA,[dp]:i.ONE_MINUS_DST_COLOR,[up]:i.ONE_MINUS_DST_ALPHA,[pp]:i.CONSTANT_COLOR,[mp]:i.ONE_MINUS_CONSTANT_COLOR,[gp]:i.CONSTANT_ALPHA,[xp]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(V,ye,be,Ce,pe,oe,Le,je,Pt,yt){if(V===Ji){x===!0&&(Z(i.BLEND),x=!1);return}if(x===!1&&(N(i.BLEND),x=!0),V!==ep){if(V!==m||yt!==S){if((f!==gs||_!==gs)&&(i.blendEquation(i.FUNC_ADD),f=gs,_=gs),yt)switch(V){case Vn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _n:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Vn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _n:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,v=null,A=null,E=null,R.set(0,0,0),w=0,m=V,S=yt}return}pe=pe||ye,oe=oe||be,Le=Le||Ce,(ye!==f||pe!==_)&&(i.blendEquationSeparate(se[ye],se[pe]),f=ye,_=pe),(be!==y||Ce!==v||oe!==A||Le!==E)&&(i.blendFuncSeparate(I[be],I[Ce],I[oe],I[Le]),y=be,v=Ce,A=oe,E=Le),(je.equals(R)===!1||Pt!==w)&&(i.blendColor(je.r,je.g,je.b,Pt),R.copy(je),w=Pt),m=V,S=!1}function ge(V,ye){V.side===Gt?Z(i.CULL_FACE):N(i.CULL_FACE);let be=V.side===Wt;ye&&(be=!be),he(be),V.blending===Vn&&V.transparent===!1?ue(Ji):ue(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ce=V.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),de(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(V){b!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),b=V)}function le(V){V!==Jf?(N(i.CULL_FACE),V!==U&&(V===oh?i.cullFace(i.BACK):V===Qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),U=V}function Te(V){V!==D&&(W&&i.lineWidth(V),D=V)}function de(V,ye,be){V?(N(i.POLYGON_OFFSET_FILL),(F!==ye||z!==be)&&(i.polygonOffset(ye,be),F=ye,z=be)):Z(i.POLYGON_OFFSET_FILL)}function ke(V){V?N(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function tt(V){V===void 0&&(V=i.TEXTURE0+H-1),O!==V&&(i.activeTexture(V),O=V)}function ct(V,ye,be){be===void 0&&(O===null?be=i.TEXTURE0+H-1:be=O);let Ce=K[be];Ce===void 0&&(Ce={type:void 0,texture:void 0},K[be]=Ce),(Ce.type!==V||Ce.texture!==ye)&&(O!==be&&(i.activeTexture(be),O=be),i.bindTexture(V,ye||M[V]),Ce.type=V,Ce.texture=ye)}function L(){let V=K[O];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xe(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ee(V){re.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),re.copy(V))}function Xe(V){B.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),B.copy(V))}function Oe(V,ye){let be=c.get(ye);be===void 0&&(be=new WeakMap,c.set(ye,be));let Ce=be.get(V);Ce===void 0&&(Ce=i.getUniformBlockIndex(ye,V.name),be.set(V,Ce))}function we(V,ye){let Ce=c.get(ye).get(V);l.get(ye)!==Ce&&(i.uniformBlockBinding(ye,Ce,V.__bindingPointIndex),l.set(ye,Ce))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},O=null,K={},h={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,_=null,A=null,E=null,R=new De(0,0,0),w=0,S=!1,b=null,U=null,D=null,F=null,z=null,re.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:Z,bindFramebuffer:j,drawBuffers:te,useProgram:ce,setBlending:ue,setMaterial:ge,setFlipSided:he,setCullFace:le,setLineWidth:Te,setPolygonOffset:de,setScissorTest:ke,activeTexture:tt,bindTexture:ct,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:Y,texImage2D:Ne,texImage3D:xe,updateUBOMapping:Oe,uniformBlockBinding:we,texStorage2D:ve,texStorage3D:Pe,texSubImage2D:ne,texSubImage3D:ae,compressedTexSubImage2D:ee,compressedTexSubImage3D:Ue,scissor:Ee,viewport:Xe,reset:et}}function NM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return p?new OffscreenCanvas(L,T):Xr("canvas")}function x(L,T,Y){let ne=1,ae=ct(L);if((ae.width>Y||ae.height>Y)&&(ne=Y/Math.max(ae.width,ae.height)),ne<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ee=Math.floor(ne*ae.width),Ue=Math.floor(ne*ae.height);h===void 0&&(h=g(ee,Ue));let ve=T?g(ee,Ue):h;return ve.width=ee,ve.height=Ue,ve.getContext("2d").drawImage(L,0,0,ee,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ee+"x"+Ue+")."),ve}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,T,Y,ne,ae=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ee=T;if(T===i.RED&&(Y===i.FLOAT&&(ee=i.R32F),Y===i.HALF_FLOAT&&(ee=i.R16F),Y===i.UNSIGNED_BYTE&&(ee=i.R8)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ee=i.R8UI),Y===i.UNSIGNED_SHORT&&(ee=i.R16UI),Y===i.UNSIGNED_INT&&(ee=i.R32UI),Y===i.BYTE&&(ee=i.R8I),Y===i.SHORT&&(ee=i.R16I),Y===i.INT&&(ee=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(ee=i.RG32F),Y===i.HALF_FLOAT&&(ee=i.RG16F),Y===i.UNSIGNED_BYTE&&(ee=i.RG8)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ee=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ee=i.RG16UI),Y===i.UNSIGNED_INT&&(ee=i.RG32UI),Y===i.BYTE&&(ee=i.RG8I),Y===i.SHORT&&(ee=i.RG16I),Y===i.INT&&(ee=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),Y===i.UNSIGNED_INT&&(ee=i.RGB32UI),Y===i.BYTE&&(ee=i.RGB8I),Y===i.SHORT&&(ee=i.RGB16I),Y===i.INT&&(ee=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ee=i.RGBA32UI),Y===i.BYTE&&(ee=i.RGBA8I),Y===i.SHORT&&(ee=i.RGBA16I),Y===i.INT&&(ee=i.RGBA32I)),T===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),T===i.RGBA){let Ue=ae?Ho:ot.getTransfer(ne);Y===i.FLOAT&&(ee=i.RGBA32F),Y===i.HALF_FLOAT&&(ee=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ee=Ue===bt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(L,T){let Y;return L?T===null||T===vs||T===no?Y=i.DEPTH24_STENCIL8:T===Zn?Y=i.DEPTH32F_STENCIL8:T===eo&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vs||T===no?Y=i.DEPTH_COMPONENT24:T===Zn?Y=i.DEPTH_COMPONENT32F:T===eo&&(Y=i.DEPTH_COMPONENT16),Y}function A(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==tn&&L.minFilter!==St?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function E(L){let T=L.target;T.removeEventListener("dispose",E),w(T),T.isVideoTexture&&u.delete(T)}function R(L){let T=L.target;T.removeEventListener("dispose",R),b(T)}function w(L){let T=n.get(L);if(T.__webglInit===void 0)return;let Y=L.source,ne=d.get(Y);if(ne){let ae=ne[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&S(L),Object.keys(ne).length===0&&d.delete(Y)}n.remove(L)}function S(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let Y=L.source,ne=d.get(Y);delete ne[T.__cacheKey],o.memory.textures--}function b(L){let T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let ae=0;ae<T.__webglFramebuffer[ne].length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[ne][ae]);else i.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)i.deleteFramebuffer(T.__webglFramebuffer[ne]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Y=L.textures;for(let ne=0,ae=Y.length;ne<ae;ne++){let ee=n.get(Y[ne]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(Y[ne])}n.remove(L)}let U=0;function D(){U=0}function F(){let L=U;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),U+=1,L}function z(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function H(L,T){let Y=n.get(L);if(L.isVideoTexture&&ke(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let ne=L.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{M(Y,L,T);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function W(L,T){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){M(Y,L,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function Q(L,T){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){M(Y,L,T);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function G(L,T){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){N(Y,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let O={[hn]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Hr]:i.MIRRORED_REPEAT},K={[tn]:i.NEAREST,[$l]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[Qr]:i.LINEAR_MIPMAP_NEAREST,[yn]:i.LINEAR_MIPMAP_LINEAR},ie={[Pp]:i.NEVER,[Op]:i.ALWAYS,[Lp]:i.LESS,[vh]:i.LEQUAL,[Dp]:i.EQUAL,[Fp]:i.GEQUAL,[Up]:i.GREATER,[Np]:i.NOTEQUAL};function fe(L,T){if(T.type===Zn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===St||T.magFilter===Qr||T.magFilter===tr||T.magFilter===yn||T.minFilter===St||T.minFilter===Qr||T.minFilter===tr||T.minFilter===yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,O[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,O[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,O[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,K[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,K[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ie[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==tr&&T.minFilter!==yn||T.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function re(L,T){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",E));let ne=T.source,ae=d.get(ne);ae===void 0&&(ae={},d.set(ne,ae));let ee=z(T);if(ee!==L.__cacheKey){ae[ee]===void 0&&(ae[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ae[ee].usedTimes++;let Ue=ae[L.__cacheKey];Ue!==void 0&&(ae[L.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(T)),L.__cacheKey=ee,L.__webglTexture=ae[ee].texture}return Y}function B(L,T,Y){return Math.floor(Math.floor(L/Y)/T)}function k(L,T,Y,ne){let ee=L.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Y,ne,T.data);else{ee.sort((xe,Ee)=>xe.start-Ee.start);let Ue=0;for(let xe=1;xe<ee.length;xe++){let Ee=ee[Ue],Xe=ee[xe],Oe=Ee.start+Ee.count,we=B(Xe.start,T.width,4),et=B(Ee.start,T.width,4);Xe.start<=Oe+1&&we===et&&B(Xe.start+Xe.count-1,T.width,4)===we?Ee.count=Math.max(Ee.count,Xe.start+Xe.count-Ee.start):(++Ue,ee[Ue]=Xe)}ee.length=Ue+1;let ve=i.getParameter(i.UNPACK_ROW_LENGTH),Pe=i.getParameter(i.UNPACK_SKIP_PIXELS),Ne=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let xe=0,Ee=ee.length;xe<Ee;xe++){let Xe=ee[xe],Oe=Math.floor(Xe.start/4),we=Math.ceil(Xe.count/4),et=Oe%T.width,V=Math.floor(Oe/T.width),ye=we,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,et,V,ye,be,Y,ne,T.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function M(L,T,Y){let ne=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=i.TEXTURE_3D);let ae=re(L,T),ee=T.source;t.bindTexture(ne,L.__webglTexture,i.TEXTURE0+Y);let Ue=n.get(ee);if(ee.version!==Ue.__version||ae===!0){t.activeTexture(i.TEXTURE0+Y);let ve=ot.getPrimaries(ot.workingColorSpace),Pe=T.colorSpace===es?null:ot.getPrimaries(T.colorSpace),Ne=T.colorSpace===es||ve===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let xe=x(T.image,!1,s.maxTextureSize);xe=tt(T,xe);let Ee=r.convert(T.format,T.colorSpace),Xe=r.convert(T.type),Oe=v(T.internalFormat,Ee,Xe,T.colorSpace,T.isVideoTexture);fe(ne,T);let we,et=T.mipmaps,V=T.isVideoTexture!==!0,ye=Ue.__version===void 0||ae===!0,be=ee.dataReady,Ce=A(T,xe);if(T.isDepthTexture)Oe=_(T.format===io,T.type),ye&&(V?t.texStorage2D(i.TEXTURE_2D,1,Oe,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,Oe,xe.width,xe.height,0,Ee,Xe,null));else if(T.isDataTexture)if(et.length>0){V&&ye&&t.texStorage2D(i.TEXTURE_2D,Ce,Oe,et[0].width,et[0].height);for(let pe=0,oe=et.length;pe<oe;pe++)we=et[pe],V?be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,we.width,we.height,Ee,Xe,we.data):t.texImage2D(i.TEXTURE_2D,pe,Oe,we.width,we.height,0,Ee,Xe,we.data);T.generateMipmaps=!1}else V?(ye&&t.texStorage2D(i.TEXTURE_2D,Ce,Oe,xe.width,xe.height),be&&k(T,xe,Ee,Xe)):t.texImage2D(i.TEXTURE_2D,0,Oe,xe.width,xe.height,0,Ee,Xe,xe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){V&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Oe,et[0].width,et[0].height,xe.depth);for(let pe=0,oe=et.length;pe<oe;pe++)if(we=et[pe],T.format!==Nn)if(Ee!==null)if(V){if(be)if(T.layerUpdates.size>0){let Le=Eh(we.width,we.height,T.format,T.type);for(let je of T.layerUpdates){let Pt=we.data.subarray(je*Le/we.data.BYTES_PER_ELEMENT,(je+1)*Le/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,je,we.width,we.height,1,Ee,Pt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,we.width,we.height,xe.depth,Ee,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,Oe,we.width,we.height,xe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,we.width,we.height,xe.depth,Ee,Xe,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,Oe,we.width,we.height,xe.depth,0,Ee,Xe,we.data)}else{V&&ye&&t.texStorage2D(i.TEXTURE_2D,Ce,Oe,et[0].width,et[0].height);for(let pe=0,oe=et.length;pe<oe;pe++)we=et[pe],T.format!==Nn?Ee!==null?V?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,we.width,we.height,Ee,we.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,Oe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,we.width,we.height,Ee,Xe,we.data):t.texImage2D(i.TEXTURE_2D,pe,Oe,we.width,we.height,0,Ee,Xe,we.data)}else if(T.isDataArrayTexture)if(V){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Oe,xe.width,xe.height,xe.depth),be)if(T.layerUpdates.size>0){let pe=Eh(xe.width,xe.height,T.format,T.type);for(let oe of T.layerUpdates){let Le=xe.data.subarray(oe*pe/xe.data.BYTES_PER_ELEMENT,(oe+1)*pe/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,xe.width,xe.height,1,Ee,Xe,Le)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ee,Xe,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,xe.width,xe.height,xe.depth,0,Ee,Xe,xe.data);else if(T.isData3DTexture)V?(ye&&t.texStorage3D(i.TEXTURE_3D,Ce,Oe,xe.width,xe.height,xe.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ee,Xe,xe.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,xe.width,xe.height,xe.depth,0,Ee,Xe,xe.data);else if(T.isFramebufferTexture){if(ye)if(V)t.texStorage2D(i.TEXTURE_2D,Ce,Oe,xe.width,xe.height);else{let pe=xe.width,oe=xe.height;for(let Le=0;Le<Ce;Le++)t.texImage2D(i.TEXTURE_2D,Le,Oe,pe,oe,0,Ee,Xe,null),pe>>=1,oe>>=1}}else if(et.length>0){if(V&&ye){let pe=ct(et[0]);t.texStorage2D(i.TEXTURE_2D,Ce,Oe,pe.width,pe.height)}for(let pe=0,oe=et.length;pe<oe;pe++)we=et[pe],V?be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Ee,Xe,we):t.texImage2D(i.TEXTURE_2D,pe,Oe,Ee,Xe,we);T.generateMipmaps=!1}else if(V){if(ye){let pe=ct(xe);t.texStorage2D(i.TEXTURE_2D,Ce,Oe,pe.width,pe.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Xe,xe)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Ee,Xe,xe);m(T)&&f(ne),Ue.__version=ee.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function N(L,T,Y){if(T.image.length!==6)return;let ne=re(L,T),ae=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Y);let ee=n.get(ae);if(ae.version!==ee.__version||ne===!0){t.activeTexture(i.TEXTURE0+Y);let Ue=ot.getPrimaries(ot.workingColorSpace),ve=T.colorSpace===es?null:ot.getPrimaries(T.colorSpace),Pe=T.colorSpace===es||Ue===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Ne=T.isCompressedTexture||T.image[0].isCompressedTexture,xe=T.image[0]&&T.image[0].isDataTexture,Ee=[];for(let oe=0;oe<6;oe++)!Ne&&!xe?Ee[oe]=x(T.image[oe],!0,s.maxCubemapSize):Ee[oe]=xe?T.image[oe].image:T.image[oe],Ee[oe]=tt(T,Ee[oe]);let Xe=Ee[0],Oe=r.convert(T.format,T.colorSpace),we=r.convert(T.type),et=v(T.internalFormat,Oe,we,T.colorSpace),V=T.isVideoTexture!==!0,ye=ee.__version===void 0||ne===!0,be=ae.dataReady,Ce=A(T,Xe);fe(i.TEXTURE_CUBE_MAP,T);let pe;if(Ne){V&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,et,Xe.width,Xe.height);for(let oe=0;oe<6;oe++){pe=Ee[oe].mipmaps;for(let Le=0;Le<pe.length;Le++){let je=pe[Le];T.format!==Nn?Oe!==null?V?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,0,0,je.width,je.height,Oe,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,et,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,0,0,je.width,je.height,Oe,we,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,et,je.width,je.height,0,Oe,we,je.data)}}}else{if(pe=T.mipmaps,V&&ye){pe.length>0&&Ce++;let oe=ct(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,et,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(xe){V?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ee[oe].width,Ee[oe].height,Oe,we,Ee[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,et,Ee[oe].width,Ee[oe].height,0,Oe,we,Ee[oe].data);for(let Le=0;Le<pe.length;Le++){let Pt=pe[Le].image[oe].image;V?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,0,0,Pt.width,Pt.height,Oe,we,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,et,Pt.width,Pt.height,0,Oe,we,Pt.data)}}else{V?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Oe,we,Ee[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,et,Oe,we,Ee[oe]);for(let Le=0;Le<pe.length;Le++){let je=pe[Le];V?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,0,0,Oe,we,je.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,et,Oe,we,je.image[oe])}}}m(T)&&f(i.TEXTURE_CUBE_MAP),ee.__version=ae.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Z(L,T,Y,ne,ae,ee){let Ue=r.convert(Y.format,Y.colorSpace),ve=r.convert(Y.type),Pe=v(Y.internalFormat,Ue,ve,Y.colorSpace),Ne=n.get(T),xe=n.get(Y);if(xe.__renderTarget=T,!Ne.__hasExternalTextures){let Ee=Math.max(1,T.width>>ee),Xe=Math.max(1,T.height>>ee);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ee,Pe,Ee,Xe,T.depth,0,Ue,ve,null):t.texImage2D(ae,ee,Pe,Ee,Xe,0,Ue,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),de(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ae,xe.__webglTexture,0,Te(T)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ae,xe.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(L,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let ne=T.depthTexture,ae=ne&&ne.isDepthTexture?ne.type:null,ee=_(T.stencilBuffer,ae),Ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=Te(T);de(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,ee,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,ee,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ee,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,L)}else{let ne=T.textures;for(let ae=0;ae<ne.length;ae++){let ee=ne[ae],Ue=r.convert(ee.format,ee.colorSpace),ve=r.convert(ee.type),Pe=v(ee.internalFormat,Ue,ve,ee.colorSpace),Ne=Te(T);Y&&de(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Pe,T.width,T.height):de(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,Pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(T.depthTexture);ne.__renderTarget=T,(!ne.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);let ae=ne.__webglTexture,ee=Te(T);if(T.depthTexture.format===Wr)de(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(T.depthTexture.format===io)de(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function ce(L){let T=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ne=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){let ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",ae)};ne.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=ne}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let ne=L.texture.mipmaps;ne&&ne.length>0?te(T.__webglFramebuffer[0],L):te(T.__webglFramebuffer,L)}else if(Y){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=i.createRenderbuffer(),j(T.__webglDepthbuffer[ne],L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ee)}}else{let ne=L.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),j(T.__webglDepthbuffer,L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(L,T,Y){let ne=n.get(L);T!==void 0&&Z(ne.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ce(L)}function I(L){let T=L.texture,Y=n.get(L),ne=n.get(T);L.addEventListener("dispose",R);let ae=L.textures,ee=L.isWebGLCubeRenderTarget===!0,Ue=ae.length>1;if(Ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=T.version,o.memory.textures++),ee){Y.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[ve]=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)Y.__webglFramebuffer[ve][Pe]=i.createFramebuffer()}else Y.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ve=0;ve<T.mipmaps.length;ve++)Y.__webglFramebuffer[ve]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let ve=0,Pe=ae.length;ve<Pe;ve++){let Ne=n.get(ae[ve]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&de(L)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ve=0;ve<ae.length;ve++){let Pe=ae[ve];Y.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ve]);let Ne=r.convert(Pe.format,Pe.colorSpace),xe=r.convert(Pe.type),Ee=v(Pe.internalFormat,Ne,xe,Pe.colorSpace,L.isXRRenderTarget===!0),Xe=Te(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ee,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),j(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),fe(i.TEXTURE_CUBE_MAP,T);for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)Z(Y.__webglFramebuffer[ve][Pe],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Pe);else Z(Y.__webglFramebuffer[ve],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(T)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ve=0,Pe=ae.length;ve<Pe;ve++){let Ne=ae[ve],xe=n.get(Ne),Ee=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ee=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,xe.__webglTexture),fe(Ee,Ne),Z(Y.__webglFramebuffer,L,Ne,i.COLOR_ATTACHMENT0+ve,Ee,0),m(Ne)&&f(Ee)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ve=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ne.__webglTexture),fe(ve,T),T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)Z(Y.__webglFramebuffer[Pe],L,T,i.COLOR_ATTACHMENT0,ve,Pe);else Z(Y.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,ve,0);m(T)&&f(ve),t.unbindTexture()}L.depthBuffer&&ce(L)}function ue(L){let T=L.textures;for(let Y=0,ne=T.length;Y<ne;Y++){let ae=T[Y];if(m(ae)){let ee=y(L),Ue=n.get(ae).__webglTexture;t.bindTexture(ee,Ue),f(ee),t.unbindTexture()}}}let ge=[],he=[];function le(L){if(L.samples>0){if(de(L)===!1){let T=L.textures,Y=L.width,ne=L.height,ae=i.COLOR_BUFFER_BIT,ee=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(L),ve=T.length>1;if(ve)for(let Ne=0;Ne<T.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Pe=L.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ne=0;Ne<T.length;Ne++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ne]);let xe=n.get(T[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,Y,ne,0,0,Y,ne,ae,i.NEAREST),l===!0&&(ge.length=0,he.length=0,ge.push(i.COLOR_ATTACHMENT0+Ne),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ge.push(ee),he.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,he)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ne=0;Ne<T.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ne]);let xe=n.get(T[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Te(L){return Math.min(s.maxSamples,L.samples)}function de(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(L){let T=o.render.frame;u.get(L)!==T&&(u.set(L,T),L.update())}function tt(L,T){let Y=L.colorSpace,ne=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==nn&&Y!==es&&(ot.getTransfer(Y)===bt?(ne!==Nn||ae!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function ct(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=se,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=de}function FM(i,e){function t(n,s=es){let r,o=ot.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===fh)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===jl)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===to)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===xh)return i.RGB;if(n===Nn)return i.RGBA;if(n===Wr)return i.DEPTH_COMPONENT;if(n===io)return i.DEPTH_STENCIL;if(n===so)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===_h)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===ua||n===ha||n===da||n===fa)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===lc||n===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===lc)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc||n===Mc||n===bc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===wc||n===Ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Rc||n===Cc||n===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===no?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BM=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kt({vertexShader:OM,fragmentShader:BM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new zh,f={},y=t.getContextAttributes(),v=null,_=null,A=[],E=[],R=new He,w=null,S=new Lt;S.viewport=new ft;let b=new Lt;b.viewport=new ft;let U=[S,b],D=new Ol,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(M){let N=A[M];return N===void 0&&(N=new Kr,A[M]=N),N.getTargetRaySpace()},this.getControllerGrip=function(M){let N=A[M];return N===void 0&&(N=new Kr,A[M]=N),N.getGripSpace()},this.getHand=function(M){let N=A[M];return N===void 0&&(N=new Kr,A[M]=N),N.getHandSpace()};function H(M){let N=E.indexOf(M.inputSource);if(N===-1)return;let Z=A[N];Z!==void 0&&(Z.update(M.inputSource,M.frame,c||o),Z.dispatchEvent({type:M.type,data:M.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let M=0;M<A.length;M++){let N=E[M];N!==null&&(E[M]=null,A[M].disconnect(N))}F=null,z=null,m.reset();for(let M in f)delete f[M];e.setRenderTarget(v),p=null,d=null,h=null,s=null,_=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(M){r=M,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(M){a=M,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(M){c=M},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(M){if(s=M,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,j=null,te=null;y.depth&&(te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=y.stencil?io:Wr,j=y.stencil?no:vs);let ce={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Gn(d.textureWidth,d.textureHeight,{format:Nn,type:ai,depthTexture:new ea(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Gn(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),k.setContext(s),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(M){for(let N=0;N<M.removed.length;N++){let Z=M.removed[N],j=E.indexOf(Z);j>=0&&(E[j]=null,A[j].disconnect(Z))}for(let N=0;N<M.added.length;N++){let Z=M.added[N],j=E.indexOf(Z);if(j===-1){for(let ce=0;ce<A.length;ce++)if(ce>=E.length){E.push(Z),j=ce;break}else if(E[ce]===null){E[ce]=Z,j=ce;break}if(j===-1)break}let te=A[j];te&&te.connect(Z)}}let G=new P,O=new P;function K(M,N,Z){G.setFromMatrixPosition(N.matrixWorld),O.setFromMatrixPosition(Z.matrixWorld);let j=G.distanceTo(O),te=N.projectionMatrix.elements,ce=Z.projectionMatrix.elements,se=te[14]/(te[10]-1),I=te[14]/(te[10]+1),ue=(te[9]+1)/te[5],ge=(te[9]-1)/te[5],he=(te[8]-1)/te[0],le=(ce[8]+1)/ce[0],Te=se*he,de=se*le,ke=j/(-he+le),tt=ke*-he;if(N.matrixWorld.decompose(M.position,M.quaternion,M.scale),M.translateX(tt),M.translateZ(ke),M.matrixWorld.compose(M.position,M.quaternion,M.scale),M.matrixWorldInverse.copy(M.matrixWorld).invert(),te[10]===-1)M.projectionMatrix.copy(N.projectionMatrix),M.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let ct=se+ke,L=I+ke,T=Te-tt,Y=de+(j-tt),ne=ue*I/L*ct,ae=ge*I/L*ct;M.projectionMatrix.makePerspective(T,Y,ne,ae,ct,L),M.projectionMatrixInverse.copy(M.projectionMatrix).invert()}}function ie(M,N){N===null?M.matrixWorld.copy(M.matrix):M.matrixWorld.multiplyMatrices(N.matrixWorld,M.matrix),M.matrixWorldInverse.copy(M.matrixWorld).invert()}this.updateCamera=function(M){if(s===null)return;let N=M.near,Z=M.far;m.texture!==null&&(m.depthNear>0&&(N=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),D.near=b.near=S.near=N,D.far=b.far=S.far=Z,(F!==D.near||z!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,z=D.far),D.layers.mask=M.layers.mask|6,S.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;let j=M.parent,te=D.cameras;ie(D,j);for(let ce=0;ce<te.length;ce++)ie(te[ce],j);te.length===2?K(D,S,b):D.projectionMatrix.copy(S.projectionMatrix),fe(M,D,j)};function fe(M,N,Z){Z===null?M.matrix.copy(N.matrixWorld):(M.matrix.copy(Z.matrixWorld),M.matrix.invert(),M.matrix.multiply(N.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(N.projectionMatrix),M.projectionMatrixInverse.copy(N.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=Hs*2*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(M){l=M,d!==null&&(d.fixedFoveation=M),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=M)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(M){return f[M]};let re=null;function B(M,N){if(u=N.getViewerPose(c||o),g=N,u!==null){let Z=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let j=!1;Z.length!==D.cameras.length&&(D.cameras.length=0,j=!0);for(let I=0;I<Z.length;I++){let ue=Z[I],ge=null;if(p!==null)ge=p.getViewport(ue);else{let le=h.getViewSubImage(d,ue);ge=le.viewport,I===0&&(e.setRenderTargetTextures(_,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(_))}let he=U[I];he===void 0&&(he=new Lt,he.layers.enable(I),he.viewport=new ft,U[I]=he),he.matrix.fromArray(ue.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ue.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(ge.x,ge.y,ge.width,ge.height),I===0&&(D.matrix.copy(he.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),j===!0&&D.cameras.push(he)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let I=h.getDepthInformation(Z[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<Z.length;I++){let ue=Z[I].camera;if(ue){let ge=f[ue];ge||(ge=new ta,f[ue]=ge);let he=h.getCameraImage(ue);ge.sourceTexture=he}}}}for(let Z=0;Z<A.length;Z++){let j=E[Z],te=A[Z];j!==null&&te!==void 0&&te.update(j,N,c||o)}re&&re(M,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),g=null}let k=new pm;k.setAnimationLoop(B),this.setAnimationLoop=function(M){re=M},this.dispose=function(){}}},sr=new dn,kM=new Be;function zM(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Th(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,v,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Wt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Wt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,sr.copy(_),sr.x*=-1,sr.y*=-1,sr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),m.envMapRotation.value.setFromMatrix4(kM.makeRotationFromEuler(sr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Wt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function VM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(g(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(y,A);let E=e.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function u(y){let v=h();y.__bindingPointIndex=v;let _=i.createBuffer(),A=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=s[y.id],_=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,R=_.length;E<R;E++){let w=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,b=w.length;S<b;S++){let U=w[S];if(p(U,E,S,A)===!0){let D=U.__offset,F=Array.isArray(U.value)?U.value:[U.value],z=0;for(let H=0;H<F.length;H++){let W=F[H],Q=x(W);typeof W=="number"||typeof W=="boolean"?(U.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,D+z,U.__data)):W.isMatrix3?(U.__data[0]=W.elements[0],U.__data[1]=W.elements[1],U.__data[2]=W.elements[2],U.__data[3]=0,U.__data[4]=W.elements[3],U.__data[5]=W.elements[4],U.__data[6]=W.elements[5],U.__data[7]=0,U.__data[8]=W.elements[6],U.__data[9]=W.elements[7],U.__data[10]=W.elements[8],U.__data[11]=0):(W.toArray(U.__data,z),z+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,v,_,A){let E=y.value,R=v+"_"+_;if(A[R]===void 0)return typeof E=="number"||typeof E=="boolean"?A[R]=E:A[R]=E.clone(),!0;{let w=A[R];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return A[R]=E,!0}else if(w.equals(E)===!1)return w.copy(E),!0}return!1}function g(y){let v=y.uniforms,_=0,A=16;for(let R=0,w=v.length;R<w;R++){let S=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,U=S.length;b<U;b++){let D=S[b],F=Array.isArray(D.value)?D.value:[D.value];for(let z=0,H=F.length;z<H;z++){let W=F[z],Q=x(W),G=_%A,O=G%Q.boundary,K=G+O;_+=O,K!==0&&A-K<Q.storage&&(_+=A-K),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Q.storage}}}let E=_%A;return E>0&&(_+=A-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Nc=class{constructor(e={}){let{canvas:t=Bp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=it;let E=0,R=0,w=null,S=-1,b=null,U=new ft,D=new ft,F=null,z=new De(0),H=0,W=t.width,Q=t.height,G=1,O=null,K=null,ie=new ft(0,0,W,Q),fe=new ft(0,0,W,Q),re=!1,B=new _s,k=!1,M=!1,N=new Be,Z=new P,j=new ft,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function se(){return w===null?G:1}let I=n;function ue(C,X){return t.getContext(C,X)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",pe,!1),I===null){let X="webgl2";if(I=ue(X,C),I===null)throw ue(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ge,he,le,Te,de,ke,tt,ct,L,T,Y,ne,ae,ee,Ue,ve,Pe,Ne,xe,Ee,Xe,Oe,we,et;function V(){ge=new rv(I),ge.init(),Oe=new FM(I,ge),he=new Jy(I,ge,e,Oe),le=new UM(I,ge),he.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),Te=new lv(I),de=new MM,ke=new NM(I,ge,le,de,he,Oe,Te),tt=new ev(_),ct=new sv(_),L=new px(I),we=new $y(I,L),T=new ov(I,L,Te,we),Y=new uv(I,T,L,Te),xe=new cv(I,he,ke),ve=new Qy(de),ne=new vM(_,tt,ct,ge,he,we,ve),ae=new zM(_,de),ee=new SM,Ue=new CM(ge),Ne=new Ky(_,tt,ct,le,Y,p,l),Pe=new LM(_,Y,he),et=new VM(I,Te,he,le),Ee=new jy(I,ge,Te),Xe=new av(I,ge,Te),Te.programs=ne.programs,_.capabilities=he,_.extensions=ge,_.properties=de,_.renderLists=ee,_.shadowMap=Pe,_.state=le,_.info=Te}V();let ye=new Vh(_,I);this.xr=ye,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=ge.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ge.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(W,Q,!1))},this.getSize=function(C){return C.set(W,Q)},this.setSize=function(C,X,$=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,Q=X,t.width=Math.floor(C*G),t.height=Math.floor(X*G),$===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(W*G,Q*G).floor()},this.setDrawingBufferSize=function(C,X,$){W=C,Q=X,G=$,t.width=Math.floor(C*$),t.height=Math.floor(X*$),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(ie)},this.setViewport=function(C,X,$,J){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,X,$,J),le.viewport(U.copy(ie).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(fe)},this.setScissor=function(C,X,$,J){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,X,$,J),le.scissor(D.copy(fe).multiplyScalar(G).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(C){le.setScissorTest(re=C)},this.setOpaqueSort=function(C){O=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,$=!0){let J=0;if(C){let q=!1;if(w!==null){let _e=w.texture.format;q=_e===nc||_e===tc||_e===ec}if(q){let _e=w.texture.type,Ae=_e===ai||_e===vs||_e===eo||_e===no||_e===Jl||_e===Ql,Ie=Ne.getClearColor(),Re=Ne.getClearAlpha(),We=Ie.r,Ye=Ie.g,ze=Ie.b;Ae?(g[0]=We,g[1]=Ye,g[2]=ze,g[3]=Re,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=We,x[1]=Ye,x[2]=ze,x[3]=Re,I.clearBufferiv(I.COLOR,0,x))}else J|=I.COLOR_BUFFER_BIT}X&&(J|=I.DEPTH_BUFFER_BIT),$&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ne.dispose(),ee.dispose(),Ue.dispose(),de.dispose(),tt.dispose(),ct.dispose(),Y.dispose(),we.dispose(),et.dispose(),ne.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",pi),ye.removeEventListener("sessionend",rf),Ds.stop()};function be(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=Te.autoReset,X=Pe.enabled,$=Pe.autoUpdate,J=Pe.needsUpdate,q=Pe.type;V(),Te.autoReset=C,Pe.enabled=X,Pe.autoUpdate=$,Pe.needsUpdate=J,Pe.type=q}function pe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function oe(C){let X=C.target;X.removeEventListener("dispose",oe),Le(X)}function Le(C){je(C),de.remove(C)}function je(C){let X=de.get(C).programs;X!==void 0&&(X.forEach(function($){ne.releaseProgram($)}),C.isShaderMaterial&&ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,$,J,q,_e){X===null&&(X=te);let Ae=q.isMesh&&q.matrixWorld.determinant()<0,Ie=o0(C,X,$,J,q);le.setMaterial(J,Ae);let Re=$.index,We=1;if(J.wireframe===!0){if(Re=T.getWireframeAttribute($),Re===void 0)return;We=2}let Ye=$.drawRange,ze=$.attributes.position,rt=Ye.start*We,wt=(Ye.start+Ye.count)*We;_e!==null&&(rt=Math.max(rt,_e.start*We),wt=Math.min(wt,(_e.start+_e.count)*We)),Re!==null?(rt=Math.max(rt,0),wt=Math.min(wt,Re.count)):ze!=null&&(rt=Math.max(rt,0),wt=Math.min(wt,ze.count));let Vt=wt-rt;if(Vt<0||Vt===1/0)return;we.setup(q,J,Ie,$,Re);let Ut,At=Ee;if(Re!==null&&(Ut=L.get(Re),At=Xe,At.setIndex(Ut)),q.isMesh)J.wireframe===!0?(le.setLineWidth(J.wireframeLinewidth*se()),At.setMode(I.LINES)):At.setMode(I.TRIANGLES);else if(q.isLine){let Ve=J.linewidth;Ve===void 0&&(Ve=1),le.setLineWidth(Ve*se()),q.isLineSegments?At.setMode(I.LINES):q.isLineLoop?At.setMode(I.LINE_LOOP):At.setMode(I.LINE_STRIP)}else q.isPoints?At.setMode(I.POINTS):q.isSprite&&At.setMode(I.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))At.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ve=q._multiDrawStarts,Ot=q._multiDrawCounts,dt=q._multiDrawCount,In=Re?L.get(Re).bytesPerElement:1,Mr=de.get(J).currentProgram.getUniforms();for(let Pn=0;Pn<dt;Pn++)Mr.setValue(I,"_gl_DrawID",Pn),At.render(Ve[Pn]/In,Ot[Pn])}else if(q.isInstancedMesh)At.renderInstances(rt,Vt,q.count);else if($.isInstancedBufferGeometry){let Ve=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ot=Math.min($.instanceCount,Ve);At.renderInstances(rt,Vt,Ot)}else At.render(rt,Vt)};function Pt(C,X,$){C.transparent===!0&&C.side===Gt&&C.forceSinglePass===!1?(C.side=Wt,C.needsUpdate=!0,Ga(C,X,$),C.side=Mn,C.needsUpdate=!0,Ga(C,X,$),C.side=Gt):Ga(C,X,$)}this.compile=function(C,X,$=null){$===null&&($=C),f=Ue.get($),f.init(X),v.push(f),$.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),C!==$&&C.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights();let J=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _e=q.material;if(_e)if(Array.isArray(_e))for(let Ae=0;Ae<_e.length;Ae++){let Ie=_e[Ae];Pt(Ie,$,q),J.add(Ie)}else Pt(_e,$,q),J.add(_e)}),f=v.pop(),J},this.compileAsync=function(C,X,$=null){let J=this.compile(C,X,$);return new Promise(q=>{function _e(){if(J.forEach(function(Ae){de.get(Ae).currentProgram.isReady()&&J.delete(Ae)}),J.size===0){q(C);return}setTimeout(_e,10)}ge.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let yt=null;function Ni(C){yt&&yt(C)}function pi(){Ds.stop()}function rf(){Ds.start()}let Ds=new pm;Ds.setAnimationLoop(Ni),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(C){yt=C,ye.setAnimationLoop(C),C===null?Ds.stop():Ds.start()},ye.addEventListener("sessionstart",pi),ye.addEventListener("sessionend",rf),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(X),X=ye.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,X,w),f=Ue.get(C,v.length),f.init(X),v.push(f),N.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),B.setFromProjectionMatrix(N,si,X.reversedDepth),M=this.localClippingEnabled,k=ve.init(this.clippingPlanes,M),m=ee.get(C,y.length),m.init(),y.push(m),ye.enabled===!0&&ye.isPresenting===!0){let _e=_.xr.getDepthSensingMesh();_e!==null&&xu(_e,X,-1/0,_.sortObjects)}xu(C,X,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(O,K),ce=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,ce&&Ne.addToRenderList(m,C),this.info.render.frame++,k===!0&&ve.beginShadows();let $=f.state.shadowsArray;Pe.render($,C,X),k===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,q=m.transmissive;if(f.setupLights(),X.isArrayCamera){let _e=X.cameras;if(q.length>0)for(let Ae=0,Ie=_e.length;Ae<Ie;Ae++){let Re=_e[Ae];af(J,q,C,Re)}ce&&Ne.render(C);for(let Ae=0,Ie=_e.length;Ae<Ie;Ae++){let Re=_e[Ae];of(m,C,Re,Re.viewport)}}else q.length>0&&af(J,q,C,X),ce&&Ne.render(C),of(m,C,X);w!==null&&R===0&&(ke.updateMultisampleRenderTarget(w),ke.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(_,C,X),we.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(f=v[v.length-1],k===!0&&ve.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function xu(C,X,$,J){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||B.intersectsSprite(C)){J&&j.setFromMatrixPosition(C.matrixWorld).applyMatrix4(N);let Ae=Y.update(C),Ie=C.material;Ie.visible&&m.push(C,Ae,Ie,$,j.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||B.intersectsObject(C))){let Ae=Y.update(C),Ie=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),j.copy(C.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),j.copy(Ae.boundingSphere.center)),j.applyMatrix4(C.matrixWorld).applyMatrix4(N)),Array.isArray(Ie)){let Re=Ae.groups;for(let We=0,Ye=Re.length;We<Ye;We++){let ze=Re[We],rt=Ie[ze.materialIndex];rt&&rt.visible&&m.push(C,Ae,rt,$,j.z,ze)}}else Ie.visible&&m.push(C,Ae,Ie,$,j.z,null)}}let _e=C.children;for(let Ae=0,Ie=_e.length;Ae<Ie;Ae++)xu(_e[Ae],X,$,J)}function of(C,X,$,J){let q=C.opaque,_e=C.transmissive,Ae=C.transparent;f.setupLightsView($),k===!0&&ve.setGlobalState(_.clippingPlanes,$),J&&le.viewport(U.copy(J)),q.length>0&&Va(q,X,$),_e.length>0&&Va(_e,X,$),Ae.length>0&&Va(Ae,X,$),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function af(C,X,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new Gn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?to:ai,minFilter:yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let _e=f.state.transmissionRenderTarget[J.id],Ae=J.viewport||U;_e.setSize(Ae.z*_.transmissionResolutionScale,Ae.w*_.transmissionResolutionScale);let Ie=_.getRenderTarget(),Re=_.getActiveCubeFace(),We=_.getActiveMipmapLevel();_.setRenderTarget(_e),_.getClearColor(z),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),ce&&Ne.render($);let Ye=_.toneMapping;_.toneMapping=Qi;let ze=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),k===!0&&ve.setGlobalState(_.clippingPlanes,J),Va(C,$,J),ke.updateMultisampleRenderTarget(_e),ke.updateRenderTargetMipmap(_e),ge.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let wt=0,Vt=X.length;wt<Vt;wt++){let Ut=X[wt],At=Ut.object,Ve=Ut.geometry,Ot=Ut.material,dt=Ut.group;if(Ot.side===Gt&&At.layers.test(J.layers)){let In=Ot.side;Ot.side=Wt,Ot.needsUpdate=!0,lf(At,$,J,Ve,Ot,dt),Ot.side=In,Ot.needsUpdate=!0,rt=!0}}rt===!0&&(ke.updateMultisampleRenderTarget(_e),ke.updateRenderTargetMipmap(_e))}_.setRenderTarget(Ie,Re,We),_.setClearColor(z,H),ze!==void 0&&(J.viewport=ze),_.toneMapping=Ye}function Va(C,X,$){let J=X.isScene===!0?X.overrideMaterial:null;for(let q=0,_e=C.length;q<_e;q++){let Ae=C[q],Ie=Ae.object,Re=Ae.geometry,We=Ae.group,Ye=Ae.material;Ye.allowOverride===!0&&J!==null&&(Ye=J),Ie.layers.test($.layers)&&lf(Ie,X,$,Re,Ye,We)}}function lf(C,X,$,J,q,_e){C.onBeforeRender(_,X,$,J,q,_e),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(_,X,$,J,C,_e),q.transparent===!0&&q.side===Gt&&q.forceSinglePass===!1?(q.side=Wt,q.needsUpdate=!0,_.renderBufferDirect($,X,J,q,C,_e),q.side=Mn,q.needsUpdate=!0,_.renderBufferDirect($,X,J,q,C,_e),q.side=Gt):_.renderBufferDirect($,X,J,q,C,_e),C.onAfterRender(_,X,$,J,q,_e)}function Ga(C,X,$){X.isScene!==!0&&(X=te);let J=de.get(C),q=f.state.lights,_e=f.state.shadowsArray,Ae=q.state.version,Ie=ne.getParameters(C,q.state,_e,X,$),Re=ne.getProgramCacheKey(Ie),We=J.programs;J.environment=C.isMeshStandardMaterial?X.environment:null,J.fog=X.fog,J.envMap=(C.isMeshStandardMaterial?ct:tt).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,We===void 0&&(C.addEventListener("dispose",oe),We=new Map,J.programs=We);let Ye=We.get(Re);if(Ye!==void 0){if(J.currentProgram===Ye&&J.lightsStateVersion===Ae)return uf(C,Ie),Ye}else Ie.uniforms=ne.getUniforms(C),C.onBeforeCompile(Ie,_),Ye=ne.acquireProgram(Ie,Re),We.set(Re,Ye),J.uniforms=Ie.uniforms;let ze=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=ve.uniform),uf(C,Ie),J.needsLights=l0(C),J.lightsStateVersion=Ae,J.needsLights&&(ze.ambientLightColor.value=q.state.ambient,ze.lightProbe.value=q.state.probe,ze.directionalLights.value=q.state.directional,ze.directionalLightShadows.value=q.state.directionalShadow,ze.spotLights.value=q.state.spot,ze.spotLightShadows.value=q.state.spotShadow,ze.rectAreaLights.value=q.state.rectArea,ze.ltc_1.value=q.state.rectAreaLTC1,ze.ltc_2.value=q.state.rectAreaLTC2,ze.pointLights.value=q.state.point,ze.pointLightShadows.value=q.state.pointShadow,ze.hemisphereLights.value=q.state.hemi,ze.directionalShadowMap.value=q.state.directionalShadowMap,ze.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ze.spotShadowMap.value=q.state.spotShadowMap,ze.spotLightMatrix.value=q.state.spotLightMatrix,ze.spotLightMap.value=q.state.spotLightMap,ze.pointShadowMap.value=q.state.pointShadowMap,ze.pointShadowMatrix.value=q.state.pointShadowMatrix),J.currentProgram=Ye,J.uniformsList=null,Ye}function cf(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=lo.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function uf(C,X){let $=de.get(C);$.outputColorSpace=X.outputColorSpace,$.batching=X.batching,$.batchingColor=X.batchingColor,$.instancing=X.instancing,$.instancingColor=X.instancingColor,$.instancingMorph=X.instancingMorph,$.skinning=X.skinning,$.morphTargets=X.morphTargets,$.morphNormals=X.morphNormals,$.morphColors=X.morphColors,$.morphTargetsCount=X.morphTargetsCount,$.numClippingPlanes=X.numClippingPlanes,$.numIntersection=X.numClipIntersection,$.vertexAlphas=X.vertexAlphas,$.vertexTangents=X.vertexTangents,$.toneMapping=X.toneMapping}function o0(C,X,$,J,q){X.isScene!==!0&&(X=te),ke.resetTextureUnits();let _e=X.fog,Ae=J.isMeshStandardMaterial?X.environment:null,Ie=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:nn,Re=(J.isMeshStandardMaterial?ct:tt).get(J.envMap||Ae),We=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ye=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ze=!!$.morphAttributes.position,rt=!!$.morphAttributes.normal,wt=!!$.morphAttributes.color,Vt=Qi;J.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Vt=_.toneMapping);let Ut=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,At=Ut!==void 0?Ut.length:0,Ve=de.get(J),Ot=f.state.lights;if(k===!0&&(M===!0||C!==b)){let gn=C===b&&J.id===S;ve.setState(J,C,gn)}let dt=!1;J.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Ot.state.version||Ve.outputColorSpace!==Ie||q.isBatchedMesh&&Ve.batching===!1||!q.isBatchedMesh&&Ve.batching===!0||q.isBatchedMesh&&Ve.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ve.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ve.instancing===!1||!q.isInstancedMesh&&Ve.instancing===!0||q.isSkinnedMesh&&Ve.skinning===!1||!q.isSkinnedMesh&&Ve.skinning===!0||q.isInstancedMesh&&Ve.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ve.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ve.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ve.instancingMorph===!1&&q.morphTexture!==null||Ve.envMap!==Re||J.fog===!0&&Ve.fog!==_e||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ve.numPlanes||Ve.numIntersection!==ve.numIntersection)||Ve.vertexAlphas!==We||Ve.vertexTangents!==Ye||Ve.morphTargets!==ze||Ve.morphNormals!==rt||Ve.morphColors!==wt||Ve.toneMapping!==Vt||Ve.morphTargetsCount!==At)&&(dt=!0):(dt=!0,Ve.__version=J.version);let In=Ve.currentProgram;dt===!0&&(In=Ga(J,X,q));let Mr=!1,Pn=!1,Co=!1,Bt=In.getUniforms(),Bn=Ve.uniforms;if(le.useProgram(In.program)&&(Mr=!0,Pn=!0,Co=!0),J.id!==S&&(S=J.id,Pn=!0),Mr||b!==C){le.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Bt.setValue(I,"projectionMatrix",C.projectionMatrix),Bt.setValue(I,"viewMatrix",C.matrixWorldInverse);let vn=Bt.map.cameraPosition;vn!==void 0&&vn.setValue(I,Z.setFromMatrixPosition(C.matrixWorld)),he.logarithmicDepthBuffer&&Bt.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Bt.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Pn=!0,Co=!0)}if(q.isSkinnedMesh){Bt.setOptional(I,q,"bindMatrix"),Bt.setOptional(I,q,"bindMatrixInverse");let gn=q.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Bt.setValue(I,"boneTexture",gn.boneTexture,ke))}q.isBatchedMesh&&(Bt.setOptional(I,q,"batchingTexture"),Bt.setValue(I,"batchingTexture",q._matricesTexture,ke),Bt.setOptional(I,q,"batchingIdTexture"),Bt.setValue(I,"batchingIdTexture",q._indirectTexture,ke),Bt.setOptional(I,q,"batchingColorTexture"),q._colorsTexture!==null&&Bt.setValue(I,"batchingColorTexture",q._colorsTexture,ke));let kn=$.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&xe.update(q,$,In),(Pn||Ve.receiveShadow!==q.receiveShadow)&&(Ve.receiveShadow=q.receiveShadow,Bt.setValue(I,"receiveShadow",q.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Bn.envMap.value=Re,Bn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&X.environment!==null&&(Bn.envMapIntensity.value=X.environmentIntensity),Pn&&(Bt.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ve.needsLights&&a0(Bn,Co),_e&&J.fog===!0&&ae.refreshFogUniforms(Bn,_e),ae.refreshMaterialUniforms(Bn,J,G,Q,f.state.transmissionRenderTarget[C.id]),lo.upload(I,cf(Ve),Bn,ke)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(lo.upload(I,cf(Ve),Bn,ke),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Bt.setValue(I,"center",q.center),Bt.setValue(I,"modelViewMatrix",q.modelViewMatrix),Bt.setValue(I,"normalMatrix",q.normalMatrix),Bt.setValue(I,"modelMatrix",q.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let gn=J.uniformsGroups;for(let vn=0,_u=gn.length;vn<_u;vn++){let Us=gn[vn];et.update(Us,In),et.bind(Us,In)}}return In}function a0(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function l0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,X,$){let J=de.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),de.get(C.texture).__webglTexture=X,de.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:$,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let $=de.get(C);$.__webglFramebuffer=X,$.__useDefaultFramebuffer=X===void 0};let c0=I.createFramebuffer();this.setRenderTarget=function(C,X=0,$=0){w=C,E=X,R=$;let J=!0,q=null,_e=!1,Ae=!1;if(C){let Re=de.get(C);if(Re.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(Re.__webglFramebuffer===void 0)ke.setupRenderTarget(C);else if(Re.__hasExternalTextures)ke.rebindTextures(C,de.get(C.texture).__webglTexture,de.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ze=C.depthTexture;if(Re.__boundDepthTexture!==ze){if(ze!==null&&de.has(ze)&&(C.width!==ze.image.width||C.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(C)}}let We=C.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ae=!0);let Ye=de.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[X])?q=Ye[X][$]:q=Ye[X],_e=!0):C.samples>0&&ke.useMultisampledRTT(C)===!1?q=de.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?q=Ye[$]:q=Ye,U.copy(C.viewport),D.copy(C.scissor),F=C.scissorTest}else U.copy(ie).multiplyScalar(G).floor(),D.copy(fe).multiplyScalar(G).floor(),F=re;if($!==0&&(q=c0),le.bindFramebuffer(I.FRAMEBUFFER,q)&&J&&le.drawBuffers(C,q),le.viewport(U),le.scissor(D),le.setScissorTest(F),_e){let Re=de.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+X,Re.__webglTexture,$)}else if(Ae){let Re=X;for(let We=0;We<C.textures.length;We++){let Ye=de.get(C.textures[We]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+We,Ye.__webglTexture,$,Re)}}else if(C!==null&&$!==0){let Re=de.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Re.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(C,X,$,J,q,_e,Ae,Ie=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=de.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ae!==void 0&&(Re=Re[Ae]),Re){le.bindFramebuffer(I.FRAMEBUFFER,Re);try{let We=C.textures[Ie],Ye=We.format,ze=We.type;if(!he.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-J&&$>=0&&$<=C.height-q&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ie),I.readPixels(X,$,J,q,Oe.convert(Ye),Oe.convert(ze),_e))}finally{let We=w!==null?de.get(w).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(C,X,$,J,q,_e,Ae,Ie=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=de.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ae!==void 0&&(Re=Re[Ae]),Re)if(X>=0&&X<=C.width-J&&$>=0&&$<=C.height-q){le.bindFramebuffer(I.FRAMEBUFFER,Re);let We=C.textures[Ie],Ye=We.format,ze=We.type;if(!he.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,rt),I.bufferData(I.PIXEL_PACK_BUFFER,_e.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ie),I.readPixels(X,$,J,q,Oe.convert(Ye),Oe.convert(ze),0);let wt=w!==null?de.get(w).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,wt);let Vt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await kp(I,Vt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,rt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,_e),I.deleteBuffer(rt),I.deleteSync(Vt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,$=0){let J=Math.pow(2,-$),q=Math.floor(C.image.width*J),_e=Math.floor(C.image.height*J),Ae=X!==null?X.x:0,Ie=X!==null?X.y:0;ke.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,Ae,Ie,q,_e),le.unbindTexture()};let u0=I.createFramebuffer(),h0=I.createFramebuffer();this.copyTextureToTexture=function(C,X,$=null,J=null,q=0,_e=null){_e===null&&(q!==0?(qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=q,q=0):_e=0);let Ae,Ie,Re,We,Ye,ze,rt,wt,Vt,Ut=C.isCompressedTexture?C.mipmaps[_e]:C.image;if($!==null)Ae=$.max.x-$.min.x,Ie=$.max.y-$.min.y,Re=$.isBox3?$.max.z-$.min.z:1,We=$.min.x,Ye=$.min.y,ze=$.isBox3?$.min.z:0;else{let kn=Math.pow(2,-q);Ae=Math.floor(Ut.width*kn),Ie=Math.floor(Ut.height*kn),C.isDataArrayTexture?Re=Ut.depth:C.isData3DTexture?Re=Math.floor(Ut.depth*kn):Re=1,We=0,Ye=0,ze=0}J!==null?(rt=J.x,wt=J.y,Vt=J.z):(rt=0,wt=0,Vt=0);let At=Oe.convert(X.format),Ve=Oe.convert(X.type),Ot;X.isData3DTexture?(ke.setTexture3D(X,0),Ot=I.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ke.setTexture2DArray(X,0),Ot=I.TEXTURE_2D_ARRAY):(ke.setTexture2D(X,0),Ot=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,X.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,X.unpackAlignment);let dt=I.getParameter(I.UNPACK_ROW_LENGTH),In=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Mr=I.getParameter(I.UNPACK_SKIP_PIXELS),Pn=I.getParameter(I.UNPACK_SKIP_ROWS),Co=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ut.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ut.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,We),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ye),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ze);let Bt=C.isDataArrayTexture||C.isData3DTexture,Bn=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let kn=de.get(C),gn=de.get(X),vn=de.get(kn.__renderTarget),_u=de.get(gn.__renderTarget);le.bindFramebuffer(I.READ_FRAMEBUFFER,vn.__webglFramebuffer),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,_u.__webglFramebuffer);for(let Us=0;Us<Re;Us++)Bt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,de.get(C).__webglTexture,q,ze+Us),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,de.get(X).__webglTexture,_e,Vt+Us)),I.blitFramebuffer(We,Ye,Ae,Ie,rt,wt,Ae,Ie,I.DEPTH_BUFFER_BIT,I.NEAREST);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||de.has(C)){let kn=de.get(C),gn=de.get(X);le.bindFramebuffer(I.READ_FRAMEBUFFER,u0),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,h0);for(let vn=0;vn<Re;vn++)Bt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,kn.__webglTexture,q,ze+vn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,kn.__webglTexture,q),Bn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,gn.__webglTexture,_e,Vt+vn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,gn.__webglTexture,_e),q!==0?I.blitFramebuffer(We,Ye,Ae,Ie,rt,wt,Ae,Ie,I.COLOR_BUFFER_BIT,I.NEAREST):Bn?I.copyTexSubImage3D(Ot,_e,rt,wt,Vt+vn,We,Ye,Ae,Ie):I.copyTexSubImage2D(Ot,_e,rt,wt,We,Ye,Ae,Ie);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Bn?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Ot,_e,rt,wt,Vt,Ae,Ie,Re,At,Ve,Ut.data):X.isCompressedArrayTexture?I.compressedTexSubImage3D(Ot,_e,rt,wt,Vt,Ae,Ie,Re,At,Ut.data):I.texSubImage3D(Ot,_e,rt,wt,Vt,Ae,Ie,Re,At,Ve,Ut):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,_e,rt,wt,Ae,Ie,At,Ve,Ut.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,_e,rt,wt,Ut.width,Ut.height,At,Ut.data):I.texSubImage2D(I.TEXTURE_2D,_e,rt,wt,Ae,Ie,At,Ve,Ut);I.pixelStorei(I.UNPACK_ROW_LENGTH,dt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,In),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Mr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Pn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Co),_e===0&&X.generateMipmaps&&I.generateMipmap(Ot),le.unbindTexture()},this.initRenderTarget=function(C){de.get(C).__webglFramebuffer===void 0&&ke.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ke.setTextureCube(C,0):C.isData3DTexture?ke.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ke.setTexture2DArray(C,0):ke.setTexture2D(C,0),le.unbindTexture()},this.resetState=function(){E=0,R=0,w=null,le.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function GM(i,e){let t=[],n=[],s=[],r=new P,o=new Be,a=new De;i.group.updateMatrixWorld(!0);let l=i.group.matrixWorld.clone().invert();for(let h of i.group.children)h.name==="Cabine"||h.name==="Steer"||h.traverse(d=>{if(!d.isMesh||!d.geometry.index)return;let p=d.geometry,g=p.attributes.position,x=p.index.array;o.multiplyMatrices(l,d.matrixWorld),a.copy(d.material.color).multiplyScalar(1.3),d.material.emissive&&a.add(d.material.emissive);let m=new Uint32Array(g.count),f=new Map;for(let y=0;y<g.count;y++){r.fromBufferAttribute(g,y).applyMatrix4(o);let v=Math.round(r.x*10)*65536+Math.round(r.y*10)*256+Math.round(r.z*10),_=f.get(v);_===void 0&&(_=t.length/3,f.set(v,_),t.push(r.x,r.y,r.z),n.push(a.r,a.g,a.b)),m[y]=_}for(let y=0;y<x.length;y+=3){let v=m[x[y]],_=m[x[y+1]],A=m[x[y+2]];v!==_&&v!==A&&_!==A&&s.push(v,_,A)}});let c=new gt;c.setAttribute("position",new nt(t,3)),c.setAttribute("color",new nt(n,3)),c.setIndex(s),c.computeVertexNormals();let u=new Fe(c,e);return u.name="Distante "+i.title,u.visible=!1,u}function ym(i,e){let t=new Yn({vertexColors:!0});for(let n of i)n.proxy=GM(n,t),e.add(n.proxy),n.parts=n.group.children.filter(s=>s.visible&&s.name!=="Steer");return(n,s=!1,r=!1)=>{for(let o of i){let a=!r&&o.group.visible&&(s||o!==n&&o.p.distanceToSquared(n.p)>(o.distant?12:16)**2);if(a!==o.distant){for(let l of o.parts)l.visible=!a;o.distant=a}o.proxy.visible=a,a&&(o.proxy.position.copy(o.p),o.proxy.quaternion.copy(o.group.quaternion))}}}var Oc=240,xa=[[0,20,1],[-44,-132,1],[56,136,-1],[-112,68,-1],[120,-76,1],[16,-92,1]],ga=new P;function ar(i){let e=i.p.length();if(e<Oc-65)return Oc-e;ga.copy(i.p).applyQuaternion(i.group.quaternion.clone().invert());let t=Math.abs(ga.x)+(i.k===4?1.29:i.k===3?1.275:i.k===2?1.36:i.k?1.66:1.2),n=Math.abs(ga.z)+(i.k===4?2.43:i.k?2.63:2.08),s=Math.max(ga.y+(i.k===2?2.26:i.k?1.36:1.29),-ga.y+(i.k===4?.98:i.k===3?1.04:i.k===2?1.14:i.k?1.57:.94));return Oc-Math.sqrt(t*t+s*s+n*n)}function vm(i){let e={time:{value:0},danger:{value:0}},t=new kt({transparent:!0,side:Gt,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 p;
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
 }`});t.forceSinglePass=!0;let n=new Fe(new qn(Oc,96,28,0,Math.PI*2,0,Math.PI*.52),t);return n.name="Arena dome",n.renderOrder=-2,i.add(n),(s,r)=>{e.time.value=s,e.danger.value=r.dead>0?1:1-Ge.smoothstep(ar(r),9,49)}}function Mm(i){let e=i.clone();return e.userData.modelIndex=0,e.traverse(t=>{t.isMesh&&(t.material=t.material.clone(),t.material.name==="Cobalt"&&t.material.color.setHex(16734986))}),e}var Wh=[[0,-12],[-14,46],[29,22],[-28,12],[21,-5],[-27,35]];function Xh(i,e){let[t,n]=Wh[e];i.reset(t,n,Math.atan2(-t,16-n),.5),i.dead=0,i.group.visible=!0,i.boost=100,i.ai={slot:e,route:e%5,stuck:0,reverse:0},i.before=new P,i.nextImpact=0}function qh(i,e){let t=-1,n=i.ai.slot;for(let r=0;r<Wh.length;r++){let[o,a]=Wh[r],l=1e6;for(let c of e)c!==i&&c.group.visible&&(l=Math.min(l,(c.p.x-o)**2+(c.p.z-a)**2));l>t&&(t=l,n=r)}let s=i.ai.slot;Xh(i,n),i.ai.slot=s}var lr=new P;function Bc(i,e,t=-2,n=null,s=null){let r=-1/0,o=null;for(let a of e.players){if(i===a||!a.group.visible||a.dead>0)continue;lr.subVectors(a.p,i.p);let l=lr.length(),c=lr.dot(i.dir)/Math.max(.001,l);if(c<t||n&&(l<3||l>135))continue;let u=c*80-Math.min(l,200)*.35+(a===e.holder?58:0)+(s===a?125:0);u>r&&(!n||n(i,a))&&(r=u,o=a)}return o}var Hh=[[50,30],[48,-40],[-39,-48],[-52,27],[0,62]],Jt=new P;function bm(i,e,t,n){let s=i.ai,r=e.holder;if(!r)Jt.subVectors(e.spot,i.p);else if(r===i){let[l,c]=Hh[s.route];Jt.set(l-i.p.x,0,c-i.p.z),Jt.lengthSq()<196&&(s.route=(s.route+1)%Hh.length)}else{Jt.subVectors(r.p,i.p);let l=Jt.length();Jt.addScaledVector(r.vel,Math.min(l/42,.18+s.slot*.13));let c=(s.slot-3)*Math.min(3,Math.max(0,l-10)*.13);Jt.x+=r.dir.z*c,Jt.z-=r.dir.x*c}for(let[l,,c,u]of t){let h=l-i.p.x,d=c-i.p.z,p=h*h+d*d;if(p>256||p>Jt.lengthSq()||h*i.dir.x+d*i.dir.z<0)continue;let g=h*i.dir.z-d*i.dir.x;if(Math.abs(g)>u/2+2)continue;let x=g>0?1.25:-1.25;Jt.normalize(),Jt.x-=i.dir.z*x,Jt.z+=i.dir.x*x;break}ar(i)<40&&Jt.copy(i.p).multiplyScalar(-1);let o=Math.atan2(i.dir.x*Jt.z-i.dir.z*Jt.x,i.dir.x*Jt.x+i.dir.z*Jt.z);s.stuck=Math.abs(i.speed)<1.6?s.stuck+n:0,s.stuck>1.45&&(s.route=(s.route+1)%Hh.length,s.reverse=1.05,s.stuck=0),s.reverse-=n;let a=s.reverse>0;i.input(a?-1:i.speed>Math.max(8,24-Math.abs(o)*9)?.03:.83,Ge.clamp(o*1.7,-1,1)*(a?-1:1),!1,!a&&Math.abs(o)<.12&&Jt.lengthSq()>1764&&i.speed<20)}function Sm(i,e,t,n,s){for(let r=0;r<i.length;r++){let o=i[r];for(let a=r+1;a<i.length;a++){let l=i[a];if(o.dead>0||l.dead>0||o.nextImpact>e||l.nextImpact>e||o.p.distanceToSquared(l.p)>29.16)continue;let c=Math.max(o.before.distanceTo(o.vel),l.before.distanceTo(l.vel));if(c<2.2)continue;o.nextImpact=l.nextImpact=e+.65,lr.subVectors(l.p,o.p).normalize();let u=Math.min(72,c*(l.dir.dot(lr)<-.5?3.2:1.9)*l.mass/1650),h=Math.min(72,c*(o.dir.dot(lr)>.5?3.2:1.9)*o.mass/1650);n(lr.lerpVectors(o.p,l.p,.5),!1),s(.68),t(o,u,!1,"impact",l),t(l,h,!1,"impact",o)}}}function Tm(i){let e=new Float32Array(16641),t=i.geometry.attributes.position;for(let n=0;n<t.count;n++)e[Math.round(t.getX(n)/4)+64+129*(64+Math.round(t.getZ(n)/4))]=t.getY(n);return function(s,r){let o=Ge.clamp(s/4+64,0,127.999),a=Ge.clamp(r/4+64,0,127.999),l=Math.floor(o)+Math.floor(a)*129,c=o%1,u=a%1;return c+u<=1?e[l]*(1-c-u)+c*e[l+1]+u*e[l+129]:e[l+130]*(c+u-1)+(1-c)*e[l+129]+(1-u)*e[l+1]}}function wm(i,e){let t=[];for(let n=0;n<36;n++){let s=2*Math.PI*(n+.5)/36,r=226*Math.sin(s),o=226*Math.cos(s),a=Math.PI+s,l=Math.cos(a),c=-Math.sin(a),u=1/0;for(let d=-6;d<=6;d++)u=Math.min(u,e(r+l*d,o+c*d));let h=u+2.03;t.push([r,h,o,a]),i.push([r,h,o,12.4,3.32,.24,a]);for(let d of[-4.4,4.4])i.push([r+d*l,h-1.7,o+d*c,.23,6.6,.23,a])}return t}function bs(i){let e=i.map(([s,r,o,a,l,c,u=0])=>{let h=new P(s,r,o),d=new P(a,l,c),p=new sn().setFromCenterAndSize(new P,d),g=new Be().makeRotationY(u).setPosition(h).invert();return{center:h,box:p,inverse:g,radius:d.length()*.5}}),t=new Sn,n=new P;return(s,r)=>{for(let o of e)if(!(s.origin.distanceToSquared(o.center)>(r+o.radius)**2)&&(t.copy(s).applyMatrix4(o.inverse),t.intersectBox(o.box,n)&&t.origin.distanceToSquared(n)<=r*r))return!0;return!1}}var kc=()=>new P,HM=Ge.clamp;function _a(i,e,t){let n=t*t-e.lengthSq(),s=i.dot(e);return n<=0?0:(s+Math.sqrt(s*s+n*i.lengthSq()))/n}function Am(i,e,t){let n=bs(i),s=new Sn,r=kc(),o=kc(),a=kc(),l=null,c=0,u=0,h=!1;function d(g){l=null,c=u=0,h=!1,g&&t(g)}let p={reset:d,request(){h=!0},get target(){return l},point:kc(),angle:0,aligned:!1,distance:0,update(g,x,m,f,y){if(!l&&!h)return x;let v=D=>(d(D),x);if(!g.group.visible||g.dead>0)return v();if(l&&h)return v("DIRE\xC7\xC3O MANUAL");if(Math.abs(x)>.24||f||m<-.15||g.dodgeRequest||g.dodgeTicks)return v(l?"DIRE\xC7\xC3O MANUAL":"CENTRALIZE A DIRE\xC7\xC3O");if(g.speed<(l?1:2.5))return v("ACELERE PARA SEGUIR");let _=g.enemy;if(!_||!_.group.visible||_.dead>0||l&&l!==_)return v("SEM RIVAL");r.subVectors(_.p,g.p);let A=r.length(),E=g.dir.dot(r)/A;if(!l&&(A<6||A>135||E<.5))return v("MIRE \xC0 FRENTE \u2022 AT\xC9 135 M");if(A>165||E<=0||A<4.5)return v("ALVO PERDIDO");if(!e(g,_))return v("ALVO ENCOBERTO");a.set(g.dir.x,0,g.dir.z).normalize();let R=5+Math.max(0,g.speed)*.79;if(o.copy(g.p).addScaledVector(a,R).length()>234)return v("MANUAL \u2022 DOMO");s.direction.copy(a);let w=g.k===1?1.6:1.1;for(let D of[-w,0,w])if(s.origin.copy(g.p),s.origin.x+=D*a.z,s.origin.z-=D*a.x,n(s,R))return v("MANUAL \u2022 OBST\xC1CULO");l||t("PERSEGUI\xC7\xC3O ATIVA"),l=_,h=!1,c+=y,p.distance=A;let S=_a(r,_.vel,108+g.speed);p.point.copy(_.p).addScaledVector(_.vel,Math.min(1.2,S)),o.subVectors(p.point,g.p),p.aligned=E>.925&&S<1.2,p.angle=Math.atan2(a.x*o.z-a.z*o.x,a.dot(o));let b=.88*Math.min(1,c/.32),U=HM(p.angle*2.25,-b,b);return u=Ge.damp(u,U,12,y),u}};return p}function Em(i){let e=new at;i.add(e);function t(r,o=1){let a=document.createElement("canvas");a.width=a.height=256;let l=a.getContext("2d");for(let[h,d]of[[16,"#051625"],[8,"#fff"]])l.strokeStyle=d,l.lineWidth=h*o,l.beginPath(),r(l),l.stroke();let c=new Rt(a),u=new Xi(new _i({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}));return e.add(u),u}let n=t(r=>{for(let o of[-1,1])for(let a of[-1,1])r.moveTo(128+o*58,128+a*97),r.lineTo(128+o*110,128+a*97),r.lineTo(128+o*110,128+a*53)}),s=t(r=>{r.moveTo(128,22),r.lineTo(234,128),r.lineTo(128,234),r.lineTo(22,128),r.closePath()},3.5);return(r,o)=>{if(e.visible=!!(o&&r.target),!e.visible)return;let a=Math.max(5.8,r.distance*.133);n.position.copy(r.target.p),n.position.y+=.43,n.scale.set(a,a*.79,1),s.scale.setScalar(a*.28),s.position.copy(r.point),s.position.y+=.36,s.material.depthTest=!1,s.renderOrder=18,n.material.color.set(r.aligned?5898204:16760359),s.material.color.copy(n.material.color)}}function Rm(){let i=new P,e=!1,t;return{target:null,point:new P,distance:0,aligned:!0,aiming:!1,reset(){this.target=null,this.aiming=e=!1,t=void 0},read(n,s,r){if(n<.1){this.target=null,this.aiming=e=!1;return}n>=.18&&(this.aiming=!0),this.aiming&&(this.track(s,r),n>=.8&&!e&&(e=!0,t=this.target))},track(n,s){this.target=null;let r=n.enemy;if(!n.ammo||n.kind==="Mine"||!r?.group.visible||r.dead>0||n.dead>0)return;let o=i.subVectors(r.p,n.p).length();if(o<3||o>135||i.dot(n.dir)<o*(n.kind==="Missile"?.45:.925)||!s(n,r))return;this.target=r,this.distance=o;let a=(n.kind==="Missile"?54:139)+Math.max(0,n.speed);this.point.copy(r.p).addScaledVector(r.vel,Math.min(o/a,_a(i,r.vel,a)))},consume(){let n=t;return t=void 0,n}}}function Cm(i){let e=new Map,t=new Map,n=i.clone();return Im(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Im(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Im(i.children[n],e.children[n],t)}var Yh=new Map;function uo(i){if(Yh.has(i))return Yh.get(i);let e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(n.length),r=37491,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296-.5,a=d=>Math.sin(Math.PI*d);for(let d=0;d<e;d++){let p=o();for(let g=0;g<e;g++){let x=d*e+g,m=o(),f=0,y=.83;if(i==="weave"){let v=((g>>4)+(d>>4))%4<2,_=v?g:d,A=v?d:g,E=a((_%16+.5)/16),R=a(_/2),w=E*a((A%16+.5)/16);f=.85*E+.09*R,y=.39+.29*E+.19*w+.08*R+(v?.14:0)+.06*m}else if(i==="tread"){let v=(g+d)%64-32,_=(g-d+288)%64-32;f=Math.max(0,1-Math.hypot(v/23,_/7))*3+.12*m,y=.54+.13*f+.24*m}else if(i==="hide")f=.21*m+.12*Math.sin((g+3*a(d/8))*Math.PI/4)*a(d/4),y=.75+.35*m+.3*f;else if(i==="skin"){let v=Math.min(g,d),_=g===6&&d%32===6||d===6&&g%32===6;f=v===0?-1.15:_?-.6:.045*m,y=v===0?.51:_?.29:.91+.065*m+.028*p}else f=.13*p+.06*m,y=.81+.23*p+.15*m+.045*a(d/32);t[x]=f,n.fill(Math.round(255*Ge.clamp(y,0,1)),4*x,4*x+3),n[4*x+3]=255}}let l=(d,p)=>t[(p&255)*e+(d&255)],c=new P;for(let d=0;d<e;d++)for(let p=0;p<e;p++){c.set(l(p-1,d)-l(p+1,d),l(p,d-1)-l(p,d+1),1).normalize();let g=(d*e+p)*4;s.set([128+126*c.x,128+126*c.y,128+126*c.z,255],g)}function u(d){let p=new Hn(d,e,e);return p.wrapS=p.wrapT=hn,p.anisotropy=4,p.generateMipmaps=!0,p.minFilter=yn,p.magFilter=St,p.needsUpdate=!0,p}let h={map:u(n),normalMap:u(s)};return Yh.set(i,h),h}var Pm=new P(0,0,1),cr=Math.PI/180,Lm=new P(0,0,-1),Dm=new P,Um=new P,Nm=new vt;function Fm(i,e,t=e){return Dm.copy(Lm).applyQuaternion(e),Um.copy(Lm).applyQuaternion(t),Nm.setFromUnitVectors(Dm,Um),i.copy(e).premultiply(Nm)}function Om(i,e,t){let n=Cm(i),s=n.getObjectByName("Jacket"),r=s.position.clone();s.removeFromParent(),s.position.set(0,0,0),t.add(s),e.add(n);for(let d of[n,s])d.traverse(p=>{if(!p.isMesh)return;p.frustumCulled=!1,p.receiveShadow=p.castShadow=!0;let g=p.material;if(g.normalMap)return;let x={FlightHide:"hide",GripRubber:"hide",Webbing:"weave",Nomex:"weave",Knuckle:"brushed",Latch:"brushed"}[g.name];if(x){if(Object.assign(g,uo(x)),x==="weave"){let m=g.name==="Nomex"?6:2;for(let f of["map","normalMap"])g[f]=g[f].clone(),g[f].repeat.set(m,m*.36)}g.normalScale.setScalar(x==="weave"?.48:x==="hide"?.68:.27),g.roughnessMap=g.map,g.envMapIntensity=.74}});let o=Array.from({length:4},(d,p)=>[0,1,2].map(g=>n.getObjectByName("Digit"+p+"_"+g))),a=[0,1,2].map(d=>n.getObjectByName("Thumb"+d)),l=[0,0,0,0,0],c=new P,u=new P,h=n.getObjectByName("Gauntlet").children.find(d=>d.material.name==="Rescue");return h.material=h.material.clone(),function(p,g,x,m,f,y,v,_){e.scale.x=p;let A=1-Math.exp(-_*27);for(let R=0;R<4;R++){let w=R===0?f?y?.88+.12*g:.78+.22*g:.035+.965*g:f?1:.18+R*.055+(.82-R*.055)*x;l[R]+=(w-l[R])*A;let S=o[R],b=l[R];S[0].rotation.set((1.4-R)*.045*(1-b),0,cr*b*(R===0?31:39)),S[1].rotation.z=cr*b*(R===0?44:48),S[2].rotation.z=cr*b*(R===3?40:44)}l[4]+=((f?y?.55+.25*m:.88+.12*m:m*.66+x*.34)-l[4])*A,a[0].rotation.z=cr*(-38+38*l[4]),a[0].rotation.x=cr*(f?-16:-42)*(1-l[4]),a[1].rotation.x=cr*(-9+8*l[4]),a[2].rotation.z=cr*(-17+14*l[4]),h.material.emissive.setHex(f?21560:v?7421960:0),t.position.copy(r),t.position.x*=p,t.position.applyQuaternion(e.quaternion).add(e.position),u.set(p*.302,-.405,-.064),c.subVectors(u,t.position);let E=c.length();E<.015&&c.copy(Pm),t.quaternion.setFromUnitVectors(Pm,c.normalize()),t.scale.set(p,1,Math.max(.2,Math.min(2.7,E/.268)))}}var WM=new P(0,1,0),Bm=new P(-1.45,2,6.55),Zh=new P(0,.04,0);function km(){let i=Bm.clone(),e=new P,t=new P,n=0,s=null,r=0,o=!1;function a(){i.copy(Bm),n=0,s=null,o=!1}function l(h,d,p,g,x,m){!o&&Math.abs(g)>.72&&(n-=Math.sign(g)*Math.PI/6,o=!0),Math.abs(g)<.36&&(o=!1),e.copy(x).setY(0),e.lengthSq()<.001&&e.set(-Math.sin(n),0,-Math.cos(n)),e.normalize(),t.crossVectors(e,WM);let f=Math.min(.055,m)*2.5/Math.max(1,Math.hypot(h,d));i.addScaledVector(e,-d*f).addScaledVector(t,h*f),i.x=Ge.clamp(i.x,-8,8),i.z=Ge.clamp(i.z,-5,10),i.y=Ge.clamp(i.y-p*f*.7,.35,5)}function c(h){(h===void 0||s===h)&&(s=null)}function u(h,d,p,g){d||c(h);let x=g.direction,m=g.origin,f=x.y<-.015?(Zh.y-m.y)/x.y:-1,y=m.x+f*x.x-Zh.x,v=m.z+f*x.z-Zh.z,_=Math.hypot(y,v),A=f>0&&f<40&&_<3.94,E=Math.atan2(y,v);p&&d&&A&&s===null&&(s=h,r=E);let R=0;return s===h&&f>0&&_>.18&&(R=Math.atan2(Math.sin(E-r),Math.cos(E-r)),Math.abs(R)>.75&&(R=0),r=E),{over:A,delta:R,holding:s===h,distance:f}}return{position:i,reset:a,move:l,drag:u,release:c,get yaw(){return n}}}var li=i=>document.getElementById(i);function zm(i,e,t){let n=new at,s=new Lt(70,1,.04,70),r=km(),o=new P,a=new P(0,1,0),l=new vt,c=new dn,u=new P,h=new Un,d=new at;d.add(n),n.add(s);let p=document.createElement("canvas");p.width=960,p.height=1440;let g=p.getContext("2d"),x=new Rt(p);x.colorSpace=it,x.anisotropy=4;let m=new Fe(new xt(1.32,1.98),new qe({map:x,toneMapped:!1}));m.position.set(-2.95,1.93,4.18),m.rotation.y=.565,d.add(m);let f=["left","right"].map(()=>{let D=new Fe(new Xn(.002,.002,1,6),new qe({color:8515071,toneMapped:!1})),F=new Fe(new qn(.014),new qe({color:16764722,toneMapped:!1}));return d.add(D,F),{line:D,dot:F}}),y=!0,v=0,_="",A={},E=!1,R=!0,w=[];function S(D){let F=li("menu").style.getPropertyValue("--tone"),z="#bdd6e6",H="#ffcc41";g.setTransform(1.5,0,0,1.5,0,0),w.length=0;function W(K,ie,fe,re,B){g.fillStyle=B,g.fillRect(K,ie,fe,re)}function Q(K,ie,fe,re,B="white",k="Bar",M=576){g.font=(k==="Bar"?"bold ":"")+re+"px "+k,g.fillStyle=B,g.fillText(K,ie,fe,M)}function G(K,ie,fe,re,B,k,M=!1){let N=D===w.length;w.push({x:K,y:ie,w:fe,h:re,fn:k}),W(K,ie,fe,re,N?"white":M?H:"#1c354c"),Q(B,K+15,ie+re*.68,M?34:26,N||M?"#091827":"white",M?"Race":"Bar",fe-30)}W(0,0,640,960,"#091522"),W(0,0,8,960,F),Q("CROWN CRASH   /   GARAGEM",32,46,26,H,"Race"),Q(li("category").textContent.toUpperCase(),32,90,23,F),Q(li("name").textContent,32,169,76,"white","Race",380),G(436,103,78,70,"  \u2039",()=>t.change(-1)),G(525,103,78,70,"  \u203A",()=>t.change(1)),Q(li("stat").textContent,32,208,23,z);let O=263;for(let K of document.querySelectorAll(".metric"))Q(K.querySelector("span").textContent,32,O,26),Q(K.querySelector("strong").textContent,457,O,26,F,"Bar",150),W(32,O+12,571,7,"#324657"),W(32,O+12,5.71*parseFloat(K.querySelector("i").style.width),7,F),O+=55;Q("ESPECIAL     "+li("skill").textContent,32,553,26,H),Q(li("hint").textContent,32,586,23,z),G(32,611,296,61,"Arma   /   "+li("payload").textContent,t.weapon),G(340,611,264,61,li("bot").textContent.includes("Coroa")?"Coroa \xB7 6 carros":"Treino \xB7 Solo",t.mode),G(32,688,296,76,"Explorar garagem",()=>{E=!0}),G(340,688,264,76,"PILOTAR    \u203A\u203A",t.play,!0),Q("Gatilho na base para girar o carro",32,816,25,F),Q("Explorar   /   Esquerdo move \xB7 Direito vira e eleva",32,862,23,z),Q("B ou Y volta ao painel",32,904,23,z),x.needsUpdate=!0}function b(D,F){r.reset(),E=!1,y=!D,D&&(o.copy(D),v=-F),A={},_="",R=!0,e.space.add(d)}function U(D,F){let z=i.xr.getReferenceSpace(),H=D.getViewerPose(z);if(!H)return;let W=H.transform;y&&(t.calibrate(W),o.copy(W.position),v=-c.setFromQuaternion(l.copy(W.orientation),"YXZ").y,y=!1);let Q={},G={},O=i.xr.getSession().inputSources;for(let I of O)I.gamepad&&(G[I.handedness]=I.gamepad);let K=(I,ue)=>Math.abs(I?.axes[ue]||0)>.2?I.axes[ue]:0,ie=(I,ue)=>(Q[I]=!!ue,Q[I]&&!A[I]),fe=G.left,re=G.right,B=K(fe,2),k=K(fe,3),M=K(re,2),N=ie("a",re?.buttons[4]?.pressed);ie("b",re?.buttons[5]?.pressed||fe?.buttons[5]?.pressed)&&(E=!1,r.reset()),ie("stick",B)&&!E&&t.change(Math.sign(B)),E&&r.move(B,k,K(re,3),M,u.set(0,0,-1).applyQuaternion(l.copy(W.orientation)).applyAxisAngle(a,v+r.yaw),F),n.rotation.y=v+r.yaw,n.position.copy(o).applyQuaternion(n.quaternion).negate().add(r.position),m.visible=!E,d.updateMatrixWorld(!0);let Z=-1,j=!1,te=!1,ce=null;for(let[I,ue]of["left","right"].entries()){let ge=Array.from(O).find(Y=>Y.handedness===ue),he=ge&&D.getPose(ge.targetRaySpace,z),{line:le,dot:Te}=f[I];if(le.visible=Te.visible=!!he&&!E,!he){r.release(ue);continue}let de=G[ue]?.buttons[0]?.value>.5,ke=ie(ue,de);te||=de;let tt=h.ray;tt.origin.copy(he.transform.position).applyMatrix4(n.matrixWorld),tt.direction.set(0,0,-1).applyQuaternion(l.copy(he.transform.orientation)).applyQuaternion(n.quaternion);let ct=!E&&h.intersectObject(m,!1)[0],L=r.drag(ue,de,ke&&!ct,tt);if(ct&&!L.holding){let Y=ct.uv.x*640,ne=(1-ct.uv.y)*960,ae=w.findIndex(ee=>Y>ee.x&&Y<ee.x+ee.w&&ne>ee.y&&ne<ee.y+ee.h);ae>=0&&(Z=ae,ke&&(ce=w[ae].fn))}L.holding&&(j=!0,e.rotate(L.delta));let T=ct?ct.distance:L.over?L.distance:1;le.scale.y=T,le.position.copy(tt.origin).addScaledVector(tt.direction,T/2),le.quaternion.setFromUnitVectors(a,tt.direction),Te.position.copy(tt.origin).addScaledVector(tt.direction,T-.006)}if(A=Q,!te&&!re?.buttons[4]?.pressed&&(R=!1),!R&&ce===t.play?N=!0:!R&&ce&&ce(),N&&!R&&!E){d.removeFromParent(),t.play();return}let se=[Z,li("name").textContent,li("payload").textContent,li("bot").textContent].join();se!==_&&(S(Z),_=se),e.spin(F,j||E,E?0:M),i.render(e.space,s)}return{reset:b,draw:U,close:()=>d.removeFromParent()}}var zc=class extends oi{constructor(){super();let e=new Tn;e.deleteAttribute("uv");let t=new jt({side:Wt}),n=new jt,s=new Si(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Fe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new rn(e,n,6),a=new ut;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Fe(e,ho(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Fe(e,ho(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Fe(e,ho(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Fe(e,ho(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Fe(e,ho(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Fe(e,ho(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ho(i){return new Yn({color:0,emissive:16777215,emissiveIntensity:i})}var ur=[{grip:1.16,armor:7,impact:10},{grip:.98,armor:13,impact:25},{grip:1.04,armor:16,impact:17},{grip:.94,armor:9,impact:12},{grip:1.09,armor:4,impact:5}];function XM(i,e,t="weapon"){return e*(1-(t==="weapon"?ur[i].armor:t==="impact"?ur[i].impact:0)/100)}function Kh(i){i.hp=i.maxHP=150,i.shield=i.maxShield=50}function Vm(i,e,t){if(t==="wall"){i.shield=i.hp=0;return}let n=XM(i.k,e,t),s=Math.min(i.shield,n);i.shield-=s,i.hp=Math.max(0,i.hp-(n-s))}var ns=i=>document.getElementById(i),qM=(...i)=>new P(...i),Gm=[["Buggy de trilha","Turbo",183,2.5,"#59ceff"],["Monster truck","V8",188,1.95,"#ffb23a"],["Oficina m\xF3vel","Boxer",195,2.05,"#4eebcf"],["Hot rod","V8",190,2.17,"#ff7042"],["Interceptor","El\xE9trico",198,1.87,"#ffe13a"]];function $h(i,e,t,n,s,r,o,a){let l=document.createElement("canvas");l.width=768,l.height=192;let c=l.getContext("2d");c.fillStyle="#0a1321",c.fillRect(0,0,768,192),c.fillStyle=a,c.fillRect(0,0,12,192),c.fillRect(756,0,12,192),c.textAlign="center",c.font="italic 900 130px Arial",c.fillText(e,384,141,702);let u=new Rt(l);u.colorSpace=it;let h=new Fe(new xt(r,o),new qe({map:u,toneMapped:!1}));h.position.set(t,n,s),i.add(h)}function Hm(i,e,t,n){let s=new oi,r=new Lt(31,1,.06,65),o=new at,a=new Ms(i),l=new zc;s.environment=a.fromScene(l,.015).texture,a.dispose(),l.dispose(),s.environmentIntensity=.88,s.background=new De(792354),s.fog=new Ws(1056824,.035);let c=e.getObjectByName("Turntable");s.add(e,o),o.add(c),e.traverse(z=>{if(!z.isMesh)return;let H=z.material;if(!(H.emissiveIntensity>0&&H.emissive?.getHex())&&["Deck","Beam","Iron","Paint","Tools"].includes(H.name)){let W=uo(H.name==="Deck"?"tread":"brushed");H.map=W.map,H.normalMap=W.normalMap,H.normalScale.setScalar(H.name==="Deck"?.38:.2)}});let u=new $s(16774108,360,18,.73,.65,2);u.position.set(-2.7,6.5,3.8);let h=new Ti(9166079,1.9);h.position.set(3,3,-4);let d=new Si(16741689,96,10);d.position.set(-4,2,-3.4);let p=new Si(4636671,110,10);p.position.set(5,2.5,-3.3),s.add(u,h,d,p,new Ks(12769791,6699320,.53)),$h(s,"CROWN  CRASH",0,4.92,-6.38,5.8,1.07,"#ffc131"),$h(s,"SERVICE",-6.6,4.89,-6.39,4.6,1.02,"#70d8ff"),$h(s,"PIT   /   02",6.6,4.89,-6.39,4.6,1.02,"#70d8ff");let g=document.createElement("canvas");g.width=g.height=256;let x=g.getContext("2d"),m=x.createRadialGradient(128,128,0,128,128,128);m.addColorStop(0,"#000"),m.addColorStop(.55,"#000d"),m.addColorStop(1,"#0000"),x.fillStyle=m,x.fillRect(0,0,256,256);let f=new qe({map:new Rt(g),transparent:!0,depthWrite:!1});function y(z,H,W,Q){let G=new Fe(new xt(W,Q),f);return G.position.set(z,.024,H),G.rotation.x=-Math.PI/2,G}let v=[],_=[],A,E=-.8,R=!matchMedia("(prefers-reduced-motion: reduce)").matches,w=0,S=10,b=1,U=()=>{ns("turn").textContent=R?"\u2161\u3000GIRO 360\xB0":"\u25B6\u3000GIRO 360\xB0",ns("turn").setAttribute("aria-pressed",R)};ns("turn").onclick=()=>{R=!R,w=0,U()},U();for(let[z,H]of t.entries()){let W=document.createElement("button");W.innerHTML="<span>0"+(z+1)+"</span>"+H,W.style.setProperty("--tone",Gm[z][4]),W.onclick=()=>n(z),ns("fleet").append(W),_.push(W)}function D(z){let H=z.k,[W,Q,G,O,K]=Gm[H],{grip:ie,armor:fe,impact:re}=ur[H];if(A&&(A.visible=!1),!v[H]){let k=z.group.clone();k.position.set(0,0,0),k.quaternion.identity(),k.visible=!0,k.traverse(j=>{j.userData.batchPart&&(j.visible=!0),j.name==="Cabine"&&(j.visible=!1)}),k.updateMatrixWorld(!0);let M=new sn;k.traverseVisible(j=>{j.isMesh&&(j.geometry.boundingBox||j.geometry.computeBoundingBox(),M.union(j.geometry.boundingBox.clone().applyMatrix4(j.matrixWorld)))});let N=M.getSize(qM()),Z=new at;k.position.y=.025-M.min.y,Z.add(k,y(0,0,N.x*1.58,N.z*1.42));for(let j of z.wheels)Z.add(y(j.position.x,j.position.z,H===1?1.55:1.06,H===1?1.7:1.1));Z.userData.size=N,v[H]=Z,o.add(Z)}A=v[H],A.visible=!0,E=-.84,w=1.1,b=A.userData.size.y*.47,ns("menu").style.setProperty("--tone",K),ns("name").textContent=t[H],ns("category").textContent="0"+(H+1)+"   /   "+W,ns("stat").textContent=z.mass.toLocaleString("pt-BR")+" kg   \u2022   "+Q+"   \u2022   4\xD74",ns("metrics").innerHTML=[["Velocidade",G+" km/h",G/210],["0 \u2013 100 km/h",O.toFixed(2).replace(".",",")+" s",1.75/O],["Ader\xEAncia",ie.toFixed(2).replace(".",",")+"\xD7",ie/1.2],["Defesa \xB7 armas","\u2212"+fe+"%",fe/20],["Resist\xEAncia \xB7 impacto","\u2212"+re+"%",re/25]].map(([k,M,N])=>'<div class="metric"><span>'+k+"</span><strong>"+M+'</strong><div><i style="width:'+N*100+'%"></i></div></div>').join(""),_.forEach((k,M)=>k.setAttribute("aria-pressed",M===H))}function F(z,H,W,Q){w-=z,(W!==null||Q)&&(w=2.6),R&&w<0&&(E+=z*.32),E-=Q*z*2.8;let G=A.userData.size;S=Math.max(9.6,G.y*2.15+4,G.z*3.25/H),r.aspect=H,r.position.set(0,b+S*.24,S),r.lookAt(0,b,0),r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=-.285,r.projectionMatrix.elements[9]=-.075,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),o.rotation.y=E,i.render(s,r)}return{space:s,spin(z,H,W){(H||W)&&(w=2.6),w-=z,R&&w<0&&(E+=z*.32),E-=W*z*2.8,o.rotation.y=E},display:D,draw:F,rotate:z=>E+=z}}var Vc=(...i)=>new P(...i);function Wm(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new Rt(t);return n.colorSpace=it,n.generateMipmaps=!1,n.minFilter=St,[n,t.getContext("2d")]}var Xm=i=>({map:i,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1});function qm(i){let[e,t]=Wm(384,144),n=new Fe(new xt(.28,.105),new qe(Xm(e)));n.name="Rumo da coroa",n.renderOrder=110,i.add(n),n.visible=!1;let s=Vc(),r=Vc(),o=new vt,a="",l=1;return(c,u,h,d)=>{if(n.visible=!!(d&&c.enabled&&!c.winner&&u.dead<=0&&c.holder!==u),!n.visible)return;r.copy(d.position).applyQuaternion(h.quaternion).add(h.position),n.quaternion.copy(d.orientation).premultiply(h.quaternion),s.subVectors(c.spot,r),s.y+=c.holder?3.9:2.7,s.applyQuaternion(o.copy(n.quaternion).invert());let p=Math.round(u.p.distanceTo(c.spot)),g=s.z>=0;Math.abs(s.x)>.05*Math.abs(s.z)&&(l=Math.sign(s.x));let x=g?l*.64:Ge.clamp(s.x/-s.z,-.64,.64),m=g?-.07:Ge.clamp(s.y/-s.z,-.19,.33),f=g?"back":Math.abs(s.x)>-.64*s.z?"side":s.y<.33*-s.z?"down":"up",y=Math.max(2,Math.min(140,s.length()));n.position.set(x,m,-1).multiplyScalar(y).applyQuaternion(n.quaternion).add(r),n.scale.setScalar(y*.64);let v=[p,l,f,!!c.holder].join();a!==v&&(a=v,t.clearRect(0,0,384,144),t.fillStyle="#10141dec",t.beginPath(),t.roundRect(6,6,372,132,26),t.fill(),t.fillStyle="#ffce30",t.textAlign="center",t.font="bold 36px Bar, sans-serif",t.fillText(g?"ATR\xC1S":c.holder?"RIVAL":"LIVRE",242,51),t.font="bold 68px Bar, sans-serif",t.fillText(p+" m",242,117,225),t.save(),t.translate(66,72),t.rotate(f==="down"?Math.PI/2:f==="up"?-Math.PI/2:g?Math.PI/2-l*.67:l<0?Math.PI:0),t.beginPath(),t.moveTo(40,0),t.lineTo(-31,-41),t.lineTo(-14,0),t.lineTo(-31,41),t.fill(),t.restore(),e.needsUpdate=!0)}}function Ym(i){let e=i.getObjectByName("Arena dome"),t=["VOC\xCA","01","02","03","04","05"].map((m,f)=>{let[y,v]=Wm(256,112);v.fillStyle="#091624",v.fillRect(1,0,254,80),v.fillStyle=f?"#ff8662":"#62efff",v.textAlign="center",v.font="bold 60px Bar, sans-serif",v.fillText(m,128,61),v.beginPath(),v.moveTo(96,80),v.lineTo(128,112),v.lineTo(160,80),v.fill();let _=new Xi(new _i(Xm(y)));return _.center.set(.5,0),_.renderOrder=90,_.visible=!1,i.add(_),_}),n=!1,s,r,o=[[[-48,25],[0,62],[60,42],[58,-40],[0,-64],[-50,-40]],[[70,-35],[87,35],[0,86],[-85,30],[-76,-42],[0,-76]]],a=t.map((m,f)=>o[f%2].map(([y,v])=>[y*(1+.31*Math.floor(f/2)),v*(1+.31*Math.floor(f/2))])),l=a.map(()=>({index:0,idle:0,reverse:0})),c=Vc(),u=Vc(0,245,408);function h(m,f){m.reset(...a[f][f],f?Math.PI:0,.6),m.dead=0,m.group.visible=!0}function d(m,f){n=!0,s=i.fog.density,r=m.far,i.fog.density=.00125,m.far=1e3,m.updateProjectionMatrix(),e.visible=!1,f.forEach((y,v)=>{(y.dead>0||!y.group.visible)&&h(y,v),y.surge=0,y.nitro=!1,y.dodgeTicks=y.dodgeRequest=0;let _=l[v];_.index=0,_.idle=_.reverse=0;let A=1/0;a[v].forEach(([E,R],w)=>{let S=(E-y.p.x)**2+(R-y.p.z)**2-48*((E-y.p.x)*y.dir.x+(R-y.p.z)*y.dir.z);S<A&&(A=S,_.index=w)})})}function p(m,f){for(let y=0;y<m.length;y++){let v=m[y],_=l[y],A=a[y];(ar(v)<3||v.p.y<-8||_.idle>4)&&(h(v,y),_.idle=0);let[E,R]=A[_.index];c.set(E-v.p.x,0,R-v.p.z),c.lengthSq()<225&&(_.index=(_.index+1)%A.length),_.idle=Math.abs(v.speed)<1?_.idle+f:0,_.idle>1&&_.reverse<=0&&(_.reverse=1.2,_.index=(_.index+1)%A.length),_.reverse-=f;let w=Math.atan2(v.dir.x*c.z-v.dir.z*c.x,v.dir.x*c.x+v.dir.z*c.z);v.input(_.reverse>0?-1:v.speed>24-Math.min(12,Math.abs(w)*11)?0:.91,Ge.clamp(w*1.7,-1,1)*(_.reverse>0?-1:1),!1,!1)}}function g(m,f,y,v,_,A,E){_?(f.rotation.set(0,-v,0),f.position.copy(u).sub(c.copy(y).applyQuaternion(f.quaternion))):(m.position.set(0,270,344),m.fov=72,m.lookAt(0,0,0),m.updateProjectionMatrix()),A.position.copy(u),A.scale.setScalar(1.85);for(let R=0;R<E.length;R++){let w=t[R];w.visible=!0,w.position.copy(E[R].p),w.position.y+=3;for(let b=0;b<R;b++)w.position.distanceToSquared(t[b].position)<1225&&(w.position.y+=22);let S=w.position.distanceTo(u)*(R?.054:.079);w.scale.set(S,S*.4375,1)}}function x(m,f){if(n){n=!1,i.fog.density=s,m.far=r,m.updateProjectionMatrix(),f.scale.setScalar(1),e.visible=!0;for(let y of t)y.visible=!1}}return{enter:d,step:p,draw:g,leave:x}}var is=new P,YM=new P,fo=new P,Gc=new Un;function Zm(i,e,t){let n=bs(i);function s(r,o){if(!o?.group.visible||o.dead>0||r.ground<2||r.speed<8||o.speed<5||r.dir.dot(o.dir)<.82)return!1;is.subVectors(o.p,r.p);let a=is.length();if(a<5||a>30||Math.abs(is.x*o.dir.z-is.z*o.dir.x)>3.8||is.dot(r.dir)<.92*a||(fo.copy(r.p),fo.y+=.32,Gc.set(fo,is.normalize()),Gc.far=a,n(Gc.ray,a)||Gc.intersectObject(t,!0).length))return!1;for(let l=1;l<a;l+=1.5)if(e(fo.x+is.x*l,fo.z+is.z*l)>fo.y+is.y*l)return!1;return!0}return(r,o,a,l)=>{if(r.k!==3)return;if(r.rest=Math.max(0,r.rest-o),!(a>.15&&!l&&r.dead<=0&&r.wallDistance>49)){r.charge=r.surge=0;return}if(r.surge>0)r.ground>=2&&r.speed<48&&!r.nitro&&r.force(YM.set(r.dir.x,0,r.dir.z).multiplyScalar(12)),r.surge=r.surge<=o+1e-6?0:r.surge-o;else if(!r.rest&&(r.charge=s(r,r.enemy)?r.charge+o:0,r.charge>=1-1e-6))return r.charge=0,r.surge=1.5,r.rest=16,!0}}function Hc(i){return i.surge>0?"V\xC1CUO":i.charge>0?"V\xC1CUO "+Math.floor(i.charge*100)+"%":""}var Dt=i=>document.getElementById(i),ZM={crown:"M1 5l6 4 5-7 5 7 6-4-3 12H4zM4 19h16v3H4z",shield:"M12 1l10 4v6q-1 8-10 12Q3 19 2 11V5zm0 3L5 7v4q1 6 7 9z",camera:"M2 6h4l2-3h8l2 3h4v14H2zm10 2a5 5 0 1 0 .01 0zM12 10a3 3 0 1 1-.01 0z",menu:"M2 4h20v3H2zm0 6h20v3H2zm0 6h20v3H2z",bolt:"M12 1h8l-6 8h7L6 23l4-10H3z",boost:"M2 10l10-8 10 8v5l-10-8-10 8zm0 8l10-8 10 8v5l-10-8-10 8z",target:"M11 0h2v3a9 9 0 0 1 8 8h3v2h-3a9 9 0 0 1-8 8v3h-2v-3a9 9 0 0 1-8-8H0v-2h3a9 9 0 0 1 8-8zm1 5a7 7 0 1 0 .01 0zM12 9a3 3 0 1 1-.01 0z",gun:"M2 5l2-4 2 4v12H2zm7 0l2-4 2 4v12H9zm7 0l2-4 2 4v12h-4zM2 19h18v3H2z",left:"M18 2L6 12l12 10v-6l-5-4 5-4z",right:"M6 2l12 10L6 22v-6l5-4-5-4z",reverse:"M2 9l9-7v5h5a7 7 0 0 1 0 14H7v-4h9a3 3 0 0 0 0-6h-5v5z",gas:"M6 1h12v22H6zM8 4v3h8V4zm0 6v3h8v-3zm0 6v3h8v-3z",drift:"M6 1h12l3 7v6H3V8zm2 2L7 7h10l-1-4zm-2 7v2h3v-2zm9 0v2h3v-2zM5 15h3q4 3-2 5l1 3H4q-2-3 2-5zm10 0h3q4 3-2 5l1 3h-3q-2-3 2-5z",missile:"M6 11l-1-4 4-3 2 2Q16 1 23 1q0 7-5 12l2 2-3 4-4-1-5 5-1-6-6-1zM1 23l1-5 4 1zM17 5a2 2 0 1 0 .01 0z",mine:"M1 14l4-4h14l4 4v5l-3 2H4l-3-2zM8 9V6h8v3zm3-5V1h2v3zM3 5l2-1 2 3-2 1zm14 2l2-3 2 1-2 3z",cannon:"M1 17l9-9 6 6-9 9zm10-10q5-6 12-6 0 7-6 12zM2 11H0l7-7h2zm11 11l7-7v2l-7 7z"},Wc=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path fill-rule="evenodd" d="'+ZM[i]+'"/></svg>',ss=(i,e)=>{let t=Dt(i);t.textContent!==String(e)&&(t.textContent=e)},Km=(i,e)=>Dt(i).style.width=Math.max(0,Math.min(100,e))+"%";function jh(){for(let s of Dt("hud").querySelectorAll("[data-art]"))s.innerHTML=Wc(s.dataset.art);for(let s of Dt("hud").querySelectorAll("[data-symbol]"))s.insertAdjacentHTML("afterbegin",Wc(s.dataset.symbol));let i=Dt("ticks");for(let s=0;s<41;s++){let r=-100+5*s;i.insertAdjacentHTML("beforeend",'<path transform="rotate('+r+' 110 113)" d="M107 9h6v'+(s%5?11:19)+'h-6z"/>')}let e=()=>{Dt("toolList").hidden=!0,Dt("moreHUD").setAttribute("aria-expanded","false")};Dt("moreHUD").onclick=()=>{let s=Dt("toolList").hidden;Dt("toolList").hidden=!s,Dt("moreHUD").setAttribute("aria-expanded",String(s))},Dt("toolList").addEventListener("click",e),document.addEventListener("pointerdown",s=>{!s.target.closest(".tools")&&!Dt("toolList").hidden&&e()});let t="",n=-1;return(s,r,o,a,l,c)=>{let u=Math.max(0,Math.ceil(s.hp));ss("hp",u),ss("pilotName",a+"  \xB7  BL "+Math.ceil(s.shield||0)),Km("lifeFill",u*100/(s.maxHP||100)),Dt("hud").classList.toggle("critical",u<=(s.maxHP||100)*.3),ss("enemyHP",o?"RIVAL  "+Math.max(0,Math.ceil(r.hp*100/(r.maxHP||100)))+"%":"TREINO"),ss("extra",Hc(s)||(s.repair?"REPARO  "+Math.floor(s.repair*100/3)+"%":s.k===4?"DESVIO  "+(s.recharge>0?Math.ceil(s.recharge)+"s":"OK"):""));let h=s.kind||"Missile",d=s.ammo||0;t!==h&&(t=h,Dt("loadIcon").innerHTML=Wc(h.toLowerCase()),Dt("alt").innerHTML=Wc(h.toLowerCase())+"ARMA",Dt("ammoTicks").innerHTML="<i></i>".repeat({Missile:3,Cannon:5,Mine:4}[h]),Dt("combat").dataset.kind=h);for(let[m,f]of Array.from(Dt("ammoTicks").children).entries())f.classList.toggle("spent",m>=d);ss("loadName",d?{Missile:"M\xCDSSEIS",Cannon:"CANH\xC3O",Mine:"MINAS"}[h]:"SEM MUNI\xC7\xC3O"),ss("rounds",d),Dt("combat").classList.toggle("empty",!d),Dt("combat").classList.toggle("reloading",s.delay>0&&d>0),Dt("alt").classList.toggle("spent",!d),Dt("special").classList.toggle("spent",!!c);let p=Dt("special").lastChild,g=c?c+" s":"ESPECIAL";p.nodeValue!==g&&(p.nodeValue=g),Km("heatLevel",100*s.heat),Dt("heatLevel").parentNode.parentNode.classList.toggle("hot",s.hot),ss("powerName",l),ss("powerTime",c?c+"s":"OK"),Dt("powerTime").parentNode.classList.toggle("charging",!!c),ss("n2o",Math.round(s.boost));let x=Math.min(41,Math.round(s.vel.length()*3.6/5.5));if(n!==x){n=x;for(let m=0;m<41;m++)i.children[m].style.fill=m<x?m>34?"#ff653d":"#ffcf44":""}}}function $m(i,e,t,n){let s=new rn(new Tn,new jt({metalness:.55,roughness:.38}),40);s.count=0,s.visible=!1,s.frustumCulled=!1,s.name="AmmoDebris",i.add(s);let r=Array.from({length:40},()=>({o:new ut,v:new P,color:new De,life:0})),o=0,a={Mine:16756285,Missile:3337727,Cannon:11897599};function l(u,h){let d=u.o.position;n(.32);for(let p=0;p<8;p++){let g=r[o++%r.length],x=p%4,m=p>=4,f=x*Math.PI/2+u.o.rotation.y,y=Math.sin(f),v=Math.cos(f);g.life=.82+Math.random()*.42,g.o.position.copy(d),g.o.position.x+=y*.57,g.o.position.z+=v*.57,g.o.position.y+=m?.36:-.31,g.o.rotation.set(0,f,0),g.color.set(m?a[u.kind]:1593742),g.v.copy(h.vel).multiplyScalar(.32).add(new P(y*(4+Math.random()*4),m?5+Math.random()*3:2,v*(4+Math.random()*4))),t(g.o.position.clone(),g.v.clone(),a[u.kind],.68,.32,!0)}}function c(u){s.count=0;for(let h of r){if((h.life-=u)<=0)continue;let d=h.o,p=d.position;h.v.y-=19*u,p.addScaledVector(h.v,u);let g=e(p.x,p.z)+.13;p.y<g&&h.v.y<0&&(p.y=g,h.v.multiplyScalar(.56),h.v.y*=-.6),d.rotation.x+=u*h.v.z,d.rotation.z+=u*h.v.x,d.scale.set(.94,.43,.09).multiplyScalar(Math.min(1,h.life*4)),d.updateMatrix(),s.setMatrixAt(s.count,d.matrix),s.setColorAt(s.count++,h.color)}s.visible=s.count>0,s.visible&&(s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0)}return{crack:l,update:c,reset(){for(let u of r)u.life=0;s.visible=!1}}}var ci=(...i)=>new P(...i),hr=[["ESTILHA\xC7O",12,"Leque frontal de 9 disparos"],["TERREMOTO",17,"Onda de impacto em 16 m"],["CAMPO MINADO",15,"Tr\xEAs minas atr\xE1s da Kombi"],["BARRAGEM",18,"Salva de tr\xEAs m\xEDsseis"],["REL\xC2MPAGO",14,"Descarga autom\xE1tica em 42 m"]],ya=["Missile","Mine","Cannon"],va={Missile:"M\xEDsseis",Mine:"Minas",Cannon:"Canh\xE3o"};function jm({scene:i,cars:e,kit:t,props:n,solid:s,hit:r,damage:o,sound:a,burst:l,particle:c,msg:u,floor:h,player:d,ground:p,yard:g}){let x=$m(i,h,c,a),m=null,f=[],y=[],v=ci(0,0,1),_=bs(s),A=new Un,E=g.getObjectByName("Jumps");for(let O of e){if(O.k>=3||O.k===1)continue;let K=t("Guns");K.position.set(0,O.k===3?-.045:O.k===2?.58:O.k?.585:.56,O.k===3?1.75:O.k===2?2.19:O.k?1.61:1.01),O.group.add(K)}for(let[O,K]of[["Round",48],["Missile",14],["Mine",20]])for(let ie=0;ie<K;ie++){let fe=t(O);i.add(fe),fe.visible=!1,f.push({o:fe,type:O,life:0,v:ci()})}for(let[O,[K,ie]]of[[0,-6],[-6,10],[12,15],[-17,-14],[-26,33],[46,10],[0,52],[27,-23],[-60,-5],[55,-49],[-36,61],[4,-65],[-44,-142],[-112,78],[56,146],[120,-86],[16,-102],[-133,-78],[92,110],[0,172],[-162,24],[152,46],[90,-158],[-8,-174],[-138,123],[-82,-145],[182,-25],[-185,-28]].entries()){let fe=t("Ammo"),re=O>1&&O%3===2?"Cannon":O%2?"Mine":"Missile",B=t(re==="Cannon"?"Round":re);B.scale.setScalar(re==="Cannon"?2.7:.88),B.position.y=1.35,B.rotation.x=re==="Mine"?0:-.75,fe.add(B),fe.position.set(K,h(K,ie)+.98,ie),i.add(fe),y.push({o:fe,kind:re,icon:B,phase:O*2.4,wait:0})}let R=new Fe(new ia(.92,1,64),new qe({color:16744483,side:Gt,transparent:!0,depthWrite:!1}));R.rotation.x=-Math.PI/2,R.visible=!1,i.add(R);let w=new qi(new gt().setAttribute("position",new mt(new Float32Array(45),3)),new ys({color:6093823}));w.frustumCulled=!1,w.visible=!1,i.add(w);let S=0,b=0;function U(O,K){O.kind=K,O.ammo={Mine:4,Missile:3,Cannon:5}[K]||0}function D(O,K){let ie=K.p.clone().sub(O.p),fe=ie.length();if(A.set(O.p,ie.normalize()),A.far=fe,_(A.ray,fe)||A.intersectObject(E,!0).length)return!1;for(let re=1;re<fe;re+=1.5){let B=A.ray.at(re,ci());if(B.y<h(B.x,B.z))return!1}return!0}function F(O){if(O.specialCD>0||!O.group.visible)return!1;let K=O.enemy,ie=O.k,fe=O.p.distanceTo(K.p);if(ie===4&&(!K.group.visible||fe>42||!D(O,K)))return O===d()&&u("SEM ALVO LIVRE \u2022 42 M"),!1;if(ie===0||ie===2||ie===3){let re=["Round",null,"Mine","Missile"][ie],B=ie===0?9:3;if(f.filter(k=>k.type===re&&k.life<=0).length<B)return!1;for(let k=0;k<B;k++)H(O,re,k-(B-1)/2,!0)}else if(ie===1){R.position.copy(O.p),S=.48,a(.89);for(let re=0;re<28;re++)c(O.p,ci(Math.cos(re)*25,2,Math.sin(re)*25),16751154,1.55,.46,!0);for(let re of e)re!==O&&re.group.visible&&O.p.distanceToSquared(re.p)<=256&&D(O,re)&&(l(re.p,!0),o(re,55,!1,"weapon",O))}else{b=.32,a(.7);let re=w.geometry.attributes.position;for(let B=0;B<15;B++){let k=O.p.clone().lerp(K.p,B/14);B&&B!==14&&(k.y+=Math.random()*.95,k.x+=Math.random()-.5),re.setXYZ(B,k.x,k.y,k.z),c(k,ci(0,2,0),4717311,.84,.32,!0)}re.needsUpdate=!0,l(K.p,!1),o(K,44,!1,"weapon",O)}return O.specialCD=hr[ie][1],O===d()&&u(hr[ie][0]),!0}function z(){x.reset(),S=b=0,R.visible=w.visible=!1;for(let O of e)Object.assign(O,{specialCD:0,heat:0,hot:!1,burstLeft:0,cool:0,delay:0,ammo:0,kind:null,side:1});for(let O of f)O.life=0,O.o.visible=!1;for(let O of y)O.wait=0,O.o.visible=!0}function H(O,K,ie=0,fe=!1,re=void 0){let B=K==="Cannon";B&&(K="Round");let k=f.find(se=>se.type===K&&se.life<=0);if(!k)return!1;k.power=fe?K==="Round"?10:K==="Mine"?33:23:B?32:K==="Round"?4:42,k.o.scale.setScalar(B?2.9:fe&&K==="Round"?1.7:1);let M=re||O.enemy,N=K==="Mine",Z=K==="Missile";if(k.owner=O,k.enemy=M,k.o.visible=!0,k.life=N?16:Z?3:1.2,k.o.position.copy(O.p).addScaledVector(O.dir,N?-3.3:O.k===4?2.37:O.k===3?2.54:O.k===2?2.96:O.k?2.516:1.98),N)return k.o.position.addScaledVector(ci(O.dir.z,0,-O.dir.x),ie*3.55),k.o.position.y=h(k.o.position.x,k.o.position.z)+.05,k.o.rotation.set(0,0,0),!0;k.o.position.add(ci(O.side*(O.k===4?.585:O.k===1?.573:.48),O.k===4?.161:O.k===3?-.045:O.k===2?.58:O.k?.585:.56,0).applyQuaternion(O.group.quaternion)),O.side*=-1;let j=O.dir.clone();j.y-=.026;let te=M.p.clone().sub(k.o.position),ce=(Z?54:B?139:108)+Math.max(0,O.speed);if(k.locked=re!==void 0?re===M&&M.group.visible&&D(O,M):M.group.visible&&te.clone().normalize().dot(j)>(Z?.45:.925),k.locked){let se=(m===M||re===M)&&!Z?_a(te,M.vel,ce):te.length()/ce;j.copy(te.addScaledVector(M.vel,se))}else{let se=38;for(let I of n)if(I.o.visible){let ue=I.o.position.clone().sub(k.o.position),ge=ue.length(),he=ue.dot(O.dir);he>.4&&ge<se&&Math.abs(ue.x*O.dir.z-ue.z*O.dir.x)<.9+he*.055&&(j.copy(ue),se=ge)}}return fe&&j.applyAxisAngle(ci(0,1,0),ie*(Z?.29:.061)),k.v.copy(j).normalize().multiplyScalar(ce),k.o.quaternion.setFromUnitVectors(v,k.v.clone().normalize()),c(k.o.position,O.vel.clone(),16753452,Z?2:1,.115,!0),ie||a(Z||B||fe?.49:.15),!0}function W(O,K,ie){O.life=0,O.o.visible=!1;let fe=O.power>=20,re=O.o.position;ie&&r(O.owner,ie,!0),fe?(l(re,!0),a(.84)):ie||l(re,!1),K&&K.dead<=0&&(o(K,O.power,!1,"weapon",O.owner),fe&&K.dead<=0&&K.force(ci(0,12,0)),O.owner===d()&&K.dead<=0&&u("ACERTO  \u2212"+O.power))}function Q(O,K,ie,fe,re=!1,B=null,k=void 0){x.update(O),m=B,S-=O,b-=O,w.visible=b>0,R.visible=S>0,S>0&&(R.scale.setScalar(16*(1-S/.48)),R.material.opacity=S*2);for(let M of y){if(M.wait>0){M.wait-=O,M.o.visible=M.wait<=0;continue}let N=Math.sin(K*3.4+M.phase);M.o.rotation.y=K*.72+M.phase;let Z=M.o.position;(M.x!==Z.x||M.z!==Z.z)&&(M.x=Z.x,M.z=Z.z,M.baseY=h(Z.x,Z.z)+.98),Z.y=M.baseY+.14*N,M.icon.position.y=1.42+.14*N,M.icon.rotation.y=K*1.65;for(let j of e)if(j.group.visible&&!(j.dead>0)&&M.o.position.distanceToSquared(j.p)<5.6){x.crack(M,j),U(j,M.kind),M.wait=12,M.o.visible=!1,j===d()&&u(G(j));break}}for(let M of e)if(M.group.visible){let N=M!==d(),Z=M.enemy,j=Z.p.clone().sub(M.p),te=j.length(),ce=j.normalize().dot(M.dir);M.cool-=O,M.delay-=O,M.specialCD=Math.max(0,M.specialCD-O),(N?K>6&&Z.group.visible&&(M.k===1?te<15:M.k===2?te<26&&ce<-.4:M.k===4?te<40:ce>.9&&te<32):re)&&F(M);let se=N?Z.group.visible&&K>4&&te<48&&ce>.94:ie;if(M.k===4?(M.heat=Math.max(0,M.heat-O*(M.hot||!se?.54:.08)),M.hot&&M.heat<.18&&(M.hot=!1),se&&!M.hot&&M.cool<=0&&(H(M,"Round"),M.cool=.066,M.heat=Math.min(1,M.heat+.083),M.heat>=1&&(M.hot=!0,u("ARMAS \u2022 RESFRIANDO")))):M.k===3?(se&&M.cool<=0&&!M.burstLeft&&(M.burstLeft=3),M.burstLeft&&M.cool<=0&&(H(M,"Round"),M.cool=--M.burstLeft?.083:.23)):M.cool<=0&&(N?Z.group.visible&&K>4&&te<48&&ce>.94:ie)&&(H(M,"Round"),M.cool=N?.49:.117),M.delay<=0&&M.ammo&&(N?K>2&&Z.group.visible&&te<36&&(M.kind==="Mine"?ce<-.6:ce>.78):fe)){if(!H(M,M.kind,0,!1,N?void 0:k))continue;M.ammo--,M.delay=N?3.5:.74}}for(let M of f)if(M.life>0){M.life-=O;let N=M.o.position,Z=M.enemy;if(M.life<=0){M.o.visible=!1;continue}if(M.type==="Mine"){for(let Te of e)if(Te!==M.owner&&Te.group.visible&&N.distanceToSquared(Te.p)<10.24){W(M,Te);break}continue}if(M.type==="Missile"){if(Z.group.visible&&M.locked){let Te=M.v.length(),de=Z.p.clone().sub(N).normalize();M.v.lerp(de.multiplyScalar(Te),O*5).normalize().multiplyScalar(Te),M.o.quaternion.setFromUnitVectors(v,M.v.clone().normalize())}Math.random()<.5&&c(N,ci(0,1,0),13677471,.86,.35)}let j=M.v.clone().normalize(),te=M.v.length()*O;if(A.set(N,j),A.far=te,_(A.ray,te)||A.intersectObject(E,!0).length){W(M);continue}let se=N.clone();if(N.addScaledVector(M.v,O),N.y<h(N.x,N.z)){W(M);continue}let I=new la(se,N),ue=Te=>I.closestPointToPoint(Te,!0,ci()).distanceTo(Te),ge=n.find(Te=>Te.o.visible&&Te.o.position.distanceToSquared(N)<17&&ue(Te.o.position)<(Te.type==="Fence"?1.48:1.09));if(ge){W(M,null,ge);continue}let he=null,le=1/0;for(let Te of e){if(Te===M.owner||!Te.group.visible||N.distanceToSquared(Te.p)>49)continue;let de=se.distanceToSquared(Te.p);de<le&&ue(Te.p)<(Te.k?2.02:1.57)&&(le=de,he=Te)}he&&W(M,he)}}let G=O=>O.ammo?va[O.kind].toUpperCase()+" \xD7"+O.ammo:"SEM CARGA";return{clear:D,step:Q,reset:z,special:F,equip:U,label:G,rounds:f,boxes:y}}var KM={Missile:"#60ebff",Mine:"#ffb851",Cannon:"#c6a3ff"},$M={Missile:"M8 48 L26 30 L24 19 L34 9 L39 17 Q50 4 65 4 Q65 19 52 30 L60 35 L50 45 L39 43 L21 61 L19 50 Z M5 64 L16 53 L13 63 Z",Mine:"M4 37 L14 27 H54 L64 37 V49 L56 55 H12 L4 49 Z M21 23 V16 H47 V23 Z M31 13 V3 H37 V13 Z M10 8 L19 17 L15 21 L6 12 Z M58 8 L62 12 L53 21 L49 17 Z",Cannon:"M6 47 L28 25 L43 40 L21 62 Z M31 22 L39 14 Q50 4 63 5 Q62 18 54 26 L46 37 Z M1 53 L16 68 L20 64 L5 49 Z"};function Jm(i){let e=document.getElementById("ammoHUD"),t=e.getContext("2d"),n=new Rt(e);n.colorSpace=it,n.generateMipmaps=!1,n.minFilter=St;let s=new Fe(new xt(.278,.066),new qe({map:n,transparent:!0,toneMapped:!1,depthWrite:!1}));s.position.set(.344,-.116,-.695),s.rotation.y=-.32,s.visible=!1,i.add(s);let r=Object.fromEntries(Object.entries($M).map(([c,u])=>[c,new Path2D(u)])),o=(c,u,h,d,p)=>{t.fillStyle=p,t.fillRect(c,u,h,d)},a=(c,u,h,d,p,g)=>{t.font="bold "+d+"px Bar,Arial",t.fillStyle=p,t.fillText(c,u,h,g)},l="";return(c,u,h)=>{let d=h?.target?"ALVO TRAVADO":h?.aiming&&c.kind!=="Mine"?"SEM TRAVA":"",p=c.kind||"Missile",g=c.ammo||0,x=Math.ceil(c.specialCD),m=Math.round(c.heat*12),f=Math.max(0,Math.ceil(c.delay*10)),y=[p,g,x,m,c.hot,f,c.k,u,d].join(",");if(s.visible=u,!u||y===l)return;l=y;let v=g?KM[p]:"#ff8466",_="#abc0d6";t.clearRect(0,0,672,160),o(0,0,672,160,"#061222f2"),o(0,0,8,160,v),o(8,0,103,160,"#162938"),t.save(),t.translate(21,35),t.scale(1.14,1.14),t.fillStyle=v,t.fill(r[p]),t.restore(),a(va[p].toUpperCase(),131,65,49,"white",216),a(String(g),371,67,62,v,56);let A={Mine:4,Missile:3,Cannon:5}[p];for(let E=0;E<A;E++)o(132+E*285/A,81,285/A-6,13,E<g?v:"#36485a");a(g?f?"RECARREGANDO":d||(p==="Mine"?"SOLTAR ATR\xC1S":"DISPARO FRONTAL"):"SEM MUNI\xC7\xC3O",131,135,27,h?.target?"#59ffdc":v,284),o(435,18,2,124,"#384f68"),a(c.hot?"RESFRIANDO":"METRALHADORA",454,42,24,c.hot?"#ff7150":_,200);for(let E=0;E<12;E++)o(455+E*16.6,54,13,12,E<m?E>=8?"#ff6940":"#ffd257":"#33455b");a(hr[c.k][0],454,107,28,"white",199),a(x?"ESPECIAL  "+x+"s":"ESPECIAL OK",454,138,24,x?_:"#62f2b3",195),n.needsUpdate=!0}}var Qm=`<defs>
<linearGradient id="shell" x2=".75" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#dbe4eb"/><stop offset=".8" stop-color="#8c9fae"/><stop offset="1" stop-color="#eef4fb"/></linearGradient>
<linearGradient id="face" x2=".3" y2="1"><stop stop-color="#49596d"/><stop offset=".48" stop-color="#222f41"/><stop offset="1" stop-color="#101621"/></linearGradient>
<linearGradient id="side" x2=".9" y2=".35"><stop stop-color="#eef4ff"/><stop offset=".4" stop-color="#bac8d6"/><stop offset=".8" stop-color="#77899b"/><stop offset="1" stop-color="#d2dfe9"/></linearGradient>
<radialGradient id="cap" cx=".34" cy=".23" r=".79"><stop stop-color="#4d5a6c"/><stop offset=".85" stop-color="#162131"/><stop offset="1" stop-color="#070d17"/></radialGradient>
<pattern id="knurl" width="6" height="6" patternUnits="userSpaceOnUse"><circle r="1.25" cx="2" cy="2" fill="#101929" opacity=".47"/></pattern>
<linearGradient id="sunset" x2="0" y2="1"><stop stop-color="#af623e"/><stop offset="1" stop-color="#ffd893"/></linearGradient>
</defs>`,an="#ffca38",rs="#63e6fa",dr="#f6f9ff",Ct=(i,e,t,n=20,s=dr,r="middle",o="Bar,Arial,sans-serif")=>`<text x="${i}" y="${e}" fill="${s}" text-anchor="${r}" font-size="${n}" font-family="${o}" font-weight="700">${t}</text>`,on=(i,e,t,n,s,r,o="none")=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" rx="${s}" fill="${r}" stroke="${o}" stroke-width="2"/>`,Ei=(i,e,t,n,s="none")=>`<circle cx="${i}" cy="${e}" r="${t}" fill="${n}" stroke="${s}" stroke-width="2"/>`,ht=(i,e,t="none",n=2)=>`<path d="${i}" fill="${e}" stroke="${t}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"/>`,qc=(i,e)=>i?`<g transform="translate(1200 0) scale(-1 1)">${e}</g>`:e,Ss=(i,e,t,n,s=dr)=>Ei(i,e+3,t+2,"#050b12")+Ei(i,e,t,"url(#cap)","#627185")+Ct(i,e+t*.39,n,t*1.12,s),Jh=(i,e,t)=>Ei(i,e+5,t+10,"#070e19","#687684")+Ei(i,e+4,t+5,"url(#face)")+Ei(i,e,t,"url(#cap)","#768695")+Ei(i,e,t-6,"url(#knurl)","#121d29"),jM=ht("M584 146l8 7 8-12 8 12 8-7-4 19h-24zM589 169h22",an,an);function Qt(i,e,t,n,s,r,o=337,a=r){let l=i?1182:18,c=i?"end":"start",u=i?an:rs,h=e===384?"M278 384H487L544 327V168":`M278 ${e}H${o}L${o+Math.min(68,Math.abs(a-e))} ${a}L${s} ${r}`;return'<g class="pin">'+qc(i,ht(h,"none","#0b1321",5)+ht(h,"none",u,2)+Ei(s,r,5.5,u,"#0e1927"))+Ct(l,e-(n.length>1?17:4),t,26,dr,c)+n.map((d,p)=>Ct(l,e+(n.length>1?9:22)+p*24,d,20,u,c)).join("")+"</g>"}function eg(){let i=ht("M434 116Q485 51 532 99Q595 137 557 223L511 276Q475 399 433 414Q367 435 362 370Q360 316 403 210Z","url(#side)","#edf4ff",3)+ht("M410 203Q446 225 485 227Q465 350 421 398Q404 417 381 395Q349 371 410 203","url(#shell)")+ht("M413 227Q447 250 475 242Q444 390 401 401Q363 396 381 325Z","url(#knurl)")+ht("M539 103Q581 101 581 155L574 193L538 208L527 165Z","#798795","#0e1827",3)+ht("M540 112Q570 111 576 141L572 184L545 193Z","url(#shell)")+ht("M482 216L522 212L502 280Q491 308 455 285Q432 261 463 236Z","#334456","#586c82",3)+ht("M484 219L515 214L496 278Q485 299 463 280Q445 260 471 239Z","url(#shell)")+ht("M391 172Q406 89 502 64Q574 46 565 138Q559 221 500 232L431 237Q382 234 391 172Z","url(#shell)","#ecf7ff",3)+ht("M397 166Q418 93 501 70Q566 53 559 128Q551 192 480 215Q389 230 397 166Z","url(#face)","#8694a4",3)+ht("M411 139Q455 68 530 73","none","#93a2b6",2)+Jh(460,118,26)+Ei(421,170,12,"#131d2e","#718193")+Ei(533,113,3,"#afffff");return[0,1].map(e=>qc(e,i)+Ss(e?686:514,145,19,e?"B":"Y")+Ss(e?732:468,186,19,e?"A":"X")+(e?on(771,166,16,8,4,"none","#dbe5f1"):ht("M415 166h12M415 170h12M415 174h12","none",dr,1.6))+Ct(e?795:405,32,e?"DIREITO":"ESQUERDO",18,e?an:rs)+Qt(e,43,e?"Metralhadora":"Arma equipada",e?["Segure o gatilho"]:["Meio gatilho \xB7 Travar","At\xE9 o fim \xB7 Disparar"],575,142,534,51)+Qt(e,128,e?"Anal\xF3gico direito":"Dire\xE7\xE3o",e?["\u2191 Seguir    \u2193 Especial","\u2194 Esquiva da Vespa"]:["\u2194 Virar","Clique \xB7 Freio de m\xE3o"],432,117,350)+Qt(e,230,e?"Frear e dar r\xE9":"Menu de pausa",[e?"Bot\xE3o B":"Menu ou Y \xB7 Segure p/ guia"],498,151,339,151)+Qt(e,304,e?"Acelerar":"Nitro",[e?"Bot\xE3o A":"Bot\xE3o X"],451,195,331,256)+Qt(e,389,e?"Volante / alavanca":"Segurar volante",[e?"Lateral \xB7 Puxe para si":"Aperte a lateral"],487,269,316,352)).join("")}function JM(){let i=ht("M388 104Q391 52 415 39H471Q488 48 489 100Z","url(#face)","#8295a8")+ht("M362 143L377 88Q390 65 492 77L511 112Z","#667482","#a9b9cc")+ht("M600 108L502 102C441 74 379 95 359 165C338 243 303 370 350 394C403 425 443 300 479 290L600 288Z","url(#face)","#a9baca",3)+ht("M600 111L506 106Q387 55 359 177L330 309Q326 373 354 380Q383 381 433 288L469 266L600 268Z","url(#shell)")+ht("M600 112L506 107C422 80 367 104 362 184Q355 243 448 261L490 287H600Z","url(#face)")+ht("M351 245Q356 273 422 277Q366 402 344 365Q329 342 351 245","url(#knurl)")+ht("M361 189Q361 252 451 263","none",an,4),e=ht("M479 212h26v25h25v26h-25v25h-26v-25h-25v-26h25Z","url(#face)","#8b9cb0",2);return qc(0,i)+qc(1,i)+on(581,118,38,146,6,"#233044")+jM+Jh(435,172,35)+Jh(708,250,35)+Ei(492,250,45,"#0b111e")+e+Ss(765,131,18,"Y",an)+Ss(723,172,18,"X",rs)+Ss(807,172,18,"B","#ff8274")+Ss(765,213,18,"A","#95f299")+Ss(544,154,12,"\u25E7")+Ss(656,154,12,"\u2630")+Ct(442,64,"LT",17)+Ct(441,94,"LB",16)+Ct(758,64,"RT",17)+Ct(759,94,"RB",16)+[0,1].map(t=>Qt(t,38,t?"Acelerar":"Frear e dar r\xE9",[t?"RT \xB7 Gatilho":"LT \xB7 Gatilho"],412,56,347)+Qt(t,111,t?"Metralhadora":"Arma equipada",[t?"RB \xB7 Superior":"LB \xB7 Superior"],394,88,325)+Qt(t,187,t?"Y  C\xE2mera   X  Especial":"Dire\xE7\xE3o",t?["A  Nitro    B  Drift"]:["Anal\xF3gico L \xB7 L3 rep\xF5e"],t?376:399,172,310)+Qt(t,278,t?"Olhar ao redor":"Direcional",t?["Anal\xF3gico R \xB7 R3 atr\xE1s"]:["\u2191 M\xFAsica    \u2193 Seguir","\u2194 Esquiva da Vespa"],t?451:456,250,351)+Qt(t,384,t?"Garagem":"Abrir controles",[t?"Start \xB7 Fora do VR":"Select / View"],544,168,396,384)).join("")}function QM(){let i=[["W","Acelerar"],["S","Frear e dar r\xE9"],["A  D","Virar"],["Shift","Nitro"],["Espa\xE7o","Drift"],["R","Menu de pausa"],["T","Seguir"],["Z  X","Esquiva da Vespa"],["C","Trocar c\xE2mera"],["Q","Olhar para tr\xE1s"],["G","Gravar drone"],["Esc","Garagem"]];return ht("M591 57Q485 64 485 178V279Q488 400 595 401Q699 402 705 277V180Q705 62 591 57Z","url(#face)","#9baec1",3)+ht("M590 63Q490 67 491 175V204L588 196Z","url(#shell)")+ht("M600 63Q701 67 699 175V204L601 196Z","url(#side)")+on(576,98,38,91,19,"#0e1723")+on(583,109,24,60,12,"url(#face)",an)+Array.from({length:6},(t,n)=>ht("M587 "+(117+9*n)+"h16","none","#748191")).join("")+Ct(537,154,"F",30,"#152034")+Ct(651,154,"E",30,"#152034")+Ct(595,253,"V",30,an)+Ct(595,282,"Especial",21)+Ct(595,306,"Clique central",19,rs)+Ct(595,351,"\u2194",31,an)+Ct(595,374,"Arrastar \xB7 Olhar",17)+Ct(486,37,"Metralhadora",22,rs)+Ct(711,37,"Arma equipada",22,an)+ht("M486 50l45 62","none",rs)+ht("M707 50l-53 62","none",an)+i.map(([t,n],s)=>{let r=s<6?20:859,o=34+70*(s%6);return on(r,o-23,100,48,8,"#10192b","#65798c")+on(r+3,o-21,94,39,6,"url(#face)")+Ct(r+50,o+6,t,22,s<6?rs:an)+Ct(r+118,o+8,n,23,dr,"start")}).join("")}function e1(){let i=on(295,72,610,300,35,"#111722","#8696ac")+on(306,83,588,278,26,"url(#sunset)")+ht("M306 195l53-34 29 18 54-45 51 45 26-7 52 33 103-61 38 22 41-24 75 32 66-24v179q0 32-26 32H332q-26 0-26-32Z","#964c35")+ht("M306 211l588-9v132q0 27-26 27H332q-26 0-26-27Z","#b97046")+ht("M575 207L414 361H760L618 207Z","#d89a64")+ht("M565 271l10-34h49l12 34","none","#202b3a",6)+on(555,260,90,35,6,"#1c2432")+on(561,265,78,12,3,"#2876e6")+[552,629].map(e=>on(e,270,20,38,3,"#151925")+on(e+1,273,18,5,2,"#ff584b")).join("")+on(332,101,84,30,6,"#141f30")+Ct(374,122,"DRONE",17)+on(766,101,108,30,6,"#16283e")+Ct(820,122,"C\xC2MERA",17)+on(788,165,86,32,6,"#123e52")+Ct(831,187,"SEGUIR",17,rs);for(let[e,t,n,s,r]of[[325,295,54,"\u25C0"],[386,295,54,"\u25B6"],[325,244,54,"\xAB"],[386,244,54,"\xBB"],[665,245,52,"ESP",an],[723,245,45,"TIRO","#c3381b"],[775,245,47,"ITEM","#06657b"],[828,245,54,"N\u2082O"],[690,298,74,"DRIFT"],[772,298,45,"R\xC9"],[823,298,59,"G\xC1S",an]])i+=on(e,t,n,40,9,r||"#1b2330")+Ct(e+n/2,t+26,s,17,r===an?"#151e2a":dr);return i+Qt(0,51,"Gravar v\xEDdeo",["Drone \xB7 Sem \xE1udio"],340,112,316)+Qt(0,154,"Olhar ao redor",["Arraste na pista"],479,201,336)+Qt(0,260,"Esquiva da Vespa",["\xAB   ou   \xBB"],323,263,312)+Qt(0,376,"Virar",["Segure \u25C0 ou \u25B6"],334,335,306)+Qt(1,51,"Trocar c\xE2mera",["Cabine ou externa"],329,114,297)+Qt(1,163,"Perseguir",["Toque em Seguir"],326,179,299)+Qt(1,257,"Combate e nitro",["Especial \xB7 Tiro","Arma equipada \xB7 Nitro"],320,265,298)+Qt(1,376,"Pilotagem",["Drift \xB7 R\xE9 \xB7 G\xE1s"],323,338,298)}var Xc=["Quest 3","GameSir","Teclado e mouse","Celular","Como jogar"],t1=["Menu ou Y pausa. Segure Y para o guia. Para repor o carro, abra o menu de pausa.","\u2190 \u2192 carro\u3000 \xB7\u3000 Anal\xF3gico D gira\u3000 \xB7\u3000 X modo\u3000 \xB7\u3000 Y arma\u3000 \xB7\u3000 A pilotar","Garagem \xB7 \u2190 \u2192 carro \xB7 Arraste para girar \xB7 T modo \xB7 E arma \xB7 Enter pilotar \xB7 H guia \xB7 M m\xFAsica.","Os bot\xF5es de toque aparecem em paisagem quando n\xE3o h\xE1 controle conectado.","Ao vencer ou perder, pressione A ou Enter para a revanche."],n1=[["Coroa","Passe pelo feixe dourado. Some 90 segundos de posse para vencer. Se o l\xEDder explodir, a coroa cai."],["Seguir","Com a dire\xE7\xE3o neutra, acelere at\xE9 9 km/h e mire no rival entre 6 e 135 m. Esterce para retomar o controle."],["Mira","O losango antecipa o disparo. Verde indica alinhamento. Voc\xEA controla os tiros e o acelerador."],["Arsenal","Escolha a arma na garagem. Caixas azuis trocam a carga. Cada carro tem um especial ofensivo com recarga pr\xF3pria."],["Domo","Volte ao centro quando a malha ficar laranja. O contato destr\xF3i o carro e devolve a coroa ao centro."],["Nitro e drone","Solte o nitro para recarregar. No modo tela, use Drone ou G para gravar sem \xE1udio. Salve o v\xEDdeo antes de sair."]];function tg(i,e){let t=0,n=i.querySelector("nav"),s=i.querySelector("article"),r=i.querySelector("aside"),o=[eg,JM,QM,e1];function a(l){t=(l+Xc.length)%Xc.length,Array.from(n.children).forEach((c,u)=>c.setAttribute("aria-pressed",u===t)),s.innerHTML=t===4?'<div class="rules">'+n1.map(([c,u],h)=>`<div><strong>0${h+1}\u3000${c}</strong><p>${u}</p></div>`).join("")+"</div>":`<svg role="img" aria-label="Comandos de ${Xc[t]}" viewBox="0 0 1200 440" xmlns="http://www.w3.org/2000/svg">${Qm}${o[t]()}</svg>`,r.textContent=t1[t],s.scrollTop=0}return Xc.forEach((l,c)=>{let u=document.createElement("button");u.textContent=l,u.onclick=()=>a(c),n.append(u)}),i.querySelector("#close").onclick=e,{open(l){i.hidden=!1,a(l),i.querySelector("#close").focus({preventScroll:!0})},move:l=>a(t+l)}}function ng(){return`<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1280" viewBox="0 0 1200 640">
 ${Qm}${on(2,2,1196,636,35,"#0c1626","#618099")}
 ${Ct(38,59,"CONTROLES",37,dr,"start")}${Ct(1162,57,"QUEST 3    /    PAUSA",25,an,"end")}
 ${ht("M38 85H1162M38 550H1162","none","#42546a")}
 <g transform="translate(0 93)">${eg()}</g>
 ${Ct(38,602,"Teste os bot\xF5es",26,rs,"start")}${Ct(1162,602,"Y   \u2022   Voltar \xE0 pista",27,an,"end")}
 </svg>`}function ig(i,e){let t=new at,n=[];t.name="Guia Quest",t.visible=!1,e.add(t),t.position.set(0,0,-1.64);let s=null,r=!1,o=!1,a=!1;function l(B,k,M){let N=new Fe(B,new qe({...k,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return N.renderOrder=1e4+M,N.frustumCulled=!1,t.add(N),N}function c(){if(t.children.length)return;l(new qn(5,16,12),{color:198419,side:Wt,opacity:.69},0);let B="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(ng()),k=new $i().load(B,()=>{o=!0});k.colorSpace=it,k.anisotropy=4,u=l(new xt(1.88,1.0026667),{map:k},1);for(let M=0;M<2;M++)for(let[N,Z,j,te,ce]of[[0,570,156,15,1.95],[1,482,254,24,1.45],[3,460,118,35,1],[4,468,186,22,1],[5,514,145,22,1]]){let se=l(new Ys(te*.001566667,.004,8,40),{color:M?16763698:4258559},2);se.position.set((M?600-Z:Z-600)*.001566667,(227-j)*.001566667,.004),se.scale.y=ce,n.push({ring:se,s:M,i:N})}}let u,h,d,p,g=0,x="",m={},f=!1,y=new Un,v=new P,_=new vt,A=["Continuar","Controles","Repor carro","Voltar \xE0 garagem","Sair do VR"],E=new P(0,1,0),R=new at;i.add(R);function w(B,k,M){let N=new Fe(B,new qe({color:k,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return N.renderOrder=1e4+M,N.visible=!1,R.add(N),N}let S=["left","right"].map((B,k)=>{let M=k?16763973:4779775,N=w(new Xn(.0016,.0016,1,8),M,4),Z=w(new qn(.009,12,8),M,5);return N.name="Raio "+B,Z.name="Cursor "+B,{line:N,dot:Z,side:B,color:M}});function b(){R.visible=!1}function U(B,k,M,N){R.visible=!0,i.updateWorldMatrix(!0,!0);let Z=-1,j=-1;for(let{side:te,color:ce,line:se,dot:I}of S){se.visible=I.visible=!1;let ue=Array.from(B.session.inputSources).find(de=>de.handedness===te&&de.targetRaySpace&&de.gamepad),ge=ue&&B.getPose(ue.targetRaySpace,k)?.transform;if(!ge)continue;v.set(0,0,-1).applyQuaternion(_.copy(ge.orientation)),y.ray.set(ge.position,v).applyMatrix4(i.matrixWorld);let he=y.intersectObject(x==="result"?D:x==="pause"?h:u,!1)[0],le=he?he.distance:1.35;if(se.visible=!0,se.scale.y=le,se.position.copy(ge.position).addScaledVector(v,le/2),se.quaternion.setFromUnitVectors(E,v),!he)continue;if(I.visible=!0,I.position.copy(ge.position).addScaledVector(v,le-.004),I.material.color.setHex(ce),x==="result"){let de=he.uv.x*1280-46,ke=(1-he.uv.y)*704;if(ke<570||ke>670||de<0||de>1188||de%608>580)continue;Z=Math.floor(de/608)}else{if(x!=="pause"||he.uv.x<.064||he.uv.x>.936)continue;let de=(1-he.uv.y)*1100-210;if(de<0||de>=A.length*144||de%144>128)continue;Z=Math.floor(de/144)}I.material.color.setHex(16777215);let Te=te==="left"?"l":"r";M[Te]&&!N[Te]&&j<0&&(j=Z)}return{hover:Z,chosen:j}}let D,F,z,H=["REPETIR","GARAGEM"];function W(B){if(!D){let M=document.createElement("canvas");M.width=1280,M.height=704,z=M.getContext("2d"),F=new Rt(M),F.colorSpace=it,D=l(new xt(1.48,.814),{map:F},3),D.name="Posse final",D.position.y=.228}let k=z;k.fillStyle="#091523",k.fillRect(0,0,1280,704),k.fillStyle="#ffca32",k.fillRect(0,0,1280,9),k.font="76px Race",k.fillText(B[0].me?"VIT\xD3RIA":"DERROTA",46,93),k.fillStyle="#cbdff2",k.font="bold 33px Bar",k.textAlign="right",k.fillText("COROA    /    TEMPO DE POSSE",1230,81),B.forEach(({me:M,name:N,slot:Z,seconds:j},te)=>{let ce=115+te*74;k.fillStyle=M?"#17475b":"#172c42",k.fillRect(46,ce,1188,66),k.fillStyle=te?"#acc4d7":"#ffcc39",k.fillRect(46,ce,8,66),k.textAlign="left",k.font="bold 44px Bar",k.fillText(te+1+"\xBA    "+(M?"VOC\xCA":"CPU "+Z)+"   /   "+N.toUpperCase(),82,ce+48,530),k.fillStyle="#091523",k.fillRect(620,ce+26,370,14),k.fillStyle=te?"#81deff":"#ffcc39",k.fillRect(620,ce+26,370*j/90,14),k.textAlign="right",k.fillText(j.toFixed(2).replace(".",",")+" s",1198,ce+48)}),k.textAlign="center",k.font="bold 48px Bar",H.forEach((M,N)=>{k.fillStyle=N===g?"#ffca32":"#294663",k.fillRect(46+N*608,570,580,100),k.fillStyle=N===g?"#081421":"white",k.fillText(M,336+N*608,635)}),k.textAlign="left",F.needsUpdate=!0}function Q(B){c(),b(),x="result",g=0,f=!0,t.visible=!0;for(let k of t.children)k.visible=!1;W(B),D.visible=!0}function G(B,k,M,N,Z,j){let{hover:te,chosen:ce}=U(B,k,{l:M?.buttons[0]?.value>.5,r:N?.buttons[0]?.value>.5},m),se=!!(N?.buttons[4]?.pressed||j?.buttons[0]?.pressed),I=!!(N?.buttons[5]?.pressed||j?.buttons[1]?.pressed),ue=M?.axes[2]||N?.axes[2]||j?.axes[0]||0,ge={a:se,b:I,axis:ue,l:M?.buttons[0]?.value>.5,r:N?.buttons[0]?.value>.5,hover:te},he=m;if(m=ge,f)return f=!!(se||I||ge.l||ge.r),-1;let le=g;return te>=0&&te!==he.hover&&(le=te),Math.abs(ue)>.62&&Math.abs(he.axis||0)<.62&&(le=ue>0?1:0),le!==g&&(g=le,W(Z)),ce>=0?ce:I&&!he.b?1:se&&!he.a?g:-1}function O(B){if(!h){let M=document.createElement("canvas");M.width=1e3,M.height=1100,p=M.getContext("2d"),d=new Rt(M),d.colorSpace=it,h=l(new xt(1.05,1.155),{map:d},3)}let k=p;k.fillStyle="#091626",k.fillRect(0,0,1e3,1100),k.fillStyle="#ffc538",k.fillRect(0,0,12,1100),k.font="bold 34px Bar",k.fillText("CROWN CRASH     /     QUEST 3",64,72),k.fillStyle="white",k.font="88px Race",k.fillText(B?"FIM DE PARTIDA":"PAUSA",64,170),A.forEach((M,N)=>{k.fillStyle=N===g?"#ffc538":"#182e47",k.fillRect(64,210+N*144,872,128),k.fillStyle=N===g?"#081524":"white",k.font="bold 45px Bar",k.fillText((N===g?"\u203A   ":"")+(B&&N===0?"Ver resultado":M),99,291+N*144)}),k.fillStyle="#93e0ff",k.font="bold 31px Bar",k.fillText("Anal\xF3gico + A    /    Aponte e use o gatilho",64,1e3),k.fillText("Menu ou Y para fechar",64,1051),d.needsUpdate=!0}function K(B,k,M,N){b(),t.children[0].visible=!0,D&&(D.visible=!1),x=B,t.visible=!0,f=!0,g=0,x==="pause"&&O(N),u.visible=x==="guide";for(let Z of n)Z.ring.visible=!1;h&&(h.visible=x==="pause"),t.updateWorldMatrix(!0,!0)}function ie(){b(),s=null,r=a=t.visible=f=!1,x="",m={}}function fe(){b(),x="",t.visible=!1,a=!0}function re(B,k,M,N,Z,j){let te=!!M?.buttons[5]?.pressed,ce=!!M?.buttons[7]?.pressed,se=!!N?.buttons[4]?.pressed,I=!!N?.buttons[5]?.pressed,ue=M?.axes[3]||N?.axes[3]||0,ge={down:te,menu:ce,a:se,b:I,stick:ue,l:(M?.buttons[0]?.value||0)>.5,r:(N?.buttons[0]?.value||0)>.5},he=m;m=ge;let le=se||I||ce||te||[M,N].some(tt=>tt&&(tt.buttons[0]?.value>.12||tt.buttons[3]?.pressed||tt.buttons[4]?.pressed||Math.hypot(tt.axes[2],tt.axes[3])>.3));if(a)return a=!!le,!0;if(!te&&r&&(r=!1,s=null),Z||ce&&!he.menu||t.visible&&te&&!he.down)return s=null,r=te,t.visible?fe():K(Z&&o?"guide":"pause",B,k,j.winner),!0;if(!t.visible)return te&&!r?(s??=performance.now(),performance.now()-s>=600&&(r=!0,K(o?"guide":"pause",B,k,j.winner))):!te&&s!==null&&(s=null,M&&K("pause",B,k,j.winner)),t.visible;let{hover:Te,chosen:de}=U(B,k,ge,he);if(x==="guide"){for(let{ring:tt,s:ct,i:L}of n){let T=ct?N:M;tt.visible=!!T&&(T.buttons[L]?.value>.12||L===3&&Math.hypot(T.axes[2],T.axes[3])>.35)}return!0}if(f)return f=!!le,!0;if(I&&!he.b)return fe(),!0;ge.hover=Te;let ke=g;return Te>=0&&Te!==he.hover&&(ke=Te),Math.abs(ue)>.65&&Math.abs(he.stick||0)<.65&&(ke=(g+Math.sign(ue)+A.length)%A.length),g!==ke&&(g=ke,O(j.winner)),se&&!he.a&&(de=g),de<0||(de===1?o&&K("guide",B,k,j.winner):(fe(),de===2&&!j.winner&&j.recover(),de===3&&(ie(),j.garage()),de===4&&j.exit())),!0}return{prepare:c,reset:ie,step:re,finish:Q,resultInput:G,get visible(){return t.visible},get page(){return x},get selected(){return g}}}var Ma=90;function sg(i){let e=new P,t=new P;return{spot:e,holder:null,winner:null,enabled:!1,reset(s,r,o,a=[s,r]){this.enabled=o,this.winner=this.holder=null,this.players=a;for(let l of a)l.possession=0;this.home()},home(){e.set(0,i(0,16)+1,16),t.copy(e)},drop(s,r=!1){this.holder===s&&(this.holder=null,r||Math.hypot(s.p.x,s.p.z)>200?this.home():e.copy(t),e.y=i(e.x,e.z)+1)},step(s){if(!this.enabled||this.winner)return;if(!this.holder){let o=16;for(let a of this.players){let l=a.p.distanceToSquared(e);a.group.visible&&a.dead<=0&&l<o&&(o=l,this.holder=a,t.copy(e))}}let r=this.holder;r&&(e.copy(r.p),r.ground>=2&&r.p.y-i(r.p.x,r.p.z)<2.6&&t.copy(r.p),r.possession+=s,r.possession>=Ma-1e-6&&(r.possession=Ma,this.winner=r))},bearing(s){let r=this.holder===s?s.enemy.p:e;if(this.holder===s&&!s.enemy.group.visible)return"PROTEJA";let o=r.x-s.p.x,a=r.z-s.p.z,l=Math.atan2(s.dir.x*a-s.dir.z*o,s.dir.x*o+s.dir.z*a);return["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(8+Math.round(l*4/Math.PI))%8]+" "+Math.round(Math.hypot(o,a))+" m"}}}function rg(i){let e=new at,t=[],n=[];for(let l=0;l<16;l++){let c=l*Math.PI/8,u=l%2?.37:1;t.push(.83*Math.sin(c),0,.83*Math.cos(c),Math.sin(c),u,Math.cos(c));let h=l*2,d=(h+2)%32;n.push(h,d,h+1,h+1,d,d+1)}let s=new gt;s.setAttribute("position",new nt(t,3)),s.setIndex(n),s.computeVertexNormals();let r=new jt({color:16759312,emissive:16755712,emissiveIntensity:1.16,metalness:.61,roughness:.24,side:Gt});e.add(new Fe(s,r));let o=new Fe(new Ys(.83,.11,6,32),r);o.rotation.x=Math.PI/2,e.add(o);let a=new Fe(new Xn(.12,1,14,10),new qe({color:16761392,transparent:!0,opacity:.22,depthWrite:!1,blending:_n}));return a.position.y=5,e.add(a),i.add(e),(l,c,u,h)=>{e.visible=u&&l.enabled&&!h,e.visible&&(a.visible=!l.holder,e.position.copy(l.spot),e.position.y+=(l.holder?2.65:1.05)+Math.sin(c*3)*.18,e.scale.setScalar(l.holder?.83:1.35),e.rotation.y=c*1.8)}}function og(i,e=!1){let t=document.createElement("canvas");t.width=1024,t.height=160;let n=t.getContext("2d"),s=new Rt(t);s.colorSpace=it;let r=new Fe(new xt(e?.39:.278,e?.061:.06),new qe({map:s,toneMapped:!1,depthTest:!e,depthWrite:!1,transparent:!0}));r.name=e?"Resultado VR":"Placar VR",e?(r.position.set(0,-.108,-.69),r.renderOrder=999):(r.position.set(-.344,-.116,-.695),r.rotation.y=.32),r.visible=!1,i.add(r);let o="";return(a,l,c)=>{r.visible=a,!(!a||o===l+c)&&(o=l+c,n.fillStyle="#091420",n.fillRect(0,0,1024,160),n.textAlign="center",n.font="bold 58px sans-serif",n.fillStyle="#ffcc32",n.fillText(l,512,66,992),n.font="bold 50px sans-serif",n.fillStyle="#baf5ff",n.fillText(c,512,135,992),s.needsUpdate=!0)}}var ba=Ge.clamp;function Yc(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function i1(){let e=Yc(822),t=new Float32Array(256*256),n=new Uint8Array(256*256*4);for(let o=4;o<=128;o*=2){let a=Float32Array.from({length:o*o},()=>e()-.5);for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=c*o/256,h=l*o/256,d=Math.floor(u),p=Math.floor(h),g=u-d,x=h-p,m=g*g*(3-2*g),f=x*x*(3-2*x),y=(d+1)%o,v=(p+1)%o;t[l*256+c]+=((1-f)*((1-m)*a[p*o+d]+m*a[p*o+y])+f*((1-m)*a[v*o+d]+m*a[v*o+y]))*(4/o)**.62}}let s=(o,a)=>t[(o&255)+256*(a&255)];for(let o=0;o<256*256;o++){let a=o%256,l=o>>8;n[o*4]=ba(128+820*(s(a+1,l)-s(a-1,l)),0,255),n[o*4+1]=ba(128+820*(s(a,l+1)-s(a,l-1)),0,255),n[o*4+2]=ba(128+t[o]*178,0,255),n[o*4+3]=ba(128+550*(s(a,l)-s(a+4,l+3)),0,255)}let r=new Hn(n,256,256);return r.wrapS=r.wrapT=hn,r.generateMipmaps=!0,r.magFilter=St,r.minFilter=hh,r.needsUpdate=!0,r}function ag(i,e,t){let n=e.geometry.attributes.position,s=129,r=new Uint8Array(s*s);for(let g=0;g<n.count;g++){let x=Math.round(n.getX(g)/4)+64,m=Math.round(n.getZ(g)/4)+64;r[m*s+x]=ba(-n.getY(g)*700,0,255)}let o=new Hn(r,s,s,so);o.magFilter=o.minFilter=St,o.needsUpdate=!0;let a=document.createElement("canvas");a.width=a.height=256;let l=a.getContext("2d"),c=new Rt(a);c.flipY=!1,c.generateMipmaps=!1,c.minFilter=St,l.fillStyle="black",l.fillRect(0,0,256,256);let u={time:{value:0},bed:{value:o},detail:{value:i1()},tracks:{value:c}};i.material=new kt({uniforms:u,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 worldPos;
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
 }`}),i.renderOrder=-1;let h=0,d=0,p=new P;return(g,x)=>{if(u.time.value=g,g-h<1/32)return;let m=g-h;h=g,d>0&&(l.fillStyle="rgba(0,0,0,"+(1-Math.exp(-m*2.25))+")",l.fillRect(0,0,256,256),d-=m,c.needsUpdate=!0,d<=0&&(l.fillStyle="black",l.fillRect(0,0,256,256)));for(let f of t){if(!x||!f.group.visible||!f.wet||!f.ground||f.vel.length()<.7)continue;let y=Math.min(1,f.vel.length()/17);for(let v=0;v<4;v++){if(!f.vc.GetWheel(v).HasContact())continue;f.wheels[v].getWorldPosition(p);let _=(p.x-4)*256/46,A=(p.z+19)*256/46;l.save(),l.translate(_,A),l.rotate(-Math.atan2(f.vel.x,f.vel.z)),l.fillStyle="rgba(255,255,255,"+(.27+.68*y)+")",l.beginPath(),l.ellipse(0,-2,f.k?3:2,3+y*6,(v%2?-1:1)*.41,0,Math.PI*2),l.fill(),l.restore()}d=2,c.needsUpdate=!0}}}function lg(i,e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));for(let[s,[r,o]]of Object.entries(n)){let[a,l]=s.split("/"),c=i[a].getObjectByName(l),u=4+t;u+=r,(c.isMesh?[c]:c.children).forEach(({geometry:d,material:p},g)=>{let x=o[g];if(d.attributes.position.count!==x)throw Error("Bake incompat\xEDvel \u2022 "+s);let m=new Uint8Array(3*x),f=new Uint8Array(e,u,x);for(let y=0;y<x;y++)m.fill(f[y],3*y,3*y+3);u+=x,d.setAttribute("color",new mt(m,3,!0)),p.vertexColors=!0})}}function cg(){let e=Yc(691),t=new Uint8Array(256*256*4),n=new Float32Array(256*256);for(let a of[4,8,16,32,64,128,256]){let l=Float32Array.from({length:a*a},()=>e()-.5);for(let c=0;c<256;c++)for(let u=0;u<256;u++){let h=u*a/256,d=c*a/256,p=Math.floor(h),g=Math.floor(d),x=(p+1)%a,m=(g+1)%a,f=h-p,y=d-g;f*=f*(3-2*f),y*=y*(3-2*y),n[c*256+u]+=((1-y)*(l[g*a+p]*(1-f)+l[g*a+x]*f)+y*(l[m*a+p]*(1-f)+l[m*a+x]*f))*(4/a)**.46}}let s=(a,l)=>n[(l&255)*256+(a&255)],r=a=>Ge.clamp(a,0,255);for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=4*(a*256+l);t[c]=r(128+(s(l+1,a)-s(l-1,a))*596),t[c+1]=r(128+(s(l,a+1)-s(l,a-1))*596),t[c+2]=r(128+s(l,a)*150),t[c+3]=r(127+170*(e()-.5))}let o=new Hn(t,256,256);return o.wrapS=o.wrapT=hn,o.generateMipmaps=!0,o.minFilter=yn,o.magFilter=St,o.needsUpdate=!0,o}function ug(i,e){let t=i.material,n=i.geometry,s=t.name.startsWith("Strata"),r=["Tread","Rubber"].includes(t.name),o=["Cobalt","Inferno","Ochre","Volta","Laguna","Copper","Sulfur","Pearl"].includes(t.name);if(s||r||o){if(!n.userData.projected){let a=n.attributes.position,l=n.attributes.normal,c=new Float32Array(a.count*2),u=s?.092:r?3.4:1.3;for(let h=0;h<a.count;h++){let d=Math.abs(l.getX(h)),p=Math.abs(l.getY(h)),g=Math.abs(l.getZ(h));c[h*2]=(d>p&&d>g?a.getZ(h):a.getX(h))*u,c[h*2+1]=(p>d&&p>g?a.getZ(h):a.getY(h))*u}n.setAttribute("uv1",new mt(c,2)),n.userData.projected=!0}t.normalMap=e,t.normalScale.setScalar(s?.48:r?.32:.028),t.roughnessMap=e,t.roughness=s?.92:r?.9:t.name==="Sulfur"?.35:.32,t.onBeforeCompile=a=>{Qh(a),a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`
   vec4 patchTex=texture2D(roughnessMap,vRoughnessMapUv);
   float roughnessFactor=roughness*(.55+.51*patchTex.b+.15*patchTex.a);
   diffuseColor.rgb*=.99+${s?".48":r?".21":".052"}*(patchTex.b-.5);
  `)},t.customProgramCacheKey=()=>s?"rock12":r?"tyre12":"coat12"}}function hg(i,e,t,n){let s=new rn(new xt(1,1).rotateX(-Math.PI/2),new qe({map:t,transparent:!0,depthWrite:!1,color:1969684,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-2}),e.length*4);s.frustumCulled=!1,s.instanceMatrix.setUsage(ts),i.add(s);let r=new P,o=new Be;return()=>{s.count=0;for(let a of e)if(a.group.visible&&a.ground){let l=a.k===1?1.32:.84;for(let c=0;c<4;c++){if(!a.vc.GetWheel(c).HasContact())continue;r.copy(a.wheels[c].position).applyQuaternion(a.group.quaternion).add(a.p);let{x:u,z:h}=r,d=n(u,h);r.y-d>1.05||(o.makeScale(l,1,l),o.elements[1]=l*(n(u+.5,h)-n(u-.5,h)),o.elements[9]=l*(n(u,h+.5)-n(u,h-.5)),s.setMatrixAt(s.count++,o.setPosition(u,d+.018,h)))}}s.instanceMatrix.needsUpdate=!0}}function dg(i,e,t){let n=Yc(831),s=new ut,r=[];for(let p=0;p<8;p++){let g=n()*6.28,x=.22*Math.sin(g),m=.22*Math.cos(g),f=.32+n()*.51;r.push(x-.037,0,m,x+.037,0,m+.041,x*2.1,f,m*2.1)}let o=new gt;o.setAttribute("position",new nt(r,3)),o.computeVertexNormals();let a=new rn(o,new Yn({color:11963209,side:Gt}),1500),l=new rn(new na(1,0),new Yn({color:10706491}),800);a.count=l.count=0;let c=new De;for(let[p,,g,x,m,f,y=0]of e)if(!(m<15||x<6||f<6))for(let v=0;v<76;v++){let _=n()*6.28,A=1.03+n()**2*.48,E=Math.cos(_)*x*A*.6,R=Math.sin(_)*f*A*.6,w=p+E*Math.cos(y)+R*Math.sin(y),S=g-E*Math.sin(y)+R*Math.cos(y),b=v%3?a:l,U=.32+n()*.85;s.position.set(w,t(w,S)-.063,S),s.rotation.set(0,n()*6.28,0),b===a?s.scale.setScalar(U):s.scale.set(U*.63,U*.33,U*.42),s.updateMatrix(),b.setColorAt(b.count,c.setScalar(.44+n()*.78)),b.setMatrixAt(b.count++,s.matrix)}let u=[a,l].map(p=>(p.receiveShadow=!0,i.add(p),{b:p,n:p.count,mat:p.instanceMatrix.array.slice(),rgb:p.instanceColor.array.slice()})),h=new P(1/0,0,0),d;return(p,g)=>{if(!(g===d&&(!g||p.distanceToSquared(h)<64))){d=g,h.copy(p);for(let{b:x,n:m,mat:f,rgb:y}of u){let v=0;for(let _=0;_<m;_++){let A=16*_,E=f[A+12]-p.x,R=f[A+14]-p.z;if(!(g&&E*E+R*R>11025)){for(let w=0;w<16;w++)x.instanceMatrix.array[v*16+w]=f[A+w];for(let w=0;w<3;w++)x.instanceColor.array[v*3+w]=y[_*3+w];v++}}x.count=v,x.visible=v>0,x.instanceColor.needsUpdate=x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere()}}}}function fg(i,e,t){let n=[[.46,.12,1.982,.46,.38,-1.994],[1.018,.346,2.491,1.161,.66,-2.61],[.731,.31,2.51,.801,.21,-2.522],[.616,.239,2.353,.814,.227,-2.486],[.989,.047,2.32,.66,.43,-2.253]],s=new Js,r=new xt;s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv);let o=()=>new Wn(new Float32Array(128),4).setUsage(ts),a=o(),l=o();s.setAttribute("spot",a),s.setAttribute("rgba",l);let c=new Fe(s,new kt({uniforms:{halo:{value:t}},transparent:!0,blending:_n,depthWrite:!1,vertexShader:`attribute vec4 spot,rgba;varying vec4 ink;varying vec2 st;
  void main(){vec4 v=viewMatrix*vec4(spot.xyz,1.);v.xy+=position.xy*spot.w;ink=rgba;st=uv;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform sampler2D halo;varying vec4 ink;varying vec2 st;
  void main(){float s=texture2D(halo,st).a;gl_FragColor=vec4(ink.rgb,ink.a*s*s);}`}));c.frustumCulled=!1,i.add(c);let u=new P,h=[],d=[];for(let x of e)x.group.traverse(m=>{m.material?.name==="Tail"&&(h[x.slot??x.k]=m.material),m.material?.name==="Ion"&&(d[x.slot??x.k]=m.material)});let p;function g(x,m,f,y,v,_,A,E,R){u.set(m,f,y).applyQuaternion(x.group.quaternion).add(x.p),a.setXYZW(p,u.x,u.y,u.z,v),l.setXYZW(p++,_,A,E,R)}return x=>{p=0;for(let m of e)if(m.group.visible){let[f,y,v,_,A,E]=n[m.k],R=m.dodgeTicks>0||m.nitro;h[m.slot??m.k]&&(h[m.slot??m.k].emissiveIntensity=m.brakeLight?5:1.15),d[m.slot??m.k]&&(d[m.slot??m.k].emissiveIntensity=R?3.8:1.12);for(let w of[-1,1])g(m,f*w,y,v,.76,.74,.89,1,.37),g(m,_*w,A,E,m.brakeLight?.97:.57,1,.11,.025,m.brakeLight?.88:.42),m.k===1&&g(m,.938*w,1.814,.519,.78,1,.41,.04,.14+.71*Math.pow(.5+.5*w*Math.sin(x*6),4)),m.k===4&&g(m,.658*w,.08,-2.384,R?1.19:.82,.03,.79,1,R?.76:.32)}s.instanceCount=p,a.needsUpdate=l.needsUpdate=!0}}function Qh(i){i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",$e.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z=1.;mapN.xy *= normalScale;"))}function pg(i,e){return i.k!==2||i.dead>0?!1:(i.coolRepair=Math.max(0,(i.coolRepair||0)-e),i.coolRepair||i.hp>=(i.maxHP||100)||i.ground<3||i.vel.lengthSq()>6.25?(i.repair=0,!1):(i.repair=(i.repair||0)+e,i.repair+1e-6<3?!1:(i.hp=Math.min(i.maxHP||100,i.hp+22),i.coolRepair=26,i.repair=0,!0)))}var Ri=(...i)=>new P(...i),Kc=()=>new vt,_g=Ri(1,0,0),zw=Ri(0,1,0),s1=Ri(0,0,1),Ts=Math.PI,ed=Ri(0,-.379,-.458),Zc=Kc().setFromAxisAngle(_g,-.29),r1=Zc.clone().invert(),mg=Ri(.416,-.42,-.31),td=Ri(.416,-.285,-.279),nd=.181,Sa=1.36,Ta=Ge.clamp,gg=i=>Math.atan2(Math.sin(i),Math.cos(i));function o1(){let i=[-1,1].map(t=>({sign:t,held:!1,near:!1,pos:Ri(),q:Kc(),tracked:!1,anchor:0,releaseTime:0,missing:0,lever:!1})),e={hands:i,angle:0,manual:!1,reset(){e.manual=!1,e.angle=e.pull=0,e.brake=!1;for(let t of i)t.held=t.near=t.tracked=!1,t.grip=t.releaseTime=t.missing=0,t.lever=t.released=!1,t.was=void 0},step(t,n,s,r){let o=0,a=0,l=!1;s=Math.min(s,.05),e.pull=e.pull||0,r&&(e.manual=!1);for(let u of i){let h=t?.[u.sign<0?0:1];if(!h||r){if(u.missing+=s,!r&&u.tracked&&u.missing<.35)continue;u.held=u.lever=u.tracked=u.near=!1,u.grip=u.releaseTime=u.trigger=0,u.touch=!1;continue}let d=u.missing>0;u.missing=0,u.tracked=!0,u.pos.copy(h.pos),u.q.copy(h.q),u.grip=h.grip,u.trigger=h.trigger,u.touch=h.touch,u.releaseTime=u.grip<.28?u.releaseTime+s:0,u.grip<.28&&(u.lever=u.released=!1,u.releaseTime>=.055&&(u.held=!1));let p=u.sign===1&&u.pos.distanceTo(td)<.105;if(p&&!u.released&&!u.held&&!u.lever&&u.grip>.58&&(u.lever=!0,u.startZ=u.pos.z,e.manual=!0,h.pulse?.()),u.lever&&u.pos.distanceTo(td)>.28&&(u.lever=!1,u.released=!0),u.lever){u.near=!0;continue}let g=u.pos.clone().sub(ed).applyQuaternion(r1),x=Math.atan2(g.y,g.x),m=Math.hypot(g.x,g.y),f=Math.hypot(m-nd,g.z);if(u.near=p||f<(u.near?.13:.115)&&m>.085,u.held&&f>.3&&(u.held=!1),!u.released&&!p&&!u.held&&u.near&&u.grip>.58){let y=i[u.sign<0?1:0];(!y.held||Math.abs(gg(x-y.anchor-e.angle))>.61)&&(u.held=!0,u.rebase=!1,u.anchor=u.reference=x-e.angle,e.manual=!0,h.pulse?.())}if(u.held){if(m<.055||u.releaseTime){u.rebase=!0;continue}let y=gg(x-u.reference-e.angle);d||u.rebase?(u.reference=x-e.angle,u.rebase=!1,l=!0):o+=Ta(y,-.5,.5),a++}}let c=i[1];if(e.pull=Ge.damp(e.pull,c.lever?Ta((c.pos.z-c.startZ-.01)/.09,0,1):0,28,s),e.brake=c.lever&&e.pull>(e.brake?.25:.48),a){let u=l?0:o/a,h=Math.sign(u)*Math.max(0,Math.abs(u)-.024),d=1-Math.exp(-s*(18+Math.min(32,Math.abs(h)*190)));e.angle=Ta(e.angle+Ta(h*d,-8*s,8*s),-Sa,Sa)}else{if(i.some(u=>u.held))return-e.angle/Sa;e.angle=Ge.damp(e.angle,-Sa*n,17,s)}return a?-e.angle/Sa:n}};return e}function yg(i,e,t){let n=i.geometry,s=n.attributes.position;n.computeBoundingBox();let r=n.boundingBox.max.x,o=n.boundingBox.max.y,a=[];for(let u=0;u<s.count;u++)a.push(.5+.5*s.getX(u)/r,.5+.5*s.getY(u)/o);n.setAttribute("uv",new nt(a,2));let l=document.createElement("canvas");l.width=e,l.height=t;let c=new Rt(l);return c.colorSpace=it,c.generateMipmaps=!1,c.minFilter=St,i.material=new qe({map:c,toneMapped:!1}),{c:l.getContext("2d"),map:c}}function An(i,e,t,n,s,r="#edf7ff",o="Bar"){i.fillStyle=r,i.font=s+"px "+o+",sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}function xg(i,e){let{c:t,map:n}=yg(i,512,512),s=e?8:200,r=document.createElement("canvas");r.width=r.height=512;let o=r.getContext("2d"),a="",l="";return function(c,u,h){let d=u+(h?e?Math.round(h.heat*100)+"/"+h.hot:Math.ceil(h.recharge*30/13)+"/"+Math.ceil(h.recharge):Math.round(c*400/s));if(d!==l){if(l=d,h){t.fillStyle="#071118",t.fillRect(0,0,512,512);let p=e?h.heat:1-(h.recharge||0)/13,g=e?h.hot?"#ff4826":u:"#73f9ff";t.lineWidth=29;for(let x=0;x<30;x++){let m=Ts*(.72+x*.052);t.strokeStyle=x/30<p?g:"#223844",t.beginPath(),t.arc(256,256,214,m,m+.041*Ts),t.stroke()}An(t,e?"CALOR":"DESVIO",256,152,50,g),An(t,e?Math.round(p*100)+"%":h.recharge>0?Math.ceil(h.recharge)+"s":"OK",256,264,137,"#ffffff","Race"),An(t,e?"CANH\xD5ES":"VETOR",256,363,37,g),n.needsUpdate=!0;return}if(a!==u){a=u,o.fillStyle="#07101b",o.fillRect(0,0,512,512),o.save(),o.translate(256,256);for(let p=0;p<=40;p++){let g=Ts*(.74+1.52*p/40),x=Math.cos(g),m=Math.sin(g),f=p%5===0;o.strokeStyle=p>32?"#ff5334":f?"#f5fcff":a,o.lineWidth=f?9:4,o.beginPath(),o.moveTo(x*236,m*236),o.lineTo(x*(f?197:216),m*(f?197:216)),o.stroke(),f&&An(o,String(s*p/40),x*162,m*162,38)}o.restore(),An(o,e?"RPM \xD7 1000":"KM/H",256,364,28,u),An(o,e?"TWIN TAILS":"RACING",256,406,22,"#a9b8c4")}t.drawImage(r,0,0),t.save(),t.translate(256,256),t.rotate(Ts*(.74+1.52*Ta(c/s,0,1))),t.fillStyle="#ff5237",t.beginPath(),t.moveTo(-37,-11),t.lineTo(220,0),t.lineTo(-37,11),t.fill(),t.restore(),t.fillStyle="#b0c1ca",t.beginPath(),t.arc(256,256,19,0,2*Ts),t.fill(),n.needsUpdate=!0}}}function vg(i,e){let t=new at,n=new at,s=i.getObjectByName("Rim"),r=i.getObjectByName("Interior"),o=i.getObjectByName("Shaft"),a=i.getObjectByName("Display"),l=i.getObjectByName("Dial"),c=l.clone();t.name="Cabine",t.rotation.y=Ts,t.add(r,n,a,l,c),n.position.copy(ed),n.quaternion.copy(Zc),n.add(o,s),a.position.set(0,-.211,-.615),l.position.set(-.315,-.365,-.56),c.position.set(.315,-.365,-.56);let u=xg(l,!0),h=xg(c,!1),{c:d,map:p}=yg(a,1024,320),g=new Set,x=new Set;for(let w of[r,s,o])w.traverse(S=>{if(!S.isMesh)return;let b=S.material,U={Carbon:"weave",Hide:"hide",Grip:"hide",Treadplate:"tread",Nickel:"brushed",Gunmetal:"brushed"}[b.name];if(U){let D=uo(U);b.map=D.map,b.roughnessMap=D.map,b.normalMap=D.normalMap,b.normalScale.setScalar(U==="tread"?.95:U==="brushed"?.33:.49)}b.name==="Trim"&&g.add(b),b.name==="Signal"&&x.add(b),b.envMapIntensity=.64});let m=i.getObjectByName("Handbrake");m&&t.add(m);let f=o1();for(let w of f.hands){let S=new at,b=new at;t.add(S,b),w.animate=Om(e,S,b),w.glove=S,w.arm=b,w.snap=Ri(),w.free=Ri(),w.target=Kc(),w.seatPos=Ri(),w.seatQ=Kc()}let y=-1,v,_=-1,A="";function E(w){if(w.group!==t.parent&&w.group.add(t),t.position.set(0,w.k===4?.886:w.k===3?.943:w.k===2?1.071:w.k?1.048:.974,w.k===4?-.321:w.k===3?-.501:w.k===2?1.08:-.29),w.k!==y){y=w.k,v=w.k===4?"#ffdf10":w.k===3?"#ffae54":w.k===2?"#62ffcb":w.k?"#ffc342":"#43edff";for(let S of g)S.color.set(w.k===4?16764416:w.k===3?15357473:w.k===2?372116:w.k?16756748:425451);for(let S of x)S.color.set(v),S.emissive.set(v),S.emissiveIntensity=1.1}}function R(w,S,b,U,D,F,z){E(w),s.rotation.z=f.angle;let H=f.hands[1].lever?f.pull:w.brakeLight&&w.handbrake?1:0;m&&(m.rotation.x=Ge.damp(m.rotation.x,.76*H,24,S));for(let B of f.hands){if(B.vrLighting!==U){B.vrLighting=U;for(let te of[B.arm,B.glove])te.traverse(ce=>{ce.isMesh&&(ce.castShadow=ce.receiveShadow=!U)})}let k=!U||D||!B.tracked&&!f.manual&&(!B.was||B.was==="wheel"),M=B.lever||k&&B.sign>0&&w.handbrake;B.arm.visible=B.glove.visible=!0;let N=k||B.held||M;if(M)B.target.setFromAxisAngle(_g,m?.rotation.x||0),B.snap.copy(td).sub(mg).applyQuaternion(B.target).add(mg);else if(N){let te=B.held?B.anchor+f.angle:(B.sign<0?Ts:0)+f.angle;B.snap.set(nd*Math.cos(te),nd*Math.sin(te),0).applyQuaternion(Zc).add(ed),B.target.setFromAxisAngle(s1,te-(B.sign<0?Ts:0)).premultiply(Zc)}else{let te=!B.tracked,ce=B.was?1-Math.exp(-(te?7:75)*S):1;B.seatPos.lerp(te?B.free.set(.26*B.sign,-.49,-.19):B.pos,ce),B.seatQ.slerp(te?B.target.identity():B.q,ce),B.target.copy(B.seatQ).premultiply(z),B.snap.copy(B.seatPos).applyQuaternion(z).sub(B.free.set(.046*B.sign,0,.024).applyQuaternion(B.target))}N&&B.tracked&&(B.seatPos.copy(B.pos),B.seatQ.copy(B.q));let Z=M?"lever":N?"wheel":"free";B.was!==Z&&(B.blend=B.was===void 0?0:.085),B.blend=Math.max(0,B.blend-S);let j=B.blend?1-Math.exp(-40*S):1;B.glove.position.lerp(B.snap,j),B.glove.quaternion.slerp(B.target,j),B.was=Z,B.animate(B.sign,B.trigger||0,B.grip||0,B.touch?1:0,N,M,B.near,S)}if(b-_<.05)return;_=b;let W=Math.round(w.vel.length()*3.6),Q=w.drive.GetEngine().GetCurrentRPM(),G=w.drive.GetTransmission().GetCurrentGear(),O=w.k===4?w:null;h(W,v,O),u(Q/1e3,v,O);let K=w.wallDistance<49?"DOMO "+Math.ceil(w.wallDistance)+" M":Hc(w)||(w.repair?"REPARO "+Math.floor(w.repair*100/3)+"%":F),ie=w.k===3?w.surge>0?"V8  \u2022  BOOST":w.rest>0?"V\xC1CUO "+Math.ceil(w.rest)+"s":"V\xC1CUO OK":O?w.nitro?"BOOST":w.dodgeTicks?"DESVIO":"EV  \u2022  AWD":Math.round(Q)+" RPM",fe=[w.k,W,G,K,ie,Math.ceil(w.shield),Math.ceil(w.hp),Math.round(w.boost),Math.ceil(w.hp/5),Math.ceil(w.boost/5)].join("|");if(fe===A)return;A=fe,d.fillStyle="#050f19",d.fillRect(0,0,1024,320),d.fillStyle="#152633",d.fillRect(310,0,404,161),An(d,String(W),479,77,147,"white","Race"),An(d,"KM/H",646,107,36),An(d,w.k===4?"VESPA / 27":w.k===3?"BRASA / 21":w.k===2?"MAR\xC9  /  08":w.k?"TITAN  /  12":"NOMAD  /  07",146,38,42,v),An(d,"MARCHA",109,119,34),An(d,G<0?"R":w.k===4?"D":G||"N",229,108,89,v,"Race"),An(d,K,870,43,42,w.wallDistance<49?"#ff633b":"#ffce54"),An(d,ie,870,122,w.k>=3?36:47);function re(B,k,M,N,Z){An(d,k+Math.ceil(M),B+95,182,38,Z);for(let j=0;j<19;j++)d.fillStyle=M>j*N/19?Z:"#253647",d.fillRect(B+j*10,208,8,26)}re(12,"N\u2082O ",w.boost,100,"#ffbe32"),re(613,"HP ",w.hp,w.maxHP,"#51ffbb"),re(820,"BL ",w.shield,w.maxShield,"#6edfff"),p.needsUpdate=!0}return{root:t,wheel:f,update:R,attach:E}}var Ci=(...i)=>new P(...i);function Mg(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new Rt(n);return r.colorSpace=it,r.anisotropy=4,r}function id(i){let e=i.geometry,t=e.attributes.position;e.computeBoundingBox();let n=[],s=e.boundingBox.max;for(let r=0;r<t.count;r++)n.push(.5+.5*t.getX(r)/s.x,.5+.5*t.getY(r)/s.y);return e.setAttribute("uv",new nt(n,2)),i}function a1(i,e,t,n,s,r,o){i.fillStyle=s,i.fillRect(0,0,e,t),i.save(),i.transform(1,0,-.19,1,t*.1,0),i.fillStyle=r;for(let a of[13,48,83,e-101,e-66,e-31])i.fillRect(a,0,21,t);i.textAlign="center",i.font="italic 1000 139px sans-serif",i.fillText(n,e/2,161,e-266),i.font="bold 33px sans-serif",i.fillStyle="#fff5e1",i.fillText(o,e/2,214),i.restore()}function bg(i,e,t,n,s,r){let o=[["TWIN TAILS","#111623","#ffb920","M O T O R S P O R T"],["RIFT","#dd331d","#fff5d7","OFF-ROAD  \u2022  TIRES"],["VOLTZ","#0d3439","#58ffcf","ENERGY    //    RACING"],["APEX 98","#1e307c","#fff","PERFORMANCE   FUELS"]],a=id(e("Board")),l=e("Rail"),c=new Be;function u(B,k,M,N){let Z=new rn(B.geometry,M?new qe({map:M,toneMapped:!1}):B.material,k.length);k.forEach(([j,te,ce,se],I)=>{c.makeRotationY(se).setPosition(j,te,ce),Z.setMatrixAt(I,c.multiply(new Be().makeTranslation(0,0,N)))}),i.add(Z)}l.traverse(B=>{B.isMesh&&u(B,r,null,0)}),o.forEach((B,k)=>u(a,r.filter((M,N)=>N%4===k),Mg(1024,256,(M,N,Z)=>a1(M,N,Z,...B)),.072));let h=n?448:768,d=h*9/16,p=new Gn(h,d,{depthBuffer:!0});p.texture.colorSpace=it;let g=new Lt(54,16/9,.4,510),x=id(e("Screen"));x.material=new qe({map:p.texture,toneMapped:!1});let m=id(e("Board"));m.material=new qe({map:Mg(768,192,(B,k,M)=>{B.fillStyle="#ca181b",B.fillRect(0,0,k,M),B.fillStyle="white",B.font="900 104px sans-serif",B.fillText("\u25CF AO VIVO",49,134)}),toneMapped:!1});let f=new at;i.add(f);for(let[B,k,M]of[[35,41,Math.PI+.57],[-32,-57,.51]]){let N=e("Stage");N.position.set(B,10.54,k),N.rotation.y=M,i.add(N);for(let Z of[-1,1]){let j=new at,te=x.clone(),ce=m.clone();j.position.copy(N.position),j.rotation.y=M+(Z===1?0:Math.PI),te.position.z=.636,ce.position.set(-6.84,4.28,.68),ce.scale.setScalar(.303),j.add(te,ce),f.add(j)}for(let Z of[-1,1])s.push([B+9.5*Z*Math.cos(M),4,k-9.5*Z*Math.sin(M),2,13,2])}let y=document.getElementById("record"),v=document.getElementById("clip"),_=document.createElement("canvas"),A=_.getContext("2d",{alpha:!1}),E=n?1280:1920,R=E*9/16,w=30,S=null,b,U=0,D=!0,F=0;y.hidden=!(window.MediaRecorder&&_.captureStream);function z(){let B=S;B&&(S=null,U=0,p.setSize(h,d),y.textContent="\u25CF Drone",y.classList.remove("live"),B.rec.state==="recording"?(y.disabled=!0,B.rec.stop()):B.stream.getTracks().forEach(k=>k.stop()))}y.onclick=()=>{if(S)return z();let B;try{_.width=E,_.height=R,B=_.captureStream(w);let k=new MediaRecorder(B,{videoBitsPerSecond:n?75e5:14e6}),M={rec:k,stream:B,seq:0,shown:0,slots:Array.from({length:2},()=>{let Z=A.createImageData(E,R);return{pixels:Z,bytes:new Uint8Array(Z.data.buffer),busy:!1}}),row:new Uint8Array(E*4)},N=[];k.ondataavailable=Z=>{Z.data.size&&N.push(Z.data)},k.onstop=()=>{y.disabled=!1,B.getTracks().forEach(Z=>Z.stop()),S===M&&z(),N.length&&(b&&URL.revokeObjectURL(b),b=URL.createObjectURL(new Blob(N,{type:k.mimeType})),v.download="Crown-Crash-Drone-"+R+"p."+(k.mimeType.includes("mp4")?"mp4":"webm"),v.href=b,v.hidden=!1)},p.setSize(E,R),U=0,S=M,y.classList.add("live"),y.textContent="\u25A0 Parar \xB7 "+R+"p"}catch(k){B?.getTracks().forEach(M=>M.stop()),z(),console.warn("Drone",k),y.hidden=!0}};function H(B,k){let M=++B.seq,{pixels:N,bytes:Z}=k,j=B.row,te=j.length;k.busy=!0,t.readRenderTargetPixelsAsync(p,0,0,E,R,Z).then(()=>{if(!(S!==B||M<=B.shown)){for(let ce=0,se=Z.length-te;ce<se;ce+=te,se-=te)j.set(Z.subarray(ce,ce+te)),Z.copyWithin(ce,se,se+te),Z.set(j,se);B.shown||B.rec.start(1e3),B.shown=M,A.putImageData(N,0,0)}}).catch(ce=>{S===B&&(console.warn("Drone",ce),z())}).finally(()=>k.busy=!1)}let W=Ci(),Q=Ci(),G=Ci();function O(){D=!0,U=0,z()}let K=new _s,ie=new Be;function fe(B,k){if(!k)return f.children.some(N=>G.subVectors(N.position,B.position).normalize().dot(B.getWorldDirection(W))>.15);let M=t.xr.getCamera().cameras;for(let N of M){K.setFromProjectionMatrix(ie.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse));for(let Z of f.children)if(K.intersectsObject(Z.children[0]))return!0}return!1}function re(B,k,M,N,Z=0){let j=performance.now()/1e3;if(!k.group.visible||j+.001<U)return;let te=S?.slots.find(de=>!de.busy);if(S&&!te)return;if(!(S||fe(N,M))){U=j+.08,D=!0;return}if(M&&!S&&!D&&t.shadowMap.needsUpdate)return;let se=S?w:M?Z===2?4:7:Z===2?5:Z===1?8:n?10:15;U=M&&!S?j+1/se:Math.max(U+1/se,j+.5/se);let I=.23*B+.56;G.set(Math.cos(I)*11,8.6,Math.sin(I)*11),Q.copy(k.p).add(G).addScaledVector(k.vel,.085);let ue=D||Q.distanceTo(g.position)>32?1:1-Math.exp(-6*(B-F));F=B,g.position.lerp(Q,ue),W.lerp(k.p.clone().addScaledVector(k.vel,.19),ue),g.lookAt(W),D=!1;let ge=t.getRenderTarget(),he=t.xr.enabled,le=t.shadowMap.autoUpdate,Te=t.shadowMap.needsUpdate;try{t.xr.enabled=!1,t.shadowMap.needsUpdate=!1,t.shadowMap.autoUpdate=!1,f.visible=!1,t.setRenderTarget(p),t.render(i,g),S&&H(S,te)}finally{t.setRenderTarget(ge),f.visible=!0,t.xr.enabled=he,t.shadowMap.autoUpdate=le,t.shadowMap.needsUpdate=Te}}return{reset:O,update:re}}function Sg(i,e){let n=(m,f)=>new mt(new Float32Array(m*f),f).setUsage(ts),s=new gt,r=n(2400*4,3),o=n(2400*4,2),a=n(2400*4,1),l=[];a.array.fill(-40),s.setAttribute("position",r),s.setAttribute("uv",o),s.setAttribute("birth",a);for(let m=0;m<2400*4;m+=4)l.push(m,m+1,m+2,m+2,m+1,m+3);s.setIndex(l);let c={value:0},u=new Fe(s,new kt({uniforms:{time:c},side:Gt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:"attribute float birth;uniform float time;varying vec2 road;varying float fade;void main(){road=uv;fade=1.-smoothstep(10.,19.,time-birth);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 road;varying float fade;
 void main(){
 float u=abs(road.x-.5)*2.;
 float block=smoothstep(.24,.33,fract(road.y*4.+u*.49));
 float strength=(1.-smoothstep(.85,1.,u))*(.18+.29*block+.09*smoothstep(.6,.74,u));
 gl_FragColor=vec4(.13,.049,.014,fade*strength);
 #include <colorspace_fragment>
 }`}));u.frustumCulled=!1,u.material.forceSinglePass=!0,i.add(u);let h=0,d=0,p=new Map;function g(){p.clear(),h=d=0,u.visible=!1,s.setDrawRange(0,0)}function x(m){c.value=m;let f=h;for(let y of e)if(y.group.visible)for(let v=0;v<4;v++){let _=y.vc.GetWheel(v),A=(y.slot??y.k)*4+v;if(y.wet||!y.group.visible||!_.HasContact()){p.delete(A);continue}let E=_.GetContactPosition(),R=Ci(E.GetX(),E.GetY()+.021,E.GetZ()),w=p.get(A),S=w?.p.distanceTo(R)||0;if(w&&S<.17)continue;let b=Ci(1,0,0).applyAxisAngle(Ci(0,1,0),_.GetSteerAngle()).applyQuaternion(y.group.quaternion).multiplyScalar(y.k===1?.311:y.k===2?.213:.178),U=w&&S<3?w.len+S:0;if(U){for(let D=0;D<4;D++){let F=D%2?1:-1,z=D<2?w.p:R,H=D<2?w.edge:b;r.setXYZ(h+D,z.x+F*H.x,z.y+F*H.y,z.z+F*H.z),o.setXY(h+D,D%2,D<2?w.len:U),a.setX(h+D,m)}h=(h+4)%(2400*4),d=Math.min(2400,d+1)}p.set(A,{p:R,edge:b,len:U})}if(f!==h){u.visible=!0,s.setDrawRange(0,d*6);for(let y of[r,o,a]){let v=y.itemSize;y.clearUpdateRanges(),y.addUpdateRange(f*v,((h>f?h:2400*4)-f)*v),h<f&&h&&y.addUpdateRange(0,h*v),y.needsUpdate=!0}}}return{draw:x,reset:g}}function Tg(i){let t=new gt,n=new mt(new Float32Array(750*3),3),s=new mt(new Float32Array(750*3),3),r=new mt(new Float32Array(750),1);t.setAttribute("position",n),t.setAttribute("dust",s),t.setAttribute("radius",r);let o=new qs(t,new kt({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 dust;attribute float radius;varying vec3 c;void main(){c=dust;vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(radius*320./max(1.,-v.z),1.,14.);gl_Position=radius>0.?projectionMatrix*v:vec4(3.,3.,3.,1.);}",fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.-smoothstep(.2,.5,length(gl_PointCoord-.5)));
 #include <colorspace_fragment>
 }`}));i.add(o),o.frustumCulled=!1;let a=Array.from({length:750},()=>({vel:Ci(),life:0})),l=0;function c(d,p,g,x){let m=l++%750,f=a[m];f.vel.copy(p),f.life=.31+Math.random()*.43,f.r=x,n.setXYZ(m,d.x,d.y,d.z),s.setXYZ(m,...g),s.needsUpdate=!0}function u(d,p=!1){for(let g=0;g<(p?50:18);g++)c(d,Ci(Math.random()-.5,Math.random()*.82,Math.random()-.5).multiplyScalar(p?18:10),p?[1,.52,.04]:[.73,.39,.09],.07+Math.random()*.13)}function h(d,p){for(let g of p)if(g.group.visible&&g.vel.length()>3)for(let x=0;x<4;x++){let m=g.vc.GetWheel(x);if(!m.HasContact())continue;let f=m.GetContactPosition(),y=Ci(f.GetX(),f.GetY()+.13,f.GetZ()),v=Math.min(1.5,.25+g.vel.length()*.035+Math.abs(g.angle)*.6);for(let _=0;_<Math.floor(Math.random()+d*v*(g.wet?95:48));_++){let A=Ci(Math.random()*4-2,Math.random()*(g.wet?6:3),Math.random()*4-2).addScaledVector(g.dir,-2).multiplyScalar(v);c(y,A,g.wet?[.74,.96,1]:[.42,.183,.045],.04+Math.random()*.105)}}a.forEach((g,x)=>{g.life<=0||(g.life-=d,g.vel.y-=14*d,n.setXYZ(x,n.getX(x)+g.vel.x*d,n.getY(x)+g.vel.y*d,n.getZ(x)+g.vel.z*d),r.setX(x,g.r*Math.min(1,Math.max(0,g.life*5))))}),n.needsUpdate=r.needsUpdate=!0}return{draw:h,spray:u}}function wg(i,e,t){let n=[Vn,_n].map(s=>{let r=new xt,o=new Js;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("uv",r.attributes.uv);let a=()=>new Wn(new Float32Array(4*e.length),4).setUsage(ts),l=a(),c=a();o.setAttribute("loc",l),o.setAttribute("ink",c);let u=new Fe(o,new kt({uniforms:{smoke:{value:t}},transparent:!0,blending:s,depthWrite:!1,vertexShader:`attribute vec4 loc,ink;varying vec4 shade;varying vec2 tex;
  void main(){vec4 a=modelViewMatrix*vec4(loc.xyz,1.);a.xy+=position.xy*loc.w;gl_Position=projectionMatrix*a;shade=ink;tex=uv;}`,fragmentShader:`uniform sampler2D smoke;varying vec4 shade;varying vec2 tex;
  void main(){gl_FragColor=shade*texture2D(smoke,tex);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));return u.frustumCulled=!1,u.renderOrder=s===Vn?2:3,i.add(u),{geo:o,ink:c,loc:l,mesh:u,blending:s}});return()=>{for(let{geo:s,ink:r,loc:o,mesh:a,blending:l}of n){let c=0;for(let{o:u}of e)if(u.visible&&u.material.blending===l){let{r:h,g:d,b:p}=u.material.color;r.setXYZW(c,h,d,p,u.material.opacity),o.setXYZW(c++,u.position.x,u.position.y,u.position.z,u.scale.x)}a.visible=c>0,s.instanceCount=c,o.needsUpdate=r.needsUpdate=!0}}}function sd(i,e){if(e===yh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ro||e===pa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ro)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var $c=class extends bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new wd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ji.extractUrlBase(e);o=ji.resolveURL(c,this.path)}else o=ji.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Jr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ig){try{o[st.KHR_BINARY_GLTF]=new Ad(e)}catch(h){s&&s(h);return}r=JSON.parse(o[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Dd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case st.KHR_MATERIALS_UNLIT:o[h]=new cd;break;case st.KHR_DRACO_MESH_COMPRESSION:o[h]=new Ed(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:o[h]=new Rd;break;case st.KHR_MESH_QUANTIZATION:o[h]=new Cd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function l1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ld=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new De(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],nn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ti(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Si(u),c.distance=h;break;case"spot":c=new $s(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},cd=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return qe}extendParams(e,t,n){let s=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],nn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,it))}return Promise.all(s)}},ud=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},hd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(a,a)}return Promise.all(r)}},dd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},fd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},pd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],nn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,it)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},md=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},gd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(a[0],a[1],a[2],nn),Promise.all(r)}},xd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},_d=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(a[0],a[1],a[2],nn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,it)),Promise.all(r)}},yd=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},vd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Md=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},bd=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Sd=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Td=class{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}},wd=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(let g of h){let x=new Be,m=new P,f=new vt,y=new P(1,1,1),v=new rn(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,x.compose(m,f,y));for(let _ in l)if(_==="_COLOR_0"){let A=l[_];v.instanceColor=new Wn(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);ut.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Ig="glTF",wa=12,Ag={JSON:1313821514,BIN:5130562},Ad=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ig)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-wa,r=new DataView(e,wa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Ag.JSON){let c=new Uint8Array(e,wa+o,a);this.content=n.decode(c)}else if(l===Ag.BIN){let c=wa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ed=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Pd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Pd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],p=po[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(p)},a,c,nn,d)})})}},Rd=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Cd=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},jc=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,p=d*h,g=e*c,x=g-c,m=-2*p+3*d,f=p-d,y=1-m,v=f-d+h;for(let _=0;_!==a;_++){let A=o[x+_+a],E=o[x+_+l]*u,R=o[g+_+a],w=o[g+_]*u;r[_]=y*A+v*E+m*R+f*w}return r}},c1=new vt,Id=class extends jc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return c1.fromArray(r).normalize().toArray(r),r}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Eg={9728:tn,9729:St,9984:$l,9985:Qr,9986:tr,9987:yn},Rg={33071:gi,33648:Hr,10497:hn},rd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Pd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},u1={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Vs},od={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function h1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new jt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mn})),i.DefaultMaterial}function fr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function d1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function f1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function p1(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ad(t.attributes):e=i.indices+":"+ad(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ad(i.targets[n]);return e}function ad(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ld(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function m1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var g1=new Be,Dd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new l1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new $i(this.options.manager):this.textureLoader=new aa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return fr(r,a,s),Ii(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ji.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=rd[s.type],a=po[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new mt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=rd[s.type],c=po[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(p&&p!==h){let f=Math.floor(d/p),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,v=t.cache.get(y);v||(x=new c(a,f*p,s.count*p/u),v=new Xs(x,p/u),t.cache.add(y,v)),m=new xs(v,l,d%p/u,g)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),m=new mt(x,l,g);if(s.sparse!==void 0){let f=rd.SCALAR,y=po[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,A=new y(o[1],v,s.sparse.count*f),E=new c(o[2],_,s.sparse.count*l);a!==null&&(m=new mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,w=A.length;R<w;R++){let S=A[R];if(m.setX(S,E[R*l]),l>=2&&m.setY(S,E[R*l+1]),l>=3&&m.setZ(S,E[R*l+2]),l>=4&&m.setW(S,E[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Eg[d.magFilter]||St,u.minFilter=Eg[d.minFilter]||yn,u.wrapS=Rg[d.wrapS]||hn,u.wrapT=Rg[d.wrapT]||hn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==tn&&u.minFilter!==St,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Yt(x);m.needsUpdate=!0,d(m)}),t.load(ji.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Ii(h,o),h.userData.mimeType=o.mimeType||m1(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new jr,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ys,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return jt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let h=s[st.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new De(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],nn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,it)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Gt);let u=r.alphaMode||od.OPAQUE;if(u===od.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===od.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==qe&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new He(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==qe&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==qe){let h=r.emissiveFactor;a.emissive=new De().setRGB(h[0],h[1],h[2],nn)}return r.emissiveTexture!==void 0&&o!==qe&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,it)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ii(h,r),t.associations.set(h,{materials:e}),r.extensions&&fr(s,h,r),h})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Cg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=p1(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Cg(new gt,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?h1(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,g=u.length;p<g;p++){let x=u[p],m=o[p],f,y=c[p];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new $o(x,y):new Fe(x,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===Kn.TRIANGLE_STRIP?f.geometry=sd(f.geometry,pa):m.mode===Kn.TRIANGLE_FAN&&(f.geometry=sd(f.geometry,ro));else if(m.mode===Kn.LINES)f=new Jo(x,y);else if(m.mode===Kn.LINE_STRIP)f=new qi(x,y);else if(m.mode===Kn.LINE_LOOP)f=new Qo(x,y);else if(m.mode===Kn.POINTS)f=new qs(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&f1(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Ii(f,r),m.extensions&&fr(s,f,m),t.assignFinalMaterial(f),h.push(f)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&fr(s,h[0],r),h[0];let d=new at;r.extensions&&fr(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Lt(Ge.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new js(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Be;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new jo(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let p=s.channels[h],g=s.samplers[p.sampler],x=p.target,m=x.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],p=h[1],g=h[2],x=h[3],m=h[4],f=[];for(let v=0,_=d.length;v<_;v++){let A=d[v],E=p[v],R=g[v],w=x[v],S=m[v];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let b=n._createAnimationTracks(A,E,R,w,S);if(b)for(let U=0;U<b.length;U++)f.push(b[U])}let y=new ra(r,void 0,f);return Ii(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,g1)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new $r:c.length>1?u=new at:c.length===1?u=c[0]:u=new ut,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ii(u,r),r.extensions&&fr(n,u,r),r.matrix!==void 0){let h=new Be;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new at;n.name&&(r.name=s.createUniqueName(n.name)),Ii(r,n),n.extensions&&fr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,p]of s.associations)(d instanceof fn||d instanceof Yt)&&h.set(d,p);return u.traverse(d=>{let p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ws[r.path]===ws.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ws[r.path]){case ws.weights:c=yi;break;case ws.rotation:c=vi;break;case ws.translation:case ws.scale:c=Mi;break;default:n.itemSize===1?c=yi:c=Mi;break}let u=s.interpolation!==void 0?u1[s.interpolation]:Gs,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+ws[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ld(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof vi?Id:jc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function x1(i,e,t){let n=e.attributes,s=new sn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let u=Ld(po[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let x=Ld(po[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new bn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Cg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Pd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ot.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Ii(i,e),x1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?d1(i,e.targets,t):i})}function Pg(i,e,t,n){let s=new oi,r=t.clone();r.material=t.material.clone(),r.material.fragmentShader=r.material.fragmentShader.replace("gl_FragColor=vec4(c,1.);","gl_FragColor=vec4(mix(vec3(.35,.156,.068),c,smoothstep(-.13,.04,v.y)),1.);"),s.add(r);let o=n.getObjectByName("Canyon").clone();o.position.y=-3,o.traverse(l=>{l.isMesh&&(l.material=new qe({color:l.material.color.clone().multiplyScalar(.73)}))}),s.add(o);let a=new Ms(e);i.environment=a.fromScene(s,.035,.1,600).texture,i.environmentIntensity=.61,o.traverse(l=>{l.isMesh&&l.material.dispose()}),a.dispose(),r.material.dispose(),$e.fog_vertex=$e.fog_vertex.replace("vFogDepth = - mvPosition.z;",`
 float rise=dot(mvPosition.xyz,viewMatrix[1].xyz);
 float h0=max(0.,cameraPosition.y),h1=max(0.,cameraPosition.y+rise);
 float dy=(h1-h0)*.052;
 float rho=exp(-h0*.052)*(abs(dy)<.005?1.-.5*dy:(1.-exp(-dy))/dy);
 vFogDepth=max(0.,-mvPosition.z)*(.48+.52*rho);
 `)}function Lg(i,e){let t=0,n=0,s=0,r=0,o=0,a=0,l="\u2026",c=0,u=null,h=null,d=null,p=i.getContext(),g=p.getExtension("EXT_disjoint_timer_query_webgl2"),x=new URLSearchParams(location.search),m=x.has("fixed"),f=document.createElement("div");f.style.cssText="position:fixed;bottom:2%;left:50%;transform:translateX(-50%);background:#091523db;color:#ffd07c;font:12px monospace;padding:5px;pointer-events:none;z-index:12;white-space:nowrap",f.hidden=!x.has("stats"),document.body.append(f),document.addEventListener("visibilitychange",()=>{a=s=n=0}),window.addEventListener("keydown",_=>{_.code==="F3"&&(_.preventDefault(),f.hidden=!f.hidden)}),i.info.autoReset=!1;function y(_,A,E){let R=a?_-a:0;if(a=_,c++,R>0&&E&&!document.hidden&&(n++,s+=R,s>=1200)){l=Number((n*1e3/s).toFixed(1)),r=l<55?r+1:0,o=l>=59?o+1:0;let S=r>=2?Math.min(2,t+1):o>=8?Math.max(0,t-1):t;S!==t&&!m&&(t=S,r=o=0,e(t)),n=s=0}let w=A||t>0;return i.shadowMap.autoUpdate=!w,w&&c%(t===2?3:2)===0&&(i.shadowMap.needsUpdate=!0),h&&p.getQueryParameter(h,p.QUERY_RESULT_AVAILABLE)&&(u=p.getParameter(g.GPU_DISJOINT_EXT)?null:p.getQueryParameter(h,p.QUERY_RESULT)/1e6,p.deleteQuery(h),h=null),!f.hidden&&c%12===0&&(f.textContent=(l===0?"<0,1":l)+" FPS \xB7 GPU "+(u==null?"\u2014":u.toFixed(1)+" ms")+" \xB7 "+i.info.render.calls+" chamadas \xB7 "+(A?"XR":["Alta","M\xE9dia","Leve"][t]),g&&!h&&!A&&!p.getQuery(g.TIME_ELAPSED_EXT,p.CURRENT_QUERY)&&(d=p.createQuery(),p.beginQuery(g.TIME_ELAPSED_EXT,d))),i.info.reset(),t}function v(){d&&(p.endQuery(g.TIME_ELAPSED_EXT),h=d,d=null)}return{begin:y,end:v}}function $n(i,e,t,n,s=!1){let r=new rn(e,t,n);return r.castShadow=s,r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,r.instanceMatrix.setUsage(ts),i.add(r),r}function As(i,e){i.setMatrixAt(i.count++,e)}function Es(i){i.visible=i.count>0,i.visible&&(i.instanceMatrix.needsUpdate=!0)}function _1(i,e,t,n){let s=i==="Barrel"?new Xn(.5,.5,t,10):new Tn(e,t,n),{uv:r,normal:o}=s.attributes;for(let a=0;a<r.count;a++){let l=Math.abs(o.getY(a))>.8,c=i==="Ammo"?l?7:5:i==="Fence"?6:i==="Barrel"?l?1:4:0,u=r.getX(a),h=r.getY(a);r.setXY(a,(c%4+.012+.976*u)/4,1-(Math.floor(c/4)+.012+.976*h)/2)}return s}function Dg(i,e,t,n,s,r){let o=D=>e.getObjectByName(D),a=o("Ammo").material;a.normalScale.setScalar(.8),a.map.anisotropy=4;let l=o("Gantry");l.castShadow=l.receiveShadow=!0,i.add(l);let c=new jt({color:13689325,emissive:16770738,emissiveIntensity:3.1,roughness:.29}),u=$n(i,new Tn(1.1,.235,.67),c,6);for(let D of[-1,1])for(let F=0;F<3;F++)As(u,new Be().makeTranslation(D*(7.3-F*2.5),7.96,9));Es(u);let h=o("Deck"),d=$n(i,h.geometry,a,xa.length),p=new ut;for(let[D,F,z]of xa)p.position.set(D,s(D,F)-.079,F),p.rotation.set(-Math.atan2(3.08,12),z<0?Math.PI:0,0,"YXZ"),p.scale.z=Math.hypot(3.08,12)/12,p.updateMatrix(),As(d,p.matrix);Es(d);let g=$n(i,new xt().rotateX(-Math.PI/2),new qe({map:r,color:2166280,transparent:!0,depthWrite:!1,opacity:.83,polygonOffset:!0,polygonOffsetFactor:-2}),128),x=$n(i,new Xn(.095,.11,.13,10),new qe({color:16756002,toneMapped:!1}),40),m=$n(i,new xt().rotateX(-Math.PI/2),new qe({color:2211839,transparent:!0,blending:_n,map:r,opacity:.64,depthWrite:!1}),n.length),f=$n(i,new Tn(1.12,.041,1.353),new qe({color:6878975,toneMapped:!1}),n.length),y=n.map(D=>({o:D.o,type:"Ammo",kind:D.kind,icon:D.o.children[0]})),v=[];for(let D of["Missile","Mine","Cannon"])y.find(z=>z.kind===D).icon.traverse(z=>{z.isMesh&&v.push({kind:D,b:$n(i,z.geometry,z.material,n.length)})});let _=new Be,A=new Be,E=$n(i,new xt().rotateX(-Math.PI/2),new qe({color:16764039,transparent:!0,blending:_n,map:r,opacity:.19,depthWrite:!1}),6);for(let D of[-1,1])for(let F=0;F<3;F++)S(E,D*(7.3-F*2.5),9,5,9);Es(E);let R=new Yn({map:a.map}),w=[];for(let[D,F,z,H,W]of[["Crate",1.32,1.32,1.32,11234361],["Fence",4.5,.49,.21,15492137],["Barrel",1,1.35,1,12137235],["Ammo",1.4,1.4,1.4,1678522]]){let Q=D==="Ammo"?y:t.filter(ie=>ie.type===D),G=$n(i,o(D).geometry,a,Q.length,!0),O=_1(D,F,z,H),K=$n(i,O,R,Q.length);for(let{o:ie}of Q)ie.removeFromParent(),ie.updateMatrix();G.name=D+" near",K.name=D+" distant",w.push({near:G,far:K,list:Q,type:D})}function S(D,F,z,H,W){let Q=s(F,z);A.makeScale(H,1,W),A.elements[1]=H*(s(F+.5,z)-s(F-.5,z)),A.elements[9]=W*(s(F,z+.5)-s(F,z-.5)),As(D,A.setPosition(F,Q+.018,z))}let b=new P(1/0,0,0),U;return(D,F)=>{let z=b.distanceToSquared(D)>4||U!==F;z&&(b.copy(D),U=F),g.count=x.count=m.count=f.count=0;for(let{b:H}of v)H.count=0;for(let H of w){let{near:W,far:Q,list:G,type:O}=H,K=O==="Ammo",ie=K||z||G.some(fe=>fe.drawn!==fe.o.visible);W.count=Q.count=0;for(let fe of G){let{o:re,kind:B,icon:k}=fe;if(fe.drawn=re.visible,!re.visible)continue;K&&re.updateMatrix();let M=re.position.distanceToSquared(b),N=M<=(F?34:49)**2,Z=N?W:Q;if(ie?As(Z,re.matrix):Z.count++,!N&&(!k||M>19600))continue;let{x:j,z:te}=re.position;if(O==="Fence")for(let ce of[-1,1])S(g,j+ce*1.88,te,1.55,1.87),As(x,A.makeTranslation(j+ce*1.88,re.position.y+.38,te));else if(N){let ce=O==="Barrel"?1.9:2.49;S(g,j,te,ce,ce)}if(k){k.updateMatrix(),_.multiplyMatrices(re.matrix,k.matrix);for(let ce of v)ce.kind===B&&As(ce.b,_);M<6400&&S(m,j,te,3.4,3.4),As(f,_.multiplyMatrices(re.matrix,A.makeTranslation(0,-.426,0)))}}ie&&(Es(W),Es(Q))}for(let{b:H}of v)Es(H);for(let H of[g,m,x,f])Es(H)}}function Ug(i,e){let t=[];for(let n of e){let s=new Map;for(let o of n.group.children)!o.visible||!/^Shock|^Link/.test(o.name)||o.traverse(a=>{if(!a.isMesh)return;let l=a.geometry.uuid+a.material.uuid;s.has(l)||s.set(l,[]),s.get(l).push(a)});for(let o of s.values()){if(o.length<2)continue;let a=$n(i,o[0].geometry,o[0].material,o.length,!1);for(let l of o)l.visible=!1,l.userData.batchPart=!0;t.push({b:a,list:o,car:n})}let r=[];n.wheels[0].traverse(o=>{o.isMesh&&r.push(o)});for(let o of r){let a=n.wheels.map(c=>{let u=[];return c.traverse(h=>{h.isMesh&&u.push(h)}),u[r.indexOf(o)]});if(!a.every(c=>c&&c.geometry===o.geometry&&c.material===o.material))continue;let l=$n(i,o.geometry,o.material,4,o.material.name==="Rubber");for(let c of a)c.visible=!1,c.userData.batchPart=!0;t.push({b:l,list:a,car:n})}}return()=>{for(let n of e)n.group.visible&&n.group.updateMatrixWorld();for(let{b:n,list:s,car:r}of t){if(n.count=0,r.group.visible&&!r.distant)for(let o of s)As(n,o.matrixWorld);Es(n),n.count&&(n.frustumCulled=!0,n.computeBoundingSphere())}}}import y1 from"./jolt-physics.wasm.js";var Fn=(...i)=>new P(...i),Ud=Fn(0,1,0);function Ng(i,e,t,n,s){let r=new i.JoltSettings,o=new i.ObjectLayerPairFilterTable(2);o.EnableCollision(0,1),o.EnableCollision(1,1);let a=new i.BroadPhaseLayerInterfaceTable(2,2);for(let A of[0,1])a.MapObjectToBroadPhaseLayer(A,new i.BroadPhaseLayer(A));r.mObjectLayerPairFilter=o,r.mBroadPhaseLayerInterface=a,r.mObjectVsBroadPhaseLayerFilter=new i.ObjectVsBroadPhaseLayerFilterTable(a,2,o,2);let l=new i.JoltInterface(r),c=l.GetPhysicsSystem(),u=c.GetBodyInterface();i.destroy(r);let h=(...A)=>new i.Vec3(...A),d=(A,E=Fn())=>E.set(A.GetX(),A.GetY(),A.GetZ());function p(A,E,R,w,S=0,b=0){let U=new i.RVec3(E,R,w),D=new i.Quat(0,Math.sin(b/2),0,Math.cos(b/2)),F=new i.BodyCreationSettings(A,U,D,S?i.EMotionType_Dynamic:i.EMotionType_Static,+!!S);F.mFriction=S?.39:1.45,S&&(F.mOverrideMassProperties=i.EOverrideMassProperties_CalculateInertia,F.mMassPropertiesOverride.mMass=S,F.mMotionQuality=i.EMotionQuality_LinearCast,F.mInertiaMultiplier=1.55,F.mAngularDamping=.56,F.mLinearDamping=.085);let z=u.CreateBody(F);return u.AddBody(z.GetID(),S?i.EActivation_Activate:i.EActivation_DontActivate),i.destroy(F),i.destroy(U),i.destroy(D),z}for(let A of["Ground","Jumps"]){let E=e.getObjectByName(A);for(let{geometry:R}of E.geometry?[E]:E.children){let w=R.attributes.position,S=R.index.array,b=new i.TriangleList;b.resize(S.length/3);for(let F=0;F<S.length;F++){let z=b.at(Math.floor(F/3)).get_mV(F%3),H=S[F];z.x=w.getX(H),z.y=w.getY(H),z.z=w.getZ(H)}let U=new i.PhysicsMaterialList,D=new i.MeshShapeSettings(b,U);p(D.Create().Get(),0,0,0),i.destroy(b),i.destroy(U)}}for(let[A,E,R,w,S,b,U]of n)p(new i.BoxShape(h(w/2,S/2,b/2)),A,E,R,0,U);let g=h(0,0,0),x=h(0,0,0),m=new i.RVec3,f=new i.Quat;function y(A,E){let R=A.userData.modelIndex??E,w=R===4,S=R===3,b=S||w?0:R,U=se=>A.getObjectByName(se),D=b===2,F=w?1530:S?1680:D?2240:b?3200:1390,z=w?.459:S?.469:D?.69:b?.91:.395,H=new i.BoxShapeSettings(h(w?1.062:S?1.028:D?1.02:b?1.08:.875,w?.394:S?.437:D?.87:b?.7:.365,w?2.362:S?2.449:b?2.48:1.94)),W=b?new i.RotatedTranslatedShapeSettings(h(0,D?.66:-.25,0),new i.Quat(0,0,0,1),H):H,Q=new i.OffsetCenterOfMassShapeSettings(h(0,-z+(D?-.66:b?.25:0),0),W).Create().Get(),G=p(Q,b?8:0,2,-11,F),O=new i.VehicleConstraintSettings,K=new i.WheeledVehicleControllerSettings;O.mMaxPitchRollAngle=.43,O.mWheels.clear();let ie=A.children.filter(se=>se.name.startsWith("Wheel")),fe=[];for(let[se,I]of ie.entries()){let ue=new i.WheelSettingsWV;ue.mPosition=h(I.position.x,D?-.045:b?-.12:0,I.position.z),ue.mSuspensionMinLength=b?.17:.105,ue.mSuspensionMaxLength=D?.61:b?.73:.54,ue.mSuspensionSpring.mFrequency=b?2.03:2.24,ue.mSuspensionSpring.mDamping=1.08,ue.mRadius=w?.449:S?.477:D?.565:b?.78:.46,ue.mWidth=D?.44:b?.64:.36,ue.mMaxSteerAngle=se<2?b?.78:.735:0,ue.mMaxHandBrakeTorque=se<2?0:9e3,ue.mMaxBrakeTorque=w?5080:S?4930:b?8900:3780,ue.mInertia=D?6:b?14:2,O.mWheels.push_back(ue);let ge=U("Shock").clone(),he=U("Link").clone(),le=he.clone();A.add(ge,he,le),fe.push([ge,he,le])}U("Shock").visible=U("Link").visible=!1,K.mEngine.mMaxTorque=w?1250:S?1150:D?1620:b?2670:795,K.mEngine.mMaxTorque*=1.22,K.mTransmission.mClutchStrength=w?27:S?24:b?50:15,K.mDifferentials.clear();for(let se of[0,2]){let I=new i.VehicleDifferentialSettings;I.mLeftWheel=se,I.mRightWheel=se+1,I.mEngineTorqueRatio=.5,I.mDifferentialRatio=w?3.16:S?3.31:D?4.37:b?5.8:3.58,I.mDifferentialRatio*=.9,K.mDifferentials.push_back(I);let ue=new i.VehicleAntiRollBar;ue.mLeftWheel=se,ue.mRightWheel=se+1,ue.mStiffness=w?16600:S?17800:D?21300:b?28400:11300,O.mAntiRollBars.push_back(ue)}O.mController=K;let re=new i.VehicleConstraint(G,O);re.SetVehicleCollisionTester(new i.VehicleCollisionTesterCastSphere(1,b?.23:.15)),c.AddConstraint(re),c.AddStepListener(new i.VehicleConstraintStepListener(re));let B=i.castObject(re.GetController(),i.WheeledVehicleController),k=U("Steer"),M={slot:E,k:R,b:G,group:A,drive:B,vc:re,wheels:ie,mass:F,vel:Fn(),dir:Fn(),p:A.position,ground:0,boost:100,nitro:!1,angle:0,air:0},N=[2,3].map(se=>i.castObject(re.GetWheel(se),i.WheelWV).GetSettings().mLateralFriction),Z=[0,3,6,10,15,20,30,45,90].map(se=>[se,N[0].GetValue(se)]);for(let se of[0,1,2,3]){let I=i.castObject(re.GetWheel(se),i.WheelWV).GetSettings().mLateralFriction;I.Clear();for(let[ue,ge]of Z)I.AddPoint(ue,ge*ur[R].grip)}let j=0;function te(se){if(se!==j){j=se;for(let I of N){I.Clear();for(let[ue,ge]of Z)I.AddPoint(ue,ge*ur[R].grip*(1-.78*j/10))}}}M.park=()=>{M.reset(13*E,0,0,220),u.SetGravityFactor(G.GetID(),0),B.SetDriverInput(0,0,1,0)},M.reset=(se,I,ue=0,ge=0)=>{u.SetGravityFactor(G.GetID(),1),B.SetDriverInput(0,0,1,0),m.Set(se,(D?1.32:b?1.74:1.14)+ge,I),f.Set(0,Math.sin(ue/2),0,Math.cos(ue/2)),u.SetPositionAndRotation(G.GetID(),m,f,i.EActivation_Activate),G.SetLinearVelocity(g),G.SetAngularVelocity(g);for(let he=0;he<4;he++)re.GetWheel(he).SetAngularVelocity(0);M.handbrake=!1,te(0),M.drift=M.dodgeTicks=M.dodgeRequest=M.angle=0,M.read()},M.read=()=>{d(G.GetPosition(),M.p);let se=G.GetRotation();A.quaternion.set(se.GetX(),se.GetY(),se.GetZ(),se.GetW()),d(G.GetLinearVelocity(),M.vel),M.dir.set(0,0,1).applyQuaternion(A.quaternion),M.speed=M.vel.dot(M.dir),M.ground=0;for(let I=0;I<4;I++)M.ground+=+re.GetWheel(I).HasContact();M.wet=Math.hypot(M.p.x-27,M.p.z-4)<18.4+Math.sin(M.p.x*.51)*1.6+Math.sin(M.p.z*.39)*1.4&&M.p.y<(b?1.65:1.1)},M.stabilize=()=>{if(M.p.y>140)return;let se=G.GetLinearVelocity(),I=G.GetAngularVelocity(),ue=Math.hypot(se.GetX(),se.GetZ()),ge=Math.min(.88+.305*Math.max(0,ue-3),Math.max(0,M.vel.y)+.64+ue*.042);se.GetY()>ge&&(x.Set(se.GetX(),ge,se.GetZ()),G.SetLinearVelocity(x));let he=Math.hypot(I.GetX(),I.GetZ()),le=Math.min(M.ground<2?.957:.99,(.55+.043*Math.min(ue,18))/Math.max(he,.001)),Te=Ge.clamp(I.GetY(),-1.98,1.98);(le<1||Te!==I.GetY())&&(x.Set(I.GetX()*le,Te,I.GetZ()*le),G.SetAngularVelocity(x))},M.display=()=>{for(let[se,I]of ie.entries()){let ue=re.GetWheel(se),ge=I.position,he=Math.sign(ge.x);ge.y=(D?-.045:b?-.12:0)-ue.GetSuspensionLength(),I.rotation.set(ue.GetRotationAngle(),ue.GetSteerAngle(),0,"YXZ"),fe[se].forEach((le,Te)=>{le.position.set(he*(Te?.31:b?.86:.615),Te?-.18:b?.335:.32,ge.z+(Te===1?.22:Te===2?-.22:0));let de=Fn(ge.x-he*(D?.16:b?.28:.13),ge.y,ge.z).sub(le.position);le.scale.y=de.length()/(Te?1:.64),le.quaternion.setFromUnitVectors(Ud,de.normalize())})}k.rotation.z=M.angle*2.3},M.force=se=>{x.Set(se.x*F,se.y*F,se.z*F),G.AddForce(x)};let ce=Fn();return M.input=(se,I,ue,ge)=>{if(w&&(M.recharge=Math.max(0,(M.recharge||0)-1/60),M.dodgeRequest&&!M.recharge&&M.ground>=3&&(ce.set(-M.dir.z,0,M.dir.x).normalize().multiplyScalar(M.dodgeRequest),M.dodgeTicks=21,M.recharge=13),M.dodgeRequest=0,M.dodgeTicks)){let L=M.vel.dot(ce);if(M.ground<2||M.dodgeTicks<17&&L<1.5)M.dodgeTicks=0;else{let T=M.dodgeTicks>6?10:1.5*M.dodgeTicks;M.force(ce.clone().multiplyScalar(Ge.clamp((T-L)*26,-50,96))),M.dodgeTicks--}}u.ActivateBody(G.GetID());let he=se*M.speed<-.45;M.handbrake=ue,M.brakeLight=ue||he;let le=Math.abs(M.speed),Te=Math.abs(I),de=ue&&M.speed>0&&M.ground>=2?Ge.smoothstep(le,6,14)*Ge.smoothstep(Te,.08,.55):0;M.drift=Ge.damp(M.drift,de,de>M.drift?13:6,1/60);let ke=Math.abs(M.vel.x*M.dir.z-M.vel.z*M.dir.x),tt=Ge.smoothstep(ke/Math.max(le,7),.22,.57);if(te(Math.round(M.drift*10*(1-tt))),!he&&!ue&&se>0&&M.speed>0&&M.ground>=2){let L=(w?3.9:S?3.65:D?2.55:b?2.85:3.2)*se*(1-.88*Te)*(1-Ge.smoothstep(le,39,53));M.force(Fn(M.dir.x,0,M.dir.z).multiplyScalar(L*M.ground*.25))}let ct=1/(1+.013*le+.00125*le*le);if(M.angle=Ge.damp(M.angle,I*ct,17,1/60),M.ground>=2){let L=Fn(M.dir.x,0,M.dir.z).normalize(),T=Fn(L.z,0,-L.x),Y=M.ground*.25,ne=M.vel.dot(T),ae=Ge.smoothstep(Te,.16,.98),ee=M.angle/ct,Ue=-(1+M.drift*(.34-.92*tt))*ee*Math.sign(M.speed)*Math.min(le*(b?.225:.265),(b?1.85:2.12)/(1+.017*le)),ve=G.GetAngularVelocity().GetY(),Pe=Ge.clamp((Ue-ve)*8,-8,8);x.Set(0,F*(b?3.45:2.24)*Pe*Y*(ue?.48+.46*M.drift:1),0),G.AddTorque(x);let Ne=M.dodgeTicks?0:ue?.16+.8*tt:1-.8*M.drift,xe=Ge.clamp(-ne*4.8+Ue*M.speed*.36,-19,19);M.force(T.multiplyScalar(xe*Y*Ne)),!ge&&!ue&&ae>0&&le>9&&(se*=1-.78*ae*Ge.smoothstep(le,9,20),M.force(L.multiplyScalar(-Math.sign(M.speed)*Math.min(10,(le-9)*.63)*ae*Y)))}if(B.SetDriverInput(he?0:ue?se*.68*de:se,M.angle,he?1:0,ue?1-.78*de:0),M.nitro=ge&&M.boost>1&&M.ground>=2&&M.speed<62,M.boost=Ge.clamp(M.boost+(M.nitro?-28:ge?0:6)/60,0,100),M.nitro&&M.force(Fn(M.dir.x,0,M.dir.z).multiplyScalar(b?12:15)),M.ground>=2){let L=Math.min(5.25,.008*M.speed*M.speed)*M.ground*.25;M.force(Fn(0,-L,0));let T=Fn(1,0,0).applyQuaternion(A.quaternion).y,Y=d(G.GetAngularVelocity()).dot(M.dir),ne=-(b?1.8:1)*F*(Math.sign(T)*Math.max(0,Math.abs(T)-.09)*34+Y*3.7);x.Set(M.dir.x*ne,M.dir.y*ne,M.dir.z*ne),G.AddTorque(x)}if(M.ground<2){let T=Ud.clone().applyQuaternion(A.quaternion).cross(Ud).multiplyScalar(F*(b?19:12));x.Set(T.x,0,T.z),G.AddTorque(x),M.force(Fn(0,-4.2,0))}M.wet&&M.force(M.vel.clone().multiplyScalar(-.57)),M.vel.length()>55&&M.force(M.vel.clone().multiplyScalar(-.17)),M.p.y<-8&&M.reset(0,-10)},s.add(A),M.reset(b?7:0,E?53+E*7:-12,b?Math.PI:0,1),M}let v=t.map(y);function _(){l.Step(1/60,2);for(let A of v)A.stabilize(),A.read()}for(let A=0;A<90;A++)_();return{cars:v,step:_}}var Me=i=>document.getElementById(i),ln=(...i)=>new P(...i),v1=Ge.clamp,gr=Math.PI,So=matchMedia("(pointer:coarse)").matches,_t=new Nc({antialias:!0,powerPreference:"high-performance",alpha:!1});document.body.prepend(_t.domElement);var Tt=new oi,pt=new Lt(59,1,.055,550),en=new at;Tt.add(en);en.add(pt);var Qc=new at;en.add(Qc);var Ps=ig(en,Qc),yo=!1;_t.xr.enabled=!0;_t.xr.setReferenceSpaceType("local");_t.toneMapping=Yl;_t.toneMappingExposure=1.02;_t.shadowMap.enabled=!0;_t.shadowMap.type=Bl;var Fg=0;function ou(i){typeof i=="number"&&(Fg=i),!_t.xr.isPresenting&&(pt.aspect=innerWidth/innerHeight,pt.updateProjectionMatrix(),_t.setPixelRatio(Math.min(devicePixelRatio,So?1.2:1.5)*[1,.85,.7][Fg]),_t.setSize(innerWidth,innerHeight))}ou();onresize=ou;var Di=new Ti(16768942,3.42),M1=new Ks(13032703,15111260,.52);Di.castShadow=!0;Di.shadow.mapSize.setScalar(So?1024:2048);Di.shadow.normalBias=.028;Di.shadow.bias=-14e-5;var Xg=new Ti(13426175,.38);Xg.position.set(4,2,4);Tt.add(Di,Di.target,M1,Xg);function qg(i){Object.assign(Di.shadow.camera,{left:-i,right:i,bottom:-i,top:i,near:.5,far:145}),Di.shadow.camera.updateProjectionMatrix()}Tt.fog=new Ws(16764333,.00418);var au=cg(),Vd=au.clone();Vd.channel=1;Vd.needsUpdate=!0;var Pa=new Fe(new qn(436,42,25),new kt({side:Wt,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",uniforms:{clouds:{value:au}},fragmentShader:`varying vec3 ray; uniform sampler2D clouds;
void main(){vec3 v=normalize(ray);float h=max(v.y,0.);float d=distance(v,normalize(vec3(-44.,26.,19.)));
vec3 c=mix(vec3(1.48,.68,.29),vec3(.12,.43,.79),smoothstep(-.08,.36,h));c=mix(c,vec3(.012,.088,.30),smoothstep(.28,1.,h));c+=vec3(1.,.68,.23)*(.06/(.02+d*d)+7.*(1.-smoothstep(.047,.051,d)));vec2 uvSky=v.xz*.38/max(.075,h+.03);
float cloud=texture2D(clouds,uvSky*vec2(.34,.76)).b*.78+texture2D(clouds,uvSky*1.48).b*.22;
c=mix(c,vec3(1.65,1.09,.72)+.17/(.07+d*d),smoothstep(.54,.87,cloud)*smoothstep(.02,.23,h)*.72);
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));Tt.add(Pa);var b1=vm(Tt),Og=Lg(_t,ou),S1=new $c,T1=0;async function ui(i){let e=(await S1.loadAsync(i+".glb"+(i==="titan"?"?v=0214":i==="brasa"?"?v=0213":i==="vespa"?"?v=0212":i==="interior"?"?v=034":i==="yard"?"?v=028":""))).scene;return Me("loading").textContent="Preparando a arena  "+ ++T1+"/11",e}var[w1,Ui,eu,Gd,Hd,Wd,La,as,A1,E1,R1,lu,C1,Yg,I1]=await Promise.all([y1(),ui("yard"),ui("nomad"),ui("titan"),ui("mare"),ui("brasa"),ui("vespa"),fetch("solid.json?v=028").then(i=>i.json()),ui("event"),ui("interior"),ui("driver"),ui("track"),ui("depot"),new $i().loadAsync("lighting.webp?v=0212"),fetch("occlusion.bin?v=0214").then(i=>i.arrayBuffer())]);Pg(Tt,_t,Pa,Ui);Yg.flipY=!1;lg({nomad:eu,titan:Gd,mare:Hd,brasa:Wd,vespa:La},I1);var Xt=vg(E1,R1),P1=["Crate","Chip","Fence","Barrel"],Oa=Object.fromEntries(P1.map(i=>[i,Ui.getObjectByName(i)]));for(let i of Object.values(Oa))i.removeFromParent();function Zg(i){let e=(i==="Ammo"?lu:A1).getObjectByName(i).clone();return e.position.set(0,0,0),e}for(let i of["Fence","Barrel","Crate"])Oa[i]=lu.getObjectByName(i);var fi=Tm(Ui.getObjectByName("Ground")),L1=dg(Tt,as,fi),Bg=[...new Set(Object.values(lu.getObjectByName("Ammo").material).filter(i=>i?.isTexture))],Kg=bg(Tt,Zg,_t,So,as,wm(as,fi)),kg=bs(as),pr=new Sn,cu=Ui.getObjectByName("Ground"),D1=Ui.getObjectByName("Pond");for(let i of[Ui,eu,Gd,Hd,Wd,La,...Object.values(Oa)])i.traverse(e=>{if(!e.isMesh)return;let t=e.material;if(["Cobalt","Inferno","Ochre","Laguna","Copper","Volta","Sulfur","Obsidian"].includes(t.name)){let n=new pn;jt.prototype.copy.call(n,t),n.defines={STANDARD:"",PHYSICAL:""},n.clearcoat=.93,n.clearcoatRoughness=.15,n.envMap=Tt.environment,n.envMapIntensity=t.name==="Obsidian"?1.21:1.04,t=e.material=n}e.castShadow=!["Dirt","Water","Agave"].includes(t.name)&&(!t.name.startsWith("Strata")||e.parent.name==="Outcrops"),e.receiveShadow=!t.name.startsWith("Strata")||e.parent.name==="Outcrops",t.name==="Obsidian"&&(t.side=Mn,t.clearcoatRoughness=.08),i===La&&(e.castShadow=["Volta","Sulfur","Obsidian"].includes(t.name)),ug(e,Vd),t.shadowSide=Mn,t.map&&(t.map.wrapS=t.map.wrapT=hn,t.map.anisotropy=4),["Pearl","Chrome"].includes(t.name)&&(t.envMapIntensity=1.35),t.name=="Dirt"&&(t.normalMap=au,t.normalScale.setScalar(.47),t.color.multiplyScalar(.62))});var U1=cu.material;U1.onBeforeCompile=i=>{Qh(i),i.vertexShader=`varying vec2 yardPos;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
yardPos=position.xz;`),i.uniforms.baked={value:Yg},i.uniforms.grainMap={value:au},i.fragmentShader=`uniform sampler2D baked,grainMap;varying vec2 yardPos;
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
 `)};Tt.add(Ui);var Ao=Ng(w1,Ui,[eu,Gd,Hd,Wd,La,Mm(eu)],as,Tt),zt=Ao.cars,N1=ag(D1,cu,zt),vr=Math.max(0,["nomad","titan","mare","brasa","vespa"].indexOf(new URLSearchParams(location.search).get("car"))),me,Rn,lt=!1,Ht=!0,di=!1,Ke=!1,Pi=0,Aa=0,Da=0,Xd=0,Ua=["Nomad","Titan","Mar\xE9 Alta","Brasa","Vespa"],F1=ln(),vo=ln(0,1,0),RA=new Un;cu.updateMatrixWorld();var Eo=[],uu=[];for(let[i,e,t]of[["Crate",0,-3],["Fence",-5,5],["Barrel",-3,14],["Crate",4,14],["Barrel",6,17],["Fence",-27,5],["Crate",25.5,26],["Crate",27,26],["Barrel",29,26],["Fence",17,-9],["Barrel",-11,-14],["Crate",-12.34,-14]])go(i,e,t);for(let[i,e]of[[-86,-104],[84,-93],[140,23],[-96,104],[105,126],[-144,5],[-5,148],[6,-153],[-78,56],[62,-42],[82,38],[-70,-38],[66,64],[-38,-67]]){let t=e<0?1:-1;go("Fence",i,e+t*8),go("Barrel",i-3.7,e+t*6),go("Crate",i+3.7,e+t*6),go("Crate",i+5.2,e+t*6)}for(let[i,e,t]of xa)for(let n of[-1,1])go("Fence",i+n*7.5,e-t*2);function go(i,e,t){let n=Oa[i].clone();Tt.add(n),n.position.set(e,fi(e,t)+(i=="Fence"?.94:.69),t),Eo.push({type:i,o:n,t:0})}for(let i=0;i<55;i++){let e=Oa.Chip.clone();Tt.add(e),e.visible=!1,uu.push({o:e,v:ln(),life:0})}function O1(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.5,"#ffffff82"),t.addColorStop(1,"#ffffff00"),e.fillStyle=t,e.fillRect(0,0,64,64),new Rt(i)}var Ro=O1(),To=[],jn=()=>Math.random()-.5;for(let i of zt){let e=new Fe(new xt(1,1),new qe({map:Ro,color:2427909,transparent:!0,opacity:.93,depthWrite:!1}));e.rotation.x=-gr/2,e.scale.set(i.k?5.3:3.9,i.k?7.6:6,1),Tt.add(e),i.shadow=e}for(let i=0;i<145;i++){let e=new Xi(new _i({map:Ro,transparent:!0,depthWrite:!1}));e.visible=!1,To.push({o:e,v:ln(),life:0})}var B1=fg(Tt,zt,Ro),k1=hg(Tt,zt,Ro,fi),zg=La.getObjectByName("Visor"),z1=wg(Tt,To,Ro),V1=0;function xr(i,e,t,n,s,r=!1){let o=To[V1++%To.length],a=o.o;a.visible=!0,a.position.copy(i),o.v.copy(e),o.life=o.total=s,o.scale=n,a.scale.setScalar(n*.4),a.material.opacity=.8,a.material.color.set(t),a.material.blending=r?_n:Vn,a.material.rotation=jn()*6}var qd=Tg(Tt),$g=Sg(Tt,zt),Jn=Rm(),Ea=!1,Ra=!1,G1=Zm(as,fi,Ui.getObjectByName("Jumps")),On=jm({scene:Tt,cars:zt,kit:Zg,props:Eo,solid:as,hit:Jg,damage:ru,sound:Na,burst:hu,particle:xr,msg:hi,floor:fi,player:()=>me,ground:cu,yard:Ui}),Ft=Am(as,On.clear,H1),Fd=Em(Tt),Ca=0,jg="",Yd=0;function H1(i){hi(i),jg=i,Yd=Pi+1.4}function Zd(){lt&&Ht&&!Ze.winner&&me.dead<=0&&Ft.request()}Me("follow").onclick=Zd;var W1=Dg(Tt,lu,Eo,On.boxes,fi,Ro),X1=Ug(Tt,zt);function hu(i,e){qd.spray(i,e);for(let t=0;t<(e?24:7);t++)xr(i,ln(jn()*11,Math.random()*9,jn()*11),t%3?16737300:16768344,e?2.55:.69,.16+Math.random()*.48,!0);if(e)for(let t=0;t<13;t++)xr(i,ln(jn()*4,2+Math.random()*4,jn()*4),3352625,4,1.7)}function Jg(i,e,t=!1){let n=e.o.position,s=e.type=="Barrel";if(e.o.visible=!1,e.t=14,hu(n,s),Na(s?1:.48),i===me&&(Me("score").textContent=++Da,hi(s?"BARRIL EXPLOSIVO":e.type=="Fence"?"BARREIRA QUEBRADA":"CAIXA DESTRU\xCDDA")),s)for(let r of zt)r.group.visible&&r.p.distanceTo(n)<5.1&&(r.force(ln(0,14,0)),ru(r,14));for(let r of uu.filter(o=>o.life<=0).slice(0,7))r.life=2.4,r.o.visible=!0,r.o.position.copy(n),r.o.scale.setScalar(.5+Math.random()*.6),r.v.copy(i.vel).multiplyScalar(t?0:.46).add(ln(jn()*11,3+Math.random()*8,jn()*11))}function q1(i){for(let e of uu)if(e.life>0){let t=e.o;e.v.y-=18*i,t.position.addScaledVector(e.v,i),t.rotation.x+=i*6,t.rotation.z+=e.v.x*i,t.position.y<.1&&e.v.y<0&&(e.v.y*=-.32,t.position.y=.1),(e.life-=i)<=0&&(t.visible=!1)}for(let e of To)if(e.life>0){let t=e.life/e.total;e.o.material.opacity=t*(e.o.material.blending===_n?.54:.83),e.o.scale.setScalar(e.scale*(1.38-t)),e.o.position.addScaledVector(e.v,i),(e.life-=i)<=0&&(e.o.visible=!1)}for(let e of zt)if(e.group.visible){let t=e.group;if(e.shadow.position.copy(e.p),e.shadow.position.y=fi(e.p.x,e.p.z)+.025,e.shadow.rotation.z=Math.atan2(e.dir.x,e.dir.z),e.shadow.visible=e.group.visible&&e.ground>=2&&e.p.y-e.shadow.position.y<(e.k?1.88:1.24),!lt)continue;e.hp<55&&xr(e.p.clone().addScaledVector(e.dir,1.48).add(vo),ln(jn(),2,jn()),3483687,1.4,.92);for(let n of[-1,1])if(e.dodgeTicks>0&&xr(ln(1.06*n,-.14,-.79).applyQuaternion(t.quaternion).add(e.p),e.vel.clone().multiplyScalar(.27),7596799,.27,.103,!0),(e.nitro||e.surge>0)&&xr(ln((e.k===4?.65:e.k===3?.539:e.k===1?.356:.33)*n,e.k===3?-.112:.02,e.k===4?-2.425:e.k===1?-2.766:e.k?-2.65:-2.18).applyQuaternion(t.quaternion).add(e.p),e.vel.clone().addScaledVector(e.dir,-10),e.k===4?8716287:Math.random()>.45?16749602:8974079,.83,.155,!0),e.ground&&e.vel.length()>3&&Math.random()<Math.min(1,i*42)){let s=e.wheels[n>0?2:3].getWorldPosition(ln());s.y-=e.k===4?.31:e.k===3?.33:e.k?.57:.31,xr(s,ln(jn()*3,Math.random()*(e.wet?5:2),jn()*3),e.wet?13236735:13997402,e.wet?.78:1.42+Math.abs(e.angle)*.8,e.wet?.47:.92)}}z1(),N1(Pi,lt),lt&&($g.draw(Pi),qd.draw(i,zt))}var It,_r,Qg,Cn,Od,Mo=2,bo,mo,Nd=!1;try{let i=localStorage.getItem("cc-mix");["0","1","2","3"].includes(i)&&(Mo=Number(i))}catch{}function du(){let i=["OFF","1","2","3"][Mo];for(let t of["music","track"])Me(t).textContent=(t==="track"?"M\xFAsica  ":"\u266B ")+i,Me(t).setAttribute("aria-label","Volume da m\xFAsica "+i);if(!bo)return;let e=document.hidden?0:[0,.16,.31,.48][Mo]*(lt?1:.55);bo.gain.setTargetAtTime(e,It.currentTime,.09),!mo&&!Nd&&e&&(Nd=!0,fetch("ferro-e-furia.mp3").then(t=>{if(!t.ok)throw Error(t.status);return t.arrayBuffer()}).then(t=>It.decodeAudioData(t)).then(t=>{mo=It.createBufferSource(),mo.buffer=t,mo.loop=!0,mo.connect(bo),mo.start()}).catch(t=>console.warn("Trilha indispon\xEDvel",t)).finally(()=>Nd=!1))}function Kd(){Mo=(Mo+1)%4;try{localStorage.setItem("cc-mix",Mo)}catch{}$d(),du()}Me("music").onclick=Me("track").onclick=Kd;document.addEventListener("visibilitychange",du);function e0(){It?.state==="suspended"&&It.resume()}window.addEventListener("pointerdown",e0);window.addEventListener("keydown",e0);function $d(){if(It){It.resume();return}It=new AudioContext,bo=It.createGain(),bo.gain.value=0,bo.connect(It.destination),_r=It.createOscillator();let i=Qg=It.createBiquadFilter();i.frequency.value=205,_r.type="sawtooth",Cn=It.createGain(),Cn.gain.value=0,_r.connect(i).connect(Cn).connect(It.destination),_r.start(),Od=It.createBuffer(1,It.sampleRate,It.sampleRate);let e=Od.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=jn()*2}function Na(i){if(!It)return;let e=It.createBufferSource(),t=It.createGain(),n=It.createBiquadFilter();n.frequency.value=i>.7?540:1600,e.buffer=Od,e.connect(n).connect(t).connect(It.destination),t.gain.setValueAtTime(i*.76,It.currentTime),t.gain.exponentialRampToValueAtTime(.001,It.currentTime+i*.75),e.start()}function hi(i){Xd=1.15,Me("msg").textContent=i}var Ls={},Fa={},Y1=["special","dleft","dright","fire","alt","gas","reverse","left","rightTurn","boost","brake"],Rs=[],Cs=0,os=0,xo=!1,tu=!1,yr=0,Li=null,_o=!1,Ze=sg(fi),Z1=rg(Tt),t0=og(Xt.root),Bd=qm(Tt),fu=Ym(Tt),Jc=[],nu=0,Is=!1,Vg=!1;for(let i of zt)i.title=i.slot===5?"Nomad Sol":Ua[i.k];function jd(){let[i,e,t]=hr[vr];Me("payload").textContent=va[ya[nu]]+"  \u203A",Me("skill").textContent=i+"  /  "+e+" s",Me("hint").textContent=t,Me("mode").textContent=Ht?"COROA   /   6 PILOTOS   \u2022   90 S DE POSSE":"TREINO   /   ARENA LIVRE"}function pu(){nu=(nu+1)%ya.length,jd()}Me("payload").onclick=pu;Me("again").onclick=()=>{Qn(),Ia=Ke,ka(Ke)};Me("leave").onclick=()=>Qn();var K1=Jm(Xt.root),$1=jh();function Jd(){K1(me,Ke,Jn);let i=Ze,e=i.winner===me;Ht&&(Rn=i.players.filter(a=>a!==me).reduce((a,l)=>a.possession>=l.possession?a:l));let t=Math.floor(me.possession)+"  \xD7  "+Math.floor(Rn.possession),n=i.holder===me?"SUA COROA":i.holder?i.holder.title.toUpperCase():"LIVRE";Ke||$1(me,Rn,Ht,Ua[vr],hr[me.k][0],Math.ceil(me.specialCD)),Ke||(Me("crown").hidden=!Ht),Ht&&!Ke&&(Me("points").textContent=String(Math.floor(me.possession)).padStart(2,"0"),Me("rivalTime").textContent=String(Math.floor(Rn.possession)).padStart(2,"0"),Me("crown").classList.toggle("theirs",!!i.holder&&i.holder!==me),Me("owner").textContent=n+"   "+i.bearing(me),Me("crown").classList.toggle("ours",i.holder===me),Me("progress").style.width=me.possession/Ma*100+"%",Me("enemyTime").style.width=Rn.possession/Ma*100+"%");let s=Ft.target?(Ft.aligned?"NA MIRA":"SEGUINDO")+"  "+Math.round(Ft.distance)+" m":"";if(!Ke){let a=Me("follow");a.hidden=!Ht,a.classList.toggle("active",!!Ft.target),a.classList.toggle("aligned",!!Ft.target&&Ft.aligned),a.textContent=s||"\u25CE  SEGUIR"}let r=e?"VIT\xD3RIA":"DERROTA";i.winner&&(Me("outcome").textContent=r,Me("finalScore").textContent=t+" s",Me("result").hidden=Ke,Me("hud").hidden=!0);let o=Pi<Yd?jg:s;t0(Ke&&!i.winner&&!!(Ht||o),Ht?Math.floor(me.possession)+" / 90   \u2022   "+n:"SEGUIR",o||(Ht?i.bearing(me):""))}var n0=ym(zt,Tt),mu=Hm(_t,C1,Ua,i=>{vr=i,Qn()}),wo=zm(_t,mu,{change:Ba,weapon:pu,mode:gu,play:()=>{Ia=!0,ka(!0)},calibrate:r0}),i0=0,Ia=!1;function Qn(){n0(me,!1,!0),Jn.reset(),Me("toolList").hidden=!0,Me("moreHUD").setAttribute("aria-expanded","false"),Ft.reset(),Ca=Yd=0,Fd(Ft,!1),Me("result").hidden=!0,t0(!1),fu.leave(pt,Pa),Ps.reset(),Bd(Ze,me,en,null),Is=!1,mr=0,jd(),Xt.wheel.reset(),Xt.root.visible=!1;for(let i of zt)i.group.getObjectByName("Steer").visible=!0;Kg.reset(),$g.reset(),On.reset(),qd.draw(2,[]),lt=!1,du(),me=zt[vr],Rn=zt[vr===0?1:0];for(let i of zt)i.group.visible=i.shadow.visible=!1,i.dead=0,i!==me&&i.park();Ze.reset(me,Rn,Ht),me.enemy=Rn,Rn.enemy=me,me.group.visible=!0,Rn.group.visible=!1,Rn.shadow.visible=!1,me.reset(0,-12);for(let i=0;i<63;i++)Ao.step();me.display(),Me("menu").hidden=!1,Me("hud").hidden=!0,Me("help").hidden=!0,mu.display(me),pt.fov=36,pt.updateProjectionMatrix(),qg(8),Cn&&(Cn.gain.value=0)}function gu(){Ht=!Ht,jd(),Me("bot").textContent=Ht?"Modo \u2022 Coroa":"Modo \u2022 Treino"}function Ba(i=1){vr=(vr+i+Ua.length)%Ua.length,Qn()}async function s0(){try{document.fullscreenElement||await document.documentElement.requestFullscreen(),await jh.orientation.lock("landscape")}catch{}}function ka(i=!1){if(lt||Ke&&!i)return;let e=Ht?[me,...zt.filter(t=>t!==me)]:[me];Ze.reset(me,Rn,Ht,e),Is=!1,e.forEach((t,n)=>{Xh(t,n),t.enemy=n?me:Rn});for(let t=0;t<45;t++)Ao.step();On.reset(),On.equip(me,ya[nu]),e.slice(1).forEach((t,n)=>On.equip(t,ya[n%3])),On.boxes[0].o.position.set(23,fi(23,-9)+.98,-9),$d(),Me("evasion").hidden=me.k!==4,_r&&(_r.type=me.k===4?"sine":"sawtooth",Qg.frequency.value=me.k===4?680:205),So&&!i&&s0(),lt=!0,du(),di=i,Aa=0,Da=0,Xd=0;for(let t of zt)t.brakeLight=!1,t.boost=100,t.dead=0,Kh(t),t.recharge=t.surge=t.charge=t.rest=t.repair=t.coolRepair=0,t.wallDistance=240;for(let t of Eo)t.o.visible=!0,t.t=0;for(let t of[...To,...uu])t.life=0,t.o.visible=!1;for(let t of e)t.display();Me("menu").hidden=Me("help").hidden=!0,Me("hud").hidden=i,Me("score").textContent="0",Me("touch").hidden=!So||!!su(),Jd(),qg(22),pt.fov=65,pt.updateProjectionMatrix(),hi(Ht?"CAPTURE A COROA  \u2022  90 s":me.k===4?"DESVIO \u2022 Z / X OU DIRECIONAL":"CAIXAS AZUIS \u2022 ARMAS"),yr=0}function iu(){me.dead>0||Ze.winner||(Ft.reset(),Ze.drop(me),qh(me,Ze.players),hi("NA PISTA"))}function Qd(){Ca=0,Ke||(di=!di)}Me("prev").onclick=()=>Ba(-1);Me("next").onclick=()=>Ba();Me("bot").onclick=gu;Me("go").onclick=()=>ka();Me("fs").onclick=s0;Me("guide").onclick=Me("helpGame").onclick=tf;var ef=tg(Me("help"),nf);function tf(){Ke||Ze.winner||!Me("load").hidden||(Me("toolList").hidden=!0,Me("moreHUD").setAttribute("aria-expanded","false"),Li=null,Is=!1,sf(),Me("menu").inert=Me("hud").inert=!0,Me("switchHint").textContent=su()?"LB / RB  \u2022  B volta":"\u2190  \u2192   /   ESC",ef.open(su()?1:0),Cn&&(Cn.gain.value=0))}function nf(){Me("help").hidden=!0,sf(),Me("menu").inert=Me("hud").inert=!1,document.activeElement?.blur()}Me("back").onclick=Qn;Me("view").onclick=Qd;Me("recover").onclick=iu;for(let i of Y1){let e=Me(i);e.onpointerdown=t=>{e.setPointerCapture(t.pointerId),Fa[i]=1,e.classList.add("on")},e.onlostpointercapture=()=>{Fa[i]=0,e.classList.remove("on")}}onkeydown=i=>{if(!(Ke&&!lt)){if(!Me("help").hidden){if(i.code==="Tab")return;["ArrowLeft","ArrowRight","Escape","KeyH"].includes(i.code)&&(i.preventDefault(),i.repeat||(i.code.startsWith("Arrow")?ef.move(i.code==="ArrowRight"?1:-1):nf()));return}if(i.code==="KeyH"&&!i.repeat){tf();return}if(Ls[i.code]=!0,!i.repeat){if(i.code==="KeyG"&&lt&&!Ke){Me("record").click();return}if(i.code==="KeyM"){Kd();return}if(Ze.winner&&i.code==="Enter"){i.preventDefault(),Me("again").click();return}if(!lt){i.code==="KeyE"&&pu(),i.code==="KeyT"&&gu(),["ArrowLeft","ArrowRight","KeyA","KeyD"].includes(i.code)&&Ba(["KeyA","ArrowLeft"].includes(i.code)?-1:1),i.code=="Enter"&&(i.preventDefault(),ka());return}i.code==="KeyT"&&Zd(),i.code=="Escape"&&!Ke&&Qn(),i.code=="KeyR"&&iu(),i.code=="KeyC"&&Qd()}}};onkeyup=i=>Ls[i.code]=!1;oncontextmenu=i=>i.preventDefault();addEventListener("pointerdown",i=>{Me("help").hidden&&lt&&i.pointerType==="mouse"&&!i.target.closest("button,a")&&(Ls["Mouse"+i.button]=!0)});addEventListener("pointerup",i=>Ls["Mouse"+i.button]=!1);onblur=()=>{Ft.reset(),sf()};function sf(){Jn.reset();for(let i in Ls)Ls[i]=!1;for(let i in Fa)Fa[i]=0,Me(i)?.classList.remove("on")}onpointerdown=i=>{Me("help").hidden&&!i.target.closest("button")&&(Li=i.clientX)};onpointermove=i=>{Li!==null&&(lt?yr+=(i.clientX-Li)*.009:mu.rotate((i.clientX-Li)*.009),Li=i.clientX)};onpointerup=onpointercancel=()=>Li=null;function su(){return Array.from(navigator.getGamepads?.()||[]).find(i=>i&&i.connected&&i.mapping!=="xr-standard"&&i.buttons.length>=8&&!(i.id||"").includes("XR Controller"))}var kd=!1;function j1(i){let e=[null,null];if(!Ke||!i||za)return e;let t=_t.xr.getReferenceSpace(),n=new vt().setFromAxisAngle(vo,-cs);for(let s of _t.xr.getSession().inputSources){if(s.hand&&e[s.handedness==="left"?0:1]||!s.gripSpace||!s.gamepad||s.handedness==="none")continue;let r=i.getPose(s.gripSpace,t);if(!r)continue;let o=s.gamepad,a=s.targetRaySpace&&i.getPose(s.targetRaySpace,t);e[s.handedness==="left"?0:1]={pos:ln().copy(r.transform.position).sub(ls).applyQuaternion(n),q:Fm(new vt,r.transform.orientation,a?.transform.orientation).premultiply(n),touch:o.buttons[3]?.touched||o.buttons[4]?.touched||o.buttons[5]?.touched||o.buttons[6]?.touched,grip:o.buttons[1]?.value||0,trigger:o.buttons[0]?.value||0,pulse:()=>o.hapticActuators?.[0]?.pulse?.(.32,44)?.catch(()=>{})}}return e}function J1(i,e){let t=su(),n=f=>t?.buttons[f]?.value||0,s=f=>Math.abs(f||0)<.12?0:f,r,o;if(Ke)for(let f of _t.xr.getSession().inputSources)f.handedness=="left"?r=f.gamepad:f.handedness=="right"&&(o=f.gamepad);let a=s(t?.axes[0])||s(r?.axes[2]),l=[n(0)||o?.buttons[4]?.pressed,n(2)||r?.buttons[4]?.pressed,n(3)||r?.buttons[5]?.pressed,n(9),n(10),n(14)||n(15)||Math.abs(a)>.66,n(12),n(3),n(2)||o?.axes[3]>.75,n(13)||o?.axes[3]<-.72,n(8),n(4)||n(14),n(5)||n(15),n(1)],c=f=>l[f]&&!Rs[f];if(Ke&&Ze.winner){yo=!1,Rs=l;let f=Ps.resultInput(e,_t.xr.getReferenceSpace(),r,o,Jc,t);f===0&&Me("again").click(),f===1&&(Qn(),wo.reset(ls,cs));return}if(yo=Ke&&Ps.step(e,_t.xr.getReferenceSpace(),r,o,c(10),{recover:iu,garage:()=>{Qn(),wo.reset(ls,cs)},exit:()=>_t.xr.getSession()?.end().catch(()=>{}),winner:!!Ze.winner}),yo){Jn.reset(),Ea=Ra=!1,Rs=l,Is=!1,Cn&&(Cn.gain.value=0);return}if(Ze.winner){c(0)?Me("again").click():c(3)&&!Ke&&Qn(),Rs=l;return}if(!Me("help").hidden){c(10)||c(13)||c(0)?nf():(c(11)||c(12))&&ef.move(c(11)?-1:1),Rs=l;return}if(!Ke&&c(10)){tf(),Rs=l;return}if(c(6)&&Kd(),lt?(Me("touch").hidden=!!t||!So||Ke,c(3)&&!Ke&&Qn(),(c(4)||c(7)&&Ke)&&iu(),c(2)&&!Ke&&Qd()):(i0=s(t?.axes[2]),c(5)?Ba(n(14)||a<-.66?-1:1):c(1)?gu():c(7)?pu():c(0)&&ka()),Ke&&Ia&&(Ia=!!(o?.buttons[4]?.pressed||o?.buttons[5]?.pressed||o?.buttons[0]?.value>.1||r?.buttons[0]?.value>.1),Ia)){Cs=os=0,xo=tu=Ea=Ra=!1,Rs=l;return}c(9)&&Zd();let u=c(8);Rs=l;let h=(...f)=>+f.some(y=>Ls[y]||Fa[y]);Cs=a||h("KeyD","ArrowRight","rightTurn")-h("KeyA","ArrowLeft","left"),kd=!!t&&(!!s(t.axes[0])||n(7)>.04||n(6)>.04||!Ke||!r&&!o);let d=!!h("special","KeyV","Mouse1");if(lt&&me.dead<=0&&(u||d&&!Vg)&&(Is=!0),Vg=d,lt&&di){let f=Cs;Cs=Xt.wheel.step(j1(e),Cs,i,kd),Ft.target&&Math.abs(f)>.24&&(Cs=f)}let p=o?.buttons[4]?.pressed,g=o?.buttons[5]?.pressed;if(os=g?-1:Math.max(n(7),h("KeyW","ArrowUp","gas"),p?1:0)-Math.max(n(6),h("KeyS","ArrowDown","reverse")),xo=!!(Ke&&Xt.wheel.brake||n(1)||h("Space","brake")||r?.buttons[3]?.pressed),tu=!g&&!!(n(0)||r?.buttons[4]?.pressed||h("ShiftLeft","ShiftRight","boost")),Ea=!!(n(5)||(o?.buttons[0]?.value||0)>.15||h("fire","KeyF","Mouse0")),Ra=!!(n(4)||h("alt","KeyE","Mouse2")),Ke&&lt&&me.dead<=0){let f=r?.buttons[0]?.value||0;f>.1&&Ht&&(me.enemy=Bc(me,Ze,me.kind==="Missile"?.45:.925,On.clear,Jn.target)||me.enemy),Jn.read(f,me,On.clear)}else Jn.reset();let x=o?.axes[2]||0,m=+(n(15)>.5||x>.7||h("KeyX","dright"))-+(n(14)>.5||x<-.7||h("KeyZ","dleft"));lt&&me.k===4&&me.dead<=0&&m&&m!==Gg&&(me.dodgeRequest=m),Gg=m,_o=!!(n(11)||Ls.KeyQ),Li===null&&(yr=Ge.damp(yr,-s(t?.axes[2])*2.8,8,i))}var Gg=0,En=1/60;function ru(i,e,t=!1,n="weapon",s=null){i.dead>0||(i.repair=0,Vm(i,e,t?"wall":n),!(i.hp>0)&&((i===me||i===Ft.target)&&Ft.reset(),Ze.drop(i,t),hu(i.p,!0),Na(1),i===me?hi(t?"DOMO  /  RETORNO EM 2 S":"DESTRU\xCDDO  /  RETORNO EM 2 S"):!t&&s===me&&(Da+=5,Me("score").textContent=Da,hi("RIVAL DESTRU\xCDDO   +5")),i.dead=2,i.group.visible=!1,i.shadow.visible=!1,i.park(),Kh(i)))}function Q1(){Aa+=En;for(let t of zt)t.dead>0&&(t.dead-=En,t.dead<=0&&qh(t,Ze.players));if(me.dead<=0){Ht&&(me.enemy=Ft.target||Bc(me,Ze)||Rn);let t=Ft.update(me,Cs,os,xo,En);me.input(os,t,xo,tu),Ft.target&&di&&!Xt.wheel.hands.some(n=>n.held)&&(Xt.wheel.angle=-t*1.36)}for(let t of Ze.players)t!==me&&t.dead<=0&&(t.enemy=Bc(t,Ze)||me,bm(t,Ze,as,En));G1(me,En,os,xo)&&hi("V\xC1CUO \u2022 IMPULSO");for(let t of Ze.players)t.before.copy(t.vel);Ao.step();for(let t of zt)if(t.group.visible&&t.dead<=0){if(t.wallDistance=ar(t),t.wallDistance<=0){ru(t,t.hp+1,!0);continue}t===me&&t.wallDistance<49&&hi("DOMO LETAL  \u2022  "+Math.ceil(t.wallDistance)+" M  /  RETORNE")}let i=Jn.consume();On.step(En,Aa,Ea,Ra||i!==void 0,Is,Ft.target,i),Is=!1,pg(me,En)&&hi("OFICINA \u2022 REPARO CONCLU\xCDDO"),Ht&&Sm(Ze.players,Aa,ru,hu,Na);for(let t of Eo){if(t.t>0){t.t-=En,t.t<=0&&(t.o.visible=!0);continue}for(let n of zt)if(n.group.visible&&n.vel.length()>1.7&&t.o.position.distanceToSquared(n.p)<24){let s=t.o.position.clone().sub(n.p).applyQuaternion(n.group.quaternion.clone().invert());if(Math.abs(s.x)<(t.type=="Fence"?2.75:n.k?1.96:1.58)&&Math.abs(s.z)<(n.k?2.92:2.43)&&Math.abs(s.y)<(n.k?1.78:1.24)){Jg(n,t);break}}}let e=Ze.holder;Ze.step(En),e!==Ze.holder&&(Na(.35),hi(Ze.holder===me?"COROA CAPTURADA":"RIVAL COM A COROA")),Ze.winner&&(Ft.reset(),Jn.reset(),Jd(),Cn&&(Cn.gain.value=0),Jc=Ze.players.map(t=>({name:t.title,slot:t.ai.slot,me:t===me,seconds:t.possession})).sort((t,n)=>n.seconds-t.seconds),Ke?Ps.finish(Jc):(Me("finalScore").style.cssText="font: bold 1.05em Bar;text-align:left;white-space:pre-line",Me("finalScore").textContent=Jc.map((t,n)=>n+1+"\xBA   "+(t.me?"VOC\xCA":"CPU "+t.slot)+"   "+t.name+"   "+t.seconds.toFixed(2)+" s").join(`
`)),fu.enter(pt,Ze.players),On.reset(),Is=Ea=Ra=tu=xo=!1,Cs=os=0)}function eb(){Jd(),!Ke&&(Me("dash").hidden=di,Me("speed").textContent=Math.round(me.vel.length()*3.6),Me("fill").style.width=me.boost+"%")}var ls=ln(),cs=0,za=!1;function r0(i){ls.copy(i.position),cs=new dn().setFromQuaternion(new vt().copy(i.orientation),"YXZ").y,Qc.position.copy(ls),Qc.rotation.set(0,cs,0),za=!1}function tb(){lt?za=!0:wo.reset()}await navigator.xr?.isSessionSupported("immersive-vr").catch(()=>!1)&&(Me("xr").hidden=!1);Me("xr").onclick=async()=>{try{Ps.prepare(),$d();let i=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});await _t.xr.setSession(i),Ke=!0,_t.xr.getReferenceSpace().addEventListener("reset",tb),wo.reset()}catch(i){alert("N\xE3o foi poss\xEDvel abrir o VR. "+i.message)}};_t.xr.addEventListener("sessionend",()=>{za=!1,wo.close(),Ps.reset(),yo=Ke=!1,en.position.set(0,0,0),en.quaternion.identity(),pt.scale.setScalar(1),ou(),Qn()});var Hg=new vt,nb=new vt().setFromAxisAngle(vo,gr),ib=new vt;function sb(i,e){let{p:t,k:n,dir:s,group:r}=me,o=Math.atan2(s.x,s.z);if(Ze.winner){Xt.root.visible=!1,r.getObjectByName("Steer").visible=!0,fu.draw(pt,en,ls,cs,Ke,Pa,Ze.players);return}if(Xt.root.visible=lt&&di&&me.dead<=0,me.group.getObjectByName("Steer").visible=!Xt.root.visible,Xt.root.visible&&(Hg.copy(r.quaternion).multiply(nb).invert().multiply(ib.setFromAxisAngle(vo,o+gr)),Xt.update(me,i,Pi,Ke,kd,On.label(me),Hg)),!(lt&&me.dead>0)){if(di){let a=Xt.root.position.clone().applyQuaternion(r.quaternion).add(t);Ke?(en.rotation.set(0,o+gr-cs,0),en.position.copy(a).sub(ls.clone().applyQuaternion(en.quaternion))):(pt.position.copy(a),pt.quaternion.copy(r.quaternion).multiply(new vt().setFromAxisAngle(vo,gr+yr+(_o?gr:0))),pt.rotateX(-.313))}else{Ca=Ge.damp(Ca,Ft.target&&!_o&&Li===null&&Math.abs(yr)<.1?-v1(Ft.angle*.65,-.61,.61):0,7,i);let a=o+yr+(_o?0:Ca)+(_o?gr:0),l=n?7.75:6.5;pt.position.set(t.x-Math.sin(a)*l,t.y+(n===2?3.64:n?2.9:2.53),t.z-Math.cos(a)*l),pr.origin.copy(t).addScaledVector(vo,n?1.38:1.26),pr.direction.subVectors(pt.position,pr.origin).normalize();let c=pr.origin.distanceTo(pt.position);if(kg(pr,c)){let u=0,h=c;for(let d=0;d<6;d++){let p=(u+h)/2;kg(pr,p)?h=p:u=p}pr.at(Math.max(.1,u-.28),pt.position),pt.position.y+=1.45*(1-u/c)}pt.position.y=Math.max(pt.position.y,fi(pt.position.x,pt.position.z)+.84),pt.lookAt(F1.copy(t).add(ln(Math.sin(a)*2,.02,Math.cos(a)*2)))}lt&&!Ke&&(pt.fov=Ge.damp(pt.fov,di?79:me.nitro?75:63,5,i),pt.updateProjectionMatrix()),Di.target.position.copy(t),Di.position.copy(t).add(ln(-44,26,19)),Pa.position.copy(t)}}var Wg=0,mr=0,zd=0;Qn();Me("load").hidden=!0;window.lab={touchAim:Jn,manualXR:Ps,follow:Ft,contest:Ze,cab:Xt,cam:pt,arsenal:On,props:Eo,cars:zt,sim:Ao,renderer:_t,get player(){return me},get state(){return{playing:lt,score:Da,cockpit:di,bot:Ht,elapsed:Aa,frames:zd}}};_t.setAnimationLoop((i,e)=>{let t=Math.max(0,Math.min(.09,(i-Wg)*.001));if(Wg=i,zd++,!lt&&Bg.length&&_t.initTexture(Bg.pop()),Ke&&!lt){wo.draw(e,t);return}if(Ke&&za&&e){let r=e.getViewerPose(_t.xr.getReferenceSpace());if(r){let o=ls.clone().applyQuaternion(en.quaternion).add(en.position),a=cs;r0(r.transform),en.rotation.y+=a-cs,en.position.copy(o).sub(ls.clone().applyQuaternion(en.quaternion)),Xt.wheel.reset()}}if(J1(t,e),!Me("help").hidden||Ke&&!lt)return;if(yo&&Ps.visible){for(let r of Xt.wheel.hands)r.arm.visible=r.glove.visible=!1;_t.render(Tt,pt);return}if(Pi+=t,!lt&&!Ke){mu.draw(t,pt.aspect,Li,i0);return}if(lt&&!Ze.winner&&!yo){for(mr+=t;mr>=En&&!Ze.winner;)mr-=En,Q1();for(let r of zt)r.group.visible&&r.display();(Xd-=t)<=0&&(Me("msg").textContent=""),zd%3==0&&eb(),It&&(_r.frequency.setTargetAtTime(me.k===4?78+Math.abs(me.speed)*8+Math.abs(os)*26:34+Math.abs(me.speed)*1.8+Math.abs(os)*13+Math.abs(me.speed*3)%24,It.currentTime,.077),Cn.gain.setTargetAtTime(.038+Math.abs(os)*.048,It.currentTime,.07))}if(lt&&Ze.winner){for(mr+=t;mr>=En;)mr-=En,fu.step(Ze.players,En),Ao.step();for(let r of Ze.players)r.display();Ze.spot.copy(Ze.winner.p),Cn&&(Cn.gain.value=0)}q1(t),sb(t,e);let n=Ke&&lt&&!Ze.winner&&Ht&&me.dead<=0&&e?.getViewerPose(_t.xr.getReferenceSpace())?.transform;Z1(Ze,Pi,lt,!Ze.winner&&di&&Ze.holder===me);let s=Og.begin(i,Ke,lt);if(n0(me,!!Ze.winner),b1(Pi,me),L1(me.p,Ke||s>0),X1(),B1(Pi),k1(),W1(me.p,Ke||s>0),lt&&!Ze.winner){let r=Xt.root.visible;Xt.root.visible=!1,Bd(Ze,me,en,null),Kg.update(Pi,me,Ke,pt,s),Xt.root.visible=r}zg.visible=!(me.k===4&&Xt.root.visible),Bd(Ze,me,en,n),Fd(Jn.target?Jn:Ft,lt&&!_o),_t.render(Tt,pt),Fd(Ft,!1),zg.visible=!0,Og.end()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
