var mp=0,bh=1,gp=2;var Sh=1,Ql=2,Ni=3,En=0,Zt=1,Yt=2,as=0,qn=1,Tn=2,Th=3,wh=4,xp=5,Ts=100,yp=101,_p=102,vp=103,Mp=104,bp=200,Sp=201,Tp=202,wp=203,Dl=204,Ul=205,Ap=206,Ep=207,Rp=208,Cp=209,Ip=210,Pp=211,Lp=212,Dp=213,Up=214,ec=0,tc=1,nc=2,Zs=3,ic=4,sc=5,rc=6,oc=7,ac=0,Np=1,Op=2,ls=0,Fp=1,Bp=2,kp=3,lc=4,zp=5,Vp=6,Gp=7,uh="attached",Hp="detached",Ah=300,ar=301,lr=302,cc=303,uc=304,Ta=306,pn=1e3,Ai=1001,to=1002,on=1003,hc=1004;var cr=1005;var vt=1006,ho=1007;var wn=1008,Eh=1008,di=1009,Rh=1010,Ch=1011,fo=1012,fc=1013,Rs=1014,jn=1015,po=1016,dc=1017,pc=1018,mo=1020,Ih=35902,Ph=35899,Lh=1021,Dh=1022,zn=1023,no=1026,go=1027,xo=1028,mc=1029,Uh=1030,gc=1031;var xc=1033,wa=33776,Aa=33777,Ea=33778,Ra=33779,yc=35840,_c=35841,vc=35842,Mc=35843,bc=36196,Sc=37492,Tc=37496,wc=37808,Ac=37809,Ec=37810,Rc=37811,Cc=37812,Ic=37813,Pc=37814,Lc=37815,Dc=37816,Uc=37817,Nc=37818,Oc=37819,Fc=37820,Bc=37821,kc=36492,zc=36494,Vc=36495,Gc=36283,Hc=36284,Wc=36285,Xc=36286;var Ks=2300,$s=2301,Ll=2302,hh=2400,fh=2401,dh=2402,Wp=2500;var Nh=0,Ca=1,yo=2,Xp=3200,qp=3201;var qc=0,Yp=1,cs="",je="srgb",an="srgb-linear",sa="linear",At="srgb";var Ys=7680;var ph=519,Zp=512,Kp=513,$p=514,Oh=515,jp=516,Jp=517,Qp=518,em=519,Nl=35044,us=35048;var Fh="300 es",ui=2e3,ra=2001;var Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rd=1234567,na=Math.PI/180,js=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Bh(i,e){return(i%e+e)%e}function G0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function H0(i,e,t){return i!==e?(t-i)/(e-i):0}function ia(i,e,t){return(1-t)*i+t*e}function W0(i,e,t,n){return ia(i,e,1-Math.exp(-t*n))}function X0(i,e=1){return e-Math.abs(Bh(i,e*2)-e)}function q0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Y0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Z0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function K0(i,e){return i+Math.random()*(e-i)}function $0(i){return i*(.5-Math.random())}function j0(i){i!==void 0&&(Rd=i);let e=Rd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function J0(i){return i*na}function Q0(i){return i*js}function ex(i){return(i&i-1)===0&&i!==0}function tx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ix(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var He={DEG2RAD:na,RAD2DEG:js,generateUUID:hi,clamp:et,euclideanModulo:Bh,mapLinear:G0,inverseLerp:H0,lerp:ia,damp:W0,pingpong:X0,smoothstep:q0,smootherstep:Y0,randInt:Z0,randFloat:K0,randFloatSpread:$0,seededRandom:j0,degToRad:J0,radToDeg:Q0,isPowerOfTwo:ex,ceilPowerOfTwo:tx,floorPowerOfTwo:nx,setQuaternionFromProperEuler:ix,normalize:wt,denormalize:ci},Ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let S=Math.sqrt(M),w=Math.atan2(S,p*v);m=Math.sin(m*w)/S,a=Math.sin(a*w)/S}let _=a*v;if(l=l*m+f*_,c=c*m+d*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nu.copy(this).projectOnVector(e),this.sub(Nu)}reflect(e){return this.sub(Nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nu=new D,Cd=new St,tt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],M=s[4],_=s[7],S=s[2],w=s[5],E=s[8];return r[0]=o*x+a*v+l*S,r[3]=o*m+a*M+l*w,r[6]=o*p+a*_+l*E,r[1]=c*x+u*v+h*S,r[4]=c*m+u*M+h*w,r[7]=c*p+u*_+h*E,r[2]=f*x+d*v+g*S,r[5]=f*m+d*M+g*w,r[8]=f*p+d*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ou.makeScale(e,t)),this}rotate(e){return this.premultiply(Ou.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ou=new tt;function kh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tm(){let i=io("canvas");return i.style.display="block",i}var Id={};function so(i){i in Id||(Id[i]=!0,console.warn(i))}function nm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pd=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sx(){let i={enabled:!0,workingColorSpace:an,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[an]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:Pd,fromXYZ:Ld,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Pd,fromXYZ:Ld,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var ut=sx();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ur,Ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ur===void 0&&(Ur=io("canvas")),Ur.width=e.width,Ur.height=e.height;let s=Ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rx=0,ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fu(s[o].image)):r.push(Fu(s[o]))}else r=Fu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ox=0,Bu=new D,jt=class i extends Qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=vt,o=wn,a=zn,l=di,c=i.DEFAULT_ANISOTROPY,u=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=hi(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bu).x}get height(){return this.source.getSize(Bu).y}get depth(){return this.source.getSize(Bu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pn:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pn:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Ah;jt.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(d+1)/2,S=(p+1)/2,w=(u+f)/4,E=(h+x)/4,L=(g+m)/4;return M>_&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=E/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=L/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=E/r,s=L/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends Qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new jt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oa=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bl=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sl.copy(n.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),rl.subVectors(this.max,Xo),Nr.subVectors(e.a,Xo),Or.subVectors(e.b,Xo),Fr.subVectors(e.c,Xo),ys.subVectors(Or,Nr),_s.subVectors(Fr,Or),Hs.subVectors(Nr,Fr);let t=[0,-ys.z,ys.y,0,-_s.z,_s.y,0,-Hs.z,Hs.y,ys.z,0,-ys.x,_s.z,0,-_s.x,Hs.z,0,-Hs.x,-ys.y,ys.x,0,-_s.y,_s.x,0,-Hs.y,Hs.x,0];return!ku(t,Nr,Or,Fr,rl)||(t=[1,0,0,0,1,0,0,0,1],!ku(t,Nr,Or,Fr,rl))?!1:(ol.crossVectors(ys,_s),t=[ol.x,ol.y,ol.z],ku(t,Nr,Or,Fr,rl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new D,new D,new D,new D,new D,new D,new D,new D],oi=new D,sl=new ln,Nr=new D,Or=new D,Fr=new D,ys=new D,_s=new D,Hs=new D,Xo=new D,rl=new D,ol=new D,Ws=new D;function ku(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ws.fromArray(i,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=e.dot(Ws),c=t.dot(Ws),u=n.dot(Ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ax=new ln,qo=new D,zu=new D,Rn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ax.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);let t=qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(zu)),this.expandByPoint(qo.copy(e.center).sub(zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qi=new D,Vu=new D,al=new D,vs=new D,Gu=new D,ll=new D,Hu=new D,Cn=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vu.copy(e).add(t).multiplyScalar(.5),al.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(Vu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(al),a=vs.dot(this.direction),l=-vs.dot(al),c=vs.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Vu).addScaledVector(al,f),d}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,s,r){Gu.subVectors(t,e),ll.subVectors(n,e),Hu.crossVectors(Gu,ll);let o=this.direction.dot(Hu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,e);let l=a*this.direction.dot(ll.crossVectors(vs,ll));if(l<0)return null;let c=a*this.direction.dot(Gu.cross(vs));if(c<0||l+c>o)return null;let u=-a*vs.dot(Hu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,g,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),o=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lx,e,cx)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Ms.crossVectors(n,Bn),Ms.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Ms.crossVectors(n,Bn)),Ms.normalize(),cl.crossVectors(Bn,Ms),s[0]=Ms.x,s[4]=cl.x,s[8]=Bn.x,s[1]=Ms.y,s[5]=cl.y,s[9]=Bn.y,s[2]=Ms.z,s[6]=cl.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],M=n[7],_=n[11],S=n[15],w=s[0],E=s[4],L=s[8],y=s[12],b=s[1],I=s[5],C=s[9],O=s[13],B=s[2],V=s[6],H=s[10],$=s[14],X=s[3],k=s[7],G=s[11],K=s[15];return r[0]=o*w+a*b+l*B+c*X,r[4]=o*E+a*I+l*V+c*k,r[8]=o*L+a*C+l*H+c*G,r[12]=o*y+a*O+l*$+c*K,r[1]=u*w+h*b+f*B+d*X,r[5]=u*E+h*I+f*V+d*k,r[9]=u*L+h*C+f*H+d*G,r[13]=u*y+h*O+f*$+d*K,r[2]=g*w+x*b+m*B+p*X,r[6]=g*E+x*I+m*V+p*k,r[10]=g*L+x*C+m*H+p*G,r[14]=g*y+x*O+m*$+p*K,r[3]=v*w+M*b+_*B+S*X,r[7]=v*E+M*I+_*V+S*k,r[11]=v*L+M*C+_*H+S*G,r[15]=v*y+M*O+_*$+S*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=h*m*c-x*f*c+x*l*d-a*m*d-h*l*p+a*f*p,M=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,_=u*x*c-g*h*c+g*a*d-o*x*d-u*a*p+o*h*p,S=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,w=t*v+n*M+s*_+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=v*E,e[1]=(x*f*r-h*m*r-x*s*d+n*m*d+h*s*p-n*f*p)*E,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*E,e[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*E,e[4]=M*E,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*E,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*E,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*d+t*l*d)*E,e[8]=_*E,e[9]=(g*h*r-u*x*r-g*n*d+t*x*d+u*n*p-t*h*p)*E,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*E,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*E,e[12]=S*E,e[13]=(u*x*s-g*h*s+g*n*f-t*x*f-u*n*m+t*h*m)*E,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*E,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,v=l*c,M=l*u,_=l*h,S=n.x,w=n.y,E=n.z;return s[0]=(1-(x+p))*S,s[1]=(d+_)*S,s[2]=(g-M)*S,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+M)*E,s[9]=(m-v)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Br.set(s[0],s[1],s[2]).length(),o=Br.set(s[4],s[5],s[6]).length(),a=Br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ai.copy(this);let c=1/r,u=1/o,h=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=h,ai.elements[9]*=h,ai.elements[10]*=h,t.setFromRotationMatrix(ai),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ui,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ui)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ra)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ui,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ui)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ra)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Br=new D,ai=new ke,lx=new D(0,0,0),cx=new D(1,1,1),Ms=new D,cl=new D,Bn=new D,Dd=new ke,Ud=new St,mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ux=0,Nd=new D,kr=new St,Yi=new ke,ul=new D,Yo=new D,hx=new D,fx=new St,Od=new D(1,0,0),Fd=new D(0,1,0),Bd=new D(0,0,1),kd={type:"added"},dx={type:"removed"},zr={type:"childadded",child:null},Wu={type:"childremoved",child:null},ht=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new mn,n=new St,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new tt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(Od,e)}rotateY(e){return this.rotateOnAxis(Fd,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Nd.copy(e).applyQuaternion(this.quaternion),this.position.add(Nd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Od,e)}translateY(e){return this.translateOnAxis(Fd,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ul.copy(e):ul.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Yo,ul,this.up):Yi.lookAt(ul,Yo,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(Yi),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),zr.child=e,this.dispatchEvent(zr),zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dx),Wu.child=e,this.dispatchEvent(Wu),Wu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,e,hx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,fx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ht.DEFAULT_UP=new D(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new D,Zi=new D,Xu=new D,Ki=new D,Vr=new D,Gr=new D,zd=new D,qu=new D,Yu=new D,Zu=new D,Ku=new xt,$u=new xt,ju=new xt,ji=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){li.subVectors(s,t),Zi.subVectors(n,t),Xu.subVectors(e,t);let o=li.dot(li),a=li.dot(Zi),l=li.dot(Xu),c=Zi.dot(Zi),u=Zi.dot(Xu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ku.setScalar(0),$u.setScalar(0),ju.setScalar(0),Ku.fromBufferAttribute(e,t),$u.fromBufferAttribute(e,n),ju.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ku,r.x),o.addScaledVector($u,r.y),o.addScaledVector(ju,r.z),o}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),Zi.subVectors(e,t),li.cross(Zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),li.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Vr.subVectors(s,n),Gr.subVectors(r,n),qu.subVectors(e,n);let l=Vr.dot(qu),c=Gr.dot(qu);if(l<=0&&c<=0)return t.copy(n);Yu.subVectors(e,s);let u=Vr.dot(Yu),h=Gr.dot(Yu);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Vr,o);Zu.subVectors(e,r);let d=Vr.dot(Zu),g=Gr.dot(Zu);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Gr,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return zd.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(zd,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Vr,o).addScaledVector(Gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},im={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},hl={h:0,s:0,l:0};function Ju(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Bh(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ju(o,r,e+1/3),this.g=Ju(o,r,e),this.b=Ju(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=je){let n=im[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=je){return ut.workingToColorSpace(dn.copy(this),e),Math.round(et(dn.r*255,0,255))*65536+Math.round(et(dn.g*255,0,255))*256+Math.round(et(dn.b*255,0,255))}getHexString(e=je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=je){ut.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==je?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(hl);let n=ia(bs.h,hl.h,t),s=ia(bs.s,hl.s,t),r=ia(bs.l,hl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Fe;Fe.NAMES=im;var px=0,gn=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=qn,this.side=En,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Ul,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qn&&(n.blending=this.blending),this.side!==En&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ul&&(n.blendDst=this.blendDst),this.blendEquation!==Ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ge=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new D,fl=new Ye,mx=0,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nl,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fl.fromBufferAttribute(this,t),fl.applyMatrix3(e),this.setXY(t,fl.x,fl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nl&&(e.usage=this.usage),e}};var aa=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},gx=0,Xn=new ke,Qu=new ht,Hr=new D,kn=new ln,Zo=new ln,tn=new D,_t=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kh(e)?la:aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Qu.lookAt(e),Qu.updateMatrix(),this.applyMatrix4(Qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(kn.min,Zo.min),kn.expandByPoint(tn),tn.addVectors(kn.max,Zo.max),kn.expandByPoint(tn)):(kn.expandByPoint(Zo.min),kn.expandByPoint(Zo.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)tn.fromBufferAttribute(a,c),l&&(Hr.fromBufferAttribute(e,c),tn.add(Hr)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new D,l[L]=new D;let c=new D,u=new D,h=new D,f=new Ye,d=new Ye,g=new Ye,x=new D,m=new D;function p(L,y,b){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(I),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),a[L].add(x),a[y].add(x),a[b].add(x),l[L].add(m),l[y].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,y=v.length;L<y;++L){let b=v[L],I=b.start,C=b.count;for(let O=I,B=I+C;O<B;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new D,_=new D,S=new D,w=new D;function E(L){S.fromBufferAttribute(s,L),w.copy(S);let y=a[L];M.copy(y),M.sub(S.multiplyScalar(S.dot(y))).normalize(),_.crossVectors(w,y);let I=_.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,I)}for(let L=0,y=v.length;L<y;++L){let b=v[L],I=b.start,C=b.count;for(let O=I,B=I+C;O<B;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new yt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vd=new ke,Xs=new Cn,dl=new Rn,Gd=new D,pl=new D,ml=new D,gl=new D,eh=new D,xl=new D,Hd=new D,yl=new D,Ie=class extends ht{constructor(e=new _t,t=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){xl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(eh.fromBufferAttribute(h,e),o?xl.addScaledVector(eh,u):xl.addScaledVector(eh.sub(t),u))}t.add(xl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),Xs.copy(e.ray).recast(e.near),!(dl.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(dl,Gd)===null||Xs.origin.distanceToSquared(Gd)>(e.far-e.near)**2))&&(Vd.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(Vd),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,S=M;_<S;_+=3){let w=a.getX(_),E=a.getX(_+1),L=a.getX(_+2);s=_l(this,p,e,n,c,u,h,w,E,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=_l(this,o,e,n,c,u,h,v,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,S=M;_<S;_+=3){let w=_,E=_+1,L=_+2;s=_l(this,p,e,n,c,u,h,w,E,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,M=m+1,_=m+2;s=_l(this,o,e,n,c,u,h,v,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function xx(i,e,t,n,s,r,o,a){let l;if(e.side===Zt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===En,a),l===null)return null;yl.copy(a),yl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(yl);return c<t.near||c>t.far?null:{distance:c,point:yl.clone(),object:i}}function _l(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,pl),i.getVertexPosition(l,ml),i.getVertexPosition(c,gl);let u=xx(i,e,t,n,pl,ml,gl,Hd);if(u){let h=new D;ji.getBarycoord(Hd,pl,ml,gl,h),s&&(u.uv=ji.getInterpolatedAttribute(s,a,l,c,h,new Ye)),r&&(u.uv1=ji.getInterpolatedAttribute(r,a,l,c,h,new Ye)),o&&(u.normal=ji.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};ji.getNormal(pl,ml,gl,f.normal),u.face=f,u.barycoord=h}return u}var xn=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function g(x,m,p,v,M,_,S,w,E,L,y){let b=_/E,I=S/L,C=_/2,O=S/2,B=w/2,V=E+1,H=L+1,$=0,X=0,k=new D;for(let G=0;G<H;G++){let K=G*I-O;for(let oe=0;oe<V;oe++){let ie=oe*b-C;k[x]=ie*v,k[m]=K*M,k[p]=B,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[p]=w>0?1:-1,u.push(k.x,k.y,k.z),h.push(oe/E),h.push(1-G/L),$+=1}}for(let G=0;G<L;G++)for(let K=0;K<E;K++){let oe=f+K+V*G,ie=f+K+V*(G+1),ne=f+(K+1)+V*(G+1),F=f+(K+1)+V*G;l.push(oe,ie,F),l.push(ie,ne,F),X+=6}a.addGroup(d,X,y),d+=X,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=ur(i[t]);for(let s in n)e[s]=n[s]}return e}function yx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var sm={clone:ur,merge:_n},_x=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_x,this.fragmentShader=vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=yx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ca=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new D,Wd=new Ye,Xd=new Ye,Nt=class extends ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Wd,Xd),t.subVectors(Xd,Wd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wr=-90,Xr=1,kl=class extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(Wr,Xr,e,t);s.layers=this.layers,this.add(s);let r=new Nt(Wr,Xr,e,t);r.layers=this.layers,this.add(r);let o=new Nt(Wr,Xr,e,t);o.layers=this.layers,this.add(o);let a=new Nt(Wr,Xr,e,t);a.layers=this.layers,this.add(a);let l=new Nt(Wr,Xr,e,t);l.layers=this.layers,this.add(l);let c=new Nt(Wr,Xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ua=class extends jt{constructor(e=[],t=ar,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zl=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:as});r.uniforms.tEquirect.value=t;let o=new Ie(s,r),a=t.minFilter;return t.minFilter===wn&&(t.minFilter=vt),new kl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},st=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mx={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Js=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fi=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nl,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new D,ws=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ri=class extends gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qr,Ko=new D,Yr=new D,Zr=new D,Kr=new Ye,$o=new Ye,rm=new ke,vl=new D,jo=new D,Ml=new D,qd=new Ye,th=new Ye,Yd=new Ye,es=class extends ht{constructor(e=new Ri){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qs(t,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new ws(n,3,0,!1)),qr.setAttribute("uv",new ws(n,2,3,!1))}this.geometry=qr,this.material=e,this.center=new Ye(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),rm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;bl(vl.set(-.5,-.5,0),Zr,o,Yr,s,r),bl(jo.set(.5,-.5,0),Zr,o,Yr,s,r),bl(Ml.set(.5,.5,0),Zr,o,Yr,s,r),qd.set(0,0),th.set(1,0),Yd.set(1,1);let a=e.ray.intersectTriangle(vl,jo,Ml,!1,Ko);if(a===null&&(bl(jo.set(-.5,.5,0),Zr,o,Yr,s,r),th.set(0,1),a=e.ray.intersectTriangle(vl,Ml,jo,!1,Ko),a===null))return;let l=e.ray.origin.distanceTo(Ko);l<e.near||l>e.far||t.push({distance:l,point:Ko.clone(),uv:ji.getInterpolation(Ko,vl,jo,Ml,qd,th,Yd,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function bl(i,e,t,n,s,r){Kr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?($o.x=r*Kr.x-s*Kr.y,$o.y=s*Kr.x+r*Kr.y):$o.copy(Kr),i.copy(e),i.x+=$o.x,i.y+=$o.y,i.applyMatrix4(rm)}var Zd=new D,Kd=new xt,$d=new xt,bx=new D,jd=new ke,Sl=new D,nh=new Rn,Jd=new ke,ih=new Cn,ha=class extends Ie{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uh,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sl),this.boundingBox.expandByPoint(Sl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sl),this.boundingSphere.expandByPoint(Sl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nh.copy(this.boundingSphere),nh.applyMatrix4(s),e.ray.intersectsSphere(nh)!==!1&&(Jd.copy(s).invert(),ih.copy(e.ray).applyMatrix4(Jd),!(this.boundingBox!==null&&ih.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ih)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Kd.fromBufferAttribute(s.attributes.skinIndex,e),$d.fromBufferAttribute(s.attributes.skinWeight,e),Zd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=$d.getComponent(r);if(o!==0){let a=Kd.getComponent(r);jd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(bx.copy(Zd).applyMatrix4(jd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},lo=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zn=class extends jt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=on,u=on,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qd=new ke,Sx=new ke,fa=class i{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Sx;Qd.multiplyMatrices(a,t[r]),Qd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Zn(t,e,e,zn,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new lo),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Kn=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$r=new ke,ep=new ke,Tl=[],tp=new ln,Tx=new ke,Jo=new Ie,Qo=new Rn,Jt=class extends Ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),tp.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(tp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Qo.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(n),e.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),ep.multiplyMatrices(n,$r),Jo.matrixWorld=ep,Jo.raycast(e,Tl);for(let o=0,a=Tl.length;o<a;o++){let l=Tl[o];l.instanceId=r,l.object=this,t.push(l)}Tl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zn(new Float32Array(s*this.count),s,this.count,xo,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sh=new D,wx=new D,Ax=new tt,wi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sh.subVectors(n,t).cross(wx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ax.getNormalMatrix(e),s=this.coplanarPoint(sh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qs=new Rn,Ex=new Ye(.5,.5),wl=new D,As=class{constructor(e=new wi,t=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],M=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,d-u,p-g,S-v).normalize(),s[1].setComponents(c+o,d+u,p+g,S+v).normalize(),s[2].setComponents(c+a,d+h,p+x,S+M).normalize(),s[3].setComponents(c-a,d-h,p-x,S-M).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,p-m,S-_).normalize();else if(s[4].setComponents(c-l,d-f,p-m,S-_).normalize(),t===ui)s[5].setComponents(c+l,d+f,p+m,S+_).normalize();else if(t===ra)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);let t=Ex.distanceTo(e.center);return qs.radius=.7071067811865476+t,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wl.x=s.normal.x>0?e.max.x:e.min.x,wl.y=s.normal.y>0?e.max.y:e.min.y,wl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Es=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vl=new D,Gl=new D,np=new ke,ea=new Cn,Al=new Rn,rh=new D,ip=new D,ts=class extends ht{constructor(e=new _t,t=new Es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Vl.fromBufferAttribute(t,s-1),Gl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Vl.distanceTo(Gl);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,e.ray.intersectsSphere(Al)===!1)return;np.copy(s).invert(),ea.copy(e.ray).applyMatrix4(np);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=u.getX(x),v=u.getX(x+1),M=El(this,e,ea,l,p,v,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=El(this,e,ea,l,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=El(this,e,ea,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=El(this,e,ea,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function El(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Vl.fromBufferAttribute(a,s),Gl.fromBufferAttribute(a,r),t.distanceSqToSegment(Vl,Gl,rh,ip)>n)return;rh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(rh);if(!(c<e.near||c>e.far))return{distance:c,point:ip.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var sp=new D,rp=new D,da=class extends ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sp.fromBufferAttribute(t,s),rp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sp.distanceTo(rp);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},pa=class extends ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},co=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},op=new ke,mh=new Cn,Rl=new Rn,Cl=new D,er=class extends ht{constructor(e=new _t,t=new co){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,e.ray.intersectsSphere(Rl)===!1)return;op.copy(s).invert(),mh.copy(e.ray).applyMatrix4(op);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);Cl.fromBufferAttribute(h,m),ap(Cl,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Cl.fromBufferAttribute(h,g),ap(Cl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ap(i,e,t,n,s,r,o){let a=mh.distanceSqToPoint(i);if(a<t){let l=new D;mh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var pt=class extends jt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ma=class extends jt{constructor(e,t,n=Rs,s,r,o,a=on,l=on,c,u=no,h=1){if(u!==no&&u!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ga=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var In=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function v(){let _=new D,S=new D,w=0,E=(t-e)/n;for(let L=0;L<=r;L++){let y=[],b=L/r,I=b*(t-e)+e;for(let C=0;C<=s;C++){let O=C/s,B=O*l+a,V=Math.sin(B),H=Math.cos(B);S.x=I*V,S.y=-b*n+m,S.z=I*H,h.push(S.x,S.y,S.z),_.set(V,E,H).normalize(),f.push(_.x,_.y,_.z),d.push(O,1-b),y.push(g++)}x.push(y)}for(let L=0;L<s;L++)for(let y=0;y<r;y++){let b=x[y][L],I=x[y+1][L],C=x[y+1][L+1],O=x[y][L+1];(e>0||y!==0)&&(u.push(b,I,O),w+=3),(t>0||y!==r-1)&&(u.push(I,C,O),w+=3)}c.addGroup(p,w,0),p+=w}function M(_){let S=g,w=new Ye,E=new D,L=0,y=_===!0?e:t,b=_===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let I=g;for(let C=0;C<=s;C++){let B=C/s*l+a,V=Math.cos(B),H=Math.sin(B);E.x=y*H,E.y=m*b,E.z=y*V,h.push(E.x,E.y,E.z),f.push(0,b,0),w.x=V*.5+.5,w.y=H*.5*b+.5,d.push(w.x,w.y),g++}for(let C=0;C<s;C++){let O=S+C,B=I+C;_===!0?u.push(B,B+1,O):u.push(B+1,B,O),L+=3}c.addGroup(p,L,_===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hl=class i extends _t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new D,_=new D,S=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],_),d(t[w+2],S),l(M,_,S,v)}function l(v,M,_,S){let w=S+1,E=[];for(let L=0;L<=w;L++){E[L]=[];let y=v.clone().lerp(_,L/w),b=M.clone().lerp(_,L/w),I=w-L;for(let C=0;C<=I;C++)C===0&&L===w?E[L][C]=y:E[L][C]=y.clone().lerp(b,C/I)}for(let L=0;L<w;L++)for(let y=0;y<2*(w-L)-1;y++){let b=Math.floor(y/2);y%2===0?(f(E[L][b+1]),f(E[L+1][b]),f(E[L][b])):(f(E[L][b+1]),f(E[L+1][b+1]),f(E[L+1][b]))}}function c(v){let M=new D;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function u(){let v=new D;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=m(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;o.push(_,1-S)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let M=o[v+0],_=o[v+2],S=o[v+4],w=Math.max(M,_,S),E=Math.min(M,_,S);w>.9&&E<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let _=v*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){let v=new D,M=new D,_=new D,S=new D,w=new Ye,E=new Ye,L=new Ye;for(let y=0,b=0;y<r.length;y+=9,b+=6){v.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),w.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),S.copy(v).add(M).add(_).divideScalar(3);let I=m(S);x(w,b+0,v,I),x(E,b+2,M,I),x(L,b+4,_,I)}}function x(v,M,_,S){S<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var xa=class i extends Hl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ot=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let M=0;M<c;M++){let _=M*h-r;g.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let M=v+c*p,_=v+c*(p+1),S=v+1+c*(p+1),w=v+1+c*p;d.push(M,_,w),d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ya=class i extends _t{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new D,g=new Ye;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,M=v,_=v+n+1,S=v+n+2,w=v+1;a.push(M,_,w),a.push(_,S,w)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Pn=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new D,f=new D,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],M=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let w=S/t;h.x=-e*Math.cos(s+w*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+w*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-M),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let M=u[p][v+1],_=u[p][v],S=u[p+1][v],w=u[p+1][v+1];(p!==0||o>0)&&d.push(M,_,w),(p!==n-1||l<Math.PI)&&d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var tr=class i extends _t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new D,h=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var qt=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yn=class extends qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $n=class extends gn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wl=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xl=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Il(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Rx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function lp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function om(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ql=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fh:r=e,a=2*t-n;break;case dh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:o=e,l=2*n-t;break;case dh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let S=0;S!==a;++S)r[S]=p*o[u+S]+v*o[c+S]+M*o[l+S]+_*o[h+S];return r}},Yl=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Zl=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Il(t,this.TimeBufferType),this.values=Il(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Il(e.times,Array),values:Il(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ql(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case $s:t=this.InterpolantFactoryMethodLinear;break;case Ll:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return $s;case this.InterpolantFactoryMethodSmooth:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Rx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ll,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=$s;var is=class extends Ln{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ks;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="color";var Ci=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Ci.prototype.ValueTypeName="number";var Kl=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)St.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ii=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}};Ii.prototype.ValueTypeName="quaternion";Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Ln{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Ks;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Pi.prototype.ValueTypeName="vector";var va=class{constructor(e="",t=-1,n=[],s=Wp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Px(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Ln.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Cx(l);l=lp(l,1,u),c=lp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ci(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,x){if(d.length!==0){let m=[],p=[];om(d,m,p,g),m.length!==0&&x.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let M=f[g];m.push(M.time),p.push(M.morphTarget===x?1:0)}s.push(new Ci(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(Pi,d+".position",f,"pos",s),n(Ii,d+".quaternion",f,"rot",s),n(Pi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ix(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ci;case"vector":case"vector2":case"vector3":case"vector4":return Pi;case"color":return _a;case"quaternion":return Ii;case"bool":case"boolean":return is;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Px(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ix(i.type);if(i.times===void 0){let t=[],n=[];om(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ei={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$l=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},am=new $l,Li=class{constructor(e){this.manager=e!==void 0?e:am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Li.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i={},gh=class extends Error{constructor(e,t){super(e),this.response=t}},uo=class extends Li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ei.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if($i[e]!==void 0){$i[e].push({onLoad:t,onProgress:n,onError:s});return}$i[e]=[],$i[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=$i[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){v();function v(){h.read().then(({done:M,value:_})=>{if(M)p.close();else{x+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,E=u.length;w<E;w++){let L=u[w];L.onProgress&&L.onProgress(S)}p.enqueue(_),v()}},M=>{p.error(M)})}}});return new Response(m)}else throw new gh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Ei.add(`file:${e}`,c);let u=$i[e];delete $i[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=$i[e];if(u===void 0)throw this.manager.itemError(e),c;delete $i[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var jr=new WeakMap,jl=class extends Li{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ei.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=jr.get(o);h===void 0&&(h=[],jr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=io("img");function l(){u(),t&&t(this);let h=jr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}jr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Ei.remove(`image:${e}`);let f=jr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}jr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ei.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var rs=class extends Li{constructor(e){super(e)}load(e,t,n,s){let r=new jt,o=new jl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},nr=class extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ir=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},oh=new ke,cp=new D,up=new D,Ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(cp),up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(up),t.updateMatrixWorld(),oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xh=class extends Ma{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},sr=class extends nr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},hp=new ke,ta=new D,ah=new D,yh=class extends Ma{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ye(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ta.setFromMatrixPosition(e.matrixWorld),n.position.copy(ta),ah.copy(n.position),ah.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ah),n.updateMatrixWorld(),s.makeTranslation(-ta.x,-ta.y,-ta.z),hp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hp,n.coordinateSystem,n.reversedDepth)}},Di=class extends nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},rr=class extends ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_h=class extends Ma{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ui=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new _h}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var os=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},or=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var lh=new WeakMap,ba=class extends Li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ei.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(lh.has(o)===!0)s&&s(lh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ei.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),lh.set(l,c),Ei.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ei.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Jl=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vh="\\[\\]\\.:\\/",Lx=new RegExp("["+Vh+"]","g"),Gh="[^"+Vh+"]",Dx="[^"+Vh.replace("\\.","")+"]",Ux=/((?:WC+[\/:])*)/.source.replace("WC",Gh),Nx=/(WCOD+)?/.source.replace("WCOD",Dx),Ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),Fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),Bx=new RegExp("^"+Ux+Nx+Ox+Fx+"$"),kx=["material","materials","bones","map"],vh=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lx,"")}static parseTrackName(e){let t=Bx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=vh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ib=new Float32Array(1);var fp=new ke,Sn=class{constructor(e,t,n=0,s=1/0){this.ray=new Cn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fp),this}intersectObject(e,t=!0,n=[]){return Mh(e,this,n,t),n.sort(dp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Mh(e[s],this,n,t);return n.sort(dp),n}};function dp(i,e){return i.distance-e.distance}function Mh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Mh(r[o],e,t,!0)}}var pp=new D,Pl=new D,Jr=new D,Qr=new D,ch=new D,zx=new D,Vx=new D,Sa=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){pp.subVectors(e,this.start),Pl.subVectors(this.end,this.start);let n=Pl.dot(Pl),r=Pl.dot(pp)/n;return t&&(r=et(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=zx,n=Vx){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,u=e.end;Jr.subVectors(c,a),Qr.subVectors(u,l),ch.subVectors(a,l);let h=Jr.dot(Jr),f=Qr.dot(Qr),d=Qr.dot(ch);if(h<=s&&f<=s)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(h<=s)r=0,o=d/f,o=et(o,0,1);else{let g=Jr.dot(ch);if(f<=s)o=0,r=et(-g/h,0,1);else{let x=Jr.dot(Qr),m=h*f-x*x;m!==0?r=et((x*d-g*f)/m,0,1):r=0,o=(x*r+d)/f,o<0?(o=0,r=et(-g/h,0,1)):o>1&&(o=1,r=et((x-g)/h,0,1))}}return t.copy(a).add(Jr.multiplyScalar(r)),n.copy(l).add(Qr.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Hh(i,e,t,n){let s=Gx(n);switch(t){case Lh:return i*e;case xo:return i*e/s.components*s.byteLength;case mc:return i*e/s.components*s.byteLength;case Uh:return i*e*2/s.components*s.byteLength;case gc:return i*e*2/s.components*s.byteLength;case Dh:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case xc:return i*e*4/s.components*s.byteLength;case wa:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:case Mc:return Math.max(i,16)*Math.max(e,8)/4;case yc:case vc:return Math.max(i,8)*Math.max(e,8)/2;case bc:case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kc:case zc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gx(i){switch(i){case di:case Rh:return{byteLength:1,components:1};case fo:case Ch:case po:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case Rs:case fc:case jn:return{byteLength:4,components:1};case Ih:case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Pm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wx(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qx=`#ifdef USE_ALPHAHASH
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
#endif`,Yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jx=`#ifdef USE_AOMAP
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
#endif`,Jx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qx=`#ifdef USE_BATCHING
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
#endif`,ey=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ty=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sy=`#ifdef USE_IRIDESCENCE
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
#endif`,ry=`#ifdef USE_BUMPMAP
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
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,py=`#define PI 3.141592653589793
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
} // validated`,my=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gy=`vec3 transformedNormal = objectNormal;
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
#endif`,xy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_y=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,My="gl_FragColor = linearToOutputTexel( gl_FragColor );",by=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sy=`#ifdef USE_ENVMAP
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
#endif`,Ty=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ey=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ly=`#ifdef USE_GRADIENTMAP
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
}`,Dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Oy=`uniform bool receiveShadow;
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
#endif`,Fy=`#ifdef USE_ENVMAP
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
#endif`,By=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gy=`PhysicalMaterial material;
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
#endif`,Hy=`struct PhysicalMaterial {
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
}`,Wy=`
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
#endif`,Xy=`#if defined( RE_IndirectDiffuse )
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
#endif`,qy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e_=`#if defined( USE_POINTS_UV )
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
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`#ifdef USE_MORPHTARGETS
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
#endif`,a_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d_=`#ifdef USE_NORMALMAP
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
#endif`,p_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C_=`float getShadowMask() {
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
}`,I_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,L_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,U_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X_=`uniform sampler2D t2D;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`#include <common>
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
}`,j_=`#if DEPTH_PACKING == 3200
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
}`,J_=`#define DISTANCE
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
}`,Q_=`#define DISTANCE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#define LAMBERT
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
}`,av=`#define LAMBERT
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
}`,lv=`#define MATCAP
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
}`,cv=`#define MATCAP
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
}`,uv=`#define NORMAL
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
}`,hv=`#define NORMAL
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
}`,fv=`#define PHONG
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
}`,dv=`#define PHONG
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,xv=`#define TOON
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
}`,yv=`uniform float size;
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
}`,_v=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,bv=`uniform float rotation;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Xx,alphahash_pars_fragment:qx,alphamap_fragment:Yx,alphamap_pars_fragment:Zx,alphatest_fragment:Kx,alphatest_pars_fragment:$x,aomap_fragment:jx,aomap_pars_fragment:Jx,batching_pars_vertex:Qx,batching_vertex:ey,begin_vertex:ty,beginnormal_vertex:ny,bsdfs:iy,iridescence_fragment:sy,bumpmap_pars_fragment:ry,clipping_planes_fragment:oy,clipping_planes_pars_fragment:ay,clipping_planes_pars_vertex:ly,clipping_planes_vertex:cy,color_fragment:uy,color_pars_fragment:hy,color_pars_vertex:fy,color_vertex:dy,common:py,cube_uv_reflection_fragment:my,defaultnormal_vertex:gy,displacementmap_pars_vertex:xy,displacementmap_vertex:yy,emissivemap_fragment:_y,emissivemap_pars_fragment:vy,colorspace_fragment:My,colorspace_pars_fragment:by,envmap_fragment:Sy,envmap_common_pars_fragment:Ty,envmap_pars_fragment:wy,envmap_pars_vertex:Ay,envmap_physical_pars_fragment:Fy,envmap_vertex:Ey,fog_vertex:Ry,fog_pars_vertex:Cy,fog_fragment:Iy,fog_pars_fragment:Py,gradientmap_pars_fragment:Ly,lightmap_pars_fragment:Dy,lights_lambert_fragment:Uy,lights_lambert_pars_fragment:Ny,lights_pars_begin:Oy,lights_toon_fragment:By,lights_toon_pars_fragment:ky,lights_phong_fragment:zy,lights_phong_pars_fragment:Vy,lights_physical_fragment:Gy,lights_physical_pars_fragment:Hy,lights_fragment_begin:Wy,lights_fragment_maps:Xy,lights_fragment_end:qy,logdepthbuf_fragment:Yy,logdepthbuf_pars_fragment:Zy,logdepthbuf_pars_vertex:Ky,logdepthbuf_vertex:$y,map_fragment:jy,map_pars_fragment:Jy,map_particle_fragment:Qy,map_particle_pars_fragment:e_,metalnessmap_fragment:t_,metalnessmap_pars_fragment:n_,morphinstance_vertex:i_,morphcolor_vertex:s_,morphnormal_vertex:r_,morphtarget_pars_vertex:o_,morphtarget_vertex:a_,normal_fragment_begin:l_,normal_fragment_maps:c_,normal_pars_fragment:u_,normal_pars_vertex:h_,normal_vertex:f_,normalmap_pars_fragment:d_,clearcoat_normal_fragment_begin:p_,clearcoat_normal_fragment_maps:m_,clearcoat_pars_fragment:g_,iridescence_pars_fragment:x_,opaque_fragment:y_,packing:__,premultiplied_alpha_fragment:v_,project_vertex:M_,dithering_fragment:b_,dithering_pars_fragment:S_,roughnessmap_fragment:T_,roughnessmap_pars_fragment:w_,shadowmap_pars_fragment:A_,shadowmap_pars_vertex:E_,shadowmap_vertex:R_,shadowmask_pars_fragment:C_,skinbase_vertex:I_,skinning_pars_vertex:P_,skinning_vertex:L_,skinnormal_vertex:D_,specularmap_fragment:U_,specularmap_pars_fragment:N_,tonemapping_fragment:O_,tonemapping_pars_fragment:F_,transmission_fragment:B_,transmission_pars_fragment:k_,uv_pars_fragment:z_,uv_pars_vertex:V_,uv_vertex:G_,worldpos_vertex:H_,background_vert:W_,background_frag:X_,backgroundCube_vert:q_,backgroundCube_frag:Y_,cube_vert:Z_,cube_frag:K_,depth_vert:$_,depth_frag:j_,distanceRGBA_vert:J_,distanceRGBA_frag:Q_,equirect_vert:ev,equirect_frag:tv,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:ov,meshlambert_frag:av,meshmatcap_vert:lv,meshmatcap_frag:cv,meshnormal_vert:uv,meshnormal_frag:hv,meshphong_vert:fv,meshphong_frag:dv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:xv,points_vert:yv,points_frag:_v,shadow_vert:vv,shadow_frag:Mv,sprite_vert:bv,sprite_frag:Sv},Te={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Oi={basic:{uniforms:_n([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:_n([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Fe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:_n([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:_n([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:_n([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Fe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:_n([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:_n([Te.points,Te.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:_n([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:_n([Te.common,Te.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:_n([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:_n([Te.sprite,Te.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:_n([Te.common,Te.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:_n([Te.lights,Te.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Oi.physical={uniforms:_n([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Yc={r:0,b:0,g:0},hr=new mn,Tv=new ke;function wv(i,e,t,n,s,r,o){let a=new Fe(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function x(M){let _=!1,S=g(M);S===null?p(a,l):S&&S.isColor&&(p(S,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===Ta)?(u===void 0&&(u=new Ie(new xn(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:ur(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),hr.copy(_.backgroundRotation),hr.x*=-1,hr.y*=-1,hr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(hr)),u.material.toneMapped=ut.getTransfer(S.colorSpace)!==At,(h!==S||f!==S.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ie(new ot(2,2),new Wt({name:"BackgroundMaterial",uniforms:ur(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ut.getTransfer(S.colorSpace)!==At,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(Yc,zh(i)),n.buffers.color.setClear(Yc.r,Yc.g,Yc.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m,dispose:v}}function Av(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,I,C,O,B){let V=!1,H=h(O,C,I);r!==H&&(r=H,c(r.object)),V=d(b,O,C,B),V&&g(b,O,C,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(b,I,C,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,I,C){let O=C.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let V=B[I.id];V===void 0&&(V={},B[I.id]=V);let H=V[O];return H===void 0&&(H=f(l()),V[O]=H),H}function f(b){let I=[],C=[],O=[];for(let B=0;B<t;B++)I[B]=0,C[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:O,object:b,attributes:{},index:null}}function d(b,I,C,O){let B=r.attributes,V=I.attributes,H=0,$=C.getAttributes();for(let X in $)if($[X].location>=0){let G=B[X],K=V[X];if(K===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),G===void 0||G.attribute!==K||K&&G.data!==K.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(b,I,C,O){let B={},V=I.attributes,H=0,$=C.getAttributes();for(let X in $)if($[X].location>=0){let G=V[X];G===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(G=b.instanceColor));let K={};K.attribute=G,G&&G.data&&(K.data=G.data),B[X]=K,H++}r.attributes=B,r.attributesNum=H,r.index=O}function x(){let b=r.newAttributes;for(let I=0,C=b.length;I<C;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){let C=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;C[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),B[b]!==I&&(i.vertexAttribDivisor(b,I),B[b]=I)}function v(){let b=r.newAttributes,I=r.enabledAttributes;for(let C=0,O=I.length;C<O;C++)I[C]!==b[C]&&(i.disableVertexAttribArray(C),I[C]=0)}function M(b,I,C,O,B,V,H){H===!0?i.vertexAttribIPointer(b,I,C,B,V):i.vertexAttribPointer(b,I,C,O,B,V)}function _(b,I,C,O){x();let B=O.attributes,V=C.getAttributes(),H=I.defaultAttributeValues;for(let $ in V){let X=V[$];if(X.location>=0){let k=B[$];if(k===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),k!==void 0){let G=k.normalized,K=k.itemSize,oe=e.get(k);if(oe===void 0)continue;let ie=oe.buffer,ne=oe.type,F=oe.bytesPerElement,A=ne===i.INT||ne===i.UNSIGNED_INT||k.gpuType===fc;if(k.isInterleavedBufferAttribute){let z=k.data,P=z.stride,ee=k.offset;if(z.isInstancedInterleavedBuffer){for(let se=0;se<X.locationSize;se++)p(X.location+se,z.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let se=0;se<X.locationSize;se++)m(X.location+se);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let se=0;se<X.locationSize;se++)M(X.location+se,K/X.locationSize,ne,G,P*F,(ee+K/X.locationSize*se)*F,A)}else{if(k.isInstancedBufferAttribute){for(let z=0;z<X.locationSize;z++)p(X.location+z,k.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let z=0;z<X.locationSize;z++)m(X.location+z);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let z=0;z<X.locationSize;z++)M(X.location+z,K/X.locationSize,ne,G,K*F,K/X.locationSize*z*F,A)}}else if(H!==void 0){let G=H[$];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(X.location,G);break;case 3:i.vertexAttrib3fv(X.location,G);break;case 4:i.vertexAttrib4fv(X.location,G);break;default:i.vertexAttrib1fv(X.location,G)}}}}v()}function S(){L();for(let b in n){let I=n[b];for(let C in I){let O=I[C];for(let B in O)u(O[B].object),delete O[B];delete I[C]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let C in I){let O=I[C];for(let B in O)u(O[B].object),delete O[B];delete I[C]}delete n[b.id]}function E(b){for(let I in n){let C=n[I];if(C[b.id]===void 0)continue;let O=C[b.id];for(let B in O)u(O[B].object),delete O[B];delete C[b.id]}}function L(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Ev(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Rv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let L=E===po&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==di&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==jn&&!L)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:S,maxSamples:w}}function Cv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new wi,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,M=v*4,_=p.clippingState||null;l.value=_,_=u(g,f,M,d);for(let S=0;S!==M;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=d;M!==x;++M,_+=4)o.copy(h[M]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Iv(i){let e=new WeakMap;function t(o,a){return a===cc?o.mapping=ar:a===uc&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cc||a===uc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vo=4,lm=[.125,.215,.35,.446,.526,.582],pr=20,Wh=new rr,cm=new Fe,Xh=null,qh=0,Yh=0,Zh=!1,dr=(1+Math.sqrt(5))/2,_o=1/dr,um=[new D(-dr,_o,0),new D(dr,_o,0),new D(-_o,0,dr),new D(_o,0,dr),new D(0,dr,-_o),new D(0,dr,_o),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Pv=new D,Cs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Pv}=r;Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xh,qh,Yh),this._renderer.xr.enabled=Zh,e.scissorTest=!1,Zc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vt,minFilter:vt,generateMipmaps:!1,type:po,format:zn,colorSpace:an,depthBuffer:!1},s=hm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lv(r)),this._blurMaterial=Dv(r,e,t)}return s}_compileMaterial(e){let t=new Ie(this._lodPlanes[0],e);this._renderer.compile(t,Wh)}_sceneToCubeUV(e,t,n,s,r){let l=new Nt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(cm),h.toneMapping=ls,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Ge({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),m=new Ie(new xn,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(cm),p=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let S=this._cubeSize;Zc(s,_*S,M>2?S:0,S,S),h.setRenderTarget(s),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ar||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Zc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Wh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=um[(s-r-1)%um.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ie(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*pr-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):pr;m>pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pr}`);let p=[],v=0;for(let E=0;E<pr;++E){let L=E/x,y=Math.exp(-L*L/2);p.push(y),E===0?v+=y:E<m&&(v+=2*y)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let _=this._sizeLods[s],S=3*_*(s>M-vo?s-M+vo:0),w=4*(this._cubeSize-_);Zc(t,S,w,3*_,2*_),l.setRenderTarget(t),l.render(h,Wh)}};function Lv(i){let e=[],t=[],n=[],s=i,r=i-vo+1+lm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-vo?l=lm[o-i+vo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),M=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,L=w>2?0:-1,y=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];v.set(y,x*g*w),M.set(f,m*g*w);let b=[w,w,w,w,w,w];_.set(b,p*g*w)}let S=new _t;S.setAttribute("position",new yt(v,x)),S.setAttribute("uv",new yt(M,m)),S.setAttribute("faceIndex",new yt(_,p)),e.push(S),s>vo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hm(i,e,t){let n=new Yn(i,e,t);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Dv(i,e,t){let n=new Float32Array(pr),s=new D(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rf(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function fm(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rf(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function dm(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function rf(){return`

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
	`}function Uv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===cc||l===uc,u=l===ar||l===lr;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Cs(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Cs(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Nv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&so("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ov(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let M=0,_=v.length;M<_;M+=3){let S=v[M+0],w=v[M+1],E=v[M+2];f.push(S,w,w,E,E,S)}}else if(g!==void 0){let v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let S=M+0,w=M+1,E=M+2;f.push(S,w,w,E,E,S)}}else return;let m=new(kh(f)?la:aa)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Fv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Bv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function kv(i,e,t){let n=new WeakMap,s=new xt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let y=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*S*4*h),E=new oa(w,_,S,h);E.type=jn,E.needsUpdate=!0;let L=M*4;for(let b=0;b<h;b++){let I=m[b],C=p[b],O=v[b],B=_*S*4*b;for(let V=0;V<I.count;V++){let H=V*L;d===!0&&(s.fromBufferAttribute(I,V),w[B+H+0]=s.x,w[B+H+1]=s.y,w[B+H+2]=s.z,w[B+H+3]=0),g===!0&&(s.fromBufferAttribute(C,V),w[B+H+4]=s.x,w[B+H+5]=s.y,w[B+H+6]=s.z,w[B+H+7]=0),x===!0&&(s.fromBufferAttribute(O,V),w[B+H+8]=s.x,w[B+H+9]=s.y,w[B+H+10]=s.z,w[B+H+11]=O.itemSize===4?s.w:1)}}f={count:h,texture:E,size:new Ye(_,S)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function zv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Lm=new jt,pm=new ma(1,1),Dm=new oa,Um=new Bl,Nm=new ua,mm=[],gm=[],xm=new Float32Array(16),ym=new Float32Array(9),_m=new Float32Array(4);function bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mm[s];if(r===void 0&&(r=new Float32Array(s),mm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jc(i,e){let t=gm[e];t===void 0&&(t=new Int32Array(e),gm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function Xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;_m.set(n),i.uniformMatrix2fv(this.addr,!1,_m),en(t,n)}}function qv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;ym.set(n),i.uniformMatrix3fv(this.addr,!1,ym),en(t,n)}}function Yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;xm.set(n),i.uniformMatrix4fv(this.addr,!1,xm),en(t,n)}}function Zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function Jv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function nM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pm.compareFunction=Oh,r=pm):r=Lm,t.setTexture2D(e||r,s)}function iM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Um,s)}function sM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Nm,s)}function rM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dm,s)}function oM(i){switch(i){case 5126:return Vv;case 35664:return Gv;case 35665:return Hv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return Zv;case 35667:case 35671:return Kv;case 35668:case 35672:return $v;case 35669:case 35673:return jv;case 5125:return Jv;case 36294:return Qv;case 36295:return eM;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}function aM(i,e){i.uniform1fv(this.addr,e)}function lM(i,e){let t=bo(e,this.size,2);i.uniform2fv(this.addr,t)}function cM(i,e){let t=bo(e,this.size,3);i.uniform3fv(this.addr,t)}function uM(i,e){let t=bo(e,this.size,4);i.uniform4fv(this.addr,t)}function hM(i,e){let t=bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fM(i,e){let t=bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dM(i,e){let t=bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function pM(i,e){i.uniform1iv(this.addr,e)}function mM(i,e){i.uniform2iv(this.addr,e)}function gM(i,e){i.uniform3iv(this.addr,e)}function xM(i,e){i.uniform4iv(this.addr,e)}function yM(i,e){i.uniform1uiv(this.addr,e)}function _M(i,e){i.uniform2uiv(this.addr,e)}function vM(i,e){i.uniform3uiv(this.addr,e)}function MM(i,e){i.uniform4uiv(this.addr,e)}function bM(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Lm,r[o])}function SM(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Um,r[o])}function TM(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Nm,r[o])}function wM(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Dm,r[o])}function AM(i){switch(i){case 5126:return aM;case 35664:return lM;case 35665:return cM;case 35666:return uM;case 35674:return hM;case 35675:return fM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return xM;case 5125:return yM;case 36294:return _M;case 36295:return vM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return bM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return wM}}var $h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=oM(t.type)}},jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=AM(t.type)}},Jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function vm(i,e){i.seq.push(e),i.map[e.id]=e}function EM(i,e,t){let n=i.name,s=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),o=Kh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){vm(t,c===void 0?new $h(a,i,e):new jh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Jh(a),vm(t,h)),t=h}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);EM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Mm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var RM=37297,CM=0;function IM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bm=new tt;function PM(i){ut._getMatrix(bm,ut.workingColorSpace,i);let e=`mat3( ${bm.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case sa:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+IM(i.getShaderSource(e),a)}else return r}function LM(i,e){let t=PM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function DM(i,e){let t;switch(e){case Fp:t="Linear";break;case Bp:t="Reinhard";break;case kp:t="Cineon";break;case lc:t="ACESFilmic";break;case Vp:t="AgX";break;case Gp:t="Neutral";break;case zp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kc=new D;function UM(){ut.getLuminanceCoefficients(Kc);let i=Kc.x.toFixed(4),e=Kc.y.toFixed(4),t=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function OM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function FM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ia(i){return i!==""}function Tm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var BM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(i){return i.replace(BM,zM)}var kM=new Map;function zM(i,e){let t=$e[e];if(t===void 0){let n=kM.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qh(t)}var VM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Am(i){return i.replace(VM,GM)}function GM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Em(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function HM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ql?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function WM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case lr:e="ENVMAP_TYPE_CUBE";break;case Ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function XM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===lr&&(e="ENVMAP_MODE_REFRACTION"),e}function qM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ac:e="ENVMAP_BLENDING_MULTIPLY";break;case Np:e="ENVMAP_BLENDING_MIX";break;case Op:e="ENVMAP_BLENDING_ADD";break}return e}function YM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ZM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=HM(t),c=WM(t),u=XM(t),h=qM(t),f=YM(t),d=NM(t),g=OM(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),p.length>0&&(p+=`
`)):(m=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),p=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ls?"#define TONE_MAPPING":"",t.toneMapping!==ls?$e.tonemapping_pars_fragment:"",t.toneMapping!==ls?DM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,LM("linearToOutputTexel",t.outputColorSpace),UM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),o=Qh(o),o=Tm(o,t),o=wm(o,t),a=Qh(a),a=Tm(a,t),a=wm(a,t),o=Am(o),a=Am(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+m+o,_=v+p+a,S=Mm(s,s.VERTEX_SHADER,M),w=Mm(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(S)||"",B=s.getShaderInfoLog(w)||"",V=C.trim(),H=O.trim(),$=B.trim(),X=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,w);else{let G=Sm(s,S,"vertex"),K=Sm(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+G+`
`+K)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(H===""||$==="")&&(k=!1);k&&(I.diagnostics={runnable:X,programLog:V,vertexShader:{log:H,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(S),s.deleteShader(w),L=new Mo(s,x),y=FM(s,x)}let L;this.getUniforms=function(){return L===void 0&&E(this),L};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,RM)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=CM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var KM=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tf(e),t.set(e,n)),n}},tf=class{constructor(e){this.id=KM++,this.code=e,this.usedTimes=0}};function $M(i,e,t,n,s,r,o){let a=new oo,l=new ef,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,I,C,O){let B=C.fog,V=O.geometry,H=y.isMeshStandardMaterial?C.environment:null,$=(y.isMeshStandardMaterial?t:e).get(y.envMap||H),X=$&&$.mapping===Ta?$.image.height:null,k=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let G=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,K=G!==void 0?G.length:0,oe=0;V.morphAttributes.position!==void 0&&(oe=1),V.morphAttributes.normal!==void 0&&(oe=2),V.morphAttributes.color!==void 0&&(oe=3);let ie,ne,F,A;if(k){let bt=Oi[k];ie=bt.vertexShader,ne=bt.fragmentShader}else ie=y.vertexShader,ne=y.fragmentShader,l.update(y),F=l.getVertexShaderID(y),A=l.getFragmentShaderID(y);let z=i.getRenderTarget(),P=i.state.buffers.depth.getReversed(),ee=O.isInstancedMesh===!0,se=O.isBatchedMesh===!0,le=!!y.map,we=!!y.matcap,N=!!$,ce=!!y.aoMap,fe=!!y.lightMap,re=!!y.bumpMap,ae=!!y.normalMap,_e=!!y.displacementMap,de=!!y.emissiveMap,Se=!!y.metalnessMap,Je=!!y.roughnessMap,it=y.anisotropy>0,U=y.clearcoat>0,T=y.dispersion>0,q=y.iridescence>0,te=y.sheen>0,ue=y.transmission>0,Q=it&&!!y.anisotropyMap,Ne=U&&!!y.clearcoatMap,Me=U&&!!y.clearcoatNormalMap,Le=U&&!!y.clearcoatRoughnessMap,Be=q&&!!y.iridescenceMap,ge=q&&!!y.iridescenceThicknessMap,Ae=te&&!!y.sheenColorMap,qe=te&&!!y.sheenRoughnessMap,ze=!!y.specularMap,Ee=!!y.specularColorMap,nt=!!y.specularIntensityMap,W=ue&&!!y.transmissionMap,ye=ue&&!!y.thicknessMap,be=!!y.gradientMap,Pe=!!y.alphaMap,me=y.alphaTest>0,he=!!y.alphaHash,Oe=!!y.extensions,Qe=ls;y.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Qe=i.toneMapping);let Ut={shaderID:k,shaderType:y.type,shaderName:y.name,vertexShader:ie,fragmentShader:ne,defines:y.defines,customVertexShaderID:F,customFragmentShaderID:A,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:se,batchingColor:se&&O._colorsTexture!==null,instancing:ee,instancingColor:ee&&O.instanceColor!==null,instancingMorph:ee&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:an,alphaToCoverage:!!y.alphaToCoverage,map:le,matcap:we,envMap:N,envMapMode:N&&$.mapping,envMapCubeUVHeight:X,aoMap:ce,lightMap:fe,bumpMap:re,normalMap:ae,displacementMap:f&&_e,emissiveMap:de,normalMapObjectSpace:ae&&y.normalMapType===Yp,normalMapTangentSpace:ae&&y.normalMapType===qc,metalnessMap:Se,roughnessMap:Je,anisotropy:it,anisotropyMap:Q,clearcoat:U,clearcoatMap:Ne,clearcoatNormalMap:Me,clearcoatRoughnessMap:Le,dispersion:T,iridescence:q,iridescenceMap:Be,iridescenceThicknessMap:ge,sheen:te,sheenColorMap:Ae,sheenRoughnessMap:qe,specularMap:ze,specularColorMap:Ee,specularIntensityMap:nt,transmission:ue,transmissionMap:W,thicknessMap:ye,gradientMap:be,opaque:y.transparent===!1&&y.blending===qn&&y.alphaToCoverage===!1,alphaMap:Pe,alphaTest:me,alphaHash:he,combine:y.combine,mapUv:le&&x(y.map.channel),aoMapUv:ce&&x(y.aoMap.channel),lightMapUv:fe&&x(y.lightMap.channel),bumpMapUv:re&&x(y.bumpMap.channel),normalMapUv:ae&&x(y.normalMap.channel),displacementMapUv:_e&&x(y.displacementMap.channel),emissiveMapUv:de&&x(y.emissiveMap.channel),metalnessMapUv:Se&&x(y.metalnessMap.channel),roughnessMapUv:Je&&x(y.roughnessMap.channel),anisotropyMapUv:Q&&x(y.anisotropyMap.channel),clearcoatMapUv:Ne&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Me&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(y.sheenRoughnessMap.channel),specularMapUv:ze&&x(y.specularMap.channel),specularColorMapUv:Ee&&x(y.specularColorMap.channel),specularIntensityMapUv:nt&&x(y.specularIntensityMap.channel),transmissionMapUv:W&&x(y.transmissionMap.channel),thicknessMapUv:ye&&x(y.thicknessMap.channel),alphaMapUv:Pe&&x(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ae||it),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(le||Pe),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:P,skinning:O.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:oe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:le&&y.map.isVideoTexture===!0&&ut.getTransfer(y.map.colorSpace)===At,decodeVideoTextureEmissive:de&&y.emissiveMap.isVideoTexture===!0&&ut.getTransfer(y.emissiveMap.colorSpace)===At,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Yt,flipSided:y.side===Zt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Oe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&y.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function p(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)b.push(I),b.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(v(b,y),M(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function v(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function M(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let b=g[y.type],I;if(b){let C=Oi[b];I=sm.clone(C.uniforms)}else I=y.uniforms;return I}function S(y,b){let I;for(let C=0,O=u.length;C<O;C++){let B=u[C];if(B.cacheKey===b){I=B,++I.usedTimes;break}}return I===void 0&&(I=new ZM(i,b,y,r),u.push(I)),I}function w(y){if(--y.usedTimes===0){let b=u.indexOf(y);u[b]=u[u.length-1],u.pop(),y.destroy()}}function E(y){l.remove(y)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:L}}function jM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function JM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Rm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||JM),n.length>1&&n.sort(f||Rm),s.length>1&&s.sort(f||Rm)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function QM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Cm,i.set(n,[o])):s>=r.length?(o=new Cm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function e1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Fe};break;case"SpotLight":t={position:new D,direction:new D,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function t1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var n1=0;function i1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function s1(i){let e=new e1,t=t1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ke,o=new ke;function a(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,M=0,_=0,S=0,w=0,E=0;c.sort(i1);for(let y=0,b=c.length;y<b;y++){let I=c[y],C=I.color,O=I.intensity,B=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=C.r*O,h+=C.g*O,f+=C.b*O;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],O);E++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,X=t.get(I);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=I.shadow.matrix,v++}n.directional[d]=H,d++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(C).multiplyScalar(O),H.distance=B,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[x]=H;let $=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,$.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[x]=$.matrix,I.castShadow){let X=t.get(I);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=V,_++}x++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(C).multiplyScalar(O),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let $=I.shadow,X=t.get(I);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,X.shadowCameraNear=$.camera.near,X.shadowCameraFar=$.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=H,g++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(O),H.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==v||L.numPointShadows!==M||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,L.directionalLength=d,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=v,L.numPointShadows=M,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=E,n.version=n1++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let M=c[p];if(M.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(M.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Im(i){let e=new s1(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function r1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Im(i),e.set(s,[a])):r>=o.length?(a=new Im(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var o1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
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
}`;function l1(i,e,t){let n=new As,s=new Ye,r=new Ye,o=new xt,a=new Wl({depthPacking:qp}),l=new Xl,c={},u=t.maxTextureSize,h={[En]:Zt,[Zt]:En,[Yt]:Yt},f=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:o1,fragmentShader:a1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ie(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let p=this.type;this.render=function(w,E,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let y=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(as),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let O=p!==Ni&&this.type===Ni,B=p===Ni&&this.type!==Ni;for(let V=0,H=w.length;V<H;V++){let $=w[V],X=$.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let k=X.getFrameExtents();if(s.multiply(k),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,X.mapSize.y=r.y)),X.map===null||O===!0||B===!0){let K=this.type!==Ni?{minFilter:on,magFilter:on}:{};X.map!==null&&X.map.dispose(),X.map=new Yn(s.x,s.y,K),X.map.texture.name=$.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let G=X.getViewportCount();for(let K=0;K<G;K++){let oe=X.getViewport(K);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),C.viewport(o),X.updateMatrices($,K),n=X.getFrustum(),_(E,L,X.camera,$,this.type)}X.isPointLightShadow!==!0&&this.type===Ni&&v(X,L),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,b,I)};function v(w,E){let L=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,L,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,L,d,x,null)}function M(w,E,L,y){let b=null,I=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)b=I;else if(b=L.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let C=b.uuid,O=E.uuid,B=c[C];B===void 0&&(B={},c[C]=B);let V=B[O];V===void 0&&(V=b.clone(),B[O]=V,E.addEventListener("dispose",S)),b=V}if(b.visible=E.visible,b.wireframe=E.wireframe,y===Ni?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:h[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=i.properties.get(b);C.light=L}return b}function _(w,E,L,y,b){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let O=e.update(w),B=w.material;if(Array.isArray(B)){let V=O.groups;for(let H=0,$=V.length;H<$;H++){let X=V[H],k=B[X.materialIndex];if(k&&k.visible){let G=M(w,k,y,b);w.onBeforeShadow(i,w,E,L,O,G,X),i.renderBufferDirect(L,null,O,G,w,X),w.onAfterShadow(i,w,E,L,O,G,X)}}}else if(B.visible){let V=M(w,B,y,b);w.onBeforeShadow(i,w,E,L,O,V,null),i.renderBufferDirect(L,null,O,V,w,null),w.onAfterShadow(i,w,E,L,O,V,null)}}let C=w.children;for(let O=0,B=C.length;O<B;O++)_(C[O],E,L,y,b)}function S(w){w.target.removeEventListener("dispose",S);for(let L in c){let y=c[L],b=w.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}var c1={[ec]:tc,[nc]:rc,[ic]:oc,[Zs]:sc,[tc]:ec,[rc]:nc,[oc]:ic,[sc]:Zs};function u1(i,e){function t(){let W=!1,ye=new xt,be=null,Pe=new xt(0,0,0,0);return{setMask:function(me){be!==me&&!W&&(i.colorMask(me,me,me,me),be=me)},setLocked:function(me){W=me},setClear:function(me,he,Oe,Qe,Ut){Ut===!0&&(me*=Qe,he*=Qe,Oe*=Qe),ye.set(me,he,Oe,Qe),Pe.equals(ye)===!1&&(i.clearColor(me,he,Oe,Qe),Pe.copy(ye))},reset:function(){W=!1,be=null,Pe.set(-1,0,0,0)}}}function n(){let W=!1,ye=!1,be=null,Pe=null,me=null;return{setReversed:function(he){if(ye!==he){let Oe=e.get("EXT_clip_control");he?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ye=he;let Qe=me;me=null,this.setClear(Qe)}},getReversed:function(){return ye},setTest:function(he){he?z(i.DEPTH_TEST):P(i.DEPTH_TEST)},setMask:function(he){be!==he&&!W&&(i.depthMask(he),be=he)},setFunc:function(he){if(ye&&(he=c1[he]),Pe!==he){switch(he){case ec:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case nc:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case ic:i.depthFunc(i.EQUAL);break;case sc:i.depthFunc(i.GEQUAL);break;case rc:i.depthFunc(i.GREATER);break;case oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=he}},setLocked:function(he){W=he},setClear:function(he){me!==he&&(ye&&(he=1-he),i.clearDepth(he),me=he)},reset:function(){W=!1,be=null,Pe=null,me=null,ye=!1}}}function s(){let W=!1,ye=null,be=null,Pe=null,me=null,he=null,Oe=null,Qe=null,Ut=null;return{setTest:function(bt){W||(bt?z(i.STENCIL_TEST):P(i.STENCIL_TEST))},setMask:function(bt){ye!==bt&&!W&&(i.stencilMask(bt),ye=bt)},setFunc:function(bt,Wi,Ti){(be!==bt||Pe!==Wi||me!==Ti)&&(i.stencilFunc(bt,Wi,Ti),be=bt,Pe=Wi,me=Ti)},setOp:function(bt,Wi,Ti){(he!==bt||Oe!==Wi||Qe!==Ti)&&(i.stencilOp(bt,Wi,Ti),he=bt,Oe=Wi,Qe=Ti)},setLocked:function(bt){W=bt},setClear:function(bt){Ut!==bt&&(i.clearStencil(bt),Ut=bt)},reset:function(){W=!1,ye=null,be=null,Pe=null,me=null,he=null,Oe=null,Qe=null,Ut=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,S=null,w=null,E=new Fe(0,0,0),L=0,y=!1,b=null,I=null,C=null,O=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=$>=2);let k=null,G={},K=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),ie=new xt().fromArray(K),ne=new xt().fromArray(oe);function F(W,ye,be,Pe){let me=new Uint8Array(4),he=i.createTexture();i.bindTexture(W,he),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<be;Oe++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(ye+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return he}let A={};A[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),A[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),A[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),A[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(Zs),re(!1),ae(bh),z(i.CULL_FACE),ce(as);function z(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function P(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function ee(W,ye){return h[W]!==ye?(i.bindFramebuffer(W,ye),h[W]=ye,W===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ye),W===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function se(W,ye){let be=d,Pe=!1;if(W){be=f.get(ye),be===void 0&&(be=[],f.set(ye,be));let me=W.textures;if(be.length!==me.length||be[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Oe=me.length;he<Oe;he++)be[he]=i.COLOR_ATTACHMENT0+he;be.length=me.length,Pe=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(be)}function le(W){return g!==W?(i.useProgram(W),g=W,!0):!1}let we={[Ts]:i.FUNC_ADD,[yp]:i.FUNC_SUBTRACT,[_p]:i.FUNC_REVERSE_SUBTRACT};we[vp]=i.MIN,we[Mp]=i.MAX;let N={[bp]:i.ZERO,[Sp]:i.ONE,[Tp]:i.SRC_COLOR,[Dl]:i.SRC_ALPHA,[Ip]:i.SRC_ALPHA_SATURATE,[Rp]:i.DST_COLOR,[Ap]:i.DST_ALPHA,[wp]:i.ONE_MINUS_SRC_COLOR,[Ul]:i.ONE_MINUS_SRC_ALPHA,[Cp]:i.ONE_MINUS_DST_COLOR,[Ep]:i.ONE_MINUS_DST_ALPHA,[Pp]:i.CONSTANT_COLOR,[Lp]:i.ONE_MINUS_CONSTANT_COLOR,[Dp]:i.CONSTANT_ALPHA,[Up]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(W,ye,be,Pe,me,he,Oe,Qe,Ut,bt){if(W===as){x===!0&&(P(i.BLEND),x=!1);return}if(x===!1&&(z(i.BLEND),x=!0),W!==xp){if(W!==m||bt!==y){if((p!==Ts||_!==Ts)&&(i.blendEquation(i.FUNC_ADD),p=Ts,_=Ts),bt)switch(W){case qn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}v=null,M=null,S=null,w=null,E.set(0,0,0),L=0,m=W,y=bt}return}me=me||ye,he=he||be,Oe=Oe||Pe,(ye!==p||me!==_)&&(i.blendEquationSeparate(we[ye],we[me]),p=ye,_=me),(be!==v||Pe!==M||he!==S||Oe!==w)&&(i.blendFuncSeparate(N[be],N[Pe],N[he],N[Oe]),v=be,M=Pe,S=he,w=Oe),(Qe.equals(E)===!1||Ut!==L)&&(i.blendColor(Qe.r,Qe.g,Qe.b,Ut),E.copy(Qe),L=Ut),m=W,y=!1}function fe(W,ye){W.side===Yt?P(i.CULL_FACE):z(i.CULL_FACE);let be=W.side===Zt;ye&&(be=!be),re(be),W.blending===qn&&W.transparent===!1?ce(as):ce(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Pe=W.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),de(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):P(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(W){b!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),b=W)}function ae(W){W!==mp?(z(i.CULL_FACE),W!==I&&(W===bh?i.cullFace(i.BACK):W===gp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):P(i.CULL_FACE),I=W}function _e(W){W!==C&&(H&&i.lineWidth(W),C=W)}function de(W,ye,be){W?(z(i.POLYGON_OFFSET_FILL),(O!==ye||B!==be)&&(i.polygonOffset(ye,be),O=ye,B=be)):P(i.POLYGON_OFFSET_FILL)}function Se(W){W?z(i.SCISSOR_TEST):P(i.SCISSOR_TEST)}function Je(W){W===void 0&&(W=i.TEXTURE0+V-1),k!==W&&(i.activeTexture(W),k=W)}function it(W,ye,be){be===void 0&&(k===null?be=i.TEXTURE0+V-1:be=k);let Pe=G[be];Pe===void 0&&(Pe={type:void 0,texture:void 0},G[be]=Pe),(Pe.type!==W||Pe.texture!==ye)&&(k!==be&&(i.activeTexture(be),k=be),i.bindTexture(W,ye||A[W]),Pe.type=W,Pe.texture=ye)}function U(){let W=G[k];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function te(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ue(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Me(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Le(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(W){ie.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ie.copy(W))}function qe(W){ne.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),ne.copy(W))}function ze(W,ye){let be=c.get(ye);be===void 0&&(be=new WeakMap,c.set(ye,be));let Pe=be.get(W);Pe===void 0&&(Pe=i.getUniformBlockIndex(ye,W.name),be.set(W,Pe))}function Ee(W,ye){let Pe=c.get(ye).get(W);l.get(ye)!==Pe&&(i.uniformBlockBinding(ye,Pe,W.__bindingPointIndex),l.set(ye,Pe))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},k=null,G={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,S=null,w=null,E=new Fe(0,0,0),L=0,y=!1,b=null,I=null,C=null,O=null,B=null,ie.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:P,bindFramebuffer:ee,drawBuffers:se,useProgram:le,setBlending:ce,setMaterial:fe,setFlipSided:re,setCullFace:ae,setLineWidth:_e,setPolygonOffset:de,setScissorTest:Se,activeTexture:Je,bindTexture:it,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:q,texImage2D:Be,texImage3D:ge,updateUBOMapping:ze,uniformBlockBinding:Ee,texStorage2D:Me,texStorage3D:Le,texSubImage2D:te,texSubImage3D:ue,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ne,scissor:Ae,viewport:qe,reset:nt}}function h1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,T){return d?new OffscreenCanvas(U,T):io("canvas")}function x(U,T,q){let te=1,ue=it(U);if((ue.width>q||ue.height>q)&&(te=q/Math.max(ue.width,ue.height)),te<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Q=Math.floor(te*ue.width),Ne=Math.floor(te*ue.height);h===void 0&&(h=g(Q,Ne));let Me=T?g(Q,Ne):h;return Me.width=Q,Me.height=Ne,Me.getContext("2d").drawImage(U,0,0,Q,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Q+"x"+Ne+")."),Me}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(U,T,q,te,ue=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Q=T;if(T===i.RED&&(q===i.FLOAT&&(Q=i.R32F),q===i.HALF_FLOAT&&(Q=i.R16F),q===i.UNSIGNED_BYTE&&(Q=i.R8)),T===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.R8UI),q===i.UNSIGNED_SHORT&&(Q=i.R16UI),q===i.UNSIGNED_INT&&(Q=i.R32UI),q===i.BYTE&&(Q=i.R8I),q===i.SHORT&&(Q=i.R16I),q===i.INT&&(Q=i.R32I)),T===i.RG&&(q===i.FLOAT&&(Q=i.RG32F),q===i.HALF_FLOAT&&(Q=i.RG16F),q===i.UNSIGNED_BYTE&&(Q=i.RG8)),T===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RG8UI),q===i.UNSIGNED_SHORT&&(Q=i.RG16UI),q===i.UNSIGNED_INT&&(Q=i.RG32UI),q===i.BYTE&&(Q=i.RG8I),q===i.SHORT&&(Q=i.RG16I),q===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),q===i.UNSIGNED_INT&&(Q=i.RGB32UI),q===i.BYTE&&(Q=i.RGB8I),q===i.SHORT&&(Q=i.RGB16I),q===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),q===i.UNSIGNED_INT&&(Q=i.RGBA32UI),q===i.BYTE&&(Q=i.RGBA8I),q===i.SHORT&&(Q=i.RGBA16I),q===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let Ne=ue?sa:ut.getTransfer(te);q===i.FLOAT&&(Q=i.RGBA32F),q===i.HALF_FLOAT&&(Q=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Q=Ne===At?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(U,T){let q;return U?T===null||T===Rs||T===mo?q=i.DEPTH24_STENCIL8:T===jn?q=i.DEPTH32F_STENCIL8:T===fo&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Rs||T===mo?q=i.DEPTH_COMPONENT24:T===jn?q=i.DEPTH_COMPONENT32F:T===fo&&(q=i.DEPTH_COMPONENT16),q}function S(U,T){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==on&&U.minFilter!==vt?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function w(U){let T=U.target;T.removeEventListener("dispose",w),L(T),T.isVideoTexture&&u.delete(T)}function E(U){let T=U.target;T.removeEventListener("dispose",E),b(T)}function L(U){let T=n.get(U);if(T.__webglInit===void 0)return;let q=U.source,te=f.get(q);if(te){let ue=te[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&y(U),Object.keys(te).length===0&&f.delete(q)}n.remove(U)}function y(U){let T=n.get(U);i.deleteTexture(T.__webglTexture);let q=U.source,te=f.get(q);delete te[T.__cacheKey],o.memory.textures--}function b(U){let T=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let ue=0;ue<T.__webglFramebuffer[te].length;ue++)i.deleteFramebuffer(T.__webglFramebuffer[te][ue]);else i.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)i.deleteFramebuffer(T.__webglFramebuffer[te]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=U.textures;for(let te=0,ue=q.length;te<ue;te++){let Q=n.get(q[te]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(q[te])}n.remove(U)}let I=0;function C(){I=0}function O(){let U=I;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),I+=1,U}function B(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function V(U,T){let q=n.get(U);if(U.isVideoTexture&&Se(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&q.__version!==U.version){let te=U.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(q,U,T);return}}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+T)}function H(U,T){let q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){A(q,U,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+T)}function $(U,T){let q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){A(q,U,T);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+T)}function X(U,T){let q=n.get(U);if(U.version>0&&q.__version!==U.version){z(q,U,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+T)}let k={[pn]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},G={[on]:i.NEAREST,[hc]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[vt]:i.LINEAR,[ho]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},K={[Zp]:i.NEVER,[em]:i.ALWAYS,[Kp]:i.LESS,[Oh]:i.LEQUAL,[$p]:i.EQUAL,[Qp]:i.GEQUAL,[jp]:i.GREATER,[Jp]:i.NOTEQUAL};function oe(U,T){if(T.type===jn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===vt||T.magFilter===ho||T.magFilter===cr||T.magFilter===wn||T.minFilter===vt||T.minFilter===ho||T.minFilter===cr||T.minFilter===wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,k[T.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,k[T.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,k[T.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,G[T.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,G[T.minFilter]),T.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===on||T.minFilter!==cr&&T.minFilter!==wn||T.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ie(U,T){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",w));let te=T.source,ue=f.get(te);ue===void 0&&(ue={},f.set(te,ue));let Q=B(T);if(Q!==U.__cacheKey){ue[Q]===void 0&&(ue[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ue[Q].usedTimes++;let Ne=ue[U.__cacheKey];Ne!==void 0&&(ue[U.__cacheKey].usedTimes--,Ne.usedTimes===0&&y(T)),U.__cacheKey=Q,U.__webglTexture=ue[Q].texture}return q}function ne(U,T,q){return Math.floor(Math.floor(U/q)/T)}function F(U,T,q,te){let Q=U.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,q,te,T.data);else{Q.sort((ge,Ae)=>ge.start-Ae.start);let Ne=0;for(let ge=1;ge<Q.length;ge++){let Ae=Q[Ne],qe=Q[ge],ze=Ae.start+Ae.count,Ee=ne(qe.start,T.width,4),nt=ne(Ae.start,T.width,4);qe.start<=ze+1&&Ee===nt&&ne(qe.start+qe.count-1,T.width,4)===Ee?Ae.count=Math.max(Ae.count,qe.start+qe.count-Ae.start):(++Ne,Q[Ne]=qe)}Q.length=Ne+1;let Me=i.getParameter(i.UNPACK_ROW_LENGTH),Le=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ge=0,Ae=Q.length;ge<Ae;ge++){let qe=Q[ge],ze=Math.floor(qe.start/4),Ee=Math.ceil(qe.count/4),nt=ze%T.width,W=Math.floor(ze/T.width),ye=Ee,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),t.texSubImage2D(i.TEXTURE_2D,0,nt,W,ye,be,q,te,T.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function A(U,T,q){let te=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=i.TEXTURE_3D);let ue=ie(U,T),Q=T.source;t.bindTexture(te,U.__webglTexture,i.TEXTURE0+q);let Ne=n.get(Q);if(Q.version!==Ne.__version||ue===!0){t.activeTexture(i.TEXTURE0+q);let Me=ut.getPrimaries(ut.workingColorSpace),Le=T.colorSpace===cs?null:ut.getPrimaries(T.colorSpace),Be=T.colorSpace===cs||Me===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let ge=x(T.image,!1,s.maxTextureSize);ge=Je(T,ge);let Ae=r.convert(T.format,T.colorSpace),qe=r.convert(T.type),ze=M(T.internalFormat,Ae,qe,T.colorSpace,T.isVideoTexture);oe(te,T);let Ee,nt=T.mipmaps,W=T.isVideoTexture!==!0,ye=Ne.__version===void 0||ue===!0,be=Q.dataReady,Pe=S(T,ge);if(T.isDepthTexture)ze=_(T.format===go,T.type),ye&&(W?t.texStorage2D(i.TEXTURE_2D,1,ze,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,ze,ge.width,ge.height,0,Ae,qe,null));else if(T.isDataTexture)if(nt.length>0){W&&ye&&t.texStorage2D(i.TEXTURE_2D,Pe,ze,nt[0].width,nt[0].height);for(let me=0,he=nt.length;me<he;me++)Ee=nt[me],W?be&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ee.width,Ee.height,Ae,qe,Ee.data):t.texImage2D(i.TEXTURE_2D,me,ze,Ee.width,Ee.height,0,Ae,qe,Ee.data);T.generateMipmaps=!1}else W?(ye&&t.texStorage2D(i.TEXTURE_2D,Pe,ze,ge.width,ge.height),be&&F(T,ge,Ae,qe)):t.texImage2D(i.TEXTURE_2D,0,ze,ge.width,ge.height,0,Ae,qe,ge.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){W&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ze,nt[0].width,nt[0].height,ge.depth);for(let me=0,he=nt.length;me<he;me++)if(Ee=nt[me],T.format!==zn)if(Ae!==null)if(W){if(be)if(T.layerUpdates.size>0){let Oe=Hh(Ee.width,Ee.height,T.format,T.type);for(let Qe of T.layerUpdates){let Ut=Ee.data.subarray(Qe*Oe/Ee.data.BYTES_PER_ELEMENT,(Qe+1)*Oe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Qe,Ee.width,Ee.height,1,Ae,Ut)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ee.width,Ee.height,ge.depth,Ae,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,ze,Ee.width,Ee.height,ge.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,Ee.width,Ee.height,ge.depth,Ae,qe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,ze,Ee.width,Ee.height,ge.depth,0,Ae,qe,Ee.data)}else{W&&ye&&t.texStorage2D(i.TEXTURE_2D,Pe,ze,nt[0].width,nt[0].height);for(let me=0,he=nt.length;me<he;me++)Ee=nt[me],T.format!==zn?Ae!==null?W?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,me,ze,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?be&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ee.width,Ee.height,Ae,qe,Ee.data):t.texImage2D(i.TEXTURE_2D,me,ze,Ee.width,Ee.height,0,Ae,qe,Ee.data)}else if(T.isDataArrayTexture)if(W){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,ze,ge.width,ge.height,ge.depth),be)if(T.layerUpdates.size>0){let me=Hh(ge.width,ge.height,T.format,T.type);for(let he of T.layerUpdates){let Oe=ge.data.subarray(he*me/ge.data.BYTES_PER_ELEMENT,(he+1)*me/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ge.width,ge.height,1,Ae,qe,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ae,qe,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,ge.width,ge.height,ge.depth,0,Ae,qe,ge.data);else if(T.isData3DTexture)W?(ye&&t.texStorage3D(i.TEXTURE_3D,Pe,ze,ge.width,ge.height,ge.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ae,qe,ge.data)):t.texImage3D(i.TEXTURE_3D,0,ze,ge.width,ge.height,ge.depth,0,Ae,qe,ge.data);else if(T.isFramebufferTexture){if(ye)if(W)t.texStorage2D(i.TEXTURE_2D,Pe,ze,ge.width,ge.height);else{let me=ge.width,he=ge.height;for(let Oe=0;Oe<Pe;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,ze,me,he,0,Ae,qe,null),me>>=1,he>>=1}}else if(nt.length>0){if(W&&ye){let me=it(nt[0]);t.texStorage2D(i.TEXTURE_2D,Pe,ze,me.width,me.height)}for(let me=0,he=nt.length;me<he;me++)Ee=nt[me],W?be&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ae,qe,Ee):t.texImage2D(i.TEXTURE_2D,me,ze,Ae,qe,Ee);T.generateMipmaps=!1}else if(W){if(ye){let me=it(ge);t.texStorage2D(i.TEXTURE_2D,Pe,ze,me.width,me.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,qe,ge)}else t.texImage2D(i.TEXTURE_2D,0,ze,Ae,qe,ge);m(T)&&p(te),Ne.__version=Q.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function z(U,T,q){if(T.image.length!==6)return;let te=ie(U,T),ue=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+q);let Q=n.get(ue);if(ue.version!==Q.__version||te===!0){t.activeTexture(i.TEXTURE0+q);let Ne=ut.getPrimaries(ut.workingColorSpace),Me=T.colorSpace===cs?null:ut.getPrimaries(T.colorSpace),Le=T.colorSpace===cs||Ne===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Be=T.isCompressedTexture||T.image[0].isCompressedTexture,ge=T.image[0]&&T.image[0].isDataTexture,Ae=[];for(let he=0;he<6;he++)!Be&&!ge?Ae[he]=x(T.image[he],!0,s.maxCubemapSize):Ae[he]=ge?T.image[he].image:T.image[he],Ae[he]=Je(T,Ae[he]);let qe=Ae[0],ze=r.convert(T.format,T.colorSpace),Ee=r.convert(T.type),nt=M(T.internalFormat,ze,Ee,T.colorSpace),W=T.isVideoTexture!==!0,ye=Q.__version===void 0||te===!0,be=ue.dataReady,Pe=S(T,qe);oe(i.TEXTURE_CUBE_MAP,T);let me;if(Be){W&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,nt,qe.width,qe.height);for(let he=0;he<6;he++){me=Ae[he].mipmaps;for(let Oe=0;Oe<me.length;Oe++){let Qe=me[Oe];T.format!==zn?ze!==null?W?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe,0,0,Qe.width,Qe.height,ze,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe,nt,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe,0,0,Qe.width,Qe.height,ze,Ee,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe,nt,Qe.width,Qe.height,0,ze,Ee,Qe.data)}}}else{if(me=T.mipmaps,W&&ye){me.length>0&&Pe++;let he=it(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,nt,he.width,he.height)}for(let he=0;he<6;he++)if(ge){W?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ae[he].width,Ae[he].height,ze,Ee,Ae[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,nt,Ae[he].width,Ae[he].height,0,ze,Ee,Ae[he].data);for(let Oe=0;Oe<me.length;Oe++){let Ut=me[Oe].image[he].image;W?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe+1,0,0,Ut.width,Ut.height,ze,Ee,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe+1,nt,Ut.width,Ut.height,0,ze,Ee,Ut.data)}}else{W?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ze,Ee,Ae[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,nt,ze,Ee,Ae[he]);for(let Oe=0;Oe<me.length;Oe++){let Qe=me[Oe];W?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe+1,0,0,ze,Ee,Qe.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe+1,nt,ze,Ee,Qe.image[he])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),Q.__version=ue.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function P(U,T,q,te,ue,Q){let Ne=r.convert(q.format,q.colorSpace),Me=r.convert(q.type),Le=M(q.internalFormat,Ne,Me,q.colorSpace),Be=n.get(T),ge=n.get(q);if(ge.__renderTarget=T,!Be.__hasExternalTextures){let Ae=Math.max(1,T.width>>Q),qe=Math.max(1,T.height>>Q);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Q,Le,Ae,qe,T.depth,0,Ne,Me,null):t.texImage2D(ue,Q,Le,Ae,qe,0,Ne,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),de(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ue,ge.__webglTexture,0,_e(T)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ue,ge.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(U,T,q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),T.depthBuffer){let te=T.depthTexture,ue=te&&te.isDepthTexture?te.type:null,Q=_(T.stencilBuffer,ue),Ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=_e(T);de(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,Q,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,U)}else{let te=T.textures;for(let ue=0;ue<te.length;ue++){let Q=te[ue],Ne=r.convert(Q.format,Q.colorSpace),Me=r.convert(Q.type),Le=M(Q.internalFormat,Ne,Me,Q.colorSpace),Be=_e(T);q&&de(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Le,T.width,T.height):de(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Le,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Le,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(T.depthTexture);te.__renderTarget=T,(!te.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let ue=te.__webglTexture,Q=_e(T);if(T.depthTexture.format===no)de(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(T.depthTexture.format===go)de(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function le(U){let T=n.get(U),q=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let te=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",ue)};te.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=te}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let te=U.texture.mipmaps;te&&te.length>0?se(T.__webglFramebuffer[0],U):se(T.__webglFramebuffer,U)}else if(q){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=i.createRenderbuffer(),ee(T.__webglDepthbuffer[te],U,!1);else{let ue=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Q)}}else{let te=U.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ee(T.__webglDepthbuffer,U,!1);else{let ue=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(U,T,q){let te=n.get(U);T!==void 0&&P(te.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&le(U)}function N(U){let T=U.texture,q=n.get(U),te=n.get(T);U.addEventListener("dispose",E);let ue=U.textures,Q=U.isWebGLCubeRenderTarget===!0,Ne=ue.length>1;if(Ne||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=T.version,o.memory.textures++),Q){q.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[Me]=[];for(let Le=0;Le<T.mipmaps.length;Le++)q.__webglFramebuffer[Me][Le]=i.createFramebuffer()}else q.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let Me=0;Me<T.mipmaps.length;Me++)q.__webglFramebuffer[Me]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let Me=0,Le=ue.length;Me<Le;Me++){let Be=n.get(ue[Me]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&de(U)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Me=0;Me<ue.length;Me++){let Le=ue[Me];q.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Me]);let Be=r.convert(Le.format,Le.colorSpace),ge=r.convert(Le.type),Ae=M(Le.internalFormat,Be,ge,Le.colorSpace,U.isXRRenderTarget===!0),qe=_e(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Ae,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,q.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(q.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),oe(i.TEXTURE_CUBE_MAP,T);for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)P(q.__webglFramebuffer[Me][Le],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Le);else P(q.__webglFramebuffer[Me],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let Me=0,Le=ue.length;Me<Le;Me++){let Be=ue[Me],ge=n.get(Be),Ae=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ae=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ge.__webglTexture),oe(Ae,Be),P(q.__webglFramebuffer,U,Be,i.COLOR_ATTACHMENT0+Me,Ae,0),m(Be)&&p(Ae)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Me=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,te.__webglTexture),oe(Me,T),T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)P(q.__webglFramebuffer[Le],U,T,i.COLOR_ATTACHMENT0,Me,Le);else P(q.__webglFramebuffer,U,T,i.COLOR_ATTACHMENT0,Me,0);m(T)&&p(Me),t.unbindTexture()}U.depthBuffer&&le(U)}function ce(U){let T=U.textures;for(let q=0,te=T.length;q<te;q++){let ue=T[q];if(m(ue)){let Q=v(U),Ne=n.get(ue).__webglTexture;t.bindTexture(Q,Ne),p(Q),t.unbindTexture()}}}let fe=[],re=[];function ae(U){if(U.samples>0){if(de(U)===!1){let T=U.textures,q=U.width,te=U.height,ue=i.COLOR_BUFFER_BIT,Q=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(U),Me=T.length>1;if(Me)for(let Be=0;Be<T.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let Le=U.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Be=0;Be<T.length;Be++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Be]);let ge=n.get(T[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,q,te,0,0,q,te,ue,i.NEAREST),l===!0&&(fe.length=0,re.length=0,fe.push(i.COLOR_ATTACHMENT0+Be),U.depthBuffer&&U.resolveDepthBuffer===!1&&(fe.push(Q),re.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Be=0;Be<T.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Be]);let ge=n.get(T[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let T=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function _e(U){return Math.min(s.maxSamples,U.samples)}function de(U){let T=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Se(U){let T=o.render.frame;u.get(U)!==T&&(u.set(U,T),U.update())}function Je(U,T){let q=U.colorSpace,te=U.format,ue=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==an&&q!==cs&&(ut.getTransfer(q)===At?(te!==zn||ue!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function it(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=C,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=X,this.rebindTextures=we,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=P,this.useMultisampledRTT=de}function f1(i,e){function t(n,s=cs){let r,o=ut.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return i.BYTE;if(n===Ch)return i.SHORT;if(n===fo)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===Rs)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===po)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Dh)return i.RGB;if(n===zn)return i.RGBA;if(n===no)return i.DEPTH_COMPONENT;if(n===go)return i.DEPTH_STENCIL;if(n===xo)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===Uh)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===wa||n===Aa||n===Ea||n===Ra)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===_c||n===vc||n===Mc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Sc||n===Tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===Sc)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wc||n===Ac||n===Ec||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Uc||n===Nc||n===Oc||n===Fc||n===Bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===zc||n===Vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kc)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===Hc||n===Wc||n===Xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var d1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p1=`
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

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:d1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sf=class extends Qi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new nf,p={},v=t.getContextAttributes(),M=null,_=null,S=[],w=[],E=new Ye,L=null,y=new Nt;y.viewport=new xt;let b=new Nt;b.viewport=new xt;let I=[y,b],C=new Jl,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let z=S[A];return z===void 0&&(z=new ao,S[A]=z),z.getTargetRaySpace()},this.getControllerGrip=function(A){let z=S[A];return z===void 0&&(z=new ao,S[A]=z),z.getGripSpace()},this.getHand=function(A){let z=S[A];return z===void 0&&(z=new ao,S[A]=z),z.getHandSpace()};function V(A){let z=w.indexOf(A.inputSource);if(z===-1)return;let P=S[z];P!==void 0&&(P.update(A.inputSource,A.frame,c||o),P.dispatchEvent({type:A.type,data:A.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let A=0;A<S.length;A++){let z=w[A];z!==null&&(w[A]=null,S[A].disconnect(z))}O=null,B=null,m.reset();for(let A in p)delete p[A];e.setRenderTarget(M),d=null,f=null,h=null,s=null,_=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(A){c=A},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let P=null,ee=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,P=v.stencil?go:no,ee=v.stencil?mo:Rs);let le={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Yn(f.textureWidth,f.textureHeight,{format:zn,type:di,depthTexture:new ma(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let P={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,P),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Yn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),F.setContext(s),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(A){for(let z=0;z<A.removed.length;z++){let P=A.removed[z],ee=w.indexOf(P);ee>=0&&(w[ee]=null,S[ee].disconnect(P))}for(let z=0;z<A.added.length;z++){let P=A.added[z],ee=w.indexOf(P);if(ee===-1){for(let le=0;le<S.length;le++)if(le>=w.length){w.push(P),ee=le;break}else if(w[le]===null){w[le]=P,ee=le;break}if(ee===-1)break}let se=S[ee];se&&se.connect(P)}}let X=new D,k=new D;function G(A,z,P){X.setFromMatrixPosition(z.matrixWorld),k.setFromMatrixPosition(P.matrixWorld);let ee=X.distanceTo(k),se=z.projectionMatrix.elements,le=P.projectionMatrix.elements,we=se[14]/(se[10]-1),N=se[14]/(se[10]+1),ce=(se[9]+1)/se[5],fe=(se[9]-1)/se[5],re=(se[8]-1)/se[0],ae=(le[8]+1)/le[0],_e=we*re,de=we*ae,Se=ee/(-re+ae),Je=Se*-re;if(z.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(Je),A.translateZ(Se),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),se[10]===-1)A.projectionMatrix.copy(z.projectionMatrix),A.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let it=we+Se,U=N+Se,T=_e-Je,q=de+(ee-Je),te=ce*N/U*it,ue=fe*N/U*it;A.projectionMatrix.makePerspective(T,q,te,ue,it,U),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function K(A,z){z===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(z.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let z=A.near,P=A.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(P=m.depthFar)),C.near=b.near=y.near=z,C.far=b.far=y.far=P,(O!==C.near||B!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,B=C.far),C.layers.mask=A.layers.mask|6,y.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;let ee=A.parent,se=C.cameras;K(C,ee);for(let le=0;le<se.length;le++)K(se[le],ee);se.length===2?G(C,y,b):C.projectionMatrix.copy(y.projectionMatrix),oe(A,C,ee)};function oe(A,z,P){P===null?A.matrix.copy(z.matrixWorld):(A.matrix.copy(P.matrixWorld),A.matrix.invert(),A.matrix.multiply(z.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(z.projectionMatrix),A.projectionMatrixInverse.copy(z.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=js*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(A){l=A,f!==null&&(f.fixedFoveation=A),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=A)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(A){return p[A]};let ie=null;function ne(A,z){if(u=z.getViewerPose(c||o),g=z,u!==null){let P=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ee=!1;P.length!==C.cameras.length&&(C.cameras.length=0,ee=!0);for(let N=0;N<P.length;N++){let ce=P[N],fe=null;if(d!==null)fe=d.getViewport(ce);else{let ae=h.getViewSubImage(f,ce);fe=ae.viewport,N===0&&(e.setRenderTargetTextures(_,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(_))}let re=I[N];re===void 0&&(re=new Nt,re.layers.enable(N),re.viewport=new xt,I[N]=re),re.matrix.fromArray(ce.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ce.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(fe.x,fe.y,fe.width,fe.height),N===0&&(C.matrix.copy(re.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ee===!0&&C.cameras.push(re)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let N=h.getDepthInformation(P[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let N=0;N<P.length;N++){let ce=P[N].camera;if(ce){let fe=p[ce];fe||(fe=new ga,p[ce]=fe);let re=h.getCameraImage(ce);fe.sourceTexture=re}}}}for(let P=0;P<S.length;P++){let ee=w[P],se=S[P];ee!==null&&se!==void 0&&se.update(ee,z,c||o)}ie&&ie(A,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let F=new Pm;F.setAnimationLoop(ne),this.setAnimationLoop=function(A){ie=A},this.dispose=function(){}}},fr=new mn,m1=new ke;function g1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,fr.copy(_),fr.x*=-1,fr.y*=-1,fr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),m.envMapRotation.value.setFromMatrix4(m1.makeRotationFromEuler(fr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let _=M.program;n.uniformBlockBinding(v,_)}function c(v,M){let _=s[v.id];_===void 0&&(g(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(v,S);let w=e.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function u(v){let M=h();v.__bindingPointIndex=M;let _=i.createBuffer(),S=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let M=s[v.id],_=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,E=_.length;w<E;w++){let L=Array.isArray(_[w])?_[w]:[_[w]];for(let y=0,b=L.length;y<b;y++){let I=L[y];if(d(I,w,y,S)===!0){let C=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],B=0;for(let V=0;V<O.length;V++){let H=O[V],$=x(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,C+B,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,B),B+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,M,_,S){let w=v.value,E=M+"_"+_;if(S[E]===void 0)return typeof w=="number"||typeof w=="boolean"?S[E]=w:S[E]=w.clone(),!0;{let L=S[E];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return S[E]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(v){let M=v.uniforms,_=0,S=16;for(let E=0,L=M.length;E<L;E++){let y=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,I=y.length;b<I;b++){let C=y[b],O=Array.isArray(C.value)?C.value:[C.value];for(let B=0,V=O.length;B<V;B++){let H=O[B],$=x(H),X=_%S,k=X%$.boundary,G=X+k;_+=k,G!==0&&S-G<$.storage&&(_+=S-G),C.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=$.storage}}}let w=_%S;return w>0&&(_+=S-w),v.__size=_,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var $c=class{constructor(e={}){let{canvas:t=tm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=je;let w=0,E=0,L=null,y=-1,b=null,I=new xt,C=new xt,O=null,B=new Fe(0),V=0,H=t.width,$=t.height,X=1,k=null,G=null,K=new xt(0,0,H,$),oe=new xt(0,0,H,$),ie=!1,ne=new As,F=!1,A=!1,z=new ke,P=new D,ee=new xt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function we(){return L===null?X:1}let N=n;function ce(R,Y){return t.getContext(R,Y)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",me,!1),N===null){let Y="webgl2";if(N=ce(Y,R),N===null)throw ce(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let fe,re,ae,_e,de,Se,Je,it,U,T,q,te,ue,Q,Ne,Me,Le,Be,ge,Ae,qe,ze,Ee,nt;function W(){fe=new Nv(N),fe.init(),ze=new f1(N,fe),re=new Rv(N,fe,e,ze),ae=new u1(N,fe),re.reversedDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),_e=new Bv(N),de=new jM,Se=new h1(N,fe,ae,de,re,ze,_e),Je=new Iv(_),it=new Uv(_),U=new Wx(N),Ee=new Av(N,U),T=new Ov(N,U,_e,Ee),q=new zv(N,T,U,_e),ge=new kv(N,re,Se),Me=new Cv(de),te=new $M(_,Je,it,fe,re,Ee,Me),ue=new g1(_,de),Q=new QM,Ne=new r1(fe),Be=new wv(_,Je,it,ae,q,d,l),Le=new l1(_,q,re),nt=new x1(N,_e,re,ae),Ae=new Ev(N,fe,_e),qe=new Fv(N,fe,_e),_e.programs=te.programs,_.capabilities=re,_.extensions=fe,_.properties=de,_.renderLists=Q,_.shadowMap=Le,_.state=ae,_.info=_e}W();let ye=new sf(_,N);this.xr=ye,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(R){R!==void 0&&(X=R,this.setSize(H,$,!1))},this.getSize=function(R){return R.set(H,$)},this.setSize=function(R,Y,j=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=R,$=Y,t.width=Math.floor(R*X),t.height=Math.floor(Y*X),j===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(H*X,$*X).floor()},this.setDrawingBufferSize=function(R,Y,j){H=R,$=Y,X=j,t.width=Math.floor(R*j),t.height=Math.floor(Y*j),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(K)},this.setViewport=function(R,Y,j,J){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,Y,j,J),ae.viewport(I.copy(K).multiplyScalar(X).round())},this.getScissor=function(R){return R.copy(oe)},this.setScissor=function(R,Y,j,J){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,Y,j,J),ae.scissor(C.copy(oe).multiplyScalar(X).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(R){ae.setScissorTest(ie=R)},this.setOpaqueSort=function(R){k=R},this.setTransparentSort=function(R){G=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,j=!0){let J=0;if(R){let Z=!1;if(L!==null){let xe=L.texture.format;Z=xe===xc||xe===gc||xe===mc}if(Z){let xe=L.texture.type,Re=xe===di||xe===Rs||xe===fo||xe===mo||xe===dc||xe===pc,De=Be.getClearColor(),Ce=Be.getClearAlpha(),Ze=De.r,Ke=De.g,We=De.b;Re?(g[0]=Ze,g[1]=Ke,g[2]=We,g[3]=Ce,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Ze,x[1]=Ke,x[2]=We,x[3]=Ce,N.clearBufferiv(N.COLOR,0,x))}else J|=N.COLOR_BUFFER_BIT}Y&&(J|=N.DEPTH_BUFFER_BIT),j&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Be.dispose(),Q.dispose(),Ne.dispose(),de.dispose(),Je.dispose(),it.dispose(),q.dispose(),Ee.dispose(),nt.dispose(),te.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Ti),ye.removeEventListener("sessionend",bd),Vs.stop()};function be(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=_e.autoReset,Y=Le.enabled,j=Le.autoUpdate,J=Le.needsUpdate,Z=Le.type;W(),_e.autoReset=R,Le.enabled=Y,Le.autoUpdate=j,Le.needsUpdate=J,Le.type=Z}function me(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){let Y=R.target;Y.removeEventListener("dispose",he),Oe(Y)}function Oe(R){Qe(R),de.remove(R)}function Qe(R){let Y=de.get(R).programs;Y!==void 0&&(Y.forEach(function(j){te.releaseProgram(j)}),R.isShaderMaterial&&te.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,j,J,Z,xe){Y===null&&(Y=se);let Re=Z.isMesh&&Z.matrixWorld.determinant()<0,De=O0(R,Y,j,J,Z);ae.setMaterial(J,Re);let Ce=j.index,Ze=1;if(J.wireframe===!0){if(Ce=T.getWireframeAttribute(j),Ce===void 0)return;Ze=2}let Ke=j.drawRange,We=j.attributes.position,ct=Ke.start*Ze,Rt=(Ke.start+Ke.count)*Ze;xe!==null&&(ct=Math.max(ct,xe.start*Ze),Rt=Math.min(Rt,(xe.start+xe.count)*Ze)),Ce!==null?(ct=Math.max(ct,0),Rt=Math.min(Rt,Ce.count)):We!=null&&(ct=Math.max(ct,0),Rt=Math.min(Rt,We.count));let Xt=Rt-ct;if(Xt<0||Xt===1/0)return;Ee.setup(Z,J,De,j,Ce);let Ft,Ct=Ae;if(Ce!==null&&(Ft=U.get(Ce),Ct=qe,Ct.setIndex(Ft)),Z.isMesh)J.wireframe===!0?(ae.setLineWidth(J.wireframeLinewidth*we()),Ct.setMode(N.LINES)):Ct.setMode(N.TRIANGLES);else if(Z.isLine){let Xe=J.linewidth;Xe===void 0&&(Xe=1),ae.setLineWidth(Xe*we()),Z.isLineSegments?Ct.setMode(N.LINES):Z.isLineLoop?Ct.setMode(N.LINE_LOOP):Ct.setMode(N.LINE_STRIP)}else Z.isPoints?Ct.setMode(N.POINTS):Z.isSprite&&Ct.setMode(N.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Xe=Z._multiDrawStarts,Gt=Z._multiDrawCounts,gt=Z._multiDrawCount,On=Ce?U.get(Ce).bytesPerElement:1,Dr=de.get(J).currentProgram.getUniforms();for(let Fn=0;Fn<gt;Fn++)Dr.setValue(N,"_gl_DrawID",Fn),Ct.render(Xe[Fn]/On,Gt[Fn])}else if(Z.isInstancedMesh)Ct.renderInstances(ct,Xt,Z.count);else if(j.isInstancedBufferGeometry){let Xe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Gt=Math.min(j.instanceCount,Xe);Ct.renderInstances(ct,Xt,Gt)}else Ct.render(ct,Xt)};function Ut(R,Y,j){R.transparent===!0&&R.side===Yt&&R.forceSinglePass===!1?(R.side=Zt,R.needsUpdate=!0,il(R,Y,j),R.side=En,R.needsUpdate=!0,il(R,Y,j),R.side=Yt):il(R,Y,j)}this.compile=function(R,Y,j=null){j===null&&(j=R),p=Ne.get(j),p.init(Y),M.push(p),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),R!==j&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let J=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let xe=Z.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){let De=xe[Re];Ut(De,j,Z),J.add(De)}else Ut(xe,j,Z),J.add(xe)}),p=M.pop(),J},this.compileAsync=function(R,Y,j=null){let J=this.compile(R,Y,j);return new Promise(Z=>{function xe(){if(J.forEach(function(Re){de.get(Re).currentProgram.isReady()&&J.delete(Re)}),J.size===0){Z(R);return}setTimeout(xe,10)}fe.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let bt=null;function Wi(R){bt&&bt(R)}function Ti(){Vs.stop()}function bd(){Vs.start()}let Vs=new Pm;Vs.setAnimationLoop(Wi),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(R){bt=R,ye.setAnimationLoop(R),R===null?Vs.stop():Vs.start()},ye.addEventListener("sessionstart",Ti),ye.addEventListener("sessionend",bd),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(Y),Y=ye.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,Y,L),p=Ne.get(R,M.length),p.init(Y),M.push(p),z.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ne.setFromProjectionMatrix(z,ui,Y.reversedDepth),A=this.localClippingEnabled,F=Me.init(this.clippingPlanes,A),m=Q.get(R,v.length),m.init(),v.push(m),ye.enabled===!0&&ye.isPresenting===!0){let xe=_.xr.getDepthSensingMesh();xe!==null&&Du(xe,Y,-1/0,_.sortObjects)}Du(R,Y,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(k,G),le=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,le&&Be.addToRenderList(m,R),this.info.render.frame++,F===!0&&Me.beginShadows();let j=p.state.shadowsArray;Le.render(j,R,Y),F===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,Z=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let xe=Y.cameras;if(Z.length>0)for(let Re=0,De=xe.length;Re<De;Re++){let Ce=xe[Re];Td(J,Z,R,Ce)}le&&Be.render(R);for(let Re=0,De=xe.length;Re<De;Re++){let Ce=xe[Re];Sd(m,R,Ce,Ce.viewport)}}else Z.length>0&&Td(J,Z,R,Y),le&&Be.render(R),Sd(m,R,Y);L!==null&&E===0&&(Se.updateMultisampleRenderTarget(L),Se.updateRenderTargetMipmap(L)),R.isScene===!0&&R.onAfterRender(_,R,Y),Ee.resetDefaultState(),y=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],F===!0&&Me.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Du(R,Y,j,J){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ne.intersectsSprite(R)){J&&ee.setFromMatrixPosition(R.matrixWorld).applyMatrix4(z);let Re=q.update(R),De=R.material;De.visible&&m.push(R,Re,De,j,ee.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ne.intersectsObject(R))){let Re=q.update(R),De=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ee.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ee.copy(Re.boundingSphere.center)),ee.applyMatrix4(R.matrixWorld).applyMatrix4(z)),Array.isArray(De)){let Ce=Re.groups;for(let Ze=0,Ke=Ce.length;Ze<Ke;Ze++){let We=Ce[Ze],ct=De[We.materialIndex];ct&&ct.visible&&m.push(R,Re,ct,j,ee.z,We)}}else De.visible&&m.push(R,Re,De,j,ee.z,null)}}let xe=R.children;for(let Re=0,De=xe.length;Re<De;Re++)Du(xe[Re],Y,j,J)}function Sd(R,Y,j,J){let Z=R.opaque,xe=R.transmissive,Re=R.transparent;p.setupLightsView(j),F===!0&&Me.setGlobalState(_.clippingPlanes,j),J&&ae.viewport(I.copy(J)),Z.length>0&&nl(Z,Y,j),xe.length>0&&nl(xe,Y,j),Re.length>0&&nl(Re,Y,j),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Td(R,Y,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Yn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?po:di,minFilter:wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let xe=p.state.transmissionRenderTarget[J.id],Re=J.viewport||I;xe.setSize(Re.z*_.transmissionResolutionScale,Re.w*_.transmissionResolutionScale);let De=_.getRenderTarget(),Ce=_.getActiveCubeFace(),Ze=_.getActiveMipmapLevel();_.setRenderTarget(xe),_.getClearColor(B),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),le&&Be.render(j);let Ke=_.toneMapping;_.toneMapping=ls;let We=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),F===!0&&Me.setGlobalState(_.clippingPlanes,J),nl(R,j,J),Se.updateMultisampleRenderTarget(xe),Se.updateRenderTargetMipmap(xe),fe.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Rt=0,Xt=Y.length;Rt<Xt;Rt++){let Ft=Y[Rt],Ct=Ft.object,Xe=Ft.geometry,Gt=Ft.material,gt=Ft.group;if(Gt.side===Yt&&Ct.layers.test(J.layers)){let On=Gt.side;Gt.side=Zt,Gt.needsUpdate=!0,wd(Ct,j,J,Xe,Gt,gt),Gt.side=On,Gt.needsUpdate=!0,ct=!0}}ct===!0&&(Se.updateMultisampleRenderTarget(xe),Se.updateRenderTargetMipmap(xe))}_.setRenderTarget(De,Ce,Ze),_.setClearColor(B,V),We!==void 0&&(J.viewport=We),_.toneMapping=Ke}function nl(R,Y,j){let J=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,xe=R.length;Z<xe;Z++){let Re=R[Z],De=Re.object,Ce=Re.geometry,Ze=Re.group,Ke=Re.material;Ke.allowOverride===!0&&J!==null&&(Ke=J),De.layers.test(j.layers)&&wd(De,Y,j,Ce,Ke,Ze)}}function wd(R,Y,j,J,Z,xe){R.onBeforeRender(_,Y,j,J,Z,xe),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(_,Y,j,J,R,xe),Z.transparent===!0&&Z.side===Yt&&Z.forceSinglePass===!1?(Z.side=Zt,Z.needsUpdate=!0,_.renderBufferDirect(j,Y,J,Z,R,xe),Z.side=En,Z.needsUpdate=!0,_.renderBufferDirect(j,Y,J,Z,R,xe),Z.side=Yt):_.renderBufferDirect(j,Y,J,Z,R,xe),R.onAfterRender(_,Y,j,J,Z,xe)}function il(R,Y,j){Y.isScene!==!0&&(Y=se);let J=de.get(R),Z=p.state.lights,xe=p.state.shadowsArray,Re=Z.state.version,De=te.getParameters(R,Z.state,xe,Y,j),Ce=te.getProgramCacheKey(De),Ze=J.programs;J.environment=R.isMeshStandardMaterial?Y.environment:null,J.fog=Y.fog,J.envMap=(R.isMeshStandardMaterial?it:Je).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,Ze===void 0&&(R.addEventListener("dispose",he),Ze=new Map,J.programs=Ze);let Ke=Ze.get(Ce);if(Ke!==void 0){if(J.currentProgram===Ke&&J.lightsStateVersion===Re)return Ed(R,De),Ke}else De.uniforms=te.getUniforms(R),R.onBeforeCompile(De,_),Ke=te.acquireProgram(De,Ce),Ze.set(Ce,Ke),J.uniforms=De.uniforms;let We=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=Me.uniform),Ed(R,De),J.needsLights=B0(R),J.lightsStateVersion=Re,J.needsLights&&(We.ambientLightColor.value=Z.state.ambient,We.lightProbe.value=Z.state.probe,We.directionalLights.value=Z.state.directional,We.directionalLightShadows.value=Z.state.directionalShadow,We.spotLights.value=Z.state.spot,We.spotLightShadows.value=Z.state.spotShadow,We.rectAreaLights.value=Z.state.rectArea,We.ltc_1.value=Z.state.rectAreaLTC1,We.ltc_2.value=Z.state.rectAreaLTC2,We.pointLights.value=Z.state.point,We.pointLightShadows.value=Z.state.pointShadow,We.hemisphereLights.value=Z.state.hemi,We.directionalShadowMap.value=Z.state.directionalShadowMap,We.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,We.spotShadowMap.value=Z.state.spotShadowMap,We.spotLightMatrix.value=Z.state.spotLightMatrix,We.spotLightMap.value=Z.state.spotLightMap,We.pointShadowMap.value=Z.state.pointShadowMap,We.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.currentProgram=Ke,J.uniformsList=null,Ke}function Ad(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Mo.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Ed(R,Y){let j=de.get(R);j.outputColorSpace=Y.outputColorSpace,j.batching=Y.batching,j.batchingColor=Y.batchingColor,j.instancing=Y.instancing,j.instancingColor=Y.instancingColor,j.instancingMorph=Y.instancingMorph,j.skinning=Y.skinning,j.morphTargets=Y.morphTargets,j.morphNormals=Y.morphNormals,j.morphColors=Y.morphColors,j.morphTargetsCount=Y.morphTargetsCount,j.numClippingPlanes=Y.numClippingPlanes,j.numIntersection=Y.numClipIntersection,j.vertexAlphas=Y.vertexAlphas,j.vertexTangents=Y.vertexTangents,j.toneMapping=Y.toneMapping}function O0(R,Y,j,J,Z){Y.isScene!==!0&&(Y=se),Se.resetTextureUnits();let xe=Y.fog,Re=J.isMeshStandardMaterial?Y.environment:null,De=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:an,Ce=(J.isMeshStandardMaterial?it:Je).get(J.envMap||Re),Ze=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ke=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),We=!!j.morphAttributes.position,ct=!!j.morphAttributes.normal,Rt=!!j.morphAttributes.color,Xt=ls;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Xt=_.toneMapping);let Ft=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ct=Ft!==void 0?Ft.length:0,Xe=de.get(J),Gt=p.state.lights;if(F===!0&&(A===!0||R!==b)){let Mn=R===b&&J.id===y;Me.setState(J,R,Mn)}let gt=!1;J.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Gt.state.version||Xe.outputColorSpace!==De||Z.isBatchedMesh&&Xe.batching===!1||!Z.isBatchedMesh&&Xe.batching===!0||Z.isBatchedMesh&&Xe.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Xe.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Xe.instancing===!1||!Z.isInstancedMesh&&Xe.instancing===!0||Z.isSkinnedMesh&&Xe.skinning===!1||!Z.isSkinnedMesh&&Xe.skinning===!0||Z.isInstancedMesh&&Xe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Xe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Xe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Xe.instancingMorph===!1&&Z.morphTexture!==null||Xe.envMap!==Ce||J.fog===!0&&Xe.fog!==xe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==Me.numPlanes||Xe.numIntersection!==Me.numIntersection)||Xe.vertexAlphas!==Ze||Xe.vertexTangents!==Ke||Xe.morphTargets!==We||Xe.morphNormals!==ct||Xe.morphColors!==Rt||Xe.toneMapping!==Xt||Xe.morphTargetsCount!==Ct)&&(gt=!0):(gt=!0,Xe.__version=J.version);let On=Xe.currentProgram;gt===!0&&(On=il(J,Y,Z));let Dr=!1,Fn=!1,Wo=!1,Ht=On.getUniforms(),Hn=Xe.uniforms;if(ae.useProgram(On.program)&&(Dr=!0,Fn=!0,Wo=!0),J.id!==y&&(y=J.id,Fn=!0),Dr||b!==R){ae.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ht.setValue(N,"projectionMatrix",R.projectionMatrix),Ht.setValue(N,"viewMatrix",R.matrixWorldInverse);let An=Ht.map.cameraPosition;An!==void 0&&An.setValue(N,P.setFromMatrixPosition(R.matrixWorld)),re.logarithmicDepthBuffer&&Ht.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ht.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Fn=!0,Wo=!0)}if(Z.isSkinnedMesh){Ht.setOptional(N,Z,"bindMatrix"),Ht.setOptional(N,Z,"bindMatrixInverse");let Mn=Z.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ht.setValue(N,"boneTexture",Mn.boneTexture,Se))}Z.isBatchedMesh&&(Ht.setOptional(N,Z,"batchingTexture"),Ht.setValue(N,"batchingTexture",Z._matricesTexture,Se),Ht.setOptional(N,Z,"batchingIdTexture"),Ht.setValue(N,"batchingIdTexture",Z._indirectTexture,Se),Ht.setOptional(N,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ht.setValue(N,"batchingColorTexture",Z._colorsTexture,Se));let Wn=j.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ge.update(Z,j,On),(Fn||Xe.receiveShadow!==Z.receiveShadow)&&(Xe.receiveShadow=Z.receiveShadow,Ht.setValue(N,"receiveShadow",Z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Hn.envMap.value=Ce,Hn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&Y.environment!==null&&(Hn.envMapIntensity.value=Y.environmentIntensity),Fn&&(Ht.setValue(N,"toneMappingExposure",_.toneMappingExposure),Xe.needsLights&&F0(Hn,Wo),xe&&J.fog===!0&&ue.refreshFogUniforms(Hn,xe),ue.refreshMaterialUniforms(Hn,J,X,$,p.state.transmissionRenderTarget[R.id]),Mo.upload(N,Ad(Xe),Hn,Se)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Mo.upload(N,Ad(Xe),Hn,Se),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ht.setValue(N,"center",Z.center),Ht.setValue(N,"modelViewMatrix",Z.modelViewMatrix),Ht.setValue(N,"normalMatrix",Z.normalMatrix),Ht.setValue(N,"modelMatrix",Z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Mn=J.uniformsGroups;for(let An=0,Uu=Mn.length;An<Uu;An++){let Gs=Mn[An];nt.update(Gs,On),nt.bind(Gs,On)}}return On}function F0(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function B0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,Y,j){let J=de.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),de.get(R.texture).__webglTexture=Y,de.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){let j=de.get(R);j.__webglFramebuffer=Y,j.__useDefaultFramebuffer=Y===void 0};let k0=N.createFramebuffer();this.setRenderTarget=function(R,Y=0,j=0){L=R,w=Y,E=j;let J=!0,Z=null,xe=!1,Re=!1;if(R){let Ce=de.get(R);if(Ce.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(Ce.__webglFramebuffer===void 0)Se.setupRenderTarget(R);else if(Ce.__hasExternalTextures)Se.rebindTextures(R,de.get(R.texture).__webglTexture,de.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let We=R.depthTexture;if(Ce.__boundDepthTexture!==We){if(We!==null&&de.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(R)}}let Ze=R.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Re=!0);let Ke=de.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[Y])?Z=Ke[Y][j]:Z=Ke[Y],xe=!0):R.samples>0&&Se.useMultisampledRTT(R)===!1?Z=de.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?Z=Ke[j]:Z=Ke,I.copy(R.viewport),C.copy(R.scissor),O=R.scissorTest}else I.copy(K).multiplyScalar(X).floor(),C.copy(oe).multiplyScalar(X).floor(),O=ie;if(j!==0&&(Z=k0),ae.bindFramebuffer(N.FRAMEBUFFER,Z)&&J&&ae.drawBuffers(R,Z),ae.viewport(I),ae.scissor(C),ae.setScissorTest(O),xe){let Ce=de.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ce.__webglTexture,j)}else if(Re){let Ce=Y;for(let Ze=0;Ze<R.textures.length;Ze++){let Ke=de.get(R.textures[Ze]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ze,Ke.__webglTexture,j,Ce)}}else if(R!==null&&j!==0){let Ce=de.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ce.__webglTexture,j)}y=-1},this.readRenderTargetPixels=function(R,Y,j,J,Z,xe,Re,De=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=de.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ce=Ce[Re]),Ce){ae.bindFramebuffer(N.FRAMEBUFFER,Ce);try{let Ze=R.textures[De],Ke=Ze.format,We=Ze.type;if(!re.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-J&&j>=0&&j<=R.height-Z&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+De),N.readPixels(Y,j,J,Z,ze.convert(Ke),ze.convert(We),xe))}finally{let Ze=L!==null?de.get(L).__webglFramebuffer:null;ae.bindFramebuffer(N.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(R,Y,j,J,Z,xe,Re,De=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=de.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ce=Ce[Re]),Ce)if(Y>=0&&Y<=R.width-J&&j>=0&&j<=R.height-Z){ae.bindFramebuffer(N.FRAMEBUFFER,Ce);let Ze=R.textures[De],Ke=Ze.format,We=Ze.type;if(!re.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.bufferData(N.PIXEL_PACK_BUFFER,xe.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+De),N.readPixels(Y,j,J,Z,ze.convert(Ke),ze.convert(We),0);let Rt=L!==null?de.get(L).__webglFramebuffer:null;ae.bindFramebuffer(N.FRAMEBUFFER,Rt);let Xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await nm(N,Xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,xe),N.deleteBuffer(ct),N.deleteSync(Xt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,j=0){let J=Math.pow(2,-j),Z=Math.floor(R.image.width*J),xe=Math.floor(R.image.height*J),Re=Y!==null?Y.x:0,De=Y!==null?Y.y:0;Se.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Re,De,Z,xe),ae.unbindTexture()};let z0=N.createFramebuffer(),V0=N.createFramebuffer();this.copyTextureToTexture=function(R,Y,j=null,J=null,Z=0,xe=null){xe===null&&(Z!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=Z,Z=0):xe=0);let Re,De,Ce,Ze,Ke,We,ct,Rt,Xt,Ft=R.isCompressedTexture?R.mipmaps[xe]:R.image;if(j!==null)Re=j.max.x-j.min.x,De=j.max.y-j.min.y,Ce=j.isBox3?j.max.z-j.min.z:1,Ze=j.min.x,Ke=j.min.y,We=j.isBox3?j.min.z:0;else{let Wn=Math.pow(2,-Z);Re=Math.floor(Ft.width*Wn),De=Math.floor(Ft.height*Wn),R.isDataArrayTexture?Ce=Ft.depth:R.isData3DTexture?Ce=Math.floor(Ft.depth*Wn):Ce=1,Ze=0,Ke=0,We=0}J!==null?(ct=J.x,Rt=J.y,Xt=J.z):(ct=0,Rt=0,Xt=0);let Ct=ze.convert(Y.format),Xe=ze.convert(Y.type),Gt;Y.isData3DTexture?(Se.setTexture3D(Y,0),Gt=N.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Se.setTexture2DArray(Y,0),Gt=N.TEXTURE_2D_ARRAY):(Se.setTexture2D(Y,0),Gt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);let gt=N.getParameter(N.UNPACK_ROW_LENGTH),On=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Dr=N.getParameter(N.UNPACK_SKIP_PIXELS),Fn=N.getParameter(N.UNPACK_SKIP_ROWS),Wo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ft.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ft.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ze),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ke),N.pixelStorei(N.UNPACK_SKIP_IMAGES,We);let Ht=R.isDataArrayTexture||R.isData3DTexture,Hn=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){let Wn=de.get(R),Mn=de.get(Y),An=de.get(Wn.__renderTarget),Uu=de.get(Mn.__renderTarget);ae.bindFramebuffer(N.READ_FRAMEBUFFER,An.__webglFramebuffer),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,Uu.__webglFramebuffer);for(let Gs=0;Gs<Ce;Gs++)Ht&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,de.get(R).__webglTexture,Z,We+Gs),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,de.get(Y).__webglTexture,xe,Xt+Gs)),N.blitFramebuffer(Ze,Ke,Re,De,ct,Rt,Re,De,N.DEPTH_BUFFER_BIT,N.NEAREST);ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||de.has(R)){let Wn=de.get(R),Mn=de.get(Y);ae.bindFramebuffer(N.READ_FRAMEBUFFER,z0),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,V0);for(let An=0;An<Ce;An++)Ht?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wn.__webglTexture,Z,We+An):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Wn.__webglTexture,Z),Hn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Mn.__webglTexture,xe,Xt+An):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Mn.__webglTexture,xe),Z!==0?N.blitFramebuffer(Ze,Ke,Re,De,ct,Rt,Re,De,N.COLOR_BUFFER_BIT,N.NEAREST):Hn?N.copyTexSubImage3D(Gt,xe,ct,Rt,Xt+An,Ze,Ke,Re,De):N.copyTexSubImage2D(Gt,xe,ct,Rt,Ze,Ke,Re,De);ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Hn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Gt,xe,ct,Rt,Xt,Re,De,Ce,Ct,Xe,Ft.data):Y.isCompressedArrayTexture?N.compressedTexSubImage3D(Gt,xe,ct,Rt,Xt,Re,De,Ce,Ct,Ft.data):N.texSubImage3D(Gt,xe,ct,Rt,Xt,Re,De,Ce,Ct,Xe,Ft):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,xe,ct,Rt,Re,De,Ct,Xe,Ft.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,xe,ct,Rt,Ft.width,Ft.height,Ct,Ft.data):N.texSubImage2D(N.TEXTURE_2D,xe,ct,Rt,Re,De,Ct,Xe,Ft);N.pixelStorei(N.UNPACK_ROW_LENGTH,gt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,On),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Dr),N.pixelStorei(N.UNPACK_SKIP_ROWS,Fn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Wo),xe===0&&Y.generateMipmaps&&N.generateMipmap(Gt),ae.unbindTexture()},this.initRenderTarget=function(R){de.get(R).__webglFramebuffer===void 0&&Se.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Se.setTextureCube(R,0):R.isData3DTexture?Se.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Se.setTexture2DArray(R,0):Se.setTexture2D(R,0),ae.unbindTexture()},this.resetState=function(){w=0,E=0,L=null,ae.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function Jc(i){let e=new Float32Array(16641),t=i.geometry.attributes.position;for(let n=0;n<t.count;n++)e[Math.round(t.getX(n)/4)+64+129*(64+Math.round(t.getZ(n)/4))]=t.getY(n);return function(s,r){let o=He.clamp(s/4+64,0,127.999),a=He.clamp(r/4+64,0,127.999),l=Math.floor(o)+Math.floor(a)*129,c=o%1,u=a%1;return c+u<=1?e[l]*(1-c-u)+c*e[l+1]+u*e[l+129]:e[l+130]*(c+u-1)+(1-c)*e[l+129]+(1-u)*e[l+1]}}function Om(i,e){let t=[];for(let n=0;n<36;n++){let s=2*Math.PI*(n+.5)/36,r=226*Math.sin(s),o=226*Math.cos(s),a=Math.PI+s,l=Math.cos(a),c=-Math.sin(a),u=1/0;for(let f=-6;f<=6;f++)u=Math.min(u,e(r+l*f,o+c*f));let h=u+2.03;t.push([r,h,o,a]),i.push([r,h,o,12.4,3.32,.24,a]);for(let f of[-4.4,4.4])i.push([r+f*l,h-1.7,o+f*c,.23,6.6,.23,a])}return t}function Is(i){let e=i.map(([s,r,o,a,l,c,u=0])=>{let h=new D(s,r,o),f=new D(a,l,c),d=new ln().setFromCenterAndSize(new D,f),g=new ke().makeRotationY(u).setPosition(h).invert();return{center:h,box:d,inverse:g,radius:f.length()*.5}}),t=new Cn,n=new D;return(s,r)=>{for(let o of e)if(!(s.origin.distanceToSquared(o.center)>(r+o.radius)**2)&&(t.copy(s).applyMatrix4(o.inverse),t.intersectBox(o.box,n)&&t.origin.distanceToSquared(n)<=r*r))return!0;return!1}}var Qc=[174,232,292,349,74,134].map(i=>{let e=i*Math.PI/180;return{x:206*Math.sin(e),z:16+206*Math.cos(e),yaw:e+Math.PI,y:0}});function Fm(i){let e=Jc(i),t=i.geometry,n=t.attributes.position;for(let s of Qc){let{x:r,z:o}=s;s.y=o>200?(e(r,o)+e(r+Math.sin(s.yaw)*23,o+Math.cos(s.yaw)*23))*.5:e(r,o);for(let a=0;a<n.count;a++){let l=Math.hypot(n.getX(a)-r,n.getZ(a)-o);l<33&&n.setY(a,He.lerp(s.y,n.getY(a),He.smoothstep(l,15,33)))}}n.needsUpdate=!0,t.computeVertexNormals(),t.computeBoundingSphere()}function Bm(i,e){let t=new ke,n=new ht;e.updateMatrixWorld(!0),e.traverse(s=>{if(!s.isMesh)return;let r=new Jt(s.geometry,s.material,6);r.receiveShadow=!0,Qc.forEach(({x:o,y:a,z:l,yaw:c},u)=>{n.position.set(o,a+.025,l),n.rotation.y=c,n.updateMatrix(),r.setMatrixAt(u,t.multiplyMatrices(n.matrix,s.matrixWorld))}),i.add(r)})}function y1(i,e,t,n){let s=Math.hypot(i,e),r=s?100*Math.atan(s/40)/Math.atan(480/40)/s:0;return[(e*t-i*n)*r,-(i*t+e*n)*r]}function km(i){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=new pt(e);n.colorSpace=je,n.generateMipmaps=!1,n.minFilter=vt;let s=new Ie(new ot(.365,.365),new Ge({map:n,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));s.name="Minimapa",s.position.set(-.61,.275,-1.38),s.lookAt(0,0,0),s.renderOrder=900,s.visible=!1,i.add(s);let r=!0,o=-1;try{r=localStorage.getItem("cc-radar")!=="off"}catch{}let a="#051621",l="#80f4ff",c="#ffda39";function u(){r=!r,o=-1,s.visible=!1;try{localStorage.setItem("cc-radar",r?"on":"off")}catch{}}function h(m,p,v,M,_,S=2){t.beginPath(),t.arc(m,p,v,0,Math.PI*2),M&&(t.fillStyle=M,t.fill()),_&&(t.strokeStyle=_,t.lineWidth=S,t.stroke())}function f(m,p,v,M){t.save(),t.translate(m,p),t.beginPath();for(let[_,S]of v)t.lineTo(_,S);t.closePath(),t.lineJoin="round",t.strokeStyle=a,t.lineWidth=5,t.stroke(),t.fillStyle=M,t.fill(),t.restore()}let d=[[0,-15],[11,12],[0,7],[-11,12]],g=[[-16,-9],[-7,-3],[0,-14],[7,-3],[16,-9],[12,9],[-12,9]];function x(m,p,v,M){if(!(M&&r&&p.enabled&&!p.winner&&m.dead<=0)){s.visible=!1;return}if(s.visible&&v-o<1/15)return;o=v,s.visible=!0;let{x:S,z:w}=m.dir,E=Math.hypot(S,w)||1,L=y=>y1(y.x-m.p.x,y.z-m.p.z,S/E,w/E);t.setTransform(1,0,0,1,128,128),t.clearRect(-128,-128,256,256),h(0,0,119,"rgba(4,18,32,.61)","#beeaffac",3),h(0,0,91,null,"#aedff749"),h(0,0,52,null,"#aedff749");for(let y=0;y<12;y++)t.save(),t.rotate(y*Math.PI/6),t.fillStyle=y?"#ceebff99":l,t.fillRect(-2,-117,4,y%3?6:12),t.restore();for(let y of p.players){if(y===m||y===p.holder||y.dead>0||!y.group.visible)continue;let[b,I]=L(y.p);h(b,I,8,"#ff6956",a,4),h(b,I,8,null,"#ffded4",1.6)}if(p.holder===m)h(0,0,22,null,c,4),f(0,-35,g,c);else{let[y,b]=L(p.holder?.p||p.spot);p.holder&&h(y,b,18,"#321d19","#ff6956",4),f(y,b,g,c)}f(0,0,d,l),n.needsUpdate=!0}return{get enabled(){return r},get visible(){return s.visible},toggle:u,draw:x}}function zm(i,e,t,n){let s=document.createElement("canvas"),r=s.getContext("2d");s.width=960,s.height=1440,s.id="frontPanel",s.style.cssText="position:fixed;left:4vw;top:50%;transform:translateY(-50%);width:min(57vh,86vw);height:auto;z-index:9;touch-action:none;cursor:pointer",document.body.append(s);let o=new pt(s);o.colorSpace=je,o.anisotropy=4;function a(I,C,O){let B=new Ie(I,new Ge({...C,toneMapped:!1,depthTest:!1,depthWrite:!1,transparent:!0}));return B.renderOrder=O,B.visible=!1,B}let l=a(new ot(1,1.5),{map:o},500);e.add(l);let c=["left","right"].map((I,C)=>{let O=a(new In(.0016,.0016,1,6),{color:C?16764486:8121082},501),B=a(new Pn(.009),{color:16777215},502);return t.add(O,B),{line:O,dot:B,hand:I}}),u="",h=[],f=0,d={},g=!0,x="",m=!1,p={},v=new Sn,M=new D(0,1,0);function _(){let I=[u,f,m,n.level(),n.offset().toArray()].join();if(x===I)return;x=I,h=[],r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,480,720);let C="#ffca32",O="#8feafd",B="#091321";function V(k,G,K,oe,ie){r.fillStyle=ie,r.fillRect(k,G,K,oe)}function H(k,G,K,oe,ie="white",ne="Bar",F=416){r.font=(ne==="Bar"?"bold ":"")+oe+"px "+ne,r.fillStyle=ie,r.fillText(k,G,K,F)}function $(k,G,K,oe,ie,ne){let F=f===h.length;h.push({x:k,y:G,w:K,h:oe,fn:ne}),V(k,G,K,oe,F?C:"#23394d"),H(ie,k+(K<80?17:19),G+oe*.67,K<80?28:23,F?B:"white","Bar",K-20),K>280&&H("\u203A",k+K-36,G+oe*.67,30,F?B:O)}let X=r.createLinearGradient(0,0,420,720);X.addColorStop(0,"#152638fa"),X.addColorStop(1,"#060f1bf4"),V(0,0,480,720,X),V(0,0,480,6,C);for(let k=0;k<3;k++)r.save(),r.translate(40+k*13,35),r.transform(1,0,-.35,1,0,0),V(0,0,7,18,C),r.restore();if(H("T W I N   T A I L S",92,51,18),u==="home"){H("CROWN",29,158,107,"white","Race"),H("CRASH",29,250,107,C,"Race"),V(35,284,10,10,"#ff6048"),H("AO VIVO    /    6 CARROS NA ARENA",60,295,19,O);let k=[["Jogar  \u2022  Coroa",()=>n.garage(!0)],["Treino livre",()=>n.garage(!1)],["M\xFAsica     "+n.level(),n.music]];!m&&!document.getElementById("xr").hidden&&k.unshift(["Entrar em VR",n.xr]),k.forEach(([G,K],oe)=>$(34,330+75*oe,412,64,G,K)),H(m?"Gatilho para selecionar  \u2022  A para confirmar":"Escolha o carro e as armas na garagem",34,681,19,"#c2d4e2")}else{H("CABINE",30,126,62,"white","Race"),H(n.car().toUpperCase()+"   /   AJUSTE DO BANCO",34,164,20,O),$(34,522,412,70,"Confirmar e pilotar",n.drive);for(let[k,G,K]of[[0,"y","Altura"],[1,"z","Dist\xE2ncia"],[2,"x","Lateral"]]){let oe=202+76*k;H(K,34,oe+38,22),H(Math.round(n.offset()[G]*100)+" cm",204,oe+38,22,C);for(let ie of[-1,1])$(314+35*(ie+1),oe,60,58,ie<0?"\u2212":"+",()=>n.adjust(G,ie))}$(34,444,412,55,"Restaurar padr\xE3o",()=>n.adjust()),$(34,608,412,54,"Voltar \xE0 garagem",n.back),H("Ajustes salvos por carro",34,697,18,O)}o.needsUpdate=!0}function S(I,C){p.left=p.right=-1,u=I,m=C,g=!0,d={},f=0,x="",s.hidden=!I||m,l.visible=!!I&&m;for(let B of c)B.line.visible=B.dot.visible=!1;if(!I)return;let O=u==="home";l.scale.setScalar(O?1.12:.56),l.position.set(O?-.92:-.63,O?-.17:-.09,O?-1.94:-.86),l.rotation.y=O?.45:.63,_()}function w(I,C){return h.findIndex(O=>I>=O.x&&I<=O.x+O.w&&C>=O.y&&C<=O.y+O.h)}function E(I){let C=s.getBoundingClientRect();return w((I.clientX-C.left)*480/C.width,(I.clientY-C.top)*720/C.height)}s.onpointermove=I=>{let C=E(I);C>=0&&(f=C,_())},s.onclick=I=>{let C=E(I);C>=0&&(f=C,h[C].fn())};function L(I){f=(f+I+h.length)%h.length,_()}function y(I){(I==="Enter"||I==="Space")&&h[f].fn(),(I==="ArrowUp"||I==="ArrowLeft")&&L(-1),(I==="ArrowDown"||I==="ArrowRight")&&L(1),I==="Escape"&&u==="seat"&&n.back()}function b(I,C){let O={},B=-1,V=C?.axes[1]||0;if(O.a=C?.buttons[0]?.pressed,O.b=C?.buttons[1]?.pressed,m){let $=i.xr.getReferenceSpace();t.updateMatrixWorld(!0);for(let{line:X,dot:k,hand:G}of c){let K=Array.from(i.xr.getSession().inputSources).find(z=>z.handedness===G),oe=K&&I.getPose(K.targetRaySpace,$),ie=K?.gamepad;if(G==="right"?(O.a||=ie?.buttons[4]?.pressed,O.b||=ie?.buttons[5]?.pressed):V=ie?.axes[3]||0,O[G]=(ie?.buttons[0]?.value||0)>.5,X.visible=k.visible=!!oe,!oe)continue;let ne=v.ray;ne.origin.copy(oe.transform.position),ne.direction.set(0,0,-1).applyQuaternion(oe.transform.orientation),X.position.copy(ne.origin),X.quaternion.setFromUnitVectors(M,ne.direction),ne.applyMatrix4(t.matrixWorld);let F=v.intersectObject(l,!1)[0],A=F?F.distance:1;if(k.visible=!!F,k.position.set(0,A-.005,0).applyQuaternion(X.quaternion).add(X.position),X.scale.y=A,X.position.lerp(k.position,.5),F){let z=w(F.uv.x*480,(1-F.uv.y)*720);z>=0&&((z!==p[G]||O[G])&&(f=z),p[G]=z,O[G]&&!d[G]&&(B=z))}}}O.up=V<-.6||C?.buttons[12]?.pressed,O.down=V>.6||C?.buttons[13]?.pressed,Object.values(O).some(Boolean)||(g=!1);let H=d;d=O,!g&&(O.up&&!H.up&&L(-1),O.down&&!H.down&&L(1),_(),O.b&&!H.b&&u==="seat"?n.back():(B>=0||O.a&&!H.a)&&h[B>=0?B:f].fn())}return S("",!1),{show:S,step:b,keyboard:y}}function _1(i,e){let t=[],n=[],s=[],r=new D,o=new ke,a=new Fe;i.group.updateMatrixWorld(!0);let l=i.group.matrixWorld.clone().invert();for(let h of i.group.children)h.name==="Cabine"||h.name==="Steer"||h.traverse(f=>{if(!f.isMesh||!f.geometry.index)return;let d=f.geometry,g=d.attributes.position,x=d.index.array;o.multiplyMatrices(l,f.matrixWorld),a.copy(f.material.color).multiplyScalar(1.3),f.material.emissive&&a.add(f.material.emissive);let m=new Uint32Array(g.count),p=new Map;for(let v=0;v<g.count;v++){r.fromBufferAttribute(g,v).applyMatrix4(o);let M=Math.round(r.x*10)*65536+Math.round(r.y*10)*256+Math.round(r.z*10),_=p.get(M);_===void 0&&(_=t.length/3,p.set(M,_),t.push(r.x,r.y,r.z),n.push(a.r,a.g,a.b)),m[v]=_}for(let v=0;v<x.length;v+=3){let M=m[x[v]],_=m[x[v+1]],S=m[x[v+2]];M!==_&&M!==S&&_!==S&&s.push(M,_,S)}});let c=new _t;c.setAttribute("position",new rt(t,3)),c.setAttribute("color",new rt(n,3)),c.setIndex(s),c.computeVertexNormals();let u=new Ie(c,e);return u.name="Distante "+i.title,u.visible=!1,u}function Vm(i,e){let t=new $n({vertexColors:!0});for(let n of i)n.proxy=_1(n,t),e.add(n.proxy),n.parts=n.group.children.filter(s=>s.visible&&s.name!=="Steer");return(n,s=!1,r=!1)=>{for(let o of i){let a=!r&&o.group.visible&&(s||o!==n&&o.p.distanceToSquared(n.p)>(o.distant?12:16)**2);if(a!==o.distant){for(let l of o.parts)l.visible=!a;o.distant=a}o.proxy.visible=a,a&&(o.proxy.position.copy(o.p),o.proxy.quaternion.copy(o.group.quaternion))}}}function of(i,e,t=!1){let n=i.getObjectByName("Wheel");i.remove(n);for(let s=0;s<4;s++){let r=new st,o=n.clone();r.name="Wheel"+s,r.position.set((s%2?-1:1)*(t?1.008:s<2?.866:.831),-.378,t?s<2?1.36:-1.36:s<2?1.65:-1.604),o.position.setScalar(0),o.name="RimSet",s%2&&(o.rotation.y=Math.PI),r.add(o),i.add(r)}for(let s of["Shock","Link"])i.add(e.getObjectByName(s).clone());return i.traverse(s=>{let r=s.material;r&&(s.castShadow=s.receiveShadow=!0,r.name.startsWith("Giroflex")&&(r.emissiveIntensity=1.6))}),i}var eu=240,La=[[0,20,1],[-44,-132,1],[56,136,-1],[-112,68,-1],[120,-76,1],[16,-92,1]],Pa=new D;function mr(i){let e=i.p.length();if(e<eu-65)return eu-e;Pa.copy(i.p).applyQuaternion(i.group.quaternion.clone().invert());let t=Math.abs(Pa.x)+(i.k===4?1.29:i.k===3?1.275:i.k===2?1.36:i.k?1.66:1.2),n=Math.abs(Pa.z)+(i.k===5?3.02:i.k===4?2.43:i.k?2.63:2.08),s=Math.max(Pa.y+(i.k===2?2.26:i.k?1.36:1.29),-Pa.y+(i.k===4?.98:i.k===3?1.04:i.k===2?1.14:i.k?1.57:.94));return eu-Math.sqrt(t*t+s*s+n*n)}function Gm(i){let e={time:{value:0},danger:{value:0}},t=new Wt({transparent:!0,side:Yt,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 p;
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
 }`});t.forceSinglePass=!0;let n=new Ie(new Pn(eu,96,28,0,Math.PI*2,0,Math.PI*.52),t);return n.name="Arena dome",n.renderOrder=-2,i.add(n),(s,r)=>{e.time.value=s,e.danger.value=r.dead>0?1:1-He.smoothstep(mr(r),9,49)}}var v1=[[0,-12],[-14,46],[29,22],[-28,12],[21,-5],[-27,35]];function lf(i,e,t=!1){let{x:n,y:s,z:r,yaw:o}=Qc[e];if(t){let[a,l]=v1[e];i.reset(a,l,Math.atan2(-a,16-l),.5)}else i.reset(n,r,o,s+.15);i.demo=t,i.dead=0,i.group.visible=!0,i.boost=100,i.ai={slot:e,route:e%5,stuck:0,reverse:0},i.before=new D,i.nextImpact=0}function cf(i){lf(i,i.ai.slot,i.demo)}var gr=new D;function tu(i,e,t=-2,n=null,s=null){let r=-1/0,o=null;for(let a of e.players){if(i===a||!a.group.visible||a.dead>0)continue;gr.subVectors(a.p,i.p);let l=gr.length(),c=gr.dot(i.dir)/Math.max(.001,l);if(c<t||n&&(l<3||l>135))continue;let u=c*80-Math.min(l,200)*.35+(a===e.holder?58:0)+(s===a?125:0);u>r&&(!n||n(i,a))&&(r=u,o=a)}return o}var af=[[50,30],[48,-40],[-39,-48],[-52,27],[0,62]],nn=new D;function Hm(i,e,t,n){let s=i.ai,r=e.holder;if(!r)nn.subVectors(e.spot,i.p);else if(r===i){let[l,c]=af[s.route];nn.set(l-i.p.x,0,c-i.p.z),nn.lengthSq()<196&&(s.route=(s.route+1)%af.length)}else{nn.subVectors(r.p,i.p);let l=nn.length();nn.addScaledVector(r.vel,Math.min(l/42,.18+s.slot*.13));let c=(s.slot-3)*Math.min(3,Math.max(0,l-10)*.13);nn.x+=r.dir.z*c,nn.z-=r.dir.x*c}for(let[l,,c,u]of t){let h=l-i.p.x,f=c-i.p.z,d=h*h+f*f;if(d>256||d>nn.lengthSq()||h*i.dir.x+f*i.dir.z<0)continue;let g=h*i.dir.z-f*i.dir.x;if(Math.abs(g)>u/2+2)continue;let x=g>0?1.25:-1.25;nn.normalize(),nn.x-=i.dir.z*x,nn.z+=i.dir.x*x;break}mr(i)<18&&i.p.dot(i.dir)>0&&nn.copy(i.p).multiplyScalar(-1);let o=Math.atan2(i.dir.x*nn.z-i.dir.z*nn.x,i.dir.x*nn.x+i.dir.z*nn.z);s.stuck=Math.abs(i.speed)<1.6?s.stuck+n:0,s.stuck>1.45&&(s.route=(s.route+1)%af.length,s.reverse=1.05,s.stuck=0),s.reverse-=n;let a=s.reverse>0;i.input(a?-1:i.speed>Math.max(10,42-Math.abs(o)*19)?.03:.83,He.clamp(o*1.7,-1,1)*(a?-1:1),!1,!a&&Math.abs(o)<.12&&nn.lengthSq()>1764&&i.speed<35)}function Wm(i,e,t,n,s){for(let r=0;r<i.length;r++){let o=i[r];for(let a=r+1;a<i.length;a++){let l=i[a];if(o.dead>0||l.dead>0||o.nextImpact>e||l.nextImpact>e||o.p.distanceToSquared(l.p)>29.16)continue;let c=Math.max(o.before.distanceTo(o.vel),l.before.distanceTo(l.vel));if(c<2.2)continue;o.nextImpact=l.nextImpact=e+.65,gr.subVectors(l.p,o.p).normalize();let u=Math.min(72,c*(l.dir.dot(gr)<-.5?3.2:1.9)*l.mass/1650),h=Math.min(72,c*(o.dir.dot(gr)>.5?3.2:1.9)*o.mass/1650);n(gr.lerpVectors(o.p,l.p,.5),!1),s(.68),t(o,u,!1,"impact",l),t(l,h,!1,"impact",o)}}}var nu=()=>new D,M1=He.clamp;function Da(i,e,t){let n=t*t-e.lengthSq(),s=i.dot(e);return n<=0?0:(s+Math.sqrt(s*s+n*i.lengthSq()))/n}function Xm(i,e,t){let n=Is(i),s=new Cn,r=nu(),o=nu(),a=nu(),l=null,c=0,u=0,h=!1;function f(g){l=null,c=u=0,h=!1,g&&t(g)}let d={reset:f,request(){h=!0},get target(){return l},point:nu(),angle:0,aligned:!1,distance:0,update(g,x,m,p,v){if(!l&&!h)return x;let M=C=>(f(C),x);if(!g.group.visible||g.dead>0)return M();if(l&&h)return M("DIRE\xC7\xC3O MANUAL");if(Math.abs(x)>.24||p||m<-.15||g.dodgeRequest||g.dodgeTicks)return M(l?"DIRE\xC7\xC3O MANUAL":"CENTRALIZE A DIRE\xC7\xC3O");if(g.speed<(l?1:2.5))return M("ACELERE PARA SEGUIR");let _=g.enemy;if(!_||!_.group.visible||_.dead>0||l&&l!==_)return M("SEM RIVAL");r.subVectors(_.p,g.p);let S=r.length(),w=g.dir.dot(r)/S;if(!l&&(S<6||S>135||w<.5))return M("MIRE \xC0 FRENTE \u2022 AT\xC9 135 M");if(S>165||w<=0||S<4.5)return M("ALVO PERDIDO");if(!e(g,_))return M("ALVO ENCOBERTO");a.set(g.dir.x,0,g.dir.z).normalize();let E=5+Math.max(0,g.speed)*.79;if(o.copy(g.p).addScaledVector(a,E).length()>234)return M("MANUAL \u2022 DOMO");s.direction.copy(a);let L=g.k===1?1.6:1.1;for(let C of[-L,0,L])if(s.origin.copy(g.p),s.origin.x+=C*a.z,s.origin.z-=C*a.x,n(s,E))return M("MANUAL \u2022 OBST\xC1CULO");l||t("PERSEGUI\xC7\xC3O ATIVA"),l=_,h=!1,c+=v,d.distance=S;let y=Da(r,_.vel,108+g.speed);d.point.copy(_.p).addScaledVector(_.vel,Math.min(1.2,y)),o.subVectors(d.point,g.p),d.aligned=w>.925&&y<1.2,d.angle=Math.atan2(a.x*o.z-a.z*o.x,a.dot(o));let b=.88*Math.min(1,c/.32),I=M1(d.angle*2.25,-b,b);return u=He.damp(u,I,12,v),u}};return d}function qm(i){let e=new st;i.add(e);function t(r,o=1){let a=document.createElement("canvas");a.width=a.height=256;let l=a.getContext("2d");for(let[h,f]of[[16,"#051625"],[8,"#fff"]])l.strokeStyle=f,l.lineWidth=h*o,l.beginPath(),r(l),l.stroke();let c=new pt(a),u=new es(new Ri({map:c,transparent:!0,depthWrite:!1,toneMapped:!1}));return e.add(u),u}let n=t(r=>{for(let o of[-1,1])for(let a of[-1,1])r.moveTo(128+o*58,128+a*97),r.lineTo(128+o*110,128+a*97),r.lineTo(128+o*110,128+a*53)}),s=t(r=>{r.moveTo(128,22),r.lineTo(234,128),r.lineTo(128,234),r.lineTo(22,128),r.closePath()},3.5);return(r,o)=>{if(e.visible=!!(o&&r.target),!e.visible)return;let a=Math.max(5.8,r.distance*.133);n.position.copy(r.target.p),n.position.y+=.43,n.scale.set(a,a*.79,1),s.scale.setScalar(a*.28),s.position.copy(r.point),s.position.y+=.36,s.material.depthTest=!1,s.renderOrder=18,n.material.color.set(r.aligned?5898204:16760359),s.material.color.copy(n.material.color)}}function Ym(){let i=new D,e=!1,t;return{target:null,point:new D,distance:0,aligned:!0,aiming:!1,reset(){this.target=null,this.aiming=e=!1,t=void 0},read(n,s,r){if(n<.1){this.target=null,this.aiming=e=!1;return}n>=.18&&(this.aiming=!0),this.aiming&&(this.track(s,r),n>=.8&&!e&&(e=!0,t=this.target))},track(n,s){this.target=null;let r=n.enemy;if(!n.ammo||n.kind==="Mine"||!r?.group.visible||r.dead>0||n.dead>0)return;let o=i.subVectors(r.p,n.p).length();if(o<3||o>135||i.dot(n.dir)<o*(n.kind==="Missile"?.45:.925)||!s(n,r))return;this.target=r,this.distance=o;let a=(n.kind==="Missile"?54:139)+Math.max(0,n.speed);this.point.copy(r.p).addScaledVector(r.vel,Math.min(o/a,Da(i,r.vel,a)))},consume(){let n=t;return t=void 0,n}}}function Zm(i){let e=new Map,t=new Map,n=i.clone();return Km(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Km(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Km(i.children[n],e.children[n],t)}var uf=new Map;function Ps(i){if(uf.has(i))return uf.get(i);let e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(n.length),r=37491,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296-.5,a=f=>Math.sin(Math.PI*f);for(let f=0;f<e;f++){let d=o();for(let g=0;g<e;g++){let x=f*e+g,m=o(),p=0,v=.83;if(i==="weave"){let M=((g>>4)+(f>>4))%4<2,_=M?g:f,S=M?f:g,w=a((_%16+.5)/16),E=a(_/2),L=w*a((S%16+.5)/16);p=.85*w+.09*E,v=.39+.29*w+.19*L+.08*E+(M?.14:0)+.06*m}else if(i==="tread"){let M=(g+f)%64-32,_=(g-f+288)%64-32;p=Math.max(0,1-Math.hypot(M/23,_/7))*3+.12*m,v=.54+.13*p+.24*m}else if(i==="hide")p=.21*m+.12*Math.sin((g+3*a(f/8))*Math.PI/4)*a(f/4),v=.75+.35*m+.3*p;else if(i==="skin"){let M=Math.min(g,f),_=g===6&&f%32===6||f===6&&g%32===6;p=M===0?-1.15:_?-.6:.045*m,v=M===0?.51:_?.29:.91+.065*m+.028*d}else p=.13*d+.06*m,v=.81+.23*d+.15*m+.045*a(f/32);t[x]=p,n.fill(Math.round(255*He.clamp(v,0,1)),4*x,4*x+3),n[4*x+3]=255}}let l=(f,d)=>t[(d&255)*e+(f&255)],c=new D;for(let f=0;f<e;f++)for(let d=0;d<e;d++){c.set(l(d-1,f)-l(d+1,f),l(d,f-1)-l(d,f+1),1).normalize();let g=(f*e+d)*4;s.set([128+126*c.x,128+126*c.y,128+126*c.z,255],g)}function u(f){let d=new Zn(f,e,e);return d.wrapS=d.wrapT=pn,d.anisotropy=4,d.generateMipmaps=!0,d.minFilter=wn,d.magFilter=vt,d.needsUpdate=!0,d}let h={map:u(n),normalMap:u(s)};return uf.set(i,h),h}var $m=new D(0,0,1),xr=Math.PI/180,jm=new D(0,0,-1),Jm=new D,Qm=new D,eg=new St;function tg(i,e,t=e){return Jm.copy(jm).applyQuaternion(e),Qm.copy(jm).applyQuaternion(t),eg.setFromUnitVectors(Jm,Qm),i.copy(e).premultiply(eg)}function ng(i,e,t){let n=Zm(i),s=n.getObjectByName("Jacket"),r=s.position.clone();s.removeFromParent(),s.position.set(0,0,0),t.add(s),e.add(n);for(let f of[n,s])f.traverse(d=>{if(!d.isMesh)return;d.frustumCulled=!1,d.receiveShadow=d.castShadow=!0;let g=d.material;if(g.normalMap)return;let x={FlightHide:"hide",GripRubber:"hide",Webbing:"weave",Nomex:"weave",Knuckle:"brushed",Latch:"brushed"}[g.name];if(x){if(Object.assign(g,Ps(x)),x==="weave"){let m=g.name==="Nomex"?6:2;for(let p of["map","normalMap"])g[p]=g[p].clone(),g[p].repeat.set(m,m*.36)}g.normalScale.setScalar(x==="weave"?.48:x==="hide"?.68:.27),g.roughnessMap=g.map,g.envMapIntensity=.74}});let o=Array.from({length:4},(f,d)=>[0,1,2].map(g=>n.getObjectByName("Digit"+d+"_"+g))),a=[0,1,2].map(f=>n.getObjectByName("Thumb"+f)),l=[0,0,0,0,0],c=new D,u=new D,h=n.getObjectByName("Gauntlet").children.find(f=>f.material.name==="Rescue");return h.material=h.material.clone(),function(d,g,x,m,p,v,M,_){e.scale.x=d;let S=1-Math.exp(-_*27);for(let E=0;E<4;E++){let L=E===0?p?v?.88+.12*g:.78+.22*g:.035+.965*g:p?1:.18+E*.055+(.82-E*.055)*x;l[E]+=(L-l[E])*S;let y=o[E],b=l[E];y[0].rotation.set((1.4-E)*.045*(1-b),0,xr*b*(E===0?31:39)),y[1].rotation.z=xr*b*(E===0?44:48),y[2].rotation.z=xr*b*(E===3?40:44)}l[4]+=((p?v?.55+.25*m:.88+.12*m:m*.66+x*.34)-l[4])*S,a[0].rotation.z=xr*(-38+38*l[4]),a[0].rotation.x=xr*(p?-16:-42)*(1-l[4]),a[1].rotation.x=xr*(-9+8*l[4]),a[2].rotation.z=xr*(-17+14*l[4]),h.material.emissive.setHex(p?21560:M?7421960:0),t.position.copy(r),t.position.x*=d,t.position.applyQuaternion(e.quaternion).add(e.position),u.set(d*.302,-.405,-.064),c.subVectors(u,t.position);let w=c.length();w<.015&&c.copy($m),t.quaternion.setFromUnitVectors($m,c.normalize()),t.scale.set(d,1,Math.max(.2,Math.min(2.7,w/.268)))}}var b1=new D(0,1,0),ig=new D(-1.45,2,6.55),hf=new D(0,.04,0);function sg(){let i=ig.clone(),e=new D,t=new D,n=0,s=null,r=0,o=!1;function a(){i.copy(ig),n=0,s=null,o=!1}function l(h,f,d,g,x,m){!o&&Math.abs(g)>.72&&(n-=Math.sign(g)*Math.PI/6,o=!0),Math.abs(g)<.36&&(o=!1),e.copy(x).setY(0),e.lengthSq()<.001&&e.set(-Math.sin(n),0,-Math.cos(n)),e.normalize(),t.crossVectors(e,b1);let p=Math.min(.055,m)*2.5/Math.max(1,Math.hypot(h,f));i.addScaledVector(e,-f*p).addScaledVector(t,h*p),i.x=He.clamp(i.x,-8,8),i.z=He.clamp(i.z,-5,10),i.y=He.clamp(i.y-d*p*.7,.35,5)}function c(h){(h===void 0||s===h)&&(s=null)}function u(h,f,d,g){f||c(h);let x=g.direction,m=g.origin,p=x.y<-.015?(hf.y-m.y)/x.y:-1,v=m.x+p*x.x-hf.x,M=m.z+p*x.z-hf.z,_=Math.hypot(v,M),S=p>0&&p<40&&_<3.94,w=Math.atan2(v,M);d&&f&&S&&s===null&&(s=h,r=w);let E=0;return s===h&&p>0&&_>.18&&(E=Math.atan2(Math.sin(w-r),Math.cos(w-r)),Math.abs(E)>.75&&(E=0),r=w),{over:S,delta:E,holding:s===h,distance:p}}return{position:i,reset:a,move:l,drag:u,release:c,get yaw(){return n}}}var pi=i=>document.getElementById(i);function rg(i,e,t){let n=new st,s=new Nt(70,1,.04,70),r=sg(),o=new D,a=new D(0,1,0),l=new St,c=new mn,u=new D,h=new Sn,f=new st;f.add(n),n.add(s);let d=document.createElement("canvas");d.width=960,d.height=1440;let g=d.getContext("2d"),x=new pt(d);x.colorSpace=je,x.anisotropy=4;let m=new Ie(new ot(1.32,1.98),new Ge({map:x,toneMapped:!1}));m.position.set(-2.95,1.93,4.18),m.rotation.y=.565,f.add(m);let p=["left","right"].map(()=>{let C=new Ie(new In(.002,.002,1,6),new Ge({color:8515071,toneMapped:!1})),O=new Ie(new Pn(.014),new Ge({color:16764722,toneMapped:!1}));return f.add(C,O),{line:C,dot:O}}),v=!0,M=0,_="",S={},w=!1,E=!0,L=[];function y(C){let O=pi("menu").style.getPropertyValue("--tone"),B="#bdd6e6",V="#ffcc41";g.setTransform(1.5,0,0,1.5,0,0),L.length=0;function H(G,K,oe,ie,ne){g.fillStyle=ne,g.fillRect(G,K,oe,ie)}function $(G,K,oe,ie,ne="white",F="Bar",A=576){g.font=(F==="Bar"?"bold ":"")+ie+"px "+F,g.fillStyle=ne,g.fillText(G,K,oe,A)}function X(G,K,oe,ie,ne,F,A=!1){let z=C===L.length;L.push({x:G,y:K,w:oe,h:ie,fn:F}),H(G,K,oe,ie,z?"white":A?V:"#1c354c"),$(ne,G+15,K+ie*.68,A?34:26,z||A?"#091827":"white",A?"Race":"Bar",oe-30)}H(0,0,640,960,"#091522"),H(0,0,8,960,O),$("CROWN CRASH   /   GARAGEM",32,46,26,V,"Race"),$(pi("category").textContent.toUpperCase(),32,90,23,O),$(pi("name").textContent,32,169,76,"white","Race",380),X(436,103,78,70,"  \u2039",()=>t.change(-1)),X(525,103,78,70,"  \u203A",()=>t.change(1)),$(pi("stat").textContent,32,208,23,B);let k=263;for(let G of document.querySelectorAll(".metric"))$(G.querySelector("span").textContent,32,k,26),$(G.querySelector("strong").textContent,457,k,26,O,"Bar",150),H(32,k+12,571,7,"#324657"),H(32,k+12,5.71*parseFloat(G.querySelector("i").style.width),7,O),k+=55;$("ESPECIAL     "+pi("skill").textContent,32,553,26,V),$(pi("hint").textContent,32,586,23,B),X(32,611,296,61,"Arma   /   "+pi("payload").textContent,t.weapon),X(340,611,264,61,pi("bot").textContent.includes("Coroa")?"Coroa \xB7 6 carros":"Treino \xB7 Solo",t.mode),X(32,688,296,76,"Explorar garagem",()=>{w=!0}),X(340,688,264,76,"CABINE    \u203A\u203A",t.play,!0),X(32,782,572,58,"Menu inicial",t.home),$("Explorar   /   Esquerdo move \xB7 Direito vira e eleva",32,862,23,B),$("B ou Y volta ao painel",32,904,23,B),x.needsUpdate=!0}function b(C,O){r.reset(),w=!1,v=!C,C&&(o.copy(C),M=-O),S={},_="",E=!0,e.space.add(f)}function I(C,O){let B=i.xr.getReferenceSpace(),V=C.getViewerPose(B);if(!V)return;let H=V.transform;v&&(t.calibrate(H),o.copy(H.position),M=-c.setFromQuaternion(l.copy(H.orientation),"YXZ").y,v=!1);let $={},X={},k=i.xr.getSession().inputSources;for(let N of k)N.gamepad&&(X[N.handedness]=N.gamepad);let G=(N,ce)=>Math.abs(N?.axes[ce]||0)>.2?N.axes[ce]:0,K=(N,ce)=>($[N]=!!ce,$[N]&&!S[N]),oe=X.left,ie=X.right,ne=G(oe,2),F=G(oe,3),A=G(ie,2),z=K("a",ie?.buttons[4]?.pressed);K("b",ie?.buttons[5]?.pressed||oe?.buttons[5]?.pressed)&&(w=!1,r.reset()),K("stick",ne)&&!w&&t.change(Math.sign(ne)),w&&r.move(ne,F,G(ie,3),A,u.set(0,0,-1).applyQuaternion(l.copy(H.orientation)).applyAxisAngle(a,M+r.yaw),O),n.rotation.y=M+r.yaw,n.position.copy(o).applyQuaternion(n.quaternion).negate().add(r.position),m.visible=!w,f.updateMatrixWorld(!0);let P=-1,ee=!1,se=!1,le=null;for(let[N,ce]of["left","right"].entries()){let fe=Array.from(k).find(q=>q.handedness===ce),re=fe&&C.getPose(fe.targetRaySpace,B),{line:ae,dot:_e}=p[N];if(ae.visible=_e.visible=!!re&&!w,!re){r.release(ce);continue}let de=X[ce]?.buttons[0]?.value>.5,Se=K(ce,de);se||=de;let Je=h.ray;Je.origin.copy(re.transform.position).applyMatrix4(n.matrixWorld),Je.direction.set(0,0,-1).applyQuaternion(l.copy(re.transform.orientation)).applyQuaternion(n.quaternion);let it=!w&&h.intersectObject(m,!1)[0],U=r.drag(ce,de,Se&&!it,Je);if(it&&!U.holding){let q=it.uv.x*640,te=(1-it.uv.y)*960,ue=L.findIndex(Q=>q>Q.x&&q<Q.x+Q.w&&te>Q.y&&te<Q.y+Q.h);ue>=0&&(P=ue,Se&&(le=L[ue].fn))}U.holding&&(ee=!0,e.rotate(U.delta));let T=it?it.distance:U.over?U.distance:1;ae.scale.y=T,ae.position.copy(Je.origin).addScaledVector(Je.direction,T/2),ae.quaternion.setFromUnitVectors(a,Je.direction),_e.position.copy(Je.origin).addScaledVector(Je.direction,T-.006)}if(S=$,!se&&!ie?.buttons[4]?.pressed&&(E=!1),!E&&le===t.home){t.home();return}if(!E&&le===t.play?z=!0:!E&&le&&le(),z&&!E&&!w){f.removeFromParent(),t.play();return}let we=[P,pi("name").textContent,pi("payload").textContent,pi("bot").textContent].join();we!==_&&(y(P),_=we),e.spin(O,ee||w,w?0:A),i.render(e.space,s)}return{reset:b,draw:I,close:()=>f.removeFromParent()}}var iu=class extends fi{constructor(){super();let e=new xn;e.deleteAttribute("uv");let t=new qt({side:Zt}),n=new qt,s=new Di(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ie(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Jt(e,n,6),a=new ht;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ie(e,So(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ie(e,So(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ie(e,So(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ie(e,So(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Ie(e,So(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ie(e,So(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function So(i){return new $n({color:0,emissive:16777215,emissiveIntensity:i})}var yr=[{grip:1.16,armor:7,impact:10},{grip:.98,armor:13,impact:25},{grip:1.04,armor:16,impact:17},{grip:.94,armor:9,impact:12},{grip:1.09,armor:4,impact:5},{grip:1.06,armor:12,impact:20},{grip:1.12,armor:8,impact:14}];function S1(i,e,t="weapon"){return e*(1-(t==="weapon"?yr[i].armor:t==="impact"?yr[i].impact:0)/100)}function ff(i){i.hp=i.maxHP=500,i.shield=i.maxShield=100}function og(i,e,t){if(t==="wall")return;let n=S1(i.k,e,t),s=Math.min(i.shield,n);i.shield-=s,i.hp=Math.max(0,i.hp-(n-s))}var Fi=i=>document.getElementById(i),T1=(...i)=>new D(...i),ag=[["Buggy de trilha","Turbo",321,1.67,"#59ceff"],["Monster truck","V8",330,1.45,"#ffb23a"],["Oficina m\xF3vel","Boxer",336,1.15,"#4eebcf"],["Hot rod","V8",333,1.32,"#ff7042"],["Interceptor","El\xE9trico",342,.93,"#ffe13a"],["Patrulha \u2022 Unidade 13","V8",328,1.5,"#f4c988"],["Circo mec\xE2nico","V8 compressor",334,1.25,"#ff6960"]];function df(i,e,t,n,s,r,o,a){let l=document.createElement("canvas");l.width=768,l.height=192;let c=l.getContext("2d");c.fillStyle="#0a1321",c.fillRect(0,0,768,192),c.fillStyle=a,c.fillRect(0,0,12,192),c.fillRect(756,0,12,192),c.textAlign="center",c.font="italic 900 130px Arial",c.fillText(e,384,141,702);let u=new pt(l);u.colorSpace=je;let h=new Ie(new ot(r,o),new Ge({map:u,toneMapped:!1}));h.position.set(t,n,s),i.add(h)}function lg(i,e,t,n){let s=new fi,r=new Nt(31,1,.06,65),o=new st,a=new Cs(i),l=new iu;s.environment=a.fromScene(l,.015).texture,a.dispose(),l.dispose(),s.environmentIntensity=.88,s.background=new Fe(792354),s.fog=new Js(1056824,.035);let c=e.getObjectByName("Turntable");s.add(e,o),o.add(c),e.traverse(B=>{if(!B.isMesh)return;let V=B.material;if(!(V.emissiveIntensity>0&&V.emissive?.getHex())&&["Deck","Beam","Iron","Paint","Tools"].includes(V.name)){let H=Ps(V.name==="Deck"?"tread":"brushed");V.map=H.map,V.normalMap=H.normalMap,V.normalScale.setScalar(V.name==="Deck"?.38:.2)}});let u=new sr(16774108,360,18,.73,.65,2);u.position.set(-2.7,6.5,3.8);let h=new Ui(9166079,1.9);h.position.set(3,3,-4);let f=new Di(16741689,96,10);f.position.set(-4,2,-3.4);let d=new Di(4636671,110,10);d.position.set(5,2.5,-3.3),s.add(u,h,f,d,new ir(12769791,6699320,.53)),df(s,"CROWN  CRASH",0,4.92,-6.38,5.8,1.07,"#ffc131"),df(s,"SERVICE",-6.6,4.89,-6.39,4.6,1.02,"#70d8ff"),df(s,"PIT   /   02",6.6,4.89,-6.39,4.6,1.02,"#70d8ff");let g=document.createElement("canvas");g.width=g.height=256;let x=g.getContext("2d"),m=x.createRadialGradient(128,128,0,128,128,128);m.addColorStop(0,"#000"),m.addColorStop(.55,"#000d"),m.addColorStop(1,"#0000"),x.fillStyle=m,x.fillRect(0,0,256,256);let p=new Ge({map:new pt(g),transparent:!0,depthWrite:!1});function v(B,V,H,$){let X=new Ie(new ot(H,$),p);return X.position.set(B,.024,V),X.rotation.x=-Math.PI/2,X}let M=[],_=[],S,w=-.8,E=!matchMedia("(prefers-reduced-motion: reduce)").matches,L=0,y=10,b=1,I=()=>{Fi("turn").textContent=E?"\u2161\u3000GIRO 360\xB0":"\u25B6\u3000GIRO 360\xB0",Fi("turn").setAttribute("aria-pressed",E)};Fi("turn").onclick=()=>{E=!E,L=0,I()},I();for(let[B,V]of t.entries()){let H=document.createElement("button");H.innerHTML="<span>0"+(B+1)+"</span>"+(B===6?"Laugh":B===5?"Verdict":V),H.style.setProperty("--tone",ag[B][4]),H.onclick=()=>n(B),Fi("fleet").append(H),_.push(H)}function C(B){let V=B.k,[H,$,X,k,G]=ag[V],{grip:K,armor:oe,impact:ie}=yr[V];if(S&&(S.visible=!1),!M[V]){let F=B.group.clone();F.position.set(0,0,0),F.quaternion.identity(),F.visible=!0,F.traverse(ee=>{ee.userData.batchPart&&(ee.visible=!0),ee.name==="Cabine"&&(ee.visible=!1)}),F.updateMatrixWorld(!0);let A=new ln;F.traverseVisible(ee=>{ee.isMesh&&(ee.geometry.boundingBox||ee.geometry.computeBoundingBox(),A.union(ee.geometry.boundingBox.clone().applyMatrix4(ee.matrixWorld)))});let z=A.getSize(T1()),P=new st;F.position.y=.025-A.min.y,P.add(F,v(0,0,z.x*1.58,z.z*1.42));for(let ee of B.wheels)P.add(v(ee.position.x,ee.position.z,V===1?1.55:1.06,V===1?1.7:1.1));P.userData.size=z,M[V]=P,o.add(P)}S=M[V],S.visible=!0,w=-.84,L=1.1,b=S.userData.size.y*.47,Fi("menu").style.setProperty("--tone",G),Fi("name").style.fontSize=V>=5?"2.43em":"",Fi("name").textContent=t[V],Fi("category").textContent="0"+(V+1)+"   /   "+H,Fi("stat").textContent=B.mass.toLocaleString("pt-BR")+" kg   \u2022   "+$+"   \u2022   4\xD74",Fi("metrics").innerHTML=[["Velocidade",X+" km/h",X/360],["0 \u2013 100 km/h",k.toFixed(2).replace(".",",")+" s",.9/k],["Ader\xEAncia",K.toFixed(2).replace(".",",")+"\xD7",K/1.2],["Defesa \xB7 armas","\u2212"+oe+"%",oe/20],["Resist\xEAncia \xB7 impacto","\u2212"+ie+"%",ie/25]].map(([F,A,z])=>'<div class="metric"><span>'+F+"</span><strong>"+A+'</strong><div><i style="width:'+z*100+'%"></i></div></div>').join(""),_.forEach((F,A)=>F.setAttribute("aria-pressed",A===V))}function O(B,V,H,$){L-=B,(H!==null||$)&&(L=2.6),E&&L<0&&(w+=B*.32),w-=$*B*2.8;let X=S.userData.size;y=Math.max(9.6,X.y*2.15+4,X.z*3.25/V),r.aspect=V,r.position.set(0,b+y*.24,y),r.lookAt(0,b,0),r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=-.285,r.projectionMatrix.elements[9]=-.075,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),o.rotation.y=w,i.render(s,r)}return{space:s,spin(B,V,H){(V||H)&&(L=2.6),L-=B,E&&L<0&&(w+=B*.32),w-=H*B*2.8,o.rotation.y=w},display:C,draw:O,rotate:B=>w+=B}}var su=(...i)=>new D(...i);function cg(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new pt(t);return n.colorSpace=je,n.generateMipmaps=!1,n.minFilter=vt,[n,t.getContext("2d")]}var ug=i=>({map:i,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1});function hg(i){let[e,t]=cg(384,144),n=new Ie(new ot(.28,.105),new Ge(ug(e)));n.name="Rumo da coroa",n.renderOrder=110,i.add(n),n.visible=!1;let s=su(),r=su(),o=new St,a="",l=1;return(c,u,h,f)=>{if(n.visible=!!(f&&c.enabled&&!c.winner&&u.dead<=0&&c.holder!==u),!n.visible)return;r.copy(f.position).applyQuaternion(h.quaternion).add(h.position),n.quaternion.copy(f.orientation).premultiply(h.quaternion),s.subVectors(c.spot,r),s.y+=c.holder?3.9:2.7,s.applyQuaternion(o.copy(n.quaternion).invert());let d=Math.round(u.p.distanceTo(c.spot)),g=s.z>=0;Math.abs(s.x)>.05*Math.abs(s.z)&&(l=Math.sign(s.x));let x=g?l*.64:He.clamp(s.x/-s.z,-.64,.64),m=g?-.07:He.clamp(s.y/-s.z,-.19,.33),p=g?"back":Math.abs(s.x)>-.64*s.z?"side":s.y<.33*-s.z?"down":"up",v=Math.max(2,Math.min(140,s.length()));n.position.set(x,m,-1).multiplyScalar(v).applyQuaternion(n.quaternion).add(r),n.scale.setScalar(v*.64);let M=[d,l,p,!!c.holder].join();a!==M&&(a=M,t.clearRect(0,0,384,144),t.fillStyle="#10141dec",t.beginPath(),t.roundRect(6,6,372,132,26),t.fill(),t.fillStyle="#ffce30",t.textAlign="center",t.font="bold 36px Bar, sans-serif",t.fillText(g?"ATR\xC1S":c.holder?"RIVAL":"LIVRE",242,51),t.font="bold 68px Bar, sans-serif",t.fillText(d+" m",242,117,225),t.save(),t.translate(66,72),t.rotate(p==="down"?Math.PI/2:p==="up"?-Math.PI/2:g?Math.PI/2-l*.67:l<0?Math.PI:0),t.beginPath(),t.moveTo(40,0),t.lineTo(-31,-41),t.lineTo(-14,0),t.lineTo(-31,41),t.fill(),t.restore(),e.needsUpdate=!0)}}function fg(i){let e=i.getObjectByName("Arena dome"),t=["VOC\xCA","01","02","03","04","05"].map((m,p)=>{let[v,M]=cg(256,112);M.fillStyle="#091624",M.fillRect(1,0,254,80),M.fillStyle=p?"#ff8662":"#62efff",M.textAlign="center",M.font="bold 60px Bar, sans-serif",M.fillText(m,128,61),M.beginPath(),M.moveTo(96,80),M.lineTo(128,112),M.lineTo(160,80),M.fill();let _=new es(new Ri(ug(v)));return _.center.set(.5,0),_.renderOrder=90,_.visible=!1,i.add(_),_}),n=!1,s,r,o=[[[-48,25],[0,62],[60,42],[58,-40],[0,-64],[-50,-40]],[[70,-35],[87,35],[0,86],[-85,30],[-76,-42],[0,-76]]],a=t.map((m,p)=>o[p%2].map(([v,M])=>[v*(1+.31*Math.floor(p/2)),M*(1+.31*Math.floor(p/2))])),l=a.map(()=>({index:0,idle:0,reverse:0})),c=su(),u=su(0,245,408);function h(m,p){m.reset(...a[p][p],p?Math.PI:0,.6),m.dead=0,m.group.visible=!0}function f(m,p){n=!0,s=i.fog.density,r=m.far,i.fog.density=.00125,m.far=1e3,m.updateProjectionMatrix(),e.visible=!1,p.forEach((v,M)=>{(v.dead>0||!v.group.visible)&&h(v,M),v.surge=0,v.nitro=!1,v.dodgeTicks=v.dodgeRequest=0;let _=l[M];_.index=0,_.idle=_.reverse=0;let S=1/0;a[M].forEach(([w,E],L)=>{let y=(w-v.p.x)**2+(E-v.p.z)**2-48*((w-v.p.x)*v.dir.x+(E-v.p.z)*v.dir.z);y<S&&(S=y,_.index=L)})})}function d(m,p){for(let v=0;v<m.length;v++){let M=m[v],_=l[v],S=a[v];(mr(M)<3||M.p.y<-8||_.idle>4)&&(h(M,v),_.idle=0);let[w,E]=S[_.index];c.set(w-M.p.x,0,E-M.p.z),c.lengthSq()<225&&(_.index=(_.index+1)%S.length),_.idle=Math.abs(M.speed)<1?_.idle+p:0,_.idle>1&&_.reverse<=0&&(_.reverse=1.2,_.index=(_.index+1)%S.length),_.reverse-=p;let L=Math.atan2(M.dir.x*c.z-M.dir.z*c.x,M.dir.x*c.x+M.dir.z*c.z);M.input(_.reverse>0?-1:M.speed>24-Math.min(12,Math.abs(L)*11)?0:.91,He.clamp(L*1.7,-1,1)*(_.reverse>0?-1:1),!1,!1)}}function g(m,p,v,M,_,S,w){_?(p.rotation.set(0,-M,0),p.position.copy(u).sub(c.copy(v).applyQuaternion(p.quaternion))):(m.position.set(0,270,344),m.fov=72,m.lookAt(0,0,0),m.updateProjectionMatrix()),S.position.copy(u),S.scale.setScalar(1.85);for(let E=0;E<w.length;E++){let L=t[E];L.visible=!0,L.position.copy(w[E].p),L.position.y+=3;for(let b=0;b<E;b++)L.position.distanceToSquared(t[b].position)<1225&&(L.position.y+=22);let y=L.position.distanceTo(u)*(E?.054:.079);L.scale.set(y,y*.4375,1)}}function x(m,p){if(n){n=!1,i.fog.density=s,m.far=r,m.updateProjectionMatrix(),p.scale.setScalar(1),e.visible=!0;for(let v of t)v.visible=!1}}return{enter:f,step:d,draw:g,leave:x}}var hs=new D,w1=new D,To=new D,ru=new Sn;function dg(i,e,t){let n=Is(i);function s(r,o){if(!o?.group.visible||o.dead>0||r.ground<2||r.speed<8||o.speed<5||r.dir.dot(o.dir)<.82)return!1;hs.subVectors(o.p,r.p);let a=hs.length();if(a<5||a>30||Math.abs(hs.x*o.dir.z-hs.z*o.dir.x)>3.8||hs.dot(r.dir)<.92*a||(To.copy(r.p),To.y+=.32,ru.set(To,hs.normalize()),ru.far=a,n(ru.ray,a)||ru.intersectObject(t,!0).length))return!1;for(let l=1;l<a;l+=1.5)if(e(To.x+hs.x*l,To.z+hs.z*l)>To.y+hs.y*l)return!1;return!0}return(r,o,a,l)=>{if(r.k!==3)return;if(r.rest=Math.max(0,r.rest-o),!(a>.15&&!l&&r.dead<=0&&r.wallDistance>49)){r.charge=r.surge=0;return}if(r.surge>0)r.ground>=2&&r.speed<48&&!r.nitro&&r.force(w1.set(r.dir.x,0,r.dir.z).multiplyScalar(12)),r.surge=r.surge<=o+1e-6?0:r.surge-o;else if(!r.rest&&(r.charge=s(r,r.enemy)?r.charge+o:0,r.charge>=1-1e-6))return r.charge=0,r.surge=1.5,r.rest=16,!0}}function ou(i){return i.surge>0?"V\xC1CUO":i.charge>0?"V\xC1CUO "+Math.floor(i.charge*100)+"%":""}var Ot=i=>document.getElementById(i),A1={crown:"M1 5l6 4 5-7 5 7 6-4-3 12H4zM4 19h16v3H4z",shield:"M12 1l10 4v6q-1 8-10 12Q3 19 2 11V5zm0 3L5 7v4q1 6 7 9z",camera:"M2 6h4l2-3h8l2 3h4v14H2zm10 2a5 5 0 1 0 .01 0zM12 10a3 3 0 1 1-.01 0z",menu:"M2 4h20v3H2zm0 6h20v3H2zm0 6h20v3H2z",bolt:"M12 1h8l-6 8h7L6 23l4-10H3z",boost:"M2 10l10-8 10 8v5l-10-8-10 8zm0 8l10-8 10 8v5l-10-8-10 8z",target:"M11 0h2v3a9 9 0 0 1 8 8h3v2h-3a9 9 0 0 1-8 8v3h-2v-3a9 9 0 0 1-8-8H0v-2h3a9 9 0 0 1 8-8zm1 5a7 7 0 1 0 .01 0zM12 9a3 3 0 1 1-.01 0z",gun:"M2 5l2-4 2 4v12H2zm7 0l2-4 2 4v12H9zm7 0l2-4 2 4v12h-4zM2 19h18v3H2z",left:"M18 2L6 12l12 10v-6l-5-4 5-4z",right:"M6 2l12 10L6 22v-6l5-4-5-4z",reverse:"M2 9l9-7v5h5a7 7 0 0 1 0 14H7v-4h9a3 3 0 0 0 0-6h-5v5z",gas:"M6 1h12v22H6zM8 4v3h8V4zm0 6v3h8v-3zm0 6v3h8v-3z",drift:"M6 1h12l3 7v6H3V8zm2 2L7 7h10l-1-4zm-2 7v2h3v-2zm9 0v2h3v-2zM5 15h3q4 3-2 5l1 3H4q-2-3 2-5zm10 0h3q4 3-2 5l1 3h-3q-2-3 2-5z",missile:"M6 11l-1-4 4-3 2 2Q16 1 23 1q0 7-5 12l2 2-3 4-4-1-5 5-1-6-6-1zM1 23l1-5 4 1zM17 5a2 2 0 1 0 .01 0z",mine:"M1 14l4-4h14l4 4v5l-3 2H4l-3-2zM8 9V6h8v3zm3-5V1h2v3zM3 5l2-1 2 3-2 1zm14 2l2-3 2 1-2 3z",cannon:"M1 17l9-9 6 6-9 9zm10-10q5-6 12-6 0 7-6 12zM2 11H0l7-7h2zm11 11l7-7v2l-7 7z"},au=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path fill-rule="evenodd" d="'+A1[i]+'"/></svg>',fs=(i,e)=>{let t=Ot(i);t.textContent!==String(e)&&(t.textContent=e)},pg=(i,e)=>Ot(i).style.width=Math.max(0,Math.min(100,e))+"%";function pf(){for(let s of Ot("hud").querySelectorAll("[data-art]"))s.innerHTML=au(s.dataset.art);for(let s of Ot("hud").querySelectorAll("[data-symbol]"))s.insertAdjacentHTML("afterbegin",au(s.dataset.symbol));let i=Ot("ticks");for(let s=0;s<41;s++){let r=-100+5*s;i.insertAdjacentHTML("beforeend",'<path transform="rotate('+r+' 110 113)" d="M107 9h6v'+(s%5?11:19)+'h-6z"/>')}let e=()=>{Ot("toolList").hidden=!0,Ot("moreHUD").setAttribute("aria-expanded","false")};Ot("moreHUD").onclick=()=>{let s=Ot("toolList").hidden;Ot("toolList").hidden=!s,Ot("moreHUD").setAttribute("aria-expanded",String(s))},Ot("toolList").addEventListener("click",e),document.addEventListener("pointerdown",s=>{!s.target.closest(".tools")&&!Ot("toolList").hidden&&e()});let t="",n=-1;return(s,r,o,a,l,c)=>{let u=Math.max(0,Math.ceil(s.hp));fs("hp",u),fs("pilotName",a+"  \xB7  BL "+Math.ceil(s.shield||0)),pg("lifeFill",u*100/(s.maxHP||100)),Ot("hud").classList.toggle("critical",u<=(s.maxHP||100)*.3),fs("enemyHP",o?"RIVAL  "+Math.max(0,Math.ceil(r.hp*100/(r.maxHP||100)))+"%":"TREINO"),fs("extra",ou(s)||(s.repair?"REPARO  "+Math.floor(s.repair*100/3)+"%":s.k===4?"DESVIO  "+(s.recharge>0?Math.ceil(s.recharge)+"s":"OK"):""));let h=s.kind||"Missile",f=s.ammo||0;t!==h&&(t=h,Ot("loadIcon").innerHTML=au(h.toLowerCase()),Ot("alt").innerHTML=au(h.toLowerCase())+"ARMA",Ot("ammoTicks").innerHTML="<i></i>".repeat({Missile:3,Cannon:5,Mine:4}[h]),Ot("combat").dataset.kind=h);for(let[m,p]of Array.from(Ot("ammoTicks").children).entries())p.classList.toggle("spent",m>=f);fs("loadName",f?{Missile:"M\xCDSSEIS",Cannon:"CANH\xC3O",Mine:"MINAS"}[h]:"SEM MUNI\xC7\xC3O"),fs("rounds",f),Ot("combat").classList.toggle("empty",!f),Ot("combat").classList.toggle("reloading",s.delay>0&&f>0),Ot("alt").classList.toggle("spent",!f),Ot("special").classList.toggle("spent",!!c);let d=Ot("special").lastChild,g=c?c+" s":"ESPECIAL";d.nodeValue!==g&&(d.nodeValue=g),pg("heatLevel",100*s.heat),Ot("heatLevel").parentNode.parentNode.classList.toggle("hot",s.hot),fs("powerName",l),fs("powerTime",c?c+"s":"OK"),Ot("powerTime").parentNode.classList.toggle("charging",!!c),fs("n2o",Math.round(s.boost));let x=Math.min(41,Math.round(s.vel.length()*3.6/5.5));if(n!==x){n=x;for(let m=0;m<41;m++)i.children[m].style.fill=m<x?m>34?"#ff653d":"#ffcf44":""}}}function mg(i,e,t,n){let s=new Jt(new xn,new qt({metalness:.55,roughness:.38}),40);s.count=0,s.visible=!1,s.frustumCulled=!1,s.name="AmmoDebris",i.add(s);let r=Array.from({length:40},()=>({o:new ht,v:new D,color:new Fe,life:0})),o=0,a={Mine:16756285,Missile:3337727,Cannon:11897599};function l(u,h){let f=u.o.position;n(.32);for(let d=0;d<8;d++){let g=r[o++%r.length],x=d%4,m=d>=4,p=x*Math.PI/2+u.o.rotation.y,v=Math.sin(p),M=Math.cos(p);g.life=.82+Math.random()*.42,g.o.position.copy(f),g.o.position.x+=v*.57,g.o.position.z+=M*.57,g.o.position.y+=m?.36:-.31,g.o.rotation.set(0,p,0),g.color.set(m?a[u.kind]:1593742),g.v.copy(h.vel).multiplyScalar(.32).add(new D(v*(4+Math.random()*4),m?5+Math.random()*3:2,M*(4+Math.random()*4))),t(g.o.position.clone(),g.v.clone(),a[u.kind],.68,.32,!0)}}function c(u){s.count=0;for(let h of r){if((h.life-=u)<=0)continue;let f=h.o,d=f.position;h.v.y-=19*u,d.addScaledVector(h.v,u);let g=e(d.x,d.z)+.13;d.y<g&&h.v.y<0&&(d.y=g,h.v.multiplyScalar(.56),h.v.y*=-.6),f.rotation.x+=u*h.v.z,f.rotation.z+=u*h.v.x,f.scale.set(.94,.43,.09).multiplyScalar(Math.min(1,h.life*4)),f.updateMatrix(),s.setMatrixAt(s.count,f.matrix),s.setColorAt(s.count++,h.color)}s.visible=s.count>0,s.visible&&(s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0)}return{crack:l,update:c,reset(){for(let u of r)u.life=0;s.visible=!1}}}var mi=(...i)=>new D(...i),_r=[["ESTILHA\xC7O",12,"Leque frontal de 9 disparos"],["TERREMOTO",17,"Onda de impacto em 16 m"],["CAMPO MINADO",15,"Tr\xEAs minas atr\xE1s da Kombi"],["BARRAGEM",18,"Salva de tr\xEAs m\xEDsseis"],["REL\xC2MPAGO",14,"Descarga autom\xE1tica em 42 m"],["SENTEN\xC7A",16,"Disparo duplo de canh\xE3o"],["GARGALHADA",17,"Tr\xEAs obuses em leque"]],Ua=["Missile","Mine","Cannon"],Na={Missile:"M\xEDsseis",Mine:"Minas",Cannon:"Canh\xE3o"};function gg({scene:i,cars:e,kit:t,props:n,solid:s,hit:r,damage:o,sound:a,burst:l,particle:c,msg:u,floor:h,player:f,ground:d,yard:g}){let x=mg(i,h,c,a),m=null,p=[],v=[],M=mi(0,0,1),_=Is(s),S=new Sn,w=g.getObjectByName("Jumps");for(let k of e){if(k.k>=3||k.k===1)continue;let G=t("Guns");G.position.set(0,k.k===3?-.045:k.k===2?.58:k.k?.585:.56,k.k===3?1.75:k.k===2?2.19:k.k?1.61:1.01),k.group.add(G)}for(let[k,G]of[["Round",48],["Missile",14],["Mine",20]])for(let K=0;K<G;K++){let oe=t(k);i.add(oe),oe.visible=!1,p.push({o:oe,type:k,life:0,v:mi()})}for(let[k,[G,K]]of[[0,-6],[-6,10],[12,15],[-17,-14],[-26,33],[46,10],[0,52],[27,-23],[-60,-5],[55,-49],[-36,61],[4,-65],[-44,-142],[-112,78],[56,146],[120,-86],[16,-102],[-133,-78],[92,110],[0,172],[-162,24],[152,46],[90,-158],[-8,-174],[-138,123],[-82,-145],[182,-25],[-185,-28]].entries()){let oe=t("Ammo"),ie=k>1&&k%3===2?"Cannon":k%2?"Mine":"Missile",ne=t(ie==="Cannon"?"Round":ie);ne.scale.setScalar(ie==="Cannon"?2.7:.88),ne.position.y=1.35,ne.rotation.x=ie==="Mine"?0:-.75,oe.add(ne),oe.position.set(G,h(G,K)+.98,K),i.add(oe),v.push({o:oe,kind:ie,icon:ne,phase:k*2.4,wait:0})}let E=new Ie(new ya(.92,1,64),new Ge({color:16744483,side:Yt,transparent:!0,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.visible=!1,i.add(E);let L=new ts(new _t().setAttribute("position",new yt(new Float32Array(45),3)),new Es({color:6093823}));L.frustumCulled=!1,L.visible=!1,i.add(L);let y=0,b=0;function I(k,G){k.kind=G,k.ammo={Mine:4,Missile:3,Cannon:5}[G]||0}function C(k,G){let K=G.p.clone().sub(k.p),oe=K.length();if(S.set(k.p,K.normalize()),S.far=oe,_(S.ray,oe)||S.intersectObject(w,!0).length)return!1;for(let ie=1;ie<oe;ie+=1.5){let ne=S.ray.at(ie,mi());if(ne.y<h(ne.x,ne.z))return!1}return!0}function O(k){if(k.specialCD>0||!k.group.visible)return!1;let G=k.enemy,K=k.k,oe=k.p.distanceTo(G.p);if(K===4&&(!G.group.visible||oe>42||!C(k,G)))return k===f()&&u("SEM ALVO LIVRE \u2022 42 M"),!1;if(K===6){if(p.filter(ie=>ie.type==="Round"&&ie.life<=0).length<3)return!1;for(let ie of[-1,0,1])V(k,"Cannon",ie*2,!0)}else if(K===5){if(p.filter(ie=>ie.type==="Round"&&ie.life<=0).length<2)return!1;V(k,"Cannon"),V(k,"Cannon")}else if(K===0||K===2||K===3){let ie=["Round",null,"Mine","Missile"][K],ne=K===0?9:3;if(p.filter(F=>F.type===ie&&F.life<=0).length<ne)return!1;for(let F=0;F<ne;F++)V(k,ie,F-(ne-1)/2,!0)}else if(K===1){E.position.copy(k.p),y=.48,a(.89);for(let ie=0;ie<28;ie++)c(k.p,mi(Math.cos(ie)*25,2,Math.sin(ie)*25),16751154,1.55,.46,!0);for(let ie of e)ie!==k&&ie.group.visible&&k.p.distanceToSquared(ie.p)<=256&&C(k,ie)&&(l(ie.p,!0),o(ie,55,!1,"weapon",k))}else{b=.32,a(.7);let ie=L.geometry.attributes.position;for(let ne=0;ne<15;ne++){let F=k.p.clone().lerp(G.p,ne/14);ne&&ne!==14&&(F.y+=Math.random()*.95,F.x+=Math.random()-.5),ie.setXYZ(ne,F.x,F.y,F.z),c(F,mi(0,2,0),4717311,.84,.32,!0)}ie.needsUpdate=!0,l(G.p,!1),o(G,44,!1,"weapon",k)}return k.specialCD=_r[K][1],k===f()&&u(_r[K][0]),!0}function B(){x.reset(),y=b=0,E.visible=L.visible=!1;for(let k of e)Object.assign(k,{specialCD:0,heat:0,hot:!1,burstLeft:0,cool:0,delay:0,ammo:0,kind:null,side:1});for(let k of p)k.life=0,k.o.visible=!1;for(let k of v)k.wait=0,k.o.visible=!0}function V(k,G,K=0,oe=!1,ie=void 0){let ne=G==="Cannon";ne&&(G="Round");let F=p.find(we=>we.type===G&&we.life<=0);if(!F)return!1;F.power=ne&&oe?25:oe?G==="Round"?10:G==="Mine"?33:23:ne?32:G==="Round"?4:42,F.o.scale.setScalar(ne?2.9:oe&&G==="Round"?1.7:1);let A=ie||k.enemy,z=G==="Mine",P=G==="Missile";if(F.owner=k,F.enemy=A,F.o.visible=!0,F.life=z?16:P?3:1.2,F.o.position.copy(k.p).addScaledVector(k.dir,z?-3.3:k.k===5?3.08:k.k===4?2.37:k.k===3?2.54:k.k===2?2.96:k.k?2.516:1.98),z)return F.o.position.addScaledVector(mi(k.dir.z,0,-k.dir.x),K*3.55),F.o.position.y=h(F.o.position.x,F.o.position.z)+.05,F.o.rotation.set(0,0,0),!0;F.o.position.add(mi(k.side*(k.k===6?.765:k.k===5?.774:k.k===4?.585:k.k===1?.573:.48),k.k===6?.495:k.k===5?.368:k.k===4?.161:k.k===3?-.045:k.k===2?.58:k.k?.585:.56,0).applyQuaternion(k.group.quaternion)),k.side*=-1;let ee=k.dir.clone();ee.y-=.026;let se=A.p.clone().sub(F.o.position),le=(P?54:ne?139:108)+Math.max(0,k.speed);if(F.locked=ie!==void 0?ie===A&&A.group.visible&&C(k,A):A.group.visible&&se.clone().normalize().dot(ee)>(P?.45:.925),F.locked){let we=(m===A||ie===A)&&!P?Da(se,A.vel,le):se.length()/le;ee.copy(se.addScaledVector(A.vel,we))}else{let we=38;for(let N of n)if(N.o.visible){let ce=N.o.position.clone().sub(F.o.position),fe=ce.length(),re=ce.dot(k.dir);re>.4&&fe<we&&Math.abs(ce.x*k.dir.z-ce.z*k.dir.x)<.9+re*.055&&(ee.copy(ce),we=fe)}}return oe&&ee.applyAxisAngle(mi(0,1,0),K*(P?.29:.061)),F.v.copy(ee).normalize().multiplyScalar(le),F.o.quaternion.setFromUnitVectors(M,F.v.clone().normalize()),c(F.o.position,k.vel.clone(),16753452,P?2:1,.115,!0),K||a(P||ne||oe?.49:.15),!0}function H(k,G,K){k.life=0,k.o.visible=!1;let oe=k.power>=20,ie=k.o.position;K&&r(k.owner,K,!0),oe?(l(ie,!0),a(.84)):K||l(ie,!1),G&&G.dead<=0&&(o(G,k.power,!1,"weapon",k.owner),oe&&G.dead<=0&&G.force(mi(0,12,0)),k.owner===f()&&G.dead<=0&&u("ACERTO  \u2212"+k.power))}function $(k,G,K,oe,ie=!1,ne=null,F=void 0){x.update(k),m=ne,y-=k,b-=k,L.visible=b>0,E.visible=y>0,y>0&&(E.scale.setScalar(16*(1-y/.48)),E.material.opacity=y*2);for(let A of v){if(A.wait>0){A.wait-=k,A.o.visible=A.wait<=0;continue}let z=Math.sin(G*3.4+A.phase);A.o.rotation.y=G*.72+A.phase;let P=A.o.position;(A.x!==P.x||A.z!==P.z)&&(A.x=P.x,A.z=P.z,A.baseY=h(P.x,P.z)+.98),P.y=A.baseY+.14*z,A.icon.position.y=1.42+.14*z,A.icon.rotation.y=G*1.65;for(let ee of e)if(ee.group.visible&&!(ee.dead>0)&&A.o.position.distanceToSquared(ee.p)<5.6){x.crack(A,ee),I(ee,A.kind),A.wait=12,A.o.visible=!1,ee===f()&&u(X(ee));break}}for(let A of e)if(A.group.visible){let z=A!==f(),P=A.enemy,ee=P.p.clone().sub(A.p),se=ee.length(),le=ee.normalize().dot(A.dir);A.cool-=k,A.delay-=k,A.specialCD=Math.max(0,A.specialCD-k),(z?G>6&&P.group.visible&&(A.k===1?se<15:A.k===2?se<26&&le<-.4:A.k===4?se<40:le>.9&&se<32):ie)&&O(A);let we=z?P.group.visible&&G>4&&se<48&&le>.94:K;if(A.k===4?(A.heat=Math.max(0,A.heat-k*(A.hot||!we?.54:.08)),A.hot&&A.heat<.18&&(A.hot=!1),we&&!A.hot&&A.cool<=0&&(V(A,"Round"),A.cool=.066,A.heat=Math.min(1,A.heat+.083),A.heat>=1&&(A.hot=!0,u("ARMAS \u2022 RESFRIANDO")))):A.k===3?(we&&A.cool<=0&&!A.burstLeft&&(A.burstLeft=3),A.burstLeft&&A.cool<=0&&(V(A,"Round"),A.cool=--A.burstLeft?.083:.23)):A.cool<=0&&(z?P.group.visible&&G>4&&se<48&&le>.94:K)&&(V(A,"Round"),A.cool=z?.49:.117),A.delay<=0&&A.ammo&&(z?G>2&&P.group.visible&&se<36&&(A.kind==="Mine"?le<-.6:le>.78):oe)){if(!V(A,A.kind,0,!1,z?void 0:F))continue;A.ammo--,A.delay=z?3.5:.74}}for(let A of p)if(A.life>0){A.life-=k;let z=A.o.position,P=A.enemy;if(A.life<=0){A.o.visible=!1;continue}if(A.type==="Mine"){for(let _e of e)if(_e!==A.owner&&_e.group.visible&&z.distanceToSquared(_e.p)<10.24){H(A,_e);break}continue}if(A.type==="Missile"){if(P.group.visible&&A.locked){let _e=A.v.length(),de=P.p.clone().sub(z).normalize();A.v.lerp(de.multiplyScalar(_e),k*5).normalize().multiplyScalar(_e),A.o.quaternion.setFromUnitVectors(M,A.v.clone().normalize())}Math.random()<.5&&c(z,mi(0,1,0),13677471,.86,.35)}let ee=A.v.clone().normalize(),se=A.v.length()*k;if(S.set(z,ee),S.far=se,_(S.ray,se)||S.intersectObject(w,!0).length){H(A);continue}let we=z.clone();if(z.addScaledVector(A.v,k),z.y<h(z.x,z.z)){H(A);continue}let N=new Sa(we,z),ce=_e=>N.closestPointToPoint(_e,!0,mi()).distanceTo(_e),fe=n.find(_e=>_e.o.visible&&_e.o.position.distanceToSquared(z)<17&&ce(_e.o.position)<(_e.type==="Fence"?1.48:1.09));if(fe){H(A,null,fe);continue}let re=null,ae=1/0;for(let _e of e){if(_e===A.owner||!_e.group.visible||z.distanceToSquared(_e.p)>49)continue;let de=we.distanceToSquared(_e.p);de<ae&&ce(_e.p)<(_e.k?2.02:1.57)&&(ae=de,re=_e)}re&&H(A,re)}}let X=k=>k.ammo?Na[k.kind].toUpperCase()+" \xD7"+k.ammo:"SEM CARGA";return{clear:C,step:$,reset:B,special:O,equip:I,label:X,rounds:p,boxes:v}}var E1={Missile:"#60ebff",Mine:"#ffb851",Cannon:"#c6a3ff"},R1={Missile:"M8 48 L26 30 L24 19 L34 9 L39 17 Q50 4 65 4 Q65 19 52 30 L60 35 L50 45 L39 43 L21 61 L19 50 Z M5 64 L16 53 L13 63 Z",Mine:"M4 37 L14 27 H54 L64 37 V49 L56 55 H12 L4 49 Z M21 23 V16 H47 V23 Z M31 13 V3 H37 V13 Z M10 8 L19 17 L15 21 L6 12 Z M58 8 L62 12 L53 21 L49 17 Z",Cannon:"M6 47 L28 25 L43 40 L21 62 Z M31 22 L39 14 Q50 4 63 5 Q62 18 54 26 L46 37 Z M1 53 L16 68 L20 64 L5 49 Z"};function xg(i){let e=document.getElementById("ammoHUD"),t=e.getContext("2d"),n=new pt(e);n.colorSpace=je,n.generateMipmaps=!1,n.minFilter=vt;let s=new Ie(new ot(.278,.066),new Ge({map:n,transparent:!0,toneMapped:!1,depthWrite:!1}));s.position.set(.344,-.116,-.695),s.rotation.y=-.32,s.visible=!1,i.add(s);let r=Object.fromEntries(Object.entries(R1).map(([c,u])=>[c,new Path2D(u)])),o=(c,u,h,f,d)=>{t.fillStyle=d,t.fillRect(c,u,h,f)},a=(c,u,h,f,d,g)=>{t.font="bold "+f+"px Bar,Arial",t.fillStyle=d,t.fillText(c,u,h,g)},l="";return(c,u,h)=>{let f=h?.target?"ALVO TRAVADO":h?.aiming&&c.kind!=="Mine"?"SEM TRAVA":"",d=c.kind||"Missile",g=c.ammo||0,x=Math.ceil(c.specialCD),m=Math.round(c.heat*12),p=Math.max(0,Math.ceil(c.delay*10)),v=[d,g,x,m,c.hot,p,c.k,u,f].join(",");if(s.visible=u,!u||v===l)return;l=v;let M=g?E1[d]:"#ff8466",_="#abc0d6";t.clearRect(0,0,672,160),o(0,0,672,160,"#061222f2"),o(0,0,8,160,M),o(8,0,103,160,"#162938"),t.save(),t.translate(21,35),t.scale(1.14,1.14),t.fillStyle=M,t.fill(r[d]),t.restore(),a(Na[d].toUpperCase(),131,65,49,"white",216),a(String(g),371,67,62,M,56);let S={Mine:4,Missile:3,Cannon:5}[d];for(let w=0;w<S;w++)o(132+w*285/S,81,285/S-6,13,w<g?M:"#36485a");a(g?p?"RECARREGANDO":f||(d==="Mine"?"SOLTAR ATR\xC1S":"DISPARO FRONTAL"):"SEM MUNI\xC7\xC3O",131,135,27,h?.target?"#59ffdc":M,284),o(435,18,2,124,"#384f68"),a(c.hot?"RESFRIANDO":"METRALHADORA",454,42,24,c.hot?"#ff7150":_,200);for(let w=0;w<12;w++)o(455+w*16.6,54,13,12,w<m?w>=8?"#ff6940":"#ffd257":"#33455b");a(_r[c.k][0],454,107,28,"white",199),a(x?"ESPECIAL  "+x+"s":"ESPECIAL OK",454,138,24,x?_:"#62f2b3",195),n.needsUpdate=!0}}var yg=`<defs>
<linearGradient id="shell" x2=".75" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#dbe4eb"/><stop offset=".8" stop-color="#8c9fae"/><stop offset="1" stop-color="#eef4fb"/></linearGradient>
<linearGradient id="face" x2=".3" y2="1"><stop stop-color="#49596d"/><stop offset=".48" stop-color="#222f41"/><stop offset="1" stop-color="#101621"/></linearGradient>
<linearGradient id="side" x2=".9" y2=".35"><stop stop-color="#eef4ff"/><stop offset=".4" stop-color="#bac8d6"/><stop offset=".8" stop-color="#77899b"/><stop offset="1" stop-color="#d2dfe9"/></linearGradient>
<radialGradient id="cap" cx=".34" cy=".23" r=".79"><stop stop-color="#4d5a6c"/><stop offset=".85" stop-color="#162131"/><stop offset="1" stop-color="#070d17"/></radialGradient>
<pattern id="knurl" width="6" height="6" patternUnits="userSpaceOnUse"><circle r="1.25" cx="2" cy="2" fill="#101929" opacity=".47"/></pattern>
<linearGradient id="sunset" x2="0" y2="1"><stop stop-color="#af623e"/><stop offset="1" stop-color="#ffd893"/></linearGradient>
</defs>`,un="#ffca38",ds="#63e6fa",vr="#f6f9ff",Pt=(i,e,t,n=20,s=vr,r="middle",o="Bar,Arial,sans-serif")=>`<text x="${i}" y="${e}" fill="${s}" text-anchor="${r}" font-size="${n}" font-family="${o}" font-weight="700">${t}</text>`,cn=(i,e,t,n,s,r,o="none")=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" rx="${s}" fill="${r}" stroke="${o}" stroke-width="2"/>`,Bi=(i,e,t,n,s="none")=>`<circle cx="${i}" cy="${e}" r="${t}" fill="${n}" stroke="${s}" stroke-width="2"/>`,mt=(i,e,t="none",n=2)=>`<path d="${i}" fill="${e}" stroke="${t}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"/>`,cu=(i,e)=>i?`<g transform="translate(1200 0) scale(-1 1)">${e}</g>`:e,Ls=(i,e,t,n,s=vr)=>Bi(i,e+3,t+2,"#050b12")+Bi(i,e,t,"url(#cap)","#627185")+Pt(i,e+t*.39,n,t*1.12,s),mf=(i,e,t)=>Bi(i,e+5,t+10,"#070e19","#687684")+Bi(i,e+4,t+5,"url(#face)")+Bi(i,e,t,"url(#cap)","#768695")+Bi(i,e,t-6,"url(#knurl)","#121d29"),C1=mt("M584 146l8 7 8-12 8 12 8-7-4 19h-24zM589 169h22",un,un);function sn(i,e,t,n,s,r,o=337,a=r){let l=i?1182:18,c=i?"end":"start",u=i?un:ds,h=e===384?"M278 384H487L544 327V168":`M278 ${e}H${o}L${o+Math.min(68,Math.abs(a-e))} ${a}L${s} ${r}`;return'<g class="pin">'+cu(i,mt(h,"none","#0b1321",5)+mt(h,"none",u,2)+Bi(s,r,5.5,u,"#0e1927"))+Pt(l,e-(n.length>1?17:4),t,26,vr,c)+n.map((f,d)=>Pt(l,e+(n.length>1?9:22)+d*24,f,20,u,c)).join("")+"</g>"}function _g(){let i=mt("M434 116Q485 51 532 99Q595 137 557 223L511 276Q475 399 433 414Q367 435 362 370Q360 316 403 210Z","url(#side)","#edf4ff",3)+mt("M410 203Q446 225 485 227Q465 350 421 398Q404 417 381 395Q349 371 410 203","url(#shell)")+mt("M413 227Q447 250 475 242Q444 390 401 401Q363 396 381 325Z","url(#knurl)")+mt("M539 103Q581 101 581 155L574 193L538 208L527 165Z","#798795","#0e1827",3)+mt("M540 112Q570 111 576 141L572 184L545 193Z","url(#shell)")+mt("M482 216L522 212L502 280Q491 308 455 285Q432 261 463 236Z","#334456","#586c82",3)+mt("M484 219L515 214L496 278Q485 299 463 280Q445 260 471 239Z","url(#shell)")+mt("M391 172Q406 89 502 64Q574 46 565 138Q559 221 500 232L431 237Q382 234 391 172Z","url(#shell)","#ecf7ff",3)+mt("M397 166Q418 93 501 70Q566 53 559 128Q551 192 480 215Q389 230 397 166Z","url(#face)","#8694a4",3)+mt("M411 139Q455 68 530 73","none","#93a2b6",2)+mf(460,118,26)+Bi(421,170,12,"#131d2e","#718193")+Bi(533,113,3,"#afffff");return[0,1].map(e=>cu(e,i)+Ls(e?686:514,145,19,e?"B":"Y")+Ls(e?732:468,186,19,e?"A":"X")+(e?cn(771,166,16,8,4,"none","#dbe5f1"):mt("M415 166h12M415 170h12M415 174h12","none",vr,1.6))+Pt(e?795:405,32,e?"DIREITO":"ESQUERDO",18,e?un:ds)+sn(e,43,e?"Metralhadora":"Arma equipada",e?["Segure o gatilho"]:["Meio gatilho \xB7 Travar","At\xE9 o fim \xB7 Disparar"],575,142,534,51)+sn(e,128,e?"Anal\xF3gico direito":"Dire\xE7\xE3o",e?["\u2191 Seguir    \u2193 Especial","\u2194 Vespa   R3 Mapa"]:["\u2194 Virar","Clique \xB7 Freio de m\xE3o"],432,117,350)+sn(e,230,e?"Frear e dar r\xE9":"Menu de pausa",[e?"Bot\xE3o B":"Menu ou Y \xB7 Segure p/ guia"],498,151,339,151)+sn(e,304,e?"Acelerar":"Nitro",[e?"Bot\xE3o A":"Bot\xE3o X"],451,195,331,256)+sn(e,389,e?"Volante / alavanca":"Segurar volante",[e?"Lateral \xB7 Puxe para si":"Aperte a lateral"],487,269,316,352)).join("")}function I1(){let i=mt("M388 104Q391 52 415 39H471Q488 48 489 100Z","url(#face)","#8295a8")+mt("M362 143L377 88Q390 65 492 77L511 112Z","#667482","#a9b9cc")+mt("M600 108L502 102C441 74 379 95 359 165C338 243 303 370 350 394C403 425 443 300 479 290L600 288Z","url(#face)","#a9baca",3)+mt("M600 111L506 106Q387 55 359 177L330 309Q326 373 354 380Q383 381 433 288L469 266L600 268Z","url(#shell)")+mt("M600 112L506 107C422 80 367 104 362 184Q355 243 448 261L490 287H600Z","url(#face)")+mt("M351 245Q356 273 422 277Q366 402 344 365Q329 342 351 245","url(#knurl)")+mt("M361 189Q361 252 451 263","none",un,4),e=mt("M479 212h26v25h25v26h-25v25h-26v-25h-25v-26h25Z","url(#face)","#8b9cb0",2);return cu(0,i)+cu(1,i)+cn(581,118,38,146,6,"#233044")+C1+mf(435,172,35)+mf(708,250,35)+Bi(492,250,45,"#0b111e")+e+Ls(765,131,18,"Y",un)+Ls(723,172,18,"X",ds)+Ls(807,172,18,"B","#ff8274")+Ls(765,213,18,"A","#95f299")+Ls(544,154,12,"\u25E7")+Ls(656,154,12,"\u2630")+Pt(442,64,"LT",17)+Pt(441,94,"LB",16)+Pt(758,64,"RT",17)+Pt(759,94,"RB",16)+[0,1].map(t=>sn(t,38,t?"Acelerar":"Frear e dar r\xE9",[t?"RT \xB7 Gatilho":"LT \xB7 Gatilho"],412,56,347)+sn(t,111,t?"Metralhadora":"Arma equipada",[t?"RB \xB7 Superior":"LB \xB7 Superior"],394,88,325)+sn(t,187,t?"Y  C\xE2mera   X  Especial":"Dire\xE7\xE3o",t?["A  Nitro    B  Drift"]:["Anal\xF3gico L \xB7 L3 rep\xF5e"],t?376:399,172,310)+sn(t,278,t?"Olhar ao redor":"Direcional",t?["Anal\xF3gico R \xB7 R3 atr\xE1s"]:["\u2191 M\xFAsica    \u2193 Seguir","\u2194 Esquiva da Vespa"],t?451:456,250,351)+sn(t,384,t?"Garagem":"Abrir controles",[t?"Start \xB7 Fora do VR":"Select / View"],544,168,396,384)).join("")}function P1(){let i=[["W","Acelerar"],["S","Frear e dar r\xE9"],["A  D","Virar"],["Shift","Nitro"],["Espa\xE7o","Drift"],["R","Menu de pausa"],["T","Seguir"],["Z  X","Esquiva da Vespa"],["C","Trocar c\xE2mera"],["Q","Olhar para tr\xE1s"],["G","Gravar drone"],["Esc","Garagem"]];return mt("M591 57Q485 64 485 178V279Q488 400 595 401Q699 402 705 277V180Q705 62 591 57Z","url(#face)","#9baec1",3)+mt("M590 63Q490 67 491 175V204L588 196Z","url(#shell)")+mt("M600 63Q701 67 699 175V204L601 196Z","url(#side)")+cn(576,98,38,91,19,"#0e1723")+cn(583,109,24,60,12,"url(#face)",un)+Array.from({length:6},(t,n)=>mt("M587 "+(117+9*n)+"h16","none","#748191")).join("")+Pt(537,154,"F",30,"#152034")+Pt(651,154,"E",30,"#152034")+Pt(595,253,"V",30,un)+Pt(595,282,"Especial",21)+Pt(595,306,"Clique central",19,ds)+Pt(595,351,"\u2194",31,un)+Pt(595,374,"Arrastar \xB7 Olhar",17)+Pt(486,37,"Metralhadora",22,ds)+Pt(711,37,"Arma equipada",22,un)+mt("M486 50l45 62","none",ds)+mt("M707 50l-53 62","none",un)+i.map(([t,n],s)=>{let r=s<6?20:859,o=34+70*(s%6);return cn(r,o-23,100,48,8,"#10192b","#65798c")+cn(r+3,o-21,94,39,6,"url(#face)")+Pt(r+50,o+6,t,22,s<6?ds:un)+Pt(r+118,o+8,n,23,vr,"start")}).join("")}function L1(){let i=cn(295,72,610,300,35,"#111722","#8696ac")+cn(306,83,588,278,26,"url(#sunset)")+mt("M306 195l53-34 29 18 54-45 51 45 26-7 52 33 103-61 38 22 41-24 75 32 66-24v179q0 32-26 32H332q-26 0-26-32Z","#964c35")+mt("M306 211l588-9v132q0 27-26 27H332q-26 0-26-27Z","#b97046")+mt("M575 207L414 361H760L618 207Z","#d89a64")+mt("M565 271l10-34h49l12 34","none","#202b3a",6)+cn(555,260,90,35,6,"#1c2432")+cn(561,265,78,12,3,"#2876e6")+[552,629].map(e=>cn(e,270,20,38,3,"#151925")+cn(e+1,273,18,5,2,"#ff584b")).join("")+cn(332,101,84,30,6,"#141f30")+Pt(374,122,"DRONE",17)+cn(766,101,108,30,6,"#16283e")+Pt(820,122,"C\xC2MERA",17)+cn(788,165,86,32,6,"#123e52")+Pt(831,187,"SEGUIR",17,ds);for(let[e,t,n,s,r]of[[325,295,54,"\u25C0"],[386,295,54,"\u25B6"],[325,244,54,"\xAB"],[386,244,54,"\xBB"],[665,245,52,"ESP",un],[723,245,45,"TIRO","#c3381b"],[775,245,47,"ITEM","#06657b"],[828,245,54,"N\u2082O"],[690,298,74,"DRIFT"],[772,298,45,"R\xC9"],[823,298,59,"G\xC1S",un]])i+=cn(e,t,n,40,9,r||"#1b2330")+Pt(e+n/2,t+26,s,17,r===un?"#151e2a":vr);return i+sn(0,51,"Gravar v\xEDdeo",["Drone \xB7 Sem \xE1udio"],340,112,316)+sn(0,154,"Olhar ao redor",["Arraste na pista"],479,201,336)+sn(0,260,"Esquiva da Vespa",["\xAB   ou   \xBB"],323,263,312)+sn(0,376,"Virar",["Segure \u25C0 ou \u25B6"],334,335,306)+sn(1,51,"Trocar c\xE2mera",["Cabine ou externa"],329,114,297)+sn(1,163,"Perseguir",["Toque em Seguir"],326,179,299)+sn(1,257,"Combate e nitro",["Especial \xB7 Tiro","Arma equipada \xB7 Nitro"],320,265,298)+sn(1,376,"Pilotagem",["Drift \xB7 R\xE9 \xB7 G\xE1s"],323,338,298)}var lu=["Quest 3","GameSir","Teclado e mouse","Celular","Como jogar"],D1=["Menu ou Y pausa. Segure Y para o guia. Para repor o carro, abra o menu de pausa.","\u2190 \u2192 carro\u3000 \xB7\u3000 Anal\xF3gico D gira\u3000 \xB7\u3000 X modo\u3000 \xB7\u3000 Y arma\u3000 \xB7\u3000 A pilotar","Garagem \xB7 \u2190 \u2192 carro \xB7 Arraste para girar \xB7 T modo \xB7 E arma \xB7 Enter pilotar \xB7 H guia \xB7 M m\xFAsica.","Os bot\xF5es de toque aparecem em paisagem quando n\xE3o h\xE1 controle conectado.","Ao vencer ou perder, pressione A ou Enter para a revanche."],U1=[["Coroa","Passe pelo feixe dourado. Some 90 segundos de posse para vencer. Se o l\xEDder explodir, a coroa cai."],["Seguir","Com a dire\xE7\xE3o neutra, acelere at\xE9 9 km/h e mire no rival entre 6 e 135 m. Esterce para retomar o controle."],["Mira","O losango antecipa o disparo. Verde indica alinhamento. Voc\xEA controla os tiros e o acelerador."],["Arsenal","Escolha a arma na garagem. Caixas azuis trocam a carga. Cada carro tem um especial ofensivo com recarga pr\xF3pria."],["Domo","Volte ao centro quando a malha ficar laranja. O domo rebate o carro sem tirar vida, escudo ou coroa."],["Nitro e drone","Solte o nitro para recarregar. No modo tela, use Drone ou G para gravar sem \xE1udio. Salve o v\xEDdeo antes de sair."]];function vg(i,e){let t=0,n=i.querySelector("nav"),s=i.querySelector("article"),r=i.querySelector("aside"),o=[_g,I1,P1,L1];function a(l){t=(l+lu.length)%lu.length,Array.from(n.children).forEach((c,u)=>c.setAttribute("aria-pressed",u===t)),s.innerHTML=t===4?'<div class="rules">'+U1.map(([c,u],h)=>`<div><strong>0${h+1}\u3000${c}</strong><p>${u}</p></div>`).join("")+"</div>":`<svg role="img" aria-label="Comandos de ${lu[t]}" viewBox="0 0 1200 440" xmlns="http://www.w3.org/2000/svg">${yg}${o[t]()}</svg>`,r.textContent=D1[t],s.scrollTop=0}return lu.forEach((l,c)=>{let u=document.createElement("button");u.textContent=l,u.onclick=()=>a(c),n.append(u)}),i.querySelector("#close").onclick=e,{open(l){i.hidden=!1,a(l),i.querySelector("#close").focus({preventScroll:!0})},move:l=>a(t+l)}}function Mg(){return`<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1280" viewBox="0 0 1200 640">
 ${yg}${cn(2,2,1196,636,35,"#0c1626","#618099")}
 ${Pt(38,59,"CONTROLES",37,vr,"start")}${Pt(1162,57,"QUEST 3    /    PAUSA",25,un,"end")}
 ${mt("M38 85H1162M38 550H1162","none","#42546a")}
 <g transform="translate(0 93)">${_g()}</g>
 ${Pt(38,602,"Teste os bot\xF5es",26,ds,"start")}${Pt(1162,602,"Y   \u2022   Voltar \xE0 pista",27,un,"end")}
 </svg>`}function bg(i,e,t){let n=new st,s=[];n.name="Guia Quest",n.visible=!1,e.add(n),n.position.set(0,0,-1.64);let r=null,o=!1,a=!1,l=!1;function c(F,A,z){let P=new Ie(F,new Ge({...A,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return P.renderOrder=1e4+z,P.frustumCulled=!1,n.add(P),P}function u(){if(n.children.length)return;c(new Pn(5,16,12),{color:198419,side:Zt,opacity:.69},0);let F="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(Mg()),A=new rs().load(F,()=>{a=!0});A.colorSpace=je,A.anisotropy=4,h=c(new ot(1.88,1.0026667),{map:A},1);for(let z=0;z<2;z++)for(let[P,ee,se,le,we]of[[0,570,156,15,1.95],[1,482,254,24,1.45],[3,460,118,35,1],[4,468,186,22,1],[5,514,145,22,1]]){let N=c(new tr(le*.001566667,.004,8,40),{color:z?16763698:4258559},2);N.position.set((z?600-ee:ee-600)*.001566667,(227-se)*.001566667,.004),N.scale.y=we,s.push({ring:N,s:z,i:P})}}let h,f,d,g,x=0,m="",p={},v=!1,M=new Sn,_=new D,S=new St,w=["Continuar","Controles","Repor carro","Voltar \xE0 garagem","Sair do VR","Minimapa"],E=new D(0,1,0),L=new st;i.add(L);function y(F,A,z){let P=new Ie(F,new Ge({color:A,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return P.renderOrder=1e4+z,P.visible=!1,L.add(P),P}let b=["left","right"].map((F,A)=>{let z=A?16763973:4779775,P=y(new In(.0016,.0016,1,8),z,4),ee=y(new Pn(.009,12,8),z,5);return P.name="Raio "+F,ee.name="Cursor "+F,{line:P,dot:ee,side:F,color:z}});function I(){L.visible=!1}function C(F,A,z,P){L.visible=!0,i.updateWorldMatrix(!0,!0);let ee=-1,se=-1;for(let{side:le,color:we,line:N,dot:ce}of b){N.visible=ce.visible=!1;let fe=Array.from(F.session.inputSources).find(Se=>Se.handedness===le&&Se.targetRaySpace&&Se.gamepad),re=fe&&F.getPose(fe.targetRaySpace,A)?.transform;if(!re)continue;_.set(0,0,-1).applyQuaternion(S.copy(re.orientation)),M.ray.set(re.position,_).applyMatrix4(i.matrixWorld);let ae=M.intersectObject(m==="result"?O:m==="pause"?f:h,!1)[0],_e=ae?ae.distance:1.35;if(N.visible=!0,N.scale.y=_e,N.position.copy(re.position).addScaledVector(_,_e/2),N.quaternion.setFromUnitVectors(E,_),!ae)continue;if(ce.visible=!0,ce.position.copy(re.position).addScaledVector(_,_e-.004),ce.material.color.setHex(we),m==="result"){let Se=ae.uv.x*1280-46,Je=(1-ae.uv.y)*704;if(Je<570||Je>670||Se<0||Se>1188||Se%608>580)continue;ee=Math.floor(Se/608)}else{if(m!=="pause"||ae.uv.x<.064||ae.uv.x>.936)continue;let Se=(1-ae.uv.y)*1100-210;if(Se<0||Se>=w.length*124||Se%124>110)continue;ee=Math.floor(Se/124)}ce.material.color.setHex(16777215);let de=le==="left"?"l":"r";z[de]&&!P[de]&&se<0&&(se=ee)}return{hover:ee,chosen:se}}let O,B,V,H=["REPETIR","GARAGEM"];function $(F){if(!O){let z=document.createElement("canvas");z.width=1280,z.height=704,V=z.getContext("2d"),B=new pt(z),B.colorSpace=je,O=c(new ot(1.48,.814),{map:B},3),O.name="Posse final",O.position.y=.228}let A=V;A.fillStyle="#091523",A.fillRect(0,0,1280,704),A.fillStyle="#ffca32",A.fillRect(0,0,1280,9),A.font="76px Race",A.fillText(F[0].me?"VIT\xD3RIA":"DERROTA",46,93),A.fillStyle="#cbdff2",A.font="bold 33px Bar",A.textAlign="right",A.fillText("COROA    /    TEMPO DE POSSE",1230,81),F.forEach(({me:z,name:P,slot:ee,seconds:se},le)=>{let we=115+le*74;A.fillStyle=z?"#17475b":"#172c42",A.fillRect(46,we,1188,66),A.fillStyle=le?"#acc4d7":"#ffcc39",A.fillRect(46,we,8,66),A.textAlign="left",A.font="bold 44px Bar",A.fillText(le+1+"\xBA    "+(z?"VOC\xCA":"CPU "+ee)+"   /   "+P.toUpperCase(),82,we+48,530),A.fillStyle="#091523",A.fillRect(620,we+26,370,14),A.fillStyle=le?"#81deff":"#ffcc39",A.fillRect(620,we+26,370*se/90,14),A.textAlign="right",A.fillText(se.toFixed(2).replace(".",",")+" s",1198,we+48)}),A.textAlign="center",A.font="bold 48px Bar",H.forEach((z,P)=>{A.fillStyle=P===x?"#ffca32":"#294663",A.fillRect(46+P*608,570,580,100),A.fillStyle=P===x?"#081421":"white",A.fillText(z,336+P*608,635)}),A.textAlign="left",B.needsUpdate=!0}function X(F){u(),I(),m="result",x=0,v=!0,n.visible=!0;for(let A of n.children)A.visible=!1;$(F),O.visible=!0}function k(F,A,z,P,ee,se){let{hover:le,chosen:we}=C(F,A,{l:z?.buttons[0]?.value>.5,r:P?.buttons[0]?.value>.5},p),N=!!(P?.buttons[4]?.pressed||se?.buttons[0]?.pressed),ce=!!(P?.buttons[5]?.pressed||se?.buttons[1]?.pressed),fe=z?.axes[2]||P?.axes[2]||se?.axes[0]||0,re={a:N,b:ce,axis:fe,l:z?.buttons[0]?.value>.5,r:P?.buttons[0]?.value>.5,hover:le},ae=p;if(p=re,v)return v=!!(N||ce||re.l||re.r),-1;let _e=x;return le>=0&&le!==ae.hover&&(_e=le),Math.abs(fe)>.62&&Math.abs(ae.axis||0)<.62&&(_e=fe>0?1:0),_e!==x&&(x=_e,$(ee)),we>=0?we:ce&&!ae.b?1:N&&!ae.a?x:-1}function G(F){if(!f){let z=document.createElement("canvas");z.width=1e3,z.height=1100,g=z.getContext("2d"),d=new pt(z),d.colorSpace=je,f=c(new ot(1.05,1.155),{map:d},3)}let A=g;A.fillStyle="#091626",A.fillRect(0,0,1e3,1100),A.fillStyle="#ffc538",A.fillRect(0,0,12,1100),A.font="bold 34px Bar",A.fillText("CROWN CRASH     /     QUEST 3",64,72),A.fillStyle="white",A.font="88px Race",A.fillText(F?"FIM DE PARTIDA":"PAUSA",64,170),w[5]=t.enabled?"Ocultar minimapa  \xB7  R3":"Mostrar minimapa  \xB7  R3",w.forEach((z,P)=>{A.fillStyle=P===x?"#ffc538":"#182e47",A.fillRect(64,210+P*124,872,110),A.fillStyle=P===x?"#081524":"white",A.font="bold 45px Bar",A.fillText((P===x?"\u203A   ":"")+(F&&P===0?"Ver resultado":z),99,281+P*124)}),A.fillStyle="#93e0ff",A.font="bold 31px Bar",A.fillText("Anal\xF3gico + A    /    Aponte e use o gatilho",64,1e3),A.fillText("Menu ou Y para fechar",64,1051),d.needsUpdate=!0}function K(F,A,z,P){I(),n.children[0].visible=!0,O&&(O.visible=!1),m=F,n.visible=!0,v=!0,x=0,m==="pause"&&G(P),h.visible=m==="guide";for(let ee of s)ee.ring.visible=!1;f&&(f.visible=m==="pause"),n.updateWorldMatrix(!0,!0)}function oe(){I(),r=null,o=l=n.visible=v=!1,m="",p={}}function ie(){I(),m="",n.visible=!1,l=!0}function ne(F,A,z,P,ee,se){let le=!!z?.buttons[5]?.pressed,we=!!z?.buttons[7]?.pressed,N=!!P?.buttons[4]?.pressed,ce=!!P?.buttons[5]?.pressed,fe=z?.axes[3]||P?.axes[3]||0,re={down:le,menu:we,a:N,b:ce,stick:fe,l:(z?.buttons[0]?.value||0)>.5,r:(P?.buttons[0]?.value||0)>.5},ae=p;p=re;let _e=N||ce||we||le||[z,P].some(it=>it&&(it.buttons[0]?.value>.12||it.buttons[3]?.pressed||it.buttons[4]?.pressed||Math.hypot(it.axes[2],it.axes[3])>.3));if(l)return l=!!_e,!0;if(!le&&o&&(o=!1,r=null),ee||we&&!ae.menu||n.visible&&le&&!ae.down)return r=null,o=le,n.visible?ie():K(ee&&a?"guide":"pause",F,A,se.winner),!0;if(!n.visible)return le&&!o?(r??=performance.now(),performance.now()-r>=600&&(o=!0,K(a?"guide":"pause",F,A,se.winner))):!le&&r!==null&&(r=null,z&&K("pause",F,A,se.winner)),n.visible;let{hover:de,chosen:Se}=C(F,A,re,ae);if(m==="guide"){for(let{ring:it,s:U,i:T}of s){let q=U?P:z;it.visible=!!q&&(q.buttons[T]?.value>.12||T===3&&Math.hypot(q.axes[2],q.axes[3])>.35)}return!0}if(v)return v=!!_e,!0;if(ce&&!ae.b)return ie(),!0;re.hover=de;let Je=x;return de>=0&&de!==ae.hover&&(Je=de),Math.abs(fe)>.65&&Math.abs(ae.stick||0)<.65&&(Je=(x+Math.sign(fe)+w.length)%w.length),x!==Je&&(x=Je,G(se.winner)),N&&!ae.a&&(Se=x),Se<0||(Se===1?a&&K("guide",F,A,se.winner):(ie(),Se===2&&!se.winner&&se.recover(),Se===3&&(oe(),se.garage()),Se===4&&se.exit(),Se===5&&t.toggle())),!0}return{prepare:u,reset:oe,step:ne,finish:X,resultInput:k,get visible(){return n.visible},get page(){return m},get selected(){return x}}}var Oa=90;function Sg(i){let e=new D,t=new D;return{spot:e,holder:null,winner:null,enabled:!1,reset(s,r,o,a=[s,r]){this.enabled=o,this.winner=this.holder=null,this.players=a;for(let l of a)l.possession=0;this.home()},home(){e.set(0,i(0,16)+1,16),t.copy(e)},drop(s,r=!1){this.holder===s&&(this.holder=null,r||Math.hypot(s.p.x,s.p.z)>200?this.home():e.copy(t),e.y=i(e.x,e.z)+1)},step(s){if(!this.enabled||this.winner)return;if(!this.holder){let o=16;for(let a of this.players){let l=a.p.distanceToSquared(e);a.group.visible&&a.dead<=0&&l<o&&(o=l,this.holder=a,t.copy(e))}}let r=this.holder;r&&(e.copy(r.p),r.ground>=2&&r.p.y-i(r.p.x,r.p.z)<2.6&&t.copy(r.p),r.possession+=s,r.possession>=Oa-1e-6&&(r.possession=Oa,this.winner=r))},bearing(s){let r=this.holder===s?s.enemy.p:e;if(this.holder===s&&!s.enemy.group.visible)return"PROTEJA";let o=r.x-s.p.x,a=r.z-s.p.z,l=Math.atan2(s.dir.x*a-s.dir.z*o,s.dir.x*o+s.dir.z*a);return["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(8+Math.round(l*4/Math.PI))%8]+" "+Math.round(Math.hypot(o,a))+" m"}}}function Tg(i){let e=new st,t=[],n=[];for(let l=0;l<16;l++){let c=l*Math.PI/8,u=l%2?.37:1;t.push(.83*Math.sin(c),0,.83*Math.cos(c),Math.sin(c),u,Math.cos(c));let h=l*2,f=(h+2)%32;n.push(h,f,h+1,h+1,f,f+1)}let s=new _t;s.setAttribute("position",new rt(t,3)),s.setIndex(n),s.computeVertexNormals();let r=new qt({color:16759312,emissive:16755712,emissiveIntensity:1.16,metalness:.61,roughness:.24,side:Yt});e.add(new Ie(s,r));let o=new Ie(new tr(.83,.11,6,32),r);o.rotation.x=Math.PI/2,e.add(o);let a=new Ie(new In(.12,1,14,10),new Ge({color:16761392,transparent:!0,opacity:.22,depthWrite:!1,blending:Tn}));return a.position.y=5,e.add(a),i.add(e),(l,c,u,h)=>{e.visible=u&&l.enabled&&!h,e.visible&&(a.visible=!l.holder,e.position.copy(l.spot),e.position.y+=(l.holder?2.65:1.05)+Math.sin(c*3)*.18,e.scale.setScalar(l.holder?.83:1.35),e.rotation.y=c*1.8)}}function wg(i,e=!1){let t=document.createElement("canvas");t.width=1024,t.height=160;let n=t.getContext("2d"),s=new pt(t);s.colorSpace=je;let r=new Ie(new ot(e?.39:.278,e?.061:.06),new Ge({map:s,toneMapped:!1,depthTest:!e,depthWrite:!1,transparent:!0}));r.name=e?"Resultado VR":"Placar VR",e?(r.position.set(0,-.108,-.69),r.renderOrder=999):(r.position.set(-.344,-.116,-.695),r.rotation.y=.32),r.visible=!1,i.add(r);let o="";return(a,l,c)=>{r.visible=a,!(!a||o===l+c)&&(o=l+c,n.fillStyle="#091420",n.fillRect(0,0,1024,160),n.textAlign="center",n.font="bold 58px sans-serif",n.fillStyle="#ffcc32",n.fillText(l,512,66,992),n.font="bold 50px sans-serif",n.fillStyle="#baf5ff",n.fillText(c,512,135,992),s.needsUpdate=!0)}}var Fa=He.clamp;function uu(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function N1(){let e=uu(822),t=new Float32Array(256*256),n=new Uint8Array(256*256*4);for(let o=4;o<=128;o*=2){let a=Float32Array.from({length:o*o},()=>e()-.5);for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=c*o/256,h=l*o/256,f=Math.floor(u),d=Math.floor(h),g=u-f,x=h-d,m=g*g*(3-2*g),p=x*x*(3-2*x),v=(f+1)%o,M=(d+1)%o;t[l*256+c]+=((1-p)*((1-m)*a[d*o+f]+m*a[d*o+v])+p*((1-m)*a[M*o+f]+m*a[M*o+v]))*(4/o)**.62}}let s=(o,a)=>t[(o&255)+256*(a&255)];for(let o=0;o<256*256;o++){let a=o%256,l=o>>8;n[o*4]=Fa(128+820*(s(a+1,l)-s(a-1,l)),0,255),n[o*4+1]=Fa(128+820*(s(a,l+1)-s(a,l-1)),0,255),n[o*4+2]=Fa(128+t[o]*178,0,255),n[o*4+3]=Fa(128+550*(s(a,l)-s(a+4,l+3)),0,255)}let r=new Zn(n,256,256);return r.wrapS=r.wrapT=pn,r.generateMipmaps=!0,r.magFilter=vt,r.minFilter=Eh,r.needsUpdate=!0,r}function Ag(i,e,t){let n=e.geometry.attributes.position,s=129,r=new Uint8Array(s*s);for(let g=0;g<n.count;g++){let x=Math.round(n.getX(g)/4)+64,m=Math.round(n.getZ(g)/4)+64;r[m*s+x]=Fa(-n.getY(g)*700,0,255)}let o=new Zn(r,s,s,xo);o.magFilter=o.minFilter=vt,o.needsUpdate=!0;let a=document.createElement("canvas");a.width=a.height=256;let l=a.getContext("2d"),c=new pt(a);c.flipY=!1,c.generateMipmaps=!1,c.minFilter=vt,l.fillStyle="black",l.fillRect(0,0,256,256);let u={time:{value:0},bed:{value:o},detail:{value:N1()},tracks:{value:c}};i.material=new Wt({uniforms:u,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 worldPos;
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
 }`}),i.renderOrder=-1;let h=0,f=0,d=new D;return(g,x)=>{if(u.time.value=g,g-h<1/32)return;let m=g-h;h=g,f>0&&(l.fillStyle="rgba(0,0,0,"+(1-Math.exp(-m*2.25))+")",l.fillRect(0,0,256,256),f-=m,c.needsUpdate=!0,f<=0&&(l.fillStyle="black",l.fillRect(0,0,256,256)));for(let p of t){if(!x||!p.group.visible||!p.wet||!p.ground||p.vel.length()<.7)continue;let v=Math.min(1,p.vel.length()/17);for(let M=0;M<4;M++){if(!p.vc.GetWheel(M).HasContact())continue;p.wheels[M].getWorldPosition(d);let _=(d.x-4)*256/46,S=(d.z+19)*256/46;l.save(),l.translate(_,S),l.rotate(-Math.atan2(p.vel.x,p.vel.z)),l.fillStyle="rgba(255,255,255,"+(.27+.68*v)+")",l.beginPath(),l.ellipse(0,-2,p.k?3:2,3+v*6,(M%2?-1:1)*.41,0,Math.PI*2),l.fill(),l.restore()}f=2,c.needsUpdate=!0}}}function Eg(i,e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));for(let[s,[r,o]]of Object.entries(n)){let[a,l]=s.split("/"),c=i[a].getObjectByName(l),u=4+t;u+=r,(c.isMesh?[c]:c.children).forEach(({geometry:f,material:d},g)=>{let x=o[g];if(f.attributes.position.count!==x)throw Error("Bake incompat\xEDvel \u2022 "+s);let m=new Uint8Array(3*x),p=new Uint8Array(e,u,x);for(let v=0;v<x;v++)m.fill(p[v],3*v,3*v+3);u+=x,f.setAttribute("color",new yt(m,3,!0)),d.vertexColors=!0})}}function Rg(){let e=uu(691),t=new Uint8Array(256*256*4),n=new Float32Array(256*256);for(let a of[4,8,16,32,64,128,256]){let l=Float32Array.from({length:a*a},()=>e()-.5);for(let c=0;c<256;c++)for(let u=0;u<256;u++){let h=u*a/256,f=c*a/256,d=Math.floor(h),g=Math.floor(f),x=(d+1)%a,m=(g+1)%a,p=h-d,v=f-g;p*=p*(3-2*p),v*=v*(3-2*v),n[c*256+u]+=((1-v)*(l[g*a+d]*(1-p)+l[g*a+x]*p)+v*(l[m*a+d]*(1-p)+l[m*a+x]*p))*(4/a)**.46}}let s=(a,l)=>n[(l&255)*256+(a&255)],r=a=>He.clamp(a,0,255);for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=4*(a*256+l);t[c]=r(128+(s(l+1,a)-s(l-1,a))*596),t[c+1]=r(128+(s(l,a+1)-s(l,a-1))*596),t[c+2]=r(128+s(l,a)*150),t[c+3]=r(127+170*(e()-.5))}let o=new Zn(t,256,256);return o.wrapS=o.wrapT=pn,o.generateMipmaps=!0,o.minFilter=wn,o.magFilter=vt,o.needsUpdate=!0,o}function Cg(i,e){let t=i.material,n=i.geometry,s=t.name.startsWith("Strata"),r=["Tread","Rubber"].includes(t.name),o=["Cobalt","Inferno","Ochre","Volta","Laguna","Copper","Sulfur","Pearl"].includes(t.name);if(s||r||o){if(!n.userData.projected){let a=n.attributes.position,l=n.attributes.normal,c=new Float32Array(a.count*2),u=s?.092:r?3.4:1.3;for(let h=0;h<a.count;h++){let f=Math.abs(l.getX(h)),d=Math.abs(l.getY(h)),g=Math.abs(l.getZ(h));c[h*2]=(f>d&&f>g?a.getZ(h):a.getX(h))*u,c[h*2+1]=(d>f&&d>g?a.getZ(h):a.getY(h))*u}n.setAttribute("uv1",new yt(c,2)),n.userData.projected=!0}t.normalMap=e,t.normalScale.setScalar(s?.48:r?.32:.028),t.roughnessMap=e,t.roughness=s?.92:r?.9:t.name==="Sulfur"?.35:.32,t.onBeforeCompile=a=>{gf(a),a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`
   vec4 patchTex=texture2D(roughnessMap,vRoughnessMapUv);
   float roughnessFactor=roughness*(.55+.51*patchTex.b+.15*patchTex.a);
   diffuseColor.rgb*=.99+${s?".48":r?".21":".052"}*(patchTex.b-.5);
  `)},t.customProgramCacheKey=()=>s?"rock12":r?"tyre12":"coat12"}}function Ig(i,e,t,n){let s=new Jt(new ot(1,1).rotateX(-Math.PI/2),new Ge({map:t,transparent:!0,depthWrite:!1,color:1969684,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-2}),e.length*4);s.frustumCulled=!1,s.instanceMatrix.setUsage(us),i.add(s);let r=new D,o=new ke;return()=>{s.count=0;for(let a of e)if(a.group.visible&&a.ground){let l=a.k===1?1.32:.84;for(let c=0;c<4;c++){if(!a.vc.GetWheel(c).HasContact())continue;r.copy(a.wheels[c].position).applyQuaternion(a.group.quaternion).add(a.p);let{x:u,z:h}=r,f=n(u,h);r.y-f>1.05||(o.makeScale(l,1,l),o.elements[1]=l*(n(u+.5,h)-n(u-.5,h)),o.elements[9]=l*(n(u,h+.5)-n(u,h-.5)),s.setMatrixAt(s.count++,o.setPosition(u,f+.018,h)))}}s.instanceMatrix.needsUpdate=!0}}function Pg(i,e,t){let n=uu(831),s=new ht,r=[];for(let d=0;d<8;d++){let g=n()*6.28,x=.22*Math.sin(g),m=.22*Math.cos(g),p=.32+n()*.51;r.push(x-.037,0,m,x+.037,0,m+.041,x*2.1,p,m*2.1)}let o=new _t;o.setAttribute("position",new rt(r,3)),o.computeVertexNormals();let a=new Jt(o,new $n({color:11963209,side:Yt}),1500),l=new Jt(new xa(1,0),new $n({color:10706491}),800);a.count=l.count=0;let c=new Fe;for(let[d,,g,x,m,p,v=0]of e)if(!(m<15||x<6||p<6))for(let M=0;M<76;M++){let _=n()*6.28,S=1.03+n()**2*.48,w=Math.cos(_)*x*S*.6,E=Math.sin(_)*p*S*.6,L=d+w*Math.cos(v)+E*Math.sin(v),y=g-w*Math.sin(v)+E*Math.cos(v),b=M%3?a:l,I=.32+n()*.85;s.position.set(L,t(L,y)-.063,y),s.rotation.set(0,n()*6.28,0),b===a?s.scale.setScalar(I):s.scale.set(I*.63,I*.33,I*.42),s.updateMatrix(),b.setColorAt(b.count,c.setScalar(.44+n()*.78)),b.setMatrixAt(b.count++,s.matrix)}let u=[a,l].map(d=>(d.receiveShadow=!0,i.add(d),{b:d,n:d.count,mat:d.instanceMatrix.array.slice(),rgb:d.instanceColor.array.slice()})),h=new D(1/0,0,0),f;return(d,g)=>{if(!(g===f&&(!g||d.distanceToSquared(h)<64))){f=g,h.copy(d);for(let{b:x,n:m,mat:p,rgb:v}of u){let M=0;for(let _=0;_<m;_++){let S=16*_,w=p[S+12]-d.x,E=p[S+14]-d.z;if(!(g&&w*w+E*E>11025)){for(let L=0;L<16;L++)x.instanceMatrix.array[M*16+L]=p[S+L];for(let L=0;L<3;L++)x.instanceColor.array[M*3+L]=v[_*3+L];M++}}x.count=M,x.visible=M>0,x.instanceColor.needsUpdate=x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere()}}}}function Lg(i,e,t){let n=[[.46,.12,1.982,.46,.38,-1.994],[1.018,.346,2.491,1.161,.66,-2.61],[.731,.31,2.51,.801,.21,-2.522],[.616,.239,2.353,.814,.227,-2.486],[.989,.047,2.32,.66,.43,-2.253],[.737,-.035,2.66,.83,.017,-2.625],[.74,.145,2.29,.74,.155,-2.261]],s=new or,r=new ot;s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv);let o=()=>new Kn(new Float32Array(128),4).setUsage(us),a=o(),l=o();s.setAttribute("spot",a),s.setAttribute("rgba",l);let c=new Ie(s,new Wt({uniforms:{halo:{value:t}},transparent:!0,blending:Tn,depthWrite:!1,vertexShader:`attribute vec4 spot,rgba;varying vec4 ink;varying vec2 st;
  void main(){vec4 v=viewMatrix*vec4(spot.xyz,1.);v.xy+=position.xy*spot.w;ink=rgba;st=uv;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform sampler2D halo;varying vec4 ink;varying vec2 st;
  void main(){float s=texture2D(halo,st).a;gl_FragColor=vec4(ink.rgb,ink.a*s*s);}`}));c.frustumCulled=!1,i.add(c);let u=new D,h=[],f=[];for(let x of e)x.group.traverse(m=>{m.material?.name==="Tail"&&(h[x.slot??x.k]=m.material),m.material?.name==="Ion"&&(f[x.slot??x.k]=m.material)});let d;function g(x,m,p,v,M,_,S,w,E){u.set(m,p,v).applyQuaternion(x.group.quaternion).add(x.p),a.setXYZW(d,u.x,u.y,u.z,M),l.setXYZW(d++,_,S,w,E)}return x=>{d=0;for(let m of e)if(m.group.visible){let[p,v,M,_,S,w]=n[m.k],E=m.dodgeTicks>0||m.nitro;h[m.slot??m.k]&&(h[m.slot??m.k].emissiveIntensity=m.brakeLight?5:1.15),f[m.slot??m.k]&&(f[m.slot??m.k].emissiveIntensity=E?3.8:1.12);for(let L of[-1,1])g(m,p*L,v,M,.76,.74,.89,1,.37),g(m,_*L,S,w,m.brakeLight?.97:.57,1,.11,.025,m.brakeLight?.88:.42),m.k===5&&!m.group.getObjectByName("Cabine")?.visible&&g(m,.479*L,1.123,-.157,.89,L<0?1:.07,.14,L<0?.07:1,.22+.54*Math.sin(x*4+L*.785)**2),m.k===1&&g(m,.938*L,1.814,.519,.78,1,.41,.04,.14+.71*Math.pow(.5+.5*L*Math.sin(x*6),4)),m.k===4&&g(m,.658*L,.08,-2.384,E?1.19:.82,.03,.79,1,E?.76:.32)}s.instanceCount=d,a.needsUpdate=l.needsUpdate=!0}}function gf(i){i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",$e.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z=1.;mapN.xy *= normalScale;"))}function Dg(i,e){return i.k!==2||i.dead>0?!1:(i.coolRepair=Math.max(0,(i.coolRepair||0)-e),i.coolRepair||i.hp>=(i.maxHP||100)||i.ground<3||i.vel.lengthSq()>6.25?(i.repair=0,!1):(i.repair=(i.repair||0)+e,i.repair+1e-6<3?!1:(i.hp=Math.min(i.maxHP||100,i.hp+22),i.coolRepair=26,i.repair=0,!0)))}var Ba=new D;function Jn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ba.copy(e),Ba[n]=0,Ba.normalize();let c=.5*o/(o+a),u=1-Ba.angleTo(i)/l;return Math.sign(Ba[t])===1?u*c:a/(o+a)+c+c*(1-u)}var hu=class i extends xn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,u=new D(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new D,m=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=Jn(x,c,"z","y",r,n),d[v+1]=1-Jn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-Jn(x,c,"z","y",r,n),d[v+1]=1-Jn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-Jn(x,c,"x","z",r,e),d[v+1]=Jn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-Jn(x,c,"x","z",r,e),d[v+1]=1-Jn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-Jn(x,c,"x","y",r,e),d[v+1]=1-Jn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=Jn(x,c,"x","y",r,e),d[v+1]=1-Jn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Ng(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new _t,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Ug(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=Ug(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Ug(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new yt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function xf(i,e){if(e===Nh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===yo||e===Ca){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===yo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Og(){let i=new st,e=new Map;i.name="Unidade 13 \u2022 R\xE1dio";let t=Ps("hide"),n=new qt({color:2697522,map:t.map,normalMap:t.normalMap,roughness:.86}),s=new qt({color:1581098,metalness:.41,roughness:.43}),r=new qt({color:9728839,metalness:.62,roughness:.32});function o(h,f,d,g,x,m,p,v=0,M=.005){let _=new hu(x,m,p,1,M);_.rotateX(v),_.translate(f,d,g),e.has(h)||e.set(h,[]),e.get(h).push(_)}o(s,0,.17,.27,1.55,.033,1.2);for(let h=-3;h<=3;h++)o(n,h*.212,.154,.28,.211,.028,1.172,0,.012);o(n,0,.154,-.315,1.54,.035,.046,0,.009),o(s,0,.141,-.256,.302,.075,.135,.36,.012),o(r,0,.104,-.245,.297,.004,.106,.36);for(let h of[-1,1])o(n,.395*h,.143,-.237,.454,.031,.158,-.11,.011),o(r,.395*h,.124,-.183,.405,.005,.009,-.11);for(let[h,f]of e)i.add(new Ie(Ng(f),h));let a=document.createElement("canvas");a.width=1024,a.height=192;let l=a.getContext("2d");l.fillStyle="#10151c",l.fillRect(0,0,1024,192),l.fillStyle="#060c13",l.fillRect(175,21,666,150),l.fillStyle="#ffcf72",l.font="72px Race",l.fillText("UNIT 13",201,123),l.fillStyle="#d7e6ec",l.font="bold 42px Bar",l.fillText("CH 07",610,119);for(let h=0;h<6;h++)l.fillStyle="#82ecff",l.fillRect(727+h*13,118-h*9,8,10+h*9);for(let h of[85,939])for(let f=0;f<6;f++)l.fillStyle="#435160",l.fillRect(h-48,38+f*22,96,11),l.fillStyle="#06090f",l.fillRect(h-48,41+f*22,96,9);let c=new pt(a);c.colorSpace=je,c.anisotropy=4;let u=new Ie(new ot(.276,.052),new Ge({map:c,toneMapped:!1}));return u.position.set(0,.117,-.192),u.rotation.x=.36,i.add(u),i}var ki=(...i)=>new D(...i),du=()=>new St,zg=ki(1,0,0),AA=ki(0,1,0),O1=ki(0,0,1),Ds=Math.PI,yf=ki(0,-.379,-.458),fu=du().setFromAxisAngle(zg,-.29),F1=fu.clone().invert(),Fg=ki(.416,-.42,-.31),_f=ki(.416,-.285,-.279),vf=.181,ka=1.36,za=He.clamp,Bg=i=>Math.atan2(Math.sin(i),Math.cos(i));function B1(){let i=[-1,1].map(t=>({sign:t,held:!1,near:!1,pos:ki(),q:du(),tracked:!1,anchor:0,releaseTime:0,missing:0,lever:!1})),e={hands:i,angle:0,manual:!1,reset(){e.manual=!1,e.angle=e.pull=0,e.brake=!1;for(let t of i)t.held=t.near=t.tracked=!1,t.grip=t.releaseTime=t.missing=0,t.lever=t.released=!1,t.was=void 0},step(t,n,s,r){let o=0,a=0,l=!1;s=Math.min(s,.05),e.pull=e.pull||0,r&&(e.manual=!1);for(let u of i){let h=t?.[u.sign<0?0:1];if(!h||r){if(u.missing+=s,!r&&u.tracked&&u.missing<.35)continue;u.held=u.lever=u.tracked=u.near=!1,u.grip=u.releaseTime=u.trigger=0,u.touch=!1;continue}let f=u.missing>0;u.missing=0,u.tracked=!0,u.pos.copy(h.pos),u.q.copy(h.q),u.grip=h.grip,u.trigger=h.trigger,u.touch=h.touch,u.releaseTime=u.grip<.28?u.releaseTime+s:0,u.grip<.28&&(u.lever=u.released=!1,u.releaseTime>=.055&&(u.held=!1));let d=u.sign===1&&u.pos.distanceTo(_f)<.105;if(d&&!u.released&&!u.held&&!u.lever&&u.grip>.58&&(u.lever=!0,u.startZ=u.pos.z,e.manual=!0,h.pulse?.()),u.lever&&u.pos.distanceTo(_f)>.28&&(u.lever=!1,u.released=!0),u.lever){u.near=!0;continue}let g=u.pos.clone().sub(yf).applyQuaternion(F1),x=Math.atan2(g.y,g.x),m=Math.hypot(g.x,g.y),p=Math.hypot(m-vf,g.z);if(u.near=d||p<(u.near?.13:.115)&&m>.085,u.held&&p>.3&&(u.held=!1),!u.released&&!d&&!u.held&&u.near&&u.grip>.58){let v=i[u.sign<0?1:0];(!v.held||Math.abs(Bg(x-v.anchor-e.angle))>.61)&&(u.held=!0,u.rebase=!1,u.anchor=u.reference=x-e.angle,e.manual=!0,h.pulse?.())}if(u.held){if(m<.055||u.releaseTime){u.rebase=!0;continue}let v=Bg(x-u.reference-e.angle);f||u.rebase?(u.reference=x-e.angle,u.rebase=!1,l=!0):o+=za(v,-.5,.5),a++}}let c=i[1];if(e.pull=He.damp(e.pull,c.lever?za((c.pos.z-c.startZ-.01)/.09,0,1):0,28,s),e.brake=c.lever&&e.pull>(e.brake?.25:.48),a){let u=l?0:o/a,h=Math.sign(u)*Math.max(0,Math.abs(u)-.024),f=1-Math.exp(-s*(18+Math.min(32,Math.abs(h)*190)));e.angle=za(e.angle+za(h*f,-8*s,8*s),-ka,ka)}else{if(i.some(u=>u.held))return-e.angle/ka;e.angle=He.damp(e.angle,-ka*n,17,s)}return a?-e.angle/ka:n}};return e}function Vg(i,e,t){let n=i.geometry,s=n.attributes.position;n.computeBoundingBox();let r=n.boundingBox.max.x,o=n.boundingBox.max.y,a=[];for(let u=0;u<s.count;u++)a.push(.5+.5*s.getX(u)/r,.5+.5*s.getY(u)/o);n.setAttribute("uv",new rt(a,2));let l=document.createElement("canvas");l.width=e,l.height=t;let c=new pt(l);return c.colorSpace=je,c.generateMipmaps=!1,c.minFilter=vt,i.material=new Ge({map:c,toneMapped:!1}),{c:l.getContext("2d"),map:c}}function Dn(i,e,t,n,s,r="#edf7ff",o="Bar"){i.fillStyle=r,i.font=s+"px "+o+",sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}function kg(i,e){let{c:t,map:n}=Vg(i,512,512),s=e?8:400,r=document.createElement("canvas");r.width=r.height=512;let o=r.getContext("2d"),a="",l="";return function(c,u,h){let f=u+(h?e?Math.round(h.heat*100)+"/"+h.hot:Math.ceil(h.recharge*30/13)+"/"+Math.ceil(h.recharge):Math.round(c*400/s));if(f!==l){if(l=f,h){t.fillStyle="#071118",t.fillRect(0,0,512,512);let d=e?h.heat:1-(h.recharge||0)/13,g=e?h.hot?"#ff4826":u:"#73f9ff";t.lineWidth=29;for(let x=0;x<30;x++){let m=Ds*(.72+x*.052);t.strokeStyle=x/30<d?g:"#223844",t.beginPath(),t.arc(256,256,214,m,m+.041*Ds),t.stroke()}Dn(t,e?"CALOR":"DESVIO",256,152,50,g),Dn(t,e?Math.round(d*100)+"%":h.recharge>0?Math.ceil(h.recharge)+"s":"OK",256,264,137,"#ffffff","Race"),Dn(t,e?"CANH\xD5ES":"VETOR",256,363,37,g),n.needsUpdate=!0;return}if(a!==u){a=u,o.fillStyle="#07101b",o.fillRect(0,0,512,512),o.save(),o.translate(256,256);for(let d=0;d<=40;d++){let g=Ds*(.74+1.52*d/40),x=Math.cos(g),m=Math.sin(g),p=d%5===0;o.strokeStyle=d>32?"#ff5334":p?"#f5fcff":a,o.lineWidth=p?9:4,o.beginPath(),o.moveTo(x*236,m*236),o.lineTo(x*(p?197:216),m*(p?197:216)),o.stroke(),p&&Dn(o,String(s*d/40),x*162,m*162,38)}o.restore(),Dn(o,e?"RPM \xD7 1000":"KM/H",256,364,28,u),Dn(o,e?"TWIN TAILS":"RACING",256,406,22,"#a9b8c4")}t.drawImage(r,0,0),t.save(),t.translate(256,256),t.rotate(Ds*(.74+1.52*za(c/s,0,1))),t.fillStyle="#ff5237",t.beginPath(),t.moveTo(-37,-11),t.lineTo(220,0),t.lineTo(-37,11),t.fill(),t.restore(),t.fillStyle="#b0c1ca",t.beginPath(),t.arc(256,256,19,0,2*Ds),t.fill(),n.needsUpdate=!0}}}function Gg(i,e){let t=new st,n=new st,s=i.getObjectByName("Rim"),r=i.getObjectByName("Interior"),o=i.getObjectByName("Shaft"),a=i.getObjectByName("Display"),l=i.getObjectByName("Dial"),c=l.clone();t.name="Cabine",t.rotation.y=Ds,t.add(r,n,a,l,c),n.position.copy(yf),n.quaternion.copy(fu),n.add(o,s),a.position.set(0,-.211,-.615),l.position.set(-.315,-.365,-.56),c.position.set(.315,-.365,-.56);let u=kg(l,!0),h=kg(c,!1),{c:f,map:d}=Vg(a,1024,320),g=new Set,x=new Set;for(let y of[r,s,o])y.traverse(b=>{if(!b.isMesh)return;let I=b.material,C={Carbon:"weave",Hide:"hide",Grip:"hide",Treadplate:"tread",Nickel:"brushed",Gunmetal:"brushed"}[I.name];if(C){let O=Ps(C);I.map=O.map,I.roughnessMap=O.map,I.normalMap=O.normalMap,I.normalScale.setScalar(C==="tread"?.95:C==="brushed"?.33:.49)}I.name==="Trim"&&g.add(I),I.name==="Signal"&&x.add(I),I.envMapIntensity=.64});let m=i.getObjectByName("Handbrake");m&&t.add(m);let p=B1();for(let y of p.hands){let b=new st,I=new st;t.add(b,I),y.animate=ng(e,b,I),y.glove=b,y.arm=I,y.snap=ki(),y.free=ki(),y.target=du(),y.seatPos=ki(),y.seatQ=du()}let v=Og();t.add(v),v.visible=!1;let M=-1,_,S=-1,w="";function E(y){if(y.group!==t.parent&&y.group.add(t),t.position.set(0,y.k===6?.904:y.k===5?.565:y.k===4?.886:y.k===3?.943:y.k===2?1.071:y.k?1.048:.974,y.k===6?-.246:y.k===5?.06:y.k===4?-.321:y.k===3?-.501:y.k===2?1.08:-.29),y.k!==M){M=y.k,v.visible=y.k===5,_=y.k===6?"#ff8271":y.k===5?"#ffe09b":y.k===4?"#ffdf10":y.k===3?"#ffae54":y.k===2?"#62ffcb":y.k?"#ffc342":"#43edff";for(let b of g)b.color.set(y.k===6?12264732:y.k===5?11433781:y.k===4?16764416:y.k===3?15357473:y.k===2?372116:y.k?16756748:425451);for(let b of x)b.color.set(_),b.emissive.set(_),b.emissiveIntensity=1.1}}function L(y,b,I,C,O,B,V){E(y),s.rotation.z=p.angle;let H=p.hands[1].lever?p.pull:y.brakeLight&&y.handbrake?1:0;m&&(m.rotation.x=He.damp(m.rotation.x,.76*H,24,b));for(let F of p.hands){if(F.vrLighting!==C){F.vrLighting=C;for(let le of[F.arm,F.glove])le.traverse(we=>{we.isMesh&&(we.castShadow=we.receiveShadow=!C)})}let A=!C||O||!F.tracked&&!p.manual&&(!F.was||F.was==="wheel"),z=F.lever||A&&F.sign>0&&y.handbrake;F.arm.visible=F.glove.visible=!0;let P=A||F.held||z;if(z)F.target.setFromAxisAngle(zg,m?.rotation.x||0),F.snap.copy(_f).sub(Fg).applyQuaternion(F.target).add(Fg);else if(P){let le=F.held?F.anchor+p.angle:(F.sign<0?Ds:0)+p.angle;F.snap.set(vf*Math.cos(le),vf*Math.sin(le),0).applyQuaternion(fu).add(yf),F.target.setFromAxisAngle(O1,le-(F.sign<0?Ds:0)).premultiply(fu)}else{let le=!F.tracked,we=F.was?1-Math.exp(-(le?7:75)*b):1;F.seatPos.lerp(le?F.free.set(.26*F.sign,-.49,-.19):F.pos,we),F.seatQ.slerp(le?F.target.identity():F.q,we),F.target.copy(F.seatQ).premultiply(V),F.snap.copy(F.seatPos).applyQuaternion(V).sub(F.free.set(.046*F.sign,0,.024).applyQuaternion(F.target))}P&&F.tracked&&(F.seatPos.copy(F.pos),F.seatQ.copy(F.q));let ee=z?"lever":P?"wheel":"free";F.was!==ee&&(F.blend=F.was===void 0?0:.085),F.blend=Math.max(0,F.blend-b);let se=F.blend?1-Math.exp(-40*b):1;F.glove.position.lerp(F.snap,se),F.glove.quaternion.slerp(F.target,se),F.was=ee,F.animate(F.sign,F.trigger||0,F.grip||0,F.touch?1:0,P,z,F.near,b)}if(I-S<.05)return;S=I;let $=Math.round(y.vel.length()*3.6),X=y.drive.GetEngine().GetCurrentRPM(),k=y.drive.GetTransmission().GetCurrentGear(),G=y.k===4?y:null;h($,_,G),u(X/1e3,_,G);let K=y.wallDistance<20?"DOMO "+Math.ceil(y.wallDistance)+" M":ou(y)||(y.repair?"REPARO "+Math.floor(y.repair*100/3)+"%":B),oe=y.k===3?y.surge>0?"V8  \u2022  BOOST":y.rest>0?"V\xC1CUO "+Math.ceil(y.rest)+"s":"V\xC1CUO OK":G?y.nitro?"BOOST":y.dodgeTicks?"DESVIO":"EV  \u2022  AWD":Math.round(X)+" RPM",ie=[y.k,$,k,K,oe,Math.ceil(y.shield),Math.ceil(y.hp),Math.round(y.boost),Math.ceil(y.hp/5),Math.ceil(y.boost/5)].join("|");if(ie===w)return;w=ie,f.fillStyle="#050f19",f.fillRect(0,0,1024,320),f.fillStyle="#152633",f.fillRect(310,0,404,161),Dn(f,String($),479,77,147,"white","Race"),Dn(f,"KM/H",646,107,36),Dn(f,y.k===6?"LAUGH / 07":y.k===5?"UNIT   /   13":y.k===4?"VESPA / 27":y.k===3?"BRASA / 21":y.k===2?"MAR\xC9  /  08":y.k?"TITAN  /  12":"NOMAD  /  07",146,38,42,_),Dn(f,"MARCHA",109,119,34),Dn(f,k<0?"R":y.k===4?"D":k||"N",229,108,89,_,"Race"),Dn(f,K,870,43,42,y.wallDistance<20?"#ff633b":"#ffce54"),Dn(f,oe,870,122,y.k>=3?36:47);function ne(F,A,z,P,ee){Dn(f,A+Math.ceil(z),F+95,182,38,ee);for(let se=0;se<19;se++)f.fillStyle=z>se*P/19?ee:"#253647",f.fillRect(F+se*10,208,8,26)}ne(12,"N\u2082O ",y.boost,100,"#ffbe32"),ne(613,"HP ",y.hp,y.maxHP,"#51ffbb"),ne(820,"BL ",y.shield,y.maxShield,"#6edfff"),d.needsUpdate=!0}return{root:t,wheel:p,update:L,attach:E}}var zi=(...i)=>new D(...i);function Hg(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new pt(n);return r.colorSpace=je,r.anisotropy=4,r}function Mf(i){let e=i.geometry,t=e.attributes.position;e.computeBoundingBox();let n=[],s=e.boundingBox.max;for(let r=0;r<t.count;r++)n.push(.5+.5*t.getX(r)/s.x,.5+.5*t.getY(r)/s.y);return e.setAttribute("uv",new rt(n,2)),i}function k1(i,e,t,n,s,r,o){i.fillStyle=s,i.fillRect(0,0,e,t),i.save(),i.transform(1,0,-.19,1,t*.1,0),i.fillStyle=r;for(let a of[13,48,83,e-101,e-66,e-31])i.fillRect(a,0,21,t);i.textAlign="center",i.font="italic 1000 139px sans-serif",i.fillText(n,e/2,161,e-266),i.font="bold 33px sans-serif",i.fillStyle="#fff5e1",i.fillText(o,e/2,214),i.restore()}function Wg(i,e,t,n,s,r){let o=[["TWIN TAILS","#111623","#ffb920","M O T O R S P O R T"],["RIFT","#dd331d","#fff5d7","OFF-ROAD  \u2022  TIRES"],["VOLTZ","#0d3439","#58ffcf","ENERGY    //    RACING"],["APEX 98","#1e307c","#fff","PERFORMANCE   FUELS"]],a=Mf(e("Board")),l=e("Rail"),c=new ke;function u(ne,F,A,z){let P=new Jt(ne.geometry,A?new Ge({map:A,toneMapped:!1}):ne.material,F.length);F.forEach(([ee,se,le,we],N)=>{c.makeRotationY(we).setPosition(ee,se,le),P.setMatrixAt(N,c.multiply(new ke().makeTranslation(0,0,z)))}),i.add(P)}l.traverse(ne=>{ne.isMesh&&u(ne,r,null,0)}),o.forEach((ne,F)=>u(a,r.filter((A,z)=>z%4===F),Hg(1024,256,(A,z,P)=>k1(A,z,P,...ne)),.072));let h=n?448:768,f=h*9/16,d=new Yn(h,f,{depthBuffer:!0});d.texture.colorSpace=je;let g=new Nt(54,16/9,.4,510),x=Mf(e("Screen"));x.material=new Ge({map:d.texture,toneMapped:!1});let m=Mf(e("Board"));m.material=new Ge({map:Hg(768,192,(ne,F,A)=>{ne.fillStyle="#ca181b",ne.fillRect(0,0,F,A),ne.fillStyle="white",ne.font="900 104px sans-serif",ne.fillText("\u25CF AO VIVO",49,134)}),toneMapped:!1});let p=new st;i.add(p);for(let[ne,F,A]of[[35,41,Math.PI+.57],[-32,-57,.51]]){let z=e("Stage");z.position.set(ne,10.54,F),z.rotation.y=A,i.add(z);for(let P of[-1,1]){let ee=new st,se=x.clone(),le=m.clone();ee.position.copy(z.position),ee.rotation.y=A+(P===1?0:Math.PI),se.position.z=.636,le.position.set(-6.84,4.28,.68),le.scale.setScalar(.303),ee.add(se,le),p.add(ee)}for(let P of[-1,1])s.push([ne+9.5*P*Math.cos(A),4,F-9.5*P*Math.sin(A),2,13,2])}let v=document.getElementById("record"),M=document.getElementById("clip"),_=document.createElement("canvas"),S=_.getContext("2d",{alpha:!1}),w=n?1280:1920,E=w*9/16,L=30,y=null,b,I=0,C=!0,O=0;v.hidden=!(window.MediaRecorder&&_.captureStream);function B(){let ne=y;ne&&(y=null,I=0,d.setSize(h,f),v.textContent="\u25CF Drone",v.classList.remove("live"),ne.rec.state==="recording"?(v.disabled=!0,ne.rec.stop()):ne.stream.getTracks().forEach(F=>F.stop()))}v.onclick=()=>{if(y)return B();let ne;try{_.width=w,_.height=E,ne=_.captureStream(L);let F=new MediaRecorder(ne,{videoBitsPerSecond:n?75e5:14e6}),A={rec:F,stream:ne,seq:0,shown:0,slots:Array.from({length:2},()=>{let P=S.createImageData(w,E);return{pixels:P,bytes:new Uint8Array(P.data.buffer),busy:!1}}),row:new Uint8Array(w*4)},z=[];F.ondataavailable=P=>{P.data.size&&z.push(P.data)},F.onstop=()=>{v.disabled=!1,ne.getTracks().forEach(P=>P.stop()),y===A&&B(),z.length&&(b&&URL.revokeObjectURL(b),b=URL.createObjectURL(new Blob(z,{type:F.mimeType})),M.download="Crown-Crash-Drone-"+E+"p."+(F.mimeType.includes("mp4")?"mp4":"webm"),M.href=b,M.hidden=!1)},d.setSize(w,E),I=0,y=A,v.classList.add("live"),v.textContent="\u25A0 Parar \xB7 "+E+"p"}catch(F){ne?.getTracks().forEach(A=>A.stop()),B(),console.warn("Drone",F),v.hidden=!0}};function V(ne,F){let A=++ne.seq,{pixels:z,bytes:P}=F,ee=ne.row,se=ee.length;F.busy=!0,t.readRenderTargetPixelsAsync(d,0,0,w,E,P).then(()=>{if(!(y!==ne||A<=ne.shown)){for(let le=0,we=P.length-se;le<we;le+=se,we-=se)ee.set(P.subarray(le,le+se)),P.copyWithin(le,we,we+se),P.set(ee,we);ne.shown||ne.rec.start(1e3),ne.shown=A,S.putImageData(z,0,0)}}).catch(le=>{y===ne&&(console.warn("Drone",le),B())}).finally(()=>F.busy=!1)}let H=zi(),$=zi(),X=zi();function k(){C=!0,I=0,B()}let G=new As,K=new ke;function oe(ne,F){if(!F)return p.children.some(z=>X.subVectors(z.position,ne.position).normalize().dot(ne.getWorldDirection(H))>.15);let A=t.xr.getCamera().cameras;for(let z of A){G.setFromProjectionMatrix(K.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));for(let P of p.children)if(G.intersectsObject(P.children[0]))return!0}return!1}function ie(ne,F,A,z,P=0){let ee=performance.now()/1e3;if(!F.group.visible||ee+.001<I)return;let se=y?.slots.find(de=>!de.busy);if(y&&!se)return;if(!(y||oe(z,A))){I=ee+.08,C=!0;return}if(A&&!y&&!C&&t.shadowMap.needsUpdate)return;let we=y?L:A?P===2?4:7:P===2?5:P===1?8:n?10:15;I=A&&!y?ee+1/we:Math.max(I+1/we,ee+.5/we);let N=.23*ne+.56;X.set(Math.cos(N)*11,8.6,Math.sin(N)*11),$.copy(F.p).add(X).addScaledVector(F.vel,.085);let ce=C||$.distanceTo(g.position)>32?1:1-Math.exp(-6*(ne-O));O=ne,g.position.lerp($,ce),H.lerp(F.p.clone().addScaledVector(F.vel,.19),ce),g.lookAt(H),C=!1;let fe=t.getRenderTarget(),re=t.xr.enabled,ae=t.shadowMap.autoUpdate,_e=t.shadowMap.needsUpdate;try{t.xr.enabled=!1,t.shadowMap.needsUpdate=!1,t.shadowMap.autoUpdate=!1,p.visible=!1,t.setRenderTarget(d),t.render(i,g),y&&V(y,se)}finally{t.setRenderTarget(fe),p.visible=!0,t.xr.enabled=re,t.shadowMap.autoUpdate=ae,t.shadowMap.needsUpdate=_e}}return{reset:k,update:ie}}function Xg(i,e){let n=(m,p)=>new yt(new Float32Array(m*p),p).setUsage(us),s=new _t,r=n(2400*4,3),o=n(2400*4,2),a=n(2400*4,1),l=[];a.array.fill(-40),s.setAttribute("position",r),s.setAttribute("uv",o),s.setAttribute("birth",a);for(let m=0;m<2400*4;m+=4)l.push(m,m+1,m+2,m+2,m+1,m+3);s.setIndex(l);let c={value:0},u=new Ie(s,new Wt({uniforms:{time:c},side:Yt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:"attribute float birth;uniform float time;varying vec2 road;varying float fade;void main(){road=uv;fade=1.-smoothstep(10.,19.,time-birth);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 road;varying float fade;
 void main(){
 float u=abs(road.x-.5)*2.;
 float block=smoothstep(.24,.33,fract(road.y*4.+u*.49));
 float strength=(1.-smoothstep(.85,1.,u))*(.18+.29*block+.09*smoothstep(.6,.74,u));
 gl_FragColor=vec4(.13,.049,.014,fade*strength);
 #include <colorspace_fragment>
 }`}));u.frustumCulled=!1,u.material.forceSinglePass=!0,i.add(u);let h=0,f=0,d=new Map;function g(){d.clear(),h=f=0,u.visible=!1,s.setDrawRange(0,0)}function x(m){c.value=m;let p=h;for(let v of e)if(v.group.visible)for(let M=0;M<4;M++){let _=v.vc.GetWheel(M),S=(v.slot??v.k)*4+M;if(v.wet||!v.group.visible||!_.HasContact()){d.delete(S);continue}let w=_.GetContactPosition(),E=zi(w.GetX(),w.GetY()+.021,w.GetZ()),L=d.get(S),y=L?.p.distanceTo(E)||0;if(L&&y<.17)continue;let b=zi(1,0,0).applyAxisAngle(zi(0,1,0),_.GetSteerAngle()).applyQuaternion(v.group.quaternion).multiplyScalar(v.k===1?.311:v.k===2?.213:.178),I=L&&y<3?L.len+y:0;if(I){for(let C=0;C<4;C++){let O=C%2?1:-1,B=C<2?L.p:E,V=C<2?L.edge:b;r.setXYZ(h+C,B.x+O*V.x,B.y+O*V.y,B.z+O*V.z),o.setXY(h+C,C%2,C<2?L.len:I),a.setX(h+C,m)}h=(h+4)%(2400*4),f=Math.min(2400,f+1)}d.set(S,{p:E,edge:b,len:I})}if(p!==h){u.visible=!0,s.setDrawRange(0,f*6);for(let v of[r,o,a]){let M=v.itemSize;v.clearUpdateRanges(),v.addUpdateRange(p*M,((h>p?h:2400*4)-p)*M),h<p&&h&&v.addUpdateRange(0,h*M),v.needsUpdate=!0}}}return{draw:x,reset:g}}function qg(i){let t=new _t,n=new yt(new Float32Array(750*3),3),s=new yt(new Float32Array(750*3),3),r=new yt(new Float32Array(750),1);t.setAttribute("position",n),t.setAttribute("dust",s),t.setAttribute("radius",r);let o=new er(t,new Wt({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 dust;attribute float radius;varying vec3 c;void main(){c=dust;vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(radius*320./max(1.,-v.z),1.,14.);gl_Position=radius>0.?projectionMatrix*v:vec4(3.,3.,3.,1.);}",fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.-smoothstep(.2,.5,length(gl_PointCoord-.5)));
 #include <colorspace_fragment>
 }`}));i.add(o),o.frustumCulled=!1;let a=Array.from({length:750},()=>({vel:zi(),life:0})),l=0;function c(f,d,g,x){let m=l++%750,p=a[m];p.vel.copy(d),p.life=.31+Math.random()*.43,p.r=x,n.setXYZ(m,f.x,f.y,f.z),s.setXYZ(m,...g),s.needsUpdate=!0}function u(f,d=!1){for(let g=0;g<(d?50:18);g++)c(f,zi(Math.random()-.5,Math.random()*.82,Math.random()-.5).multiplyScalar(d?18:10),d?[1,.52,.04]:[.73,.39,.09],.07+Math.random()*.13)}function h(f,d){for(let g of d)if(g.group.visible&&g.vel.length()>3)for(let x=0;x<4;x++){let m=g.vc.GetWheel(x);if(!m.HasContact())continue;let p=m.GetContactPosition(),v=zi(p.GetX(),p.GetY()+.13,p.GetZ()),M=Math.min(1.5,.25+g.vel.length()*.035+Math.abs(g.angle)*.6);for(let _=0;_<Math.floor(Math.random()+f*M*(g.wet?95:48));_++){let S=zi(Math.random()*4-2,Math.random()*(g.wet?6:3),Math.random()*4-2).addScaledVector(g.dir,-2).multiplyScalar(M);c(v,S,g.wet?[.74,.96,1]:[.42,.183,.045],.04+Math.random()*.105)}}a.forEach((g,x)=>{g.life<=0||(g.life-=f,g.vel.y-=14*f,n.setXYZ(x,n.getX(x)+g.vel.x*f,n.getY(x)+g.vel.y*f,n.getZ(x)+g.vel.z*f),r.setX(x,g.r*Math.min(1,Math.max(0,g.life*5))))}),n.needsUpdate=r.needsUpdate=!0}return{draw:h,spray:u}}function Yg(i,e,t){let n=[qn,Tn].map(s=>{let r=new ot,o=new or;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("uv",r.attributes.uv);let a=()=>new Kn(new Float32Array(4*e.length),4).setUsage(us),l=a(),c=a();o.setAttribute("loc",l),o.setAttribute("ink",c);let u=new Ie(o,new Wt({uniforms:{smoke:{value:t}},transparent:!0,blending:s,depthWrite:!1,vertexShader:`attribute vec4 loc,ink;varying vec4 shade;varying vec2 tex;
  void main(){vec4 a=modelViewMatrix*vec4(loc.xyz,1.);a.xy+=position.xy*loc.w;gl_Position=projectionMatrix*a;shade=ink;tex=uv;}`,fragmentShader:`uniform sampler2D smoke;varying vec4 shade;varying vec2 tex;
  void main(){gl_FragColor=shade*texture2D(smoke,tex);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));return u.frustumCulled=!1,u.renderOrder=s===qn?2:3,i.add(u),{geo:o,ink:c,loc:l,mesh:u,blending:s}});return()=>{for(let{geo:s,ink:r,loc:o,mesh:a,blending:l}of n){let c=0;for(let{o:u}of e)if(u.visible&&u.material.blending===l){let{r:h,g:f,b:d}=u.material.color;r.setXYZW(c,h,f,d,u.material.opacity),o.setXYZW(c++,u.position.x,u.position.y,u.position.z,u.scale.x)}a.visible=c>0,s.instanceCount=c,o.needsUpdate=r.needsUpdate=!0}}}var pu=class extends Li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Gf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=os.extractUrlBase(e);o=os.resolveURL(c,this.path)}else o=os.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new uo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Jg){try{o[at.KHR_BINARY_GLTF]=new Hf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new $f(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case at.KHR_MATERIALS_UNLIT:o[h]=new Af;break;case at.KHR_DRACO_MESH_COMPRESSION:o[h]=new Wf(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[h]=new Xf;break;case at.KHR_MESH_QUANTIZATION:o[h]=new qf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function z1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wf=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Fe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],an);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ui(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Di(u),c.distance=h;break;case"spot":c=new sr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Af=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Ge}extendParams(e,t,n){let s=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],an),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,je))}return Promise.all(s)}},Ef=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Rf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(a,a)}return Promise.all(r)}},Cf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Pf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],an)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,je)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(a[0],a[1],a[2],an),Promise.all(r)}},Uf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Nf=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(a[0],a[1],a[2],an),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,je)),Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ff=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Bf=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},kf=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},zf=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Vf=class{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Gf=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let x=new ke,m=new D,p=new St,v=new D(1,1,1),M=new Jt(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,x.compose(m,p,v));for(let _ in l)if(_==="_COLOR_0"){let S=l[_];M.instanceColor=new Kn(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);ht.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Jg="glTF",Va=12,Zg={JSON:1313821514,BIN:5130562},Hf=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Va),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Jg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Va,r=new DataView(e,Va),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Zg.JSON){let c=new Uint8Array(e,Va+o,a);this.content=n.decode(c)}else if(l===Zg.BIN){let c=Va+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Zf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Zf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=wo[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(d)},a,c,an,f)})})}},Xf=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},qf=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},mu=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,x=g-c,m=-2*d+3*f,p=d-f,v=1-m,M=p-f+h;for(let _=0;_!==a;_++){let S=o[x+_+a],w=o[x+_+l]*u,E=o[g+_+a],L=o[g+_]*u;r[_]=v*S+M*w+m*E+p*L}return r}},V1=new St,Yf=class extends mu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return V1.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kg={9728:on,9729:vt,9984:hc,9985:ho,9986:cr,9987:wn},$g={33071:Ai,33648:to,10497:pn},bf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},G1={CUBICSPLINE:void 0,LINEAR:$s,STEP:Ks},Sf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function H1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:En})),i.DefaultMaterial}function Mr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function W1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function X1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function q1(i){let e,t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tf(t.attributes):e=i.indices+":"+Tf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Tf(i.targets[n]);return e}function Tf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Kf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Y1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Z1=new ke,$f=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new z1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new rs(this.options.manager):this.textureLoader=new ba(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new uo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Mr(r,a,s),Vi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(os.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=bf[s.type],a=wo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new yt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=bf[s.type],c=wo[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==h){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(v);M||(x=new c(a,p*d,s.count*d/u),M=new Qs(x,d/u),t.cache.add(v,M)),m=new ws(M,l,f%d/u,g)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),m=new yt(x,l,g);if(s.sparse!==void 0){let p=bf.SCALAR,v=wo[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,S=new v(o[1],M,s.sparse.count*p),w=new c(o[2],_,s.sparse.count*l);a!==null&&(m=new yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,L=S.length;E<L;E++){let y=S[E];if(m.setX(y,w[E*l]),l>=2&&m.setY(y,w[E*l+1]),l>=3&&m.setZ(y,w[E*l+2]),l>=4&&m.setW(y,w[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Kg[f.magFilter]||vt,u.minFilter=Kg[f.minFilter]||wn,u.wrapS=$g[f.wrapS]||pn,u.wrapT=$g[f.wrapT]||pn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==on&&u.minFilter!==vt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new jt(x);m.needsUpdate=!0,f(m)}),t.load(os.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Vi(h,o),h.userData.mimeType=o.mimeType||Y1(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new co,gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Es,gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return qt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let h=s[at.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Fe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],an),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,je)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Yt);let u=r.alphaMode||Sf.OPAQUE;if(u===Sf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Sf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ge&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ye(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ge&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ge){let h=r.emissiveFactor;a.emissive=new Fe().setRGB(h[0],h[1],h[2],an)}return r.emissiveTexture!==void 0&&o!==Ge&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,je)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Vi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Mr(s,h,r),h})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return jg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=q1(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=jg(new _t,c,t),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?H1(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],m=o[d],p,v=c[d];if(m.mode===Qn.TRIANGLES||m.mode===Qn.TRIANGLE_STRIP||m.mode===Qn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ha(x,v):new Ie(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Qn.TRIANGLE_STRIP?p.geometry=xf(p.geometry,Ca):m.mode===Qn.TRIANGLE_FAN&&(p.geometry=xf(p.geometry,yo));else if(m.mode===Qn.LINES)p=new da(x,v);else if(m.mode===Qn.LINE_STRIP)p=new ts(x,v);else if(m.mode===Qn.LINE_LOOP)p=new pa(x,v);else if(m.mode===Qn.POINTS)p=new er(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&X1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Vi(p,r),m.extensions&&Mr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Mr(s,h[0],r),h[0];let f=new st;r.extensions&&Mr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nt(He.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new rr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new ke;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new fa(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let M=0,_=f.length;M<_;M++){let S=f[M],w=d[M],E=g[M],L=x[M],y=m[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let b=n._createAnimationTracks(S,w,E,L,y);if(b)for(let I=0;I<b.length;I++)p.push(b[I])}let v=new va(r,void 0,p);return Vi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Z1)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new lo:c.length>1?u=new st:c.length===1?u=c[0]:u=new ht,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Vi(u,r),r.extensions&&Mr(n,u,r),r.matrix!==void 0){let h=new ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new st;n.name&&(r.name=s.createUniqueName(n.name)),Vi(r,n),n.extensions&&Mr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof gn||f instanceof jt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Us[r.path]===Us.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Us[r.path]){case Us.weights:c=Ci;break;case Us.rotation:c=Ii;break;case Us.translation:case Us.scale:c=Pi;break;default:n.itemSize===1?c=Ci:c=Pi;break}let u=s.interpolation!==void 0?G1[s.interpolation]:$s,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Us[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Kf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ii?Yf:mu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function K1(i,e,t){let n=e.attributes,s=new ln;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let u=Kf(wo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Kf(wo[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Rn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function jg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Zf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ut.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Vi(i,e),K1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?W1(i,e.targets,t):i})}function Qg(i,e,t,n){let s=new fi,r=t.clone();r.material=t.material.clone(),r.material.fragmentShader=r.material.fragmentShader.replace("gl_FragColor=vec4(c,1.);","gl_FragColor=vec4(mix(vec3(.35,.156,.068),c,smoothstep(-.13,.04,v.y)),1.);"),s.add(r);let o=n.getObjectByName("Canyon").clone();o.position.y=-3,o.traverse(l=>{l.isMesh&&(l.material=new Ge({color:l.material.color.clone().multiplyScalar(.73)}))}),s.add(o);let a=new Cs(e);i.environment=a.fromScene(s,.035,.1,600).texture,i.environmentIntensity=.61,o.traverse(l=>{l.isMesh&&l.material.dispose()}),a.dispose(),r.material.dispose(),$e.fog_vertex=$e.fog_vertex.replace("vFogDepth = - mvPosition.z;",`
 float rise=dot(mvPosition.xyz,viewMatrix[1].xyz);
 float h0=max(0.,cameraPosition.y),h1=max(0.,cameraPosition.y+rise);
 float dy=(h1-h0)*.052;
 float rho=exp(-h0*.052)*(abs(dy)<.005?1.-.5*dy:(1.-exp(-dy))/dy);
 vFogDepth=max(0.,-mvPosition.z)*(.48+.52*rho);
 `)}function e0(i,e){let t=0,n=0,s=0,r=0,o=0,a=0,l="\u2026",c=0,u=null,h=null,f=null,d=i.getContext(),g=d.getExtension("EXT_disjoint_timer_query_webgl2"),x=new URLSearchParams(location.search),m=x.has("fixed"),p=document.createElement("div");p.style.cssText="position:fixed;bottom:2%;left:50%;transform:translateX(-50%);background:#091523db;color:#ffd07c;font:12px monospace;padding:5px;pointer-events:none;z-index:12;white-space:nowrap",p.hidden=!x.has("stats"),document.body.append(p),document.addEventListener("visibilitychange",()=>{a=s=n=0}),window.addEventListener("keydown",_=>{_.code==="F3"&&(_.preventDefault(),p.hidden=!p.hidden)}),i.info.autoReset=!1;function v(_,S,w){let E=a?_-a:0;if(a=_,c++,E>0&&w&&!document.hidden&&(n++,s+=E,s>=1200)){l=Number((n*1e3/s).toFixed(1)),r=l<55?r+1:0,o=l>=59?o+1:0;let y=r>=2?Math.min(2,t+1):o>=8?Math.max(0,t-1):t;y!==t&&!m&&(t=y,r=o=0,e(t)),n=s=0}let L=S||t>0;return i.shadowMap.autoUpdate=!L,L&&c%(t===2?3:2)===0&&(i.shadowMap.needsUpdate=!0),h&&d.getQueryParameter(h,d.QUERY_RESULT_AVAILABLE)&&(u=d.getParameter(g.GPU_DISJOINT_EXT)?null:d.getQueryParameter(h,d.QUERY_RESULT)/1e6,d.deleteQuery(h),h=null),!p.hidden&&c%12===0&&(p.textContent=(l===0?"<0,1":l)+" FPS \xB7 GPU "+(u==null?"\u2014":u.toFixed(1)+" ms")+" \xB7 "+i.info.render.calls+" chamadas \xB7 "+(S?"XR":["Alta","M\xE9dia","Leve"][t]),g&&!h&&!S&&!d.getQuery(g.TIME_ELAPSED_EXT,d.CURRENT_QUERY)&&(f=d.createQuery(),d.beginQuery(g.TIME_ELAPSED_EXT,f))),i.info.reset(),t}function M(){f&&(d.endQuery(g.TIME_ELAPSED_EXT),h=f,f=null)}return{begin:v,end:M}}function ei(i,e,t,n,s=!1){let r=new Jt(e,t,n);return r.castShadow=s,r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,r.instanceMatrix.setUsage(us),i.add(r),r}function Ns(i,e){i.setMatrixAt(i.count++,e)}function Os(i){i.visible=i.count>0,i.visible&&(i.instanceMatrix.needsUpdate=!0)}function $1(i,e,t,n){let s=i==="Barrel"?new In(.5,.5,t,10):new xn(e,t,n),{uv:r,normal:o}=s.attributes;for(let a=0;a<r.count;a++){let l=Math.abs(o.getY(a))>.8,c=i==="Ammo"?l?7:5:i==="Fence"?6:i==="Barrel"?l?1:4:0,u=r.getX(a),h=r.getY(a);r.setXY(a,(c%4+.012+.976*u)/4,1-(Math.floor(c/4)+.012+.976*h)/2)}return s}function t0(i,e,t,n,s,r){let o=C=>e.getObjectByName(C),a=o("Ammo").material;a.normalScale.setScalar(.8),a.map.anisotropy=4;let l=o("Gantry");l.castShadow=l.receiveShadow=!0,i.add(l);let c=new qt({color:13689325,emissive:16770738,emissiveIntensity:3.1,roughness:.29}),u=ei(i,new xn(1.1,.235,.67),c,6);for(let C of[-1,1])for(let O=0;O<3;O++)Ns(u,new ke().makeTranslation(C*(7.3-O*2.5),7.96,9));Os(u);let h=o("Deck"),f=ei(i,h.geometry,a,La.length),d=new ht;for(let[C,O,B]of La)d.position.set(C,s(C,O)-.079,O),d.rotation.set(-Math.atan2(3.08,12),B<0?Math.PI:0,0,"YXZ"),d.scale.z=Math.hypot(3.08,12)/12,d.updateMatrix(),Ns(f,d.matrix);Os(f);let g=ei(i,new ot().rotateX(-Math.PI/2),new Ge({map:r,color:2166280,transparent:!0,depthWrite:!1,opacity:.83,polygonOffset:!0,polygonOffsetFactor:-2}),128),x=ei(i,new In(.095,.11,.13,10),new Ge({color:16756002,toneMapped:!1}),40),m=ei(i,new ot().rotateX(-Math.PI/2),new Ge({color:2211839,transparent:!0,blending:Tn,map:r,opacity:.64,depthWrite:!1}),n.length),p=ei(i,new xn(1.12,.041,1.353),new Ge({color:6878975,toneMapped:!1}),n.length),v=n.map(C=>({o:C.o,type:"Ammo",kind:C.kind,icon:C.o.children[0]})),M=[];for(let C of["Missile","Mine","Cannon"])v.find(B=>B.kind===C).icon.traverse(B=>{B.isMesh&&M.push({kind:C,b:ei(i,B.geometry,B.material,n.length)})});let _=new ke,S=new ke,w=ei(i,new ot().rotateX(-Math.PI/2),new Ge({color:16764039,transparent:!0,blending:Tn,map:r,opacity:.19,depthWrite:!1}),6);for(let C of[-1,1])for(let O=0;O<3;O++)y(w,C*(7.3-O*2.5),9,5,9);Os(w);let E=new $n({map:a.map}),L=[];for(let[C,O,B,V,H]of[["Crate",1.32,1.32,1.32,11234361],["Fence",4.5,.49,.21,15492137],["Barrel",1,1.35,1,12137235],["Ammo",1.4,1.4,1.4,1678522]]){let $=C==="Ammo"?v:t.filter(K=>K.type===C),X=ei(i,o(C).geometry,a,$.length,!0),k=$1(C,O,B,V),G=ei(i,k,E,$.length);for(let{o:K}of $)K.removeFromParent(),K.updateMatrix();X.name=C+" near",G.name=C+" distant",L.push({near:X,far:G,list:$,type:C})}function y(C,O,B,V,H){let $=s(O,B);S.makeScale(V,1,H),S.elements[1]=V*(s(O+.5,B)-s(O-.5,B)),S.elements[9]=H*(s(O,B+.5)-s(O,B-.5)),Ns(C,S.setPosition(O,$+.018,B))}let b=new D(1/0,0,0),I;return(C,O)=>{let B=b.distanceToSquared(C)>4||I!==O;B&&(b.copy(C),I=O),g.count=x.count=m.count=p.count=0;for(let{b:V}of M)V.count=0;for(let V of L){let{near:H,far:$,list:X,type:k}=V,G=k==="Ammo",K=G||B||X.some(oe=>oe.drawn!==oe.o.visible);H.count=$.count=0;for(let oe of X){let{o:ie,kind:ne,icon:F}=oe;if(oe.drawn=ie.visible,!ie.visible)continue;G&&ie.updateMatrix();let A=ie.position.distanceToSquared(b),z=A<=(O?34:49)**2,P=z?H:$;if(K?Ns(P,ie.matrix):P.count++,!z&&(!F||A>19600))continue;let{x:ee,z:se}=ie.position;if(k==="Fence")for(let le of[-1,1])y(g,ee+le*1.88,se,1.55,1.87),Ns(x,S.makeTranslation(ee+le*1.88,ie.position.y+.38,se));else if(z){let le=k==="Barrel"?1.9:2.49;y(g,ee,se,le,le)}if(F){F.updateMatrix(),_.multiplyMatrices(ie.matrix,F.matrix);for(let le of M)le.kind===ne&&Ns(le.b,_);A<6400&&y(m,ee,se,3.4,3.4),Ns(p,_.multiplyMatrices(ie.matrix,S.makeTranslation(0,-.426,0)))}}K&&(Os(H),Os($))}for(let{b:V}of M)Os(V);for(let V of[g,m,x,p])Os(V)}}function n0(i,e){let t=[];for(let n of e){let s=new Map;for(let o of n.group.children)!o.visible||!/^Shock|^Link/.test(o.name)||o.traverse(a=>{if(!a.isMesh)return;let l=a.geometry.uuid+a.material.uuid;s.has(l)||s.set(l,[]),s.get(l).push(a)});for(let o of s.values()){if(o.length<2)continue;let a=ei(i,o[0].geometry,o[0].material,o.length,!1);for(let l of o)l.visible=!1,l.userData.batchPart=!0;t.push({b:a,list:o,car:n})}let r=[];n.wheels[0].traverse(o=>{o.isMesh&&r.push(o)});for(let o of r){let a=n.wheels.map(c=>{let u=[];return c.traverse(h=>{h.isMesh&&u.push(h)}),u[r.indexOf(o)]});if(!a.every(c=>c&&c.geometry===o.geometry&&c.material===o.material))continue;let l=ei(i,o.geometry,o.material,4,o.material.name==="Rubber");for(let c of a)c.visible=!1,c.userData.batchPart=!0;t.push({b:l,list:a,car:n})}}return()=>{for(let n of e)n.group.visible&&n.group.updateMatrixWorld();for(let{b:n,list:s,car:r}of t){if(n.count=0,r.group.visible&&!r.distant)for(let o of s)Ns(n,o.matrixWorld);Os(n),n.count&&(n.frustumCulled=!0,n.computeBoundingSphere())}}}import j1 from"./jolt-physics.wasm.js";var Vn=(...i)=>new D(...i),jf=Vn(0,1,0);function i0(i,e,t,n,s){let r=new i.JoltSettings,o=new i.ObjectLayerPairFilterTable(2);o.EnableCollision(0,1),o.EnableCollision(1,1);let a=new i.BroadPhaseLayerInterfaceTable(2,2);for(let S of[0,1])a.MapObjectToBroadPhaseLayer(S,new i.BroadPhaseLayer(S));r.mObjectLayerPairFilter=o,r.mBroadPhaseLayerInterface=a,r.mObjectVsBroadPhaseLayerFilter=new i.ObjectVsBroadPhaseLayerFilterTable(a,2,o,2);let l=new i.JoltInterface(r),c=l.GetPhysicsSystem(),u=c.GetBodyInterface();i.destroy(r);let h=(...S)=>new i.Vec3(...S),f=(S,w=Vn())=>w.set(S.GetX(),S.GetY(),S.GetZ());function d(S,w,E,L,y=0,b=0){let I=new i.RVec3(w,E,L),C=new i.Quat(0,Math.sin(b/2),0,Math.cos(b/2)),O=new i.BodyCreationSettings(S,I,C,y?i.EMotionType_Dynamic:i.EMotionType_Static,+!!y);O.mFriction=y?.39:1.45,y&&(O.mOverrideMassProperties=i.EOverrideMassProperties_CalculateInertia,O.mMassPropertiesOverride.mMass=y,O.mMotionQuality=i.EMotionQuality_LinearCast,O.mInertiaMultiplier=1.55,O.mAngularDamping=.56,O.mLinearDamping=.085);let B=u.CreateBody(O);return u.AddBody(B.GetID(),y?i.EActivation_Activate:i.EActivation_DontActivate),i.destroy(O),i.destroy(I),i.destroy(C),B}for(let S of["Ground","Jumps"]){let w=e.getObjectByName(S);for(let{geometry:E}of w.geometry?[w]:w.children){let L=E.attributes.position,y=E.index.array,b=new i.TriangleList;b.resize(y.length/3);for(let O=0;O<y.length;O++){let B=b.at(Math.floor(O/3)).get_mV(O%3),V=y[O];B.x=L.getX(V),B.y=L.getY(V),B.z=L.getZ(V)}let I=new i.PhysicsMaterialList,C=new i.MeshShapeSettings(b,I);d(C.Create().Get(),0,0,0),i.destroy(b),i.destroy(I)}}for(let[S,w,E,L,y,b,I]of n)d(new i.BoxShape(h(L/2,y/2,b/2)),S,w,E,0,I);let g=h(0,0,0),x=h(0,0,0),m=new i.RVec3,p=new i.Quat;function v(S,w){let E=S.userData.modelIndex??w,L=E===6,y=E===5,b=E===4,I=E===3||y||L,C=I||b?0:E,O=ce=>S.getObjectByName(ce),B=C===2,V=L?1780:y?2110:b?1530:I?1680:B?2240:C?3200:1390,H=y?.345:b?.459:I?.469:B?.69:C?.91:.395,$=new i.BoxShapeSettings(h(L?1.13:y?1.015:b?1.062:I?1.028:B?1.02:C?1.08:.875,y?.402:b?.394:I?.437:B?.87:C?.7:.365,L?2.29:y?2.795:b?2.362:I?2.449:C?2.48:1.94)),X=C?new i.RotatedTranslatedShapeSettings(h(0,B?.66:-.25,0),new i.Quat(0,0,0,1),$):$,k=new i.OffsetCenterOfMassShapeSettings(h(0,-H+(B?-.66:C?.25:0),0),X).Create().Get(),G=d(k,C?8:0,2,-11,V),K=new i.VehicleConstraintSettings,oe=new i.WheeledVehicleControllerSettings;K.mMaxPitchRollAngle=.43,K.mWheels.clear();let ie=S.children.filter(ce=>ce.name.startsWith("Wheel")),ne=[];for(let[ce,fe]of ie.entries()){let re=new i.WheelSettingsWV;re.mPosition=h(fe.position.x,B?-.045:C?-.12:0,fe.position.z),re.mSuspensionMinLength=C?.17:.105,re.mSuspensionMaxLength=B?.61:C?.73:.54,re.mSuspensionSpring.mFrequency=C?2.03:2.24,re.mSuspensionSpring.mDamping=1.08,re.mRadius=L?.455:y?.382:b?.449:I?.477:B?.565:C?.78:.46,re.mWidth=y?.25:B?.44:C?.64:.36,re.mMaxSteerAngle=ce<2?y?.54:C?.78:.735:0,re.mMaxHandBrakeTorque=ce<2?0:9e3,re.mMaxBrakeTorque=b?5080:I?4930:C?8900:3780,re.mMaxBrakeTorque*=1.5,re.mInertia=B?6:C?14:2,K.mWheels.push_back(re);let ae=O("Shock").clone(),_e=O("Link").clone(),de=_e.clone();S.add(ae,_e,de),ne.push([ae,_e,de])}O("Shock").visible=O("Link").visible=!1,oe.mEngine.mMaxTorque=L?1220:y?1190:b?1250:I?1150:B?1620:C?2670:795,oe.mEngine.mMaxTorque*=1.22*1.85,oe.mTransmission.mClutchStrength=b?27:I?24:C?50:15,oe.mDifferentials.clear();for(let ce of[0,2]){let fe=new i.VehicleDifferentialSettings;fe.mLeftWheel=ce,fe.mRightWheel=ce+1,fe.mEngineTorqueRatio=.5,fe.mDifferentialRatio=L?3.24:y?2.92:b?3.16:I?3.31:B?4.37:C?5.8:3.58,fe.mDifferentialRatio*=.9/1.75,oe.mDifferentials.push_back(fe);let re=new i.VehicleAntiRollBar;re.mLeftWheel=ce,re.mRightWheel=ce+1,re.mStiffness=b?16600:I?17800:B?21300:C?28400:11300,K.mAntiRollBars.push_back(re)}K.mController=oe;let F=new i.VehicleConstraint(G,K);F.SetVehicleCollisionTester(new i.VehicleCollisionTesterCastSphere(1,C?.23:.15)),c.AddConstraint(F),c.AddStepListener(new i.VehicleConstraintStepListener(F));let A=i.castObject(F.GetController(),i.WheeledVehicleController),z=O("Steer"),P={slot:w,k:E,b:G,group:S,drive:A,vc:F,wheels:ie,mass:V,vel:Vn(),dir:Vn(),p:S.position,ground:0,boost:100,nitro:!1,angle:0,air:0},ee=[2,3].map(ce=>i.castObject(F.GetWheel(ce),i.WheelWV).GetSettings().mLateralFriction),se=[0,3,6,10,15,20,30,45,90].map(ce=>[ce,ee[0].GetValue(ce)]);for(let ce of[0,1,2,3]){let fe=i.castObject(F.GetWheel(ce),i.WheelWV).GetSettings().mLateralFriction;fe.Clear();for(let[re,ae]of se)fe.AddPoint(re,ae*yr[E].grip)}let le=0;function we(ce){if(ce!==le){le=ce;for(let fe of ee){fe.Clear();for(let[re,ae]of se)fe.AddPoint(re,ae*yr[E].grip*(1-.78*le/10))}}}P.park=()=>{P.reset(13*w,0,0,220),u.SetGravityFactor(G.GetID(),0),A.SetDriverInput(0,0,1,0)},P.reset=(ce,fe,re=0,ae=0)=>{u.SetGravityFactor(G.GetID(),1),A.SetDriverInput(0,0,1,0),m.Set(ce,(B?1.32:C?1.74:1.14)+ae,fe),p.Set(0,Math.sin(re/2),0,Math.cos(re/2)),u.SetPositionAndRotation(G.GetID(),m,p,i.EActivation_Activate),G.SetLinearVelocity(g),G.SetAngularVelocity(g);for(let _e=0;_e<4;_e++)F.GetWheel(_e).SetAngularVelocity(0);P.handbrake=!1,we(0),P.drift=P.dodgeTicks=P.dodgeRequest=P.angle=0,P.read()},P.read=()=>{f(G.GetPosition(),P.p);let ce=G.GetRotation();S.quaternion.set(ce.GetX(),ce.GetY(),ce.GetZ(),ce.GetW()),f(G.GetLinearVelocity(),P.vel),P.dir.set(0,0,1).applyQuaternion(S.quaternion),P.speed=P.vel.dot(P.dir),P.ground=0;for(let fe=0;fe<4;fe++)P.ground+=+F.GetWheel(fe).HasContact();P.wet=Math.hypot(P.p.x-27,P.p.z-4)<18.4+Math.sin(P.p.x*.51)*1.6+Math.sin(P.p.z*.39)*1.4&&P.p.y<(C?1.65:1.1)},P.stabilize=()=>{if(P.p.y>140)return;let ce=G.GetLinearVelocity(),fe=G.GetAngularVelocity(),re=Math.hypot(ce.GetX(),ce.GetZ()),ae=Math.min(.88+.305*Math.max(0,re-3),Math.max(0,P.vel.y)+.64+re*.042);ce.GetY()>ae&&(x.Set(ce.GetX(),ae,ce.GetZ()),G.SetLinearVelocity(x));let _e=Math.hypot(fe.GetX(),fe.GetZ()),de=Math.min(P.ground<2?.957:.99,(.55+.043*Math.min(re,18))/Math.max(_e,.001)),Se=He.clamp(fe.GetY(),-1.98,1.98);(de<1||Se!==fe.GetY())&&(x.Set(fe.GetX()*de,Se,fe.GetZ()*de),G.SetAngularVelocity(x))},P.display=()=>{for(let[ce,fe]of ie.entries()){let re=F.GetWheel(ce),ae=fe.position,_e=Math.sign(ae.x);ae.y=(B?-.045:C?-.12:0)-re.GetSuspensionLength(),fe.rotation.set(re.GetRotationAngle(),re.GetSteerAngle(),0,"YXZ"),ne[ce].forEach((de,Se)=>{de.position.set(_e*(Se?.31:C?.86:.615),Se?-.18:C?.335:.32,ae.z+(Se===1?.22:Se===2?-.22:0));let Je=Vn(ae.x-_e*(B?.16:C?.28:.13),ae.y,ae.z).sub(de.position);de.scale.y=Je.length()/(Se?1:.64),de.quaternion.setFromUnitVectors(jf,Je.normalize())})}z.rotation.z=P.angle*2.3},P.rebound=ce=>{let fe=P.p.clone().normalize(),re=P.vel.clone(),ae=re.dot(fe),_e=.12-ce;m.Set(P.p.x-fe.x*_e,P.p.y-fe.y*_e,P.p.z-fe.z*_e),u.SetPosition(G.GetID(),m,i.EActivation_Activate),ae>0&&re.addScaledVector(fe,-ae-Math.min(19,3+.32*ae)),x.Set(re.x,re.y,re.z),G.SetLinearVelocity(x),P.read()},P.force=ce=>{x.Set(ce.x*V,ce.y*V,ce.z*V),G.AddForce(x)};let N=Vn();return P.input=(ce,fe,re,ae)=>{if(b&&(P.recharge=Math.max(0,(P.recharge||0)-1/60),P.dodgeRequest&&!P.recharge&&P.ground>=3&&(N.set(-P.dir.z,0,P.dir.x).normalize().multiplyScalar(P.dodgeRequest),P.dodgeTicks=21,P.recharge=13),P.dodgeRequest=0,P.dodgeTicks)){let q=P.vel.dot(N);if(P.ground<2||P.dodgeTicks<17&&q<1.5)P.dodgeTicks=0;else{let te=P.dodgeTicks>6?10:1.5*P.dodgeTicks;P.force(N.clone().multiplyScalar(He.clamp((te-q)*26,-50,96))),P.dodgeTicks--}}u.ActivateBody(G.GetID());let _e=ce*P.speed<-.45;P.handbrake=re,P.brakeLight=re||_e;let de=Math.abs(P.speed),Se=Math.abs(fe),Je=re&&P.speed>0&&P.ground>=2?He.smoothstep(de,6,14)*He.smoothstep(Se,.08,.55):0;P.drift=He.damp(P.drift,Je,Je>P.drift?13:6,1/60);let it=Math.abs(P.vel.x*P.dir.z-P.vel.z*P.dir.x),U=He.smoothstep(it/Math.max(de,7),.22,.57);if(we(Math.round(P.drift*10*(1-U))),!_e&&!re&&ce>0&&P.speed>0&&P.ground>=2){let q=(b?3.9:I?3.65:B?2.55:C?2.85:3.2)*[2.45,2.65,5.25,3.25,5.15,2.75,3.48][E]*ce*(1-.88*Se)*(1-He.smoothstep(de,80,101));P.force(Vn(P.dir.x,0,P.dir.z).multiplyScalar(q*P.ground*.25))}let T=1/(1+.013*de+.00125*de*de);if(P.angle=He.damp(P.angle,fe*T,17,1/60),P.ground>=2){let q=Vn(P.dir.x,0,P.dir.z).normalize(),te=Vn(q.z,0,-q.x),ue=P.ground*.25,Q=P.vel.dot(te),Ne=He.smoothstep(Se,.16,.98),Me=P.angle/T,Le=-(1+P.drift*(.34-.92*U))*Me*Math.sign(P.speed)*Math.min(de*(C?.225:.265),(C?1.85:2.12)/(1+.017*de)),Be=G.GetAngularVelocity().GetY(),ge=He.clamp((Le-Be)*8,-8,8);x.Set(0,V*(C?3.45:2.24)*ge*ue*(re?.48+.46*P.drift:1),0),G.AddTorque(x);let Ae=P.dodgeTicks?0:re?.16+.8*U:1-.8*P.drift,qe=He.clamp(-Q*4.8+Le*P.speed*.36,-19,19);P.force(te.multiplyScalar(qe*ue*Ae)),!ae&&!re&&Ne>0&&de>9&&(ce*=1-.78*Ne*He.smoothstep(de,9,20),P.force(q.multiplyScalar(-Math.sign(P.speed)*Math.min(10,(de-9)*.63)*Ne*ue)))}if(A.SetDriverInput(_e?0:re?ce*.68*Je:ce,P.angle,_e?1:0,re?1-.78*Je:0),P.nitro=ae&&P.boost>1&&P.ground>=2&&P.speed<108.5,P.boost=He.clamp(P.boost+(P.nitro?-28:ae?0:6)/60,0,100),P.nitro&&P.force(Vn(P.dir.x,0,P.dir.z).multiplyScalar(C?21:26)),P.ground>=2){let q=Math.min(5.25,.008*P.speed*P.speed)*P.ground*.25;P.force(Vn(0,-q,0));let te=Vn(1,0,0).applyQuaternion(S.quaternion).y,ue=f(G.GetAngularVelocity()).dot(P.dir),Q=-(C?1.8:1)*V*(Math.sign(te)*Math.max(0,Math.abs(te)-.09)*34+ue*3.7);x.Set(P.dir.x*Q,P.dir.y*Q,P.dir.z*Q),G.AddTorque(x)}if(P.ground<2){let te=jf.clone().applyQuaternion(S.quaternion).cross(jf).multiplyScalar(V*(C?19:12));x.Set(te.x,0,te.z),G.AddTorque(x),P.force(Vn(0,-4.2,0))}P.wet&&P.force(P.vel.clone().multiplyScalar(-.57)),P.vel.length()>96.25&&P.force(P.vel.clone().multiplyScalar(-.17)),P.p.y<-8&&P.reset(0,-10)},s.add(S),P.reset(C?7:0,w?53+w*7:-12,C?Math.PI:0,1),P}let M=t.map(v);function _(){l.Step(1/60,2);for(let S of M)S.stabilize(),S.read()}for(let S=0;S<90;S++)_();return{cars:M,step:_}}var ve=i=>document.getElementById(i),$t=(...i)=>new D(...i),p0=He.clamp,ms=Math.PI,Lo=matchMedia("(pointer:coarse)").matches,dt=new $c({antialias:!0,powerPreference:"high-performance",alpha:!1});document.body.prepend(dt.domElement);var Mt=new fi,lt=new Nt(59,1,.055,550),Bt=new st;Mt.add(Bt);Bt.add(lt);var Do=new st;Bt.add(Do);var Uo=km(Do),Bs=bg(Bt,Do,Uo),Rr=!1;dt.xr.enabled=!0;dt.xr.setReferenceSpaceType("local");dt.toneMapping=lc;dt.toneMappingExposure=1.02;dt.shadowMap.enabled=!0;dt.shadowMap.type=Ql;var s0=0;function Mu(i){typeof i=="number"&&(s0=i),!dt.xr.isPresenting&&(lt.aspect=innerWidth/innerHeight,lt.updateProjectionMatrix(),dt.setPixelRatio(Math.min(devicePixelRatio,Lo?1.2:1.5)*[1,.85,.7][s0]),dt.setSize(innerWidth,innerHeight))}Mu();onresize=Mu;var ri=new Ui(16768942,3.42),J1=new ir(13032703,15111260,.52);ri.castShadow=!0;ri.shadow.mapSize.setScalar(Lo?1024:2048);ri.shadow.normalBias=.028;ri.shadow.bias=-14e-5;var m0=new Ui(13426175,.38);m0.position.set(4,2,4);Mt.add(ri,ri.target,J1,m0);function g0(i){Object.assign(ri.shadow.camera,{left:-i,right:i,bottom:-i,top:i,near:.5,far:145}),ri.shadow.camera.updateProjectionMatrix()}Mt.fog=new Js(16764333,.00418);var bu=Rg(),sd=bu.clone();sd.channel=1;sd.needsUpdate=!0;var No=new Ie(new Pn(436,42,25),new Wt({side:Zt,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",uniforms:{clouds:{value:bu}},fragmentShader:`varying vec3 ray; uniform sampler2D clouds;
void main(){vec3 v=normalize(ray);float h=max(v.y,0.);float d=distance(v,normalize(vec3(-44.,26.,19.)));
vec3 c=mix(vec3(1.48,.68,.29),vec3(.12,.43,.79),smoothstep(-.08,.36,h));c=mix(c,vec3(.012,.088,.30),smoothstep(.28,1.,h));c+=vec3(1.,.68,.23)*(.06/(.02+d*d)+7.*(1.-smoothstep(.047,.051,d)));vec2 uvSky=v.xz*.38/max(.075,h+.03);
float cloud=texture2D(clouds,uvSky*vec2(.34,.76)).b*.78+texture2D(clouds,uvSky*1.48).b*.22;
c=mix(c,vec3(1.65,1.09,.72)+.17/(.07+d*d),smoothstep(.54,.87,cloud)*smoothstep(.02,.23,h)*.72);
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));Mt.add(No);var Q1=Gm(Mt),xu=e0(dt,Mu),eb=new pu,tb=0;async function Un(i){let e=(await eb.loadAsync(i+".glb"+(i==="titan"?"?v=0214":i==="brasa"?"?v=0213":i==="vespa"?"?v=0212":i==="interior"?"?v=034":i==="yard"?"?v=028":""))).scene;return ve("loading").textContent="Preparando a arena  "+ ++tb+"/13",e}var[nb,bi,rd,od,ad,Wa,Ya,xs,ib,sb,rb,Su,ob,x0,ab,lb,cb,ub]=await Promise.all([j1(),Un("yard"),Un("nomad"),Un("titan"),Un("mare"),Un("brasa"),Un("vespa"),fetch("solid.json?v=028").then(i=>i.json()),Un("event"),Un("interior"),Un("driver"),Un("track"),Un("depot"),new rs().loadAsync("lighting.webp?v=0212"),fetch("occlusion.bin?v=0214").then(i=>i.arrayBuffer()),Un("deck"),Un("verdict"),Un("laugh")]);Qg(Mt,dt,No,bi);x0.flipY=!1;Eg({nomad:rd,titan:od,mare:ad,brasa:Wa,vespa:Ya},ab);var zt=Gg(sb,rb),hb=["Crate","Chip","Fence","Barrel"],Ja=Object.fromEntries(hb.map(i=>[i,bi.getObjectByName(i)]));for(let i of Object.values(Ja))i.removeFromParent();function y0(i){let e=(i==="Ammo"?Su:ib).getObjectByName(i).clone();return e.position.set(0,0,0),e}for(let i of["Fence","Barrel","Crate"])Ja[i]=Su.getObjectByName(i);Fm(bi.getObjectByName("Ground"));Bm(Mt,lb);var Si=Jc(bi.getObjectByName("Ground")),_0=Pg(Mt,xs,Si),r0=[...new Set(Object.values(Su.getObjectByName("Ammo").material).filter(i=>i?.isTexture))],v0=Wg(Mt,y0,dt,Lo,xs,Om(xs,Si)),o0=Is(xs),br=new Cn,Tu=bi.getObjectByName("Ground"),fb=bi.getObjectByName("Pond");for(let i of[bi,rd,od,ad,Wa,Ya,...Object.values(Ja)])i.traverse(e=>{if(!e.isMesh)return;let t=e.material;if(["Cobalt","Inferno","Ochre","Laguna","Copper","Volta","Sulfur","Obsidian"].includes(t.name)){let n=new yn;qt.prototype.copy.call(n,t),n.defines={STANDARD:"",PHYSICAL:""},n.clearcoat=.93,n.clearcoatRoughness=.15,n.envMap=Mt.environment,n.envMapIntensity=t.name==="Obsidian"?1.21:1.04,t=e.material=n}e.castShadow=!["Dirt","Water","Agave"].includes(t.name)&&(!t.name.startsWith("Strata")||e.parent.name==="Outcrops"),e.receiveShadow=!t.name.startsWith("Strata")||e.parent.name==="Outcrops",t.name==="Obsidian"&&(t.side=En,t.clearcoatRoughness=.08),i===Ya&&(e.castShadow=["Volta","Sulfur","Obsidian"].includes(t.name)),Cg(e,sd),t.shadowSide=En,t.map&&(t.map.wrapS=t.map.wrapT=pn,t.map.anisotropy=4),["Pearl","Chrome"].includes(t.name)&&(t.envMapIntensity=1.35),t.name=="Dirt"&&(t.normalMap=bu,t.normalScale.setScalar(.47),t.color.multiplyScalar(.62))});var db=Tu.material;db.onBeforeCompile=i=>{gf(i),i.vertexShader=`varying vec2 yardPos;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
yardPos=position.xz;`),i.uniforms.baked={value:x0},i.uniforms.grainMap={value:bu},i.fragmentShader=`uniform sampler2D baked,grainMap;varying vec2 yardPos;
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
 `)};Mt.add(bi);var ko=i0(nb,bi,[rd,od,ad,Wa,Ya,of(cb,Wa),of(ub,Wa,!0)],xs,Mt),kt=ko.cars,pb=Ag(fb,Tu,kt),Dt="",yu=!1,Gi=$t(),yi=Math.max(0,["nomad","titan","mare","brasa","vespa","verdict","laugh"].indexOf(new URLSearchParams(location.search).get("car"))),pe,hn,ft=!1,Lt=!0,_i=!1,Ue=!1,rn=0,Ro=0,Oo=0,ld=0,Fo=["Nomad","Titan","Mar\xE9 Alta","Brasa","Vespa","Last Verdict","Last Laugh"],mb=$t(),Sr=$t(0,1,0),gE=new Sn;Tu.updateMatrixWorld();var zo=[],wu=[];for(let[i,e,t]of[["Crate",0,-3],["Fence",-5,5],["Barrel",-3,14],["Crate",4,14],["Barrel",6,17],["Fence",-27,5],["Crate",25.5,26],["Crate",27,26],["Barrel",29,26],["Fence",17,-9],["Barrel",-11,-14],["Crate",-12.34,-14]])Eo(i,e,t);for(let[i,e]of[[-86,-104],[84,-93],[140,23],[-96,104],[105,126],[-144,5],[-5,148],[6,-153],[-78,56],[62,-42],[82,38],[-70,-38],[66,64],[-38,-67]]){let t=e<0?1:-1;Eo("Fence",i,e+t*8),Eo("Barrel",i-3.7,e+t*6),Eo("Crate",i+3.7,e+t*6),Eo("Crate",i+5.2,e+t*6)}for(let[i,e,t]of La)for(let n of[-1,1])Eo("Fence",i+n*7.5,e-t*2);function Eo(i,e,t){let n=Ja[i].clone();Mt.add(n),n.position.set(e,Si(e,t)+(i=="Fence"?.94:.69),t),zo.push({type:i,o:n,t:0})}for(let i=0;i<55;i++){let e=Ja.Chip.clone();Mt.add(e),e.visible=!1,wu.push({o:e,v:$t(),life:0})}function gb(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.5,"#ffffff82"),t.addColorStop(1,"#ffffff00"),e.fillStyle=t,e.fillRect(0,0,64,64),new pt(i)}var Vo=gb(),Bo=[],ni=()=>Math.random()-.5;for(let i of kt){let e=new Ie(new ot(1,1),new Ge({map:Vo,color:2427909,transparent:!0,opacity:.93,depthWrite:!1}));e.rotation.x=-ms/2,e.scale.set(i.k?5.3:3.9,i.k?7.6:6,1),Mt.add(e),i.shadow=e}for(let i=0;i<145;i++){let e=new es(new Ri({map:Vo,transparent:!0,depthWrite:!1}));e.visible=!1,Bo.push({o:e,v:$t(),life:0})}var xb=Lg(Mt,kt,Vo),M0=Ig(Mt,kt,Vo,Si),a0=Ya.getObjectByName("Visor"),b0=Yg(Mt,Bo,Vo),yb=0;function Tr(i,e,t,n,s,r=!1){let o=Bo[yb++%Bo.length],a=o.o;a.visible=!0,a.position.copy(i),o.v.copy(e),o.life=o.total=s,o.scale=n,a.scale.setScalar(n*.4),a.material.opacity=.8,a.material.color.set(t),a.material.blending=r?Tn:qn,a.material.rotation=ni()*6}var cd=qg(Mt),ud=Xg(Mt,kt),ii=Ym(),Co=!1,Io=!1,_b=dg(xs,Si,bi.getObjectByName("Jumps")),Gn=gg({scene:Mt,cars:kt,kit:y0,props:zo,solid:xs,hit:A0,damage:vd,sound:Za,burst:Au,particle:Tr,msg:ti,floor:Si,player:()=>Dt==="home"?null:pe,ground:Tu,yard:bi}),Vt=Xm(xs,Gn.clear,vb),Jf=qm(Mt),Xa=0,S0="",hd=0;function vb(i){ti(i),S0=i,hd=rn+1.4}function fd(){ft&&Lt&&!Ve.winner&&pe.dead<=0&&Vt.request()}ve("follow").onclick=fd;var T0=t0(Mt,Su,zo,Gn.boxes,Si,Vo),w0=n0(Mt,kt);function Au(i,e){cd.spray(i,e);for(let t=0;t<(e?24:7);t++)Tr(i,$t(ni()*11,Math.random()*9,ni()*11),t%3?16737300:16768344,e?2.55:.69,.16+Math.random()*.48,!0);if(e)for(let t=0;t<13;t++)Tr(i,$t(ni()*4,2+Math.random()*4,ni()*4),3352625,4,1.7)}function A0(i,e,t=!1){let n=e.o.position,s=e.type=="Barrel";if(e.o.visible=!1,e.t=14,Au(n,s),Za(s?1:.48),i===pe&&(ve("score").textContent=++Oo,ti(s?"BARRIL EXPLOSIVO":e.type=="Fence"?"BARREIRA QUEBRADA":"CAIXA DESTRU\xCDDA")),s)for(let r of kt)r.group.visible&&r.p.distanceTo(n)<5.1&&(r.force($t(0,14,0)),vd(r,14));for(let r of wu.filter(o=>o.life<=0).slice(0,7))r.life=2.4,r.o.visible=!0,r.o.position.copy(n),r.o.scale.setScalar(.5+Math.random()*.6),r.v.copy(i.vel).multiplyScalar(t?0:.46).add($t(ni()*11,3+Math.random()*8,ni()*11))}function E0(i){for(let e of wu)if(e.life>0){let t=e.o;e.v.y-=18*i,t.position.addScaledVector(e.v,i),t.rotation.x+=i*6,t.rotation.z+=e.v.x*i,t.position.y<.1&&e.v.y<0&&(e.v.y*=-.32,t.position.y=.1),(e.life-=i)<=0&&(t.visible=!1)}for(let e of Bo)if(e.life>0){let t=e.life/e.total;e.o.material.opacity=t*(e.o.material.blending===Tn?.54:.83),e.o.scale.setScalar(e.scale*(1.38-t)),e.o.position.addScaledVector(e.v,i),(e.life-=i)<=0&&(e.o.visible=!1)}for(let e of kt)if(e.group.visible){let t=e.group;if(e.shadow.position.copy(e.p),e.shadow.position.y=Si(e.p.x,e.p.z)+.025,e.shadow.rotation.z=Math.atan2(e.dir.x,e.dir.z),e.shadow.visible=e.group.visible&&e.ground>=2&&e.p.y-e.shadow.position.y<(e.k?1.88:1.24),!ft)continue;e.hp<e.maxHP*.3&&Tr(e.p.clone().addScaledVector(e.dir,1.48).add(Sr),$t(ni(),2,ni()),3483687,1.4,.92);for(let n of[-1,1])if(e.dodgeTicks>0&&Tr($t(1.06*n,-.14,-.79).applyQuaternion(t.quaternion).add(e.p),e.vel.clone().multiplyScalar(.27),7596799,.27,.103,!0),(e.nitro||e.surge>0)&&Tr($t((e.k===4?.65:e.k===3?.539:e.k===1?.356:.33)*n,e.k===3?-.112:.02,e.k===6?-2.23:e.k===5?-2.7:e.k===4?-2.425:e.k===1?-2.766:e.k?-2.65:-2.18).applyQuaternion(t.quaternion).add(e.p),e.vel.clone().addScaledVector(e.dir,-10),e.k===4?8716287:Math.random()>.45?16749602:8974079,.83,.155,!0),e.ground&&e.vel.length()>3&&Math.random()<Math.min(1,i*42)){let s=e.wheels[n>0?2:3].getWorldPosition($t());s.y-=e.k===4?.31:e.k===3?.33:e.k?.57:.31,Tr(s,$t(ni()*3,Math.random()*(e.wet?5:2),ni()*3),e.wet?13236735:13997402,e.wet?.78:1.42+Math.abs(e.angle)*.8,e.wet?.47:.92)}}b0(),pb(rn,ft),ft&&(ud.draw(rn),cd.draw(i,kt))}var Tt,wr,R0,Nn,Qf,Cr=2,Po,Ao,Ga=!1;try{let i=localStorage.getItem("cc-mix");["0","1","2","3"].includes(i)&&(Cr=Number(i))}catch{}function Pr(){let i=["OFF","1","2","3"][Cr];for(let s of["music","track"])ve(s).textContent=(s==="track"?"M\xFAsica  ":"\u266B ")+i,ve(s).setAttribute("aria-label","Volume da m\xFAsica "+i);if(!Po)return;let e=ft&&!Dt,t=document.hidden?0:[0,.16,.31,.48][Cr]*(e?1:.76);Po.gain.setTargetAtTime(t,Tt.currentTime,.09);let n=Dt==="home"?"largada.mp3":e?"ferro-e-furia.mp3":"oficina.mp3";!t||n===Ga||(Ga=n,Ao?.url!==n&&fetch(n).then(s=>{if(!s.ok)throw Error(s.status);return s.arrayBuffer()}).then(s=>Tt.decodeAudioData(s)).then(s=>{if(Ga!==n)return;let r=Tt.createBufferSource(),o=Tt.createGain(),a=Tt.currentTime;r.buffer=s,r.loop=!0,o.gain.value=0,r.connect(o).connect(Po),Ao&&(Ao.g.gain.setTargetAtTime(0,a,.19),Ao.o.stop(a+1.2)),Ao={o:r,g:o,url:n},r.start(),o.gain.setTargetAtTime(1,a,.22)}).catch(s=>{Ga===n&&(Ga=!1),console.warn("Trilha indispon\xEDvel",s)}))}function Eu(){Cr=(Cr+1)%4;try{localStorage.setItem("cc-mix",Cr)}catch{}Ru(),Pr()}ve("music").onclick=ve("track").onclick=Eu;document.addEventListener("visibilitychange",Pr);function C0(){Tt?Tt.state==="suspended"&&Tt.resume():(Ru(),Pr())}window.addEventListener("pointerdown",C0);window.addEventListener("keydown",C0);function Ru(){if(Tt){Tt.resume();return}Tt=new AudioContext,Po=Tt.createGain(),Po.gain.value=0,Po.connect(Tt.destination),wr=Tt.createOscillator();let i=R0=Tt.createBiquadFilter();i.frequency.value=205,wr.type="sawtooth",Nn=Tt.createGain(),Nn.gain.value=0,wr.connect(i).connect(Nn).connect(Tt.destination),wr.start(),Qf=Tt.createBuffer(1,Tt.sampleRate,Tt.sampleRate);let e=Qf.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=ni()*2}function Za(i){if(Dt||!Tt)return;let e=Tt.createBufferSource(),t=Tt.createGain(),n=Tt.createBiquadFilter();n.frequency.value=i>.7?540:1600,e.buffer=Qf,e.connect(n).connect(t).connect(Tt.destination),t.gain.setValueAtTime(i*.76,Tt.currentTime),t.gain.exponentialRampToValueAtTime(.001,Tt.currentTime+i*.75),e.start()}function ti(i){ld=1.15,ve("msg").textContent=i}var ks={},Ka={},Mb=["special","dleft","dright","fire","alt","gas","reverse","left","rightTurn","boost","brake"],ps=[],gs=0,Hi=0,Ar=!1,$a=!1,Ir=0,xi=null,Er=!1,Ve=Sg(Si),ed=Tg(Mt),I0=wg(zt.root),td=hg(Mt),Cu=fg(Mt),gu=[],_u=0,Fs=!1,l0=!1;for(let i of kt)i.title=Fo[i.k];function dd(){let[i,e,t]=_r[yi];ve("payload").textContent=Na[Ua[_u]]+"  \u203A",ve("skill").textContent=i+"  /  "+e+" s",ve("hint").textContent=t,ve("mode").textContent=Lt?"COROA   /   6 PILOTOS   \u2022   90 S DE POSSE":"TREINO   /   ARENA LIVRE"}function Iu(){_u=(_u+1)%Ua.length,dd()}ve("payload").onclick=Iu;ve("again").onclick=()=>{si(),qa=Ue,Ho(Ue)};ve("leave").onclick=()=>si();var bb=xg(zt.root),Sb=pf();function pd(){bb(pe,Ue,ii);let i=Ve,e=i.winner===pe;Lt&&(hn=i.players.filter(a=>a!==pe).reduce((a,l)=>a.possession>=l.possession?a:l));let t=Math.floor(pe.possession)+"  \xD7  "+Math.floor(hn.possession),n=i.holder===pe?"SUA COROA":i.holder?i.holder.title.toUpperCase():"LIVRE";Ue||Sb(pe,hn,Lt,Fo[yi],_r[pe.k][0],Math.ceil(pe.specialCD)),Ue||(ve("crown").hidden=!Lt),Lt&&!Ue&&(ve("points").textContent=String(Math.floor(pe.possession)).padStart(2,"0"),ve("rivalTime").textContent=String(Math.floor(hn.possession)).padStart(2,"0"),ve("crown").classList.toggle("theirs",!!i.holder&&i.holder!==pe),ve("owner").textContent=n+"   "+i.bearing(pe),ve("crown").classList.toggle("ours",i.holder===pe),ve("progress").style.width=pe.possession/Oa*100+"%",ve("enemyTime").style.width=hn.possession/Oa*100+"%");let s=Vt.target?(Vt.aligned?"NA MIRA":"SEGUINDO")+"  "+Math.round(Vt.distance)+" m":"";if(!Ue){let a=ve("follow");a.hidden=!Lt,a.classList.toggle("active",!!Vt.target),a.classList.toggle("aligned",!!Vt.target&&Vt.aligned),a.textContent=s||"\u25CE  SEGUIR"}let r=e?"VIT\xD3RIA":"DERROTA";i.winner&&(ve("outcome").textContent=r,ve("finalScore").textContent=t+" s",ve("result").hidden=Ue,ve("hud").hidden=!0);let o=rn<hd?S0:s;I0(Ue&&!i.winner&&!!(Lt||o),Lt?Math.floor(pe.possession)+" / 90   \u2022   "+n:"SEGUIR",o||(Lt?i.bearing(pe):""))}var md=Vm(kt,Mt),Pu=lg(dt,ob,Fo,i=>{yi=i,si()}),zs=rg(dt,Pu,{change:Qa,weapon:Iu,mode:Lu,play:Tb,home:Go,calibrate:Md}),P0=0,qa=!1,Lr=zm(dt,Do,Bt,{level:()=>["OFF","1","2","3"][Cr],music:Eu,car:()=>Fo[yi],offset:()=>Gi,xr:()=>ve("xr").click(),back:()=>c0(Lt),garage:c0,adjust:(i,e)=>{i?Gi[i]=p0(Math.round(Gi[i]*100+e),-14,i==="y"&&yi>=5?10:14)/100:Gi.set(0,0,0);try{localStorage.setItem("cc-seat-"+yi,JSON.stringify(Gi.toArray()))}catch{}},drive:()=>{Dt="",Lr.show("",Ue),qa=!0,zt.wheel.reset(),el(),Pr(),gi=0}});function Tb(){Dt="seat",Gi.set(0,0,0);try{let i=JSON.parse(localStorage.getItem("cc-seat-"+yi));Array.isArray(i)&&i.length===3&&i.every(e=>Number.isFinite(e)&&Math.abs(e)<=.14)&&Gi.fromArray(i)}catch{}Ho(!0),Lr.show(Dt,!0)}function c0(i){Lt=i,ve("bot").textContent=Lt?"Modo \u2022 Coroa":"Modo \u2022 Treino",si(),Ue&&zs.reset(vi,Mi)}function Go(){zs.close(),si(),Lt=!0,Dt="home",Ho(Ue),ve("hud").hidden=!0,Lr.show(Dt,Ue)}ve("home").onclick=Go;function si(){Uo.draw(pe,Ve,rn,!1),Dt="",Lr.show("",Ue),el(),xi=null,Er=!1,ps=[!0],Oo=Ro=0,gs=Hi=0,Ar=$a=Co=Io=!1,Ue||(Bt.position.set(0,0,0),Bt.quaternion.identity()),md(pe,!1,!0),ii.reset(),ve("toolList").hidden=!0,ve("moreHUD").setAttribute("aria-expanded","false"),Vt.reset(),Xa=hd=0,Jf(Vt,!1),ve("result").hidden=!0,I0(!1),Cu.leave(lt,No),Bs.reset(),td(Ve,pe,Bt,null),Fs=!1,gi=0,dd(),zt.wheel.reset(),zt.root.visible=!1;for(let i of kt)i.group.getObjectByName("Steer").visible=!0;v0.reset(),ud.reset(),Gn.reset(),cd.draw(2,[]),ft=!1,Pr(),pe=kt[yi],hn=kt[yi===0?1:0];for(let i of kt)i.group.visible=i.shadow.visible=!1,i.dead=0,i!==pe&&i.park();Ve.reset(pe,hn,Lt),pe.enemy=hn,hn.enemy=pe,pe.group.visible=!0,hn.group.visible=!1,hn.shadow.visible=!1,pe.reset(0,-12);for(let i=0;i<63;i++)ko.step();pe.display(),ve("menu").hidden=!1,ve("hud").hidden=!0,ve("help").hidden=!0,Pu.display(pe),lt.fov=36,lt.updateProjectionMatrix(),g0(8),Nn&&(Nn.gain.value=0)}function Lu(){Lt=!Lt,dd(),ve("bot").textContent=Lt?"Modo \u2022 Coroa":"Modo \u2022 Treino"}function Qa(i=1){yi=(yi+i+Fo.length)%Fo.length,si()}async function L0(){try{document.fullscreenElement||await document.documentElement.requestFullscreen(),await pf.orientation.lock("landscape")}catch{}}function Ho(i=!1){if(ft||Ue&&!i)return;let e=kt.filter(n=>n!==pe&&n!==hn);e.length>4&&e.splice(Math.floor(Math.random()*e.length),1);let t=Lt?[pe,hn,...e]:[pe];for(let n of kt)t.includes(n)||(n.park(),n.group.visible=n.shadow.visible=!1);Ve.reset(pe,hn,Lt,t),Fs=!1,t.forEach((n,s)=>{lf(n,s,Dt==="home"),n.enemy=s?pe:hn});for(let n=0;n<45;n++)ko.step();Gn.reset(),Gn.equip(pe,Ua[_u]),t.slice(1).forEach((n,s)=>Gn.equip(n,Ua[s%3])),Gn.boxes[0].o.position.set(23,Si(23,-9)+.98,-9),Ru(),ve("evasion").hidden=pe.k!==4,wr&&(wr.type=pe.k===4?"sine":"sawtooth",R0.frequency.value=pe.k===4?680:205),Lo&&!i&&L0(),ft=!0,Pr(),_i=i,Ro=0,Oo=0,ld=0;for(let n of kt)n.brakeLight=!1,n.boost=100,n.dead=0,ff(n),n.recharge=n.surge=n.charge=n.rest=n.repair=n.coolRepair=0,n.wallDistance=240;for(let n of zo)n.o.visible=!0,n.t=0;for(let n of[...Bo,...wu])n.life=0,n.o.visible=!1;for(let n of t)n.display();ve("menu").hidden=ve("help").hidden=!0,ve("hud").hidden=i,ve("score").textContent="0",ve("touch").hidden=!Lo||!!ja(),pd(),g0(22),lt.fov=65,lt.updateProjectionMatrix(),ti(Lt?"CAPTURE A COROA  \u2022  90 s":pe.k===4?"DESVIO \u2022 Z / X OU DIRECIONAL":"CAIXAS AZUIS \u2022 ARMAS"),Ir=0}function vu(){pe.dead>0||Ve.winner||(Vt.reset(),Ve.drop(pe),cf(pe,Ve.players),ti("NA PISTA"))}function gd(){Xa=0,Ue||(_i=!_i)}ve("prev").onclick=()=>Qa(-1);ve("next").onclick=()=>Qa();ve("bot").onclick=Lu;ve("go").onclick=()=>Ho();ve("fs").onclick=L0;ve("guide").onclick=ve("helpGame").onclick=yd;var xd=vg(ve("help"),_d);function yd(){Ue||Ve.winner||!ve("load").hidden||(ve("toolList").hidden=!0,ve("moreHUD").setAttribute("aria-expanded","false"),xi=null,Fs=!1,el(),ve("menu").inert=ve("hud").inert=!0,ve("switchHint").textContent=ja()?"LB / RB  \u2022  B volta":"\u2190  \u2192   /   ESC",xd.open(ja()?1:0),Nn&&(Nn.gain.value=0))}function _d(){ve("help").hidden=!0,el(),ve("menu").inert=ve("hud").inert=!1,document.activeElement?.blur()}ve("back").onclick=si;ve("view").onclick=gd;ve("recover").onclick=vu;for(let i of Mb){let e=ve(i);e.onpointerdown=t=>{e.setPointerCapture(t.pointerId),Ka[i]=1,e.classList.add("on")},e.onlostpointercapture=()=>{Ka[i]=0,e.classList.remove("on")}}onkeydown=i=>{if(Dt){!Ue&&!i.repeat&&(i.preventDefault(),Lr.keyboard(i.code));return}if(!(Ue&&!ft)){if(!ve("help").hidden){if(i.code==="Tab")return;["ArrowLeft","ArrowRight","Escape","KeyH"].includes(i.code)&&(i.preventDefault(),i.repeat||(i.code.startsWith("Arrow")?xd.move(i.code==="ArrowRight"?1:-1):_d()));return}if(i.code==="KeyH"&&!i.repeat){yd();return}if(ks[i.code]=!0,!i.repeat){if(i.code==="KeyG"&&ft&&!Ue){ve("record").click();return}if(i.code==="KeyM"){Eu();return}if(Ve.winner&&i.code==="Enter"){i.preventDefault(),ve("again").click();return}if(!ft){if(i.code==="Escape"){Go();return}i.code==="KeyE"&&Iu(),i.code==="KeyT"&&Lu(),["ArrowLeft","ArrowRight","KeyA","KeyD"].includes(i.code)&&Qa(["KeyA","ArrowLeft"].includes(i.code)?-1:1),i.code=="Enter"&&(i.preventDefault(),Ho());return}i.code==="KeyT"&&fd(),i.code=="Escape"&&!Ue&&si(),i.code=="KeyR"&&vu(),i.code=="KeyC"&&gd()}}};onkeyup=i=>ks[i.code]=!1;oncontextmenu=i=>i.preventDefault();addEventListener("pointerdown",i=>{ve("help").hidden&&ft&&i.pointerType==="mouse"&&!i.target.closest("button,a")&&(ks["Mouse"+i.button]=!0)});addEventListener("pointerup",i=>ks["Mouse"+i.button]=!1);onblur=()=>{Vt.reset(),el()};function el(){ii.reset();for(let i in ks)ks[i]=!1;for(let i in Ka)Ka[i]=0,ve(i)?.classList.remove("on")}onpointerdown=i=>{!Dt&&ve("help").hidden&&!i.target.closest("button")&&(xi=i.clientX)};onpointermove=i=>{xi!==null&&(ft?Ir+=(i.clientX-xi)*.009:Pu.rotate((i.clientX-xi)*.009),xi=i.clientX)};onpointerup=onpointercancel=()=>xi=null;function ja(){return Array.from(navigator.getGamepads?.()||[]).find(i=>i&&i.connected&&i.mapping!=="xr-standard"&&i.buttons.length>=8&&!(i.id||"").includes("XR Controller"))}var nd=!1;function D0(i){let e=[null,null];if(!Ue||!i||tl)return e;let t=dt.xr.getReferenceSpace(),n=new St().setFromAxisAngle(Sr,-Mi);for(let s of dt.xr.getSession().inputSources){if(s.hand&&e[s.handedness==="left"?0:1]||!s.gripSpace||!s.gamepad||s.handedness==="none")continue;let r=i.getPose(s.gripSpace,t);if(!r)continue;let o=s.gamepad,a=s.targetRaySpace&&i.getPose(s.targetRaySpace,t);e[s.handedness==="left"?0:1]={pos:$t().copy(r.transform.position).sub(vi).applyQuaternion(n).add(Gi),q:tg(new St,r.transform.orientation,a?.transform.orientation).premultiply(n),touch:o.buttons[3]?.touched||o.buttons[4]?.touched||o.buttons[5]?.touched||o.buttons[6]?.touched,grip:o.buttons[1]?.value||0,trigger:o.buttons[0]?.value||0,pulse:()=>o.hapticActuators?.[0]?.pulse?.(.32,44)?.catch(()=>{})}}return e}function wb(i,e){let t=ja(),n=p=>t?.buttons[p]?.value||0,s=p=>Math.abs(p||0)<.12?0:p,r,o;if(Ue)for(let p of dt.xr.getSession().inputSources)p.handedness=="left"?r=p.gamepad:p.handedness=="right"&&(o=p.gamepad);let a=s(t?.axes[0])||s(r?.axes[2]),l=[n(0)||o?.buttons[4]?.pressed,n(2)||r?.buttons[4]?.pressed,n(3)||r?.buttons[5]?.pressed,n(9),n(10),n(14)||n(15)||Math.abs(a)>.66,n(12),n(3),n(2)||o?.axes[3]>.75,n(13)||o?.axes[3]<-.72,n(8),n(4)||n(14),n(5)||n(15),n(1),o?.buttons[3]?.pressed],c=p=>l[p]&&!ps[p];if(Ue&&Ve.winner){Rr=!1,ps=l;let p=Bs.resultInput(e,dt.xr.getReferenceSpace(),r,o,gu,t);p===0&&ve("again").click(),p===1&&(si(),zs.reset(vi,Mi));return}if(Rr=Ue&&Bs.step(e,dt.xr.getReferenceSpace(),r,o,c(10),{recover:vu,garage:()=>{si(),zs.reset(vi,Mi)},exit:()=>dt.xr.getSession()?.end().catch(()=>{}),winner:!!Ve.winner}),Rr){ii.reset(),Co=Io=!1,ps=l,Fs=!1,Nn&&(Nn.gain.value=0);return}if(Ve.winner){c(0)?ve("again").click():c(3)&&!Ue&&si(),ps=l;return}if(!ve("help").hidden){c(10)||c(13)||c(0)?_d():(c(11)||c(12))&&xd.move(c(11)?-1:1),ps=l;return}if(!Ue&&c(10)){yd(),ps=l;return}if(c(6)&&Eu(),ft)ve("touch").hidden=!!t||!Lo||Ue,c(3)&&!Ue&&si(),(c(4)||c(7)&&Ue)&&vu(),c(2)&&!Ue&&gd();else if(P0=s(t?.axes[2]),c(3)||c(13)){Go();return}else c(5)?Qa(n(14)||a<-.66?-1:1):c(1)?Lu():c(7)?Iu():c(0)&&Ho();if(Ue&&qa&&(qa=!!(o?.buttons[4]?.pressed||o?.buttons[5]?.pressed||o?.buttons[0]?.value>.1||r?.buttons[0]?.value>.1),qa)){gs=Hi=0,Ar=$a=Co=Io=!1,ps=l;return}Ue&&Lt&&c(14)&&Uo.toggle(),c(9)&&fd();let u=c(8);ps=l;let h=(...p)=>+p.some(v=>ks[v]||Ka[v]);gs=a||h("KeyD","ArrowRight","rightTurn")-h("KeyA","ArrowLeft","left"),nd=!!t&&(!!s(t.axes[0])||n(7)>.04||n(6)>.04||!Ue||!r&&!o);let f=!!h("special","KeyV","Mouse1");if(ft&&pe.dead<=0&&(u||f&&!l0)&&(Fs=!0),l0=f,ft&&_i){let p=gs;gs=zt.wheel.step(D0(e),gs,i,nd),Vt.target&&Math.abs(p)>.24&&(gs=p)}let d=o?.buttons[4]?.pressed,g=o?.buttons[5]?.pressed;if(Hi=g?-1:Math.max(n(7),h("KeyW","ArrowUp","gas"),d?1:0)-Math.max(n(6),h("KeyS","ArrowDown","reverse")),Ar=!!(Ue&&zt.wheel.brake||n(1)||h("Space","brake")||r?.buttons[3]?.pressed),$a=!g&&!!(n(0)||r?.buttons[4]?.pressed||h("ShiftLeft","ShiftRight","boost")),Co=!!(n(5)||(o?.buttons[0]?.value||0)>.15||h("fire","KeyF","Mouse0")),Io=!!(n(4)||h("alt","KeyE","Mouse2")),Ue&&ft&&pe.dead<=0){let p=r?.buttons[0]?.value||0;p>.1&&Lt&&(pe.enemy=tu(pe,Ve,pe.kind==="Missile"?.45:.925,Gn.clear,ii.target)||pe.enemy),ii.read(p,pe,Gn.clear)}else ii.reset();let x=o?.axes[2]||0,m=+(n(15)>.5||x>.7||h("KeyX","dright"))-+(n(14)>.5||x<-.7||h("KeyZ","dleft"));ft&&pe.k===4&&pe.dead<=0&&m&&m!==u0&&(pe.dodgeRequest=m),u0=m,Er=!!(n(11)||ks.KeyQ),xi===null&&(Ir=He.damp(Ir,-s(t?.axes[2])*2.8,8,i))}var u0=0,vn=1/60;function vd(i,e,t=!1,n="weapon",s=null){i.dead>0||(i.repair=0,og(i,e,t?"wall":n),!(i.hp>0)&&((i===pe||i===Vt.target)&&Vt.reset(),Ve.drop(i,t),Au(i.p,!0),Za(1),i===pe?ti(t?"DOMO \u2022 REBOTE":"DESTRU\xCDDO  /  RETORNO EM 2 S"):!t&&s===pe&&(Oo+=5,ve("score").textContent=Oo,ti("RIVAL DESTRU\xCDDO   +5")),i.dead=2,i.group.visible=!1,i.shadow.visible=!1,i.park(),ff(i)))}function U0(){Ro+=vn;for(let t of kt)t.dead>0&&(t.dead-=vn,t.dead<=0&&cf(t,Ve.players));if(!Dt&&pe.dead<=0){Lt&&(pe.enemy=Vt.target||tu(pe,Ve)||hn);let t=Vt.update(pe,gs,Hi,Ar,vn);pe.input(Hi,t,Ar,$a),Vt.target&&_i&&!zt.wheel.hands.some(n=>n.held)&&(zt.wheel.angle=-t*1.36)}for(let t of Ve.players)(Dt||t!==pe)&&t.dead<=0&&(t.enemy=tu(t,Ve)||(t===pe?hn:pe),Hm(t,Ve,xs,vn));!Dt&&_b(pe,vn,Hi,Ar)&&ti("V\xC1CUO \u2022 IMPULSO");for(let t of Ve.players)t.before.copy(t.vel);ko.step();for(let t of kt)if(t.group.visible&&t.dead<=0){if(t.wallDistance=mr(t),t.wallDistance<=0){t.rebound(t.wallDistance),t.wallDistance=0,t===pe&&ti("DOMO \u2022 REBOTE");continue}t===pe&&t.wallDistance<20&&t.p.dot(t.vel)>0&&ti("DOMO  \u2022  "+Math.ceil(t.wallDistance)+" M  /  RETORNE")}let i=ii.consume();Gn.step(vn,Ro,Co,Io||i!==void 0,Fs,Vt.target,i),Fs=!1,!Dt&&Dg(pe,vn)&&ti("OFICINA \u2022 REPARO CONCLU\xCDDO"),Lt&&Wm(Ve.players,Ro,vd,Au,Za);for(let t of zo){if(t.t>0){t.t-=vn,t.t<=0&&(t.o.visible=!0);continue}for(let n of kt)if(n.group.visible&&n.vel.length()>1.7&&t.o.position.distanceToSquared(n.p)<24){let s=t.o.position.clone().sub(n.p).applyQuaternion(n.group.quaternion.clone().invert());if(Math.abs(s.x)<(t.type=="Fence"?2.75:n.k?1.96:1.58)&&Math.abs(s.z)<(n.k?2.92:2.43)&&Math.abs(s.y)<(n.k?1.78:1.24)){A0(n,t);break}}}let e=Ve.holder;if(Ve.step(vn),e!==Ve.holder&&(Za(.35),ti(Ve.holder===pe?"COROA CAPTURADA":"RIVAL COM A COROA")),Dt&&Ve.winner){for(let t of Ve.players)t.possession=0;Ve.winner=null;return}Ve.winner&&(Vt.reset(),ii.reset(),pd(),Nn&&(Nn.gain.value=0),gu=Ve.players.map(t=>({name:t.title,slot:t.ai.slot,me:t===pe,seconds:t.possession})).sort((t,n)=>n.seconds-t.seconds),Ue?Bs.finish(gu):(ve("finalScore").style.cssText="font: bold 1.05em Bar;text-align:left;white-space:pre-line",ve("finalScore").textContent=gu.map((t,n)=>n+1+"\xBA   "+(t.me?"VOC\xCA":"CPU "+t.slot)+"   "+t.name+"   "+t.seconds.toFixed(2)+" s").join(`
`)),Cu.enter(lt,Ve.players),Gn.reset(),Fs=Co=Io=$a=Ar=!1,gs=Hi=0)}function Ab(){pd(),!Ue&&(ve("dash").hidden=_i,ve("speed").textContent=Math.round(pe.vel.length()*3.6),ve("fill").style.width=pe.boost+"%")}var vi=$t(),Mi=0,tl=!1;function Md(i){vi.copy(i.position),Mi=new mn().setFromQuaternion(new St().copy(i.orientation),"YXZ").y,Do.position.copy(vi),Do.rotation.set(0,Mi,0),tl=!1}function Eb(){Dt?yu=!0:ft?tl=!0:zs.reset()}await navigator.xr?.isSessionSupported("immersive-vr").catch(()=>!1)&&(ve("xr").hidden=!1);ve("xr").onclick=async()=>{try{Bs.prepare(),Ru(),Pr();let i=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});await dt.xr.setSession(i),Ue=!0,dt.xr.getReferenceSpace().addEventListener("reset",Eb),Dt?(yu=!0,Lr.show(Dt,!0)):zs.reset()}catch(i){alert("N\xE3o foi poss\xEDvel abrir o VR. "+i.message)}};dt.xr.addEventListener("sessionend",()=>{tl=!1,zs.close(),Bs.reset(),Rr=Ue=!1,Bt.position.set(0,0,0),Bt.quaternion.identity(),lt.scale.setScalar(1),Mu(),Go()});var h0=new St,Rb=new St().setFromAxisAngle(Sr,ms),f0=new St;function N0(i,e){let{p:t,k:n,dir:s,group:r}=pe,o=Math.atan2(s.x,s.z);if(Ve.winner){zt.root.visible=!1,r.getObjectByName("Steer").visible=!0,Cu.draw(lt,Bt,vi,Mi,Ue,No,Ve.players);return}if(zt.root.visible=ft&&_i&&pe.dead<=0,pe.group.getObjectByName("Steer").visible=!zt.root.visible,zt.root.visible&&(h0.copy(r.quaternion).multiply(Rb).invert().multiply(f0.setFromAxisAngle(Sr,o+ms)),zt.update(pe,i,rn,Ue,nd,Gn.label(pe),h0)),!(ft&&pe.dead>0)){if(_i){let a=zt.root.position.clone().applyQuaternion(r.quaternion).add(t);Ue?(Bt.rotation.set(0,o+ms-Mi,0),Bt.position.copy(a).add(Gi.clone().applyQuaternion(f0.setFromAxisAngle(Sr,o+ms))).sub(vi.clone().applyQuaternion(Bt.quaternion))):(lt.position.copy(a),lt.quaternion.copy(r.quaternion).multiply(new St().setFromAxisAngle(Sr,ms+Ir+(Er?ms:0))),lt.rotateX(-.313))}else{Xa=He.damp(Xa,Vt.target&&!Er&&xi===null&&Math.abs(Ir)<.1?-p0(Vt.angle*.65,-.61,.61):0,7,i);let a=o+Ir+(Er?0:Xa)+(Er?ms:0),l=n?7.75:6.5;lt.position.set(t.x-Math.sin(a)*l,t.y+(n===2?3.64:n?2.9:2.53),t.z-Math.cos(a)*l),br.origin.copy(t).addScaledVector(Sr,n?1.38:1.26),br.direction.subVectors(lt.position,br.origin).normalize();let c=br.origin.distanceTo(lt.position);if(o0(br,c)){let u=0,h=c;for(let f=0;f<6;f++){let d=(u+h)/2;o0(br,d)?h=d:u=d}br.at(Math.max(.1,u-.28),lt.position),lt.position.y+=1.45*(1-u/c)}lt.position.y=Math.max(lt.position.y,Si(lt.position.x,lt.position.z)+.84),lt.lookAt(mb.copy(t).add($t(Math.sin(a)*2,.02,Math.cos(a)*2)))}ft&&!Ue&&(lt.fov=He.damp(lt.fov,_i?79:pe.nitro?75:63,5,i),lt.updateProjectionMatrix()),ri.target.position.copy(t),ri.position.copy(t).add($t(-44,26,19)),No.position.copy(t)}}var d0=0,gi=0,id=0,Ha=$t(0,1,12);function Cb(i,e,t){if(Ue&&yu){let s=e.getViewerPose(dt.xr.getReferenceSpace());if(!s)return;Md(s.transform),yu=!1}if(Lr.step(e,ja()),!Dt)return;if(rn+=i,Dt==="home"){for(gi+=i;gi>=vn;)gi-=vn,U0();for(let r of kt)r.group.visible&&r.display();zt.root.visible=!1,E0(i);let s=Ve.holder?.p||Ve.spot;if(Ue)Bt.rotation.set(0,ms-Mi,0),Bt.position.set(0,13,-23).sub(vi.clone().applyQuaternion(Bt.quaternion));else{Ha.lerp(s,1-Math.exp(-i*1.8));let r=rn*.087;lt.position.set(Ha.x+Math.sin(r)*25,Ha.y+12,Ha.z-Math.cos(r)*25),lt.lookAt(Ha),lt.rotateY(.24)}ri.target.position.copy(s),ri.position.copy(s).add($t(-44,26,19)),No.position.copy(Ue?Bt.position:lt.position),ed(Ve,rn,!0,!1)}else ed(Ve,rn,!0,!1),b0(),ud.draw(rn),zt.wheel.step(D0(e),0,i,!1),N0(i,e);let n=xu.begin(t,Ue,!0);md(pe,!1),w0(),M0(),_0(pe.p,Ue||n>0),T0(pe.p,Ue||n>0),dt.render(Mt,lt),xu.end()}Go();ve("load").hidden=!0;window.lab={mapVR:Uo,touchAim:ii,manualXR:Bs,follow:Vt,contest:Ve,cab:zt,cam:lt,arsenal:Gn,props:zo,cars:kt,sim:ko,renderer:dt,get player(){return pe},get state(){return{front:Dt,track:Ao?.url,offset:Gi.toArray(),playing:ft&&!Dt,score:Oo,cockpit:_i,bot:Lt,elapsed:Ro,frames:id}}};dt.setAnimationLoop((i,e)=>{let t=Math.max(0,Math.min(.09,(i-d0)*.001));if(d0=i,id++,(!ft||Dt)&&r0.length&&dt.initTexture(r0.pop()),Dt){Cb(t,e,i);return}if(Ue&&!ft){zs.draw(e,t);return}if(Ue&&tl&&e){let r=e.getViewerPose(dt.xr.getReferenceSpace());if(r){let o=vi.clone().applyQuaternion(Bt.quaternion).add(Bt.position),a=Mi;Md(r.transform),Bt.rotation.y+=a-Mi,Bt.position.copy(o).sub(vi.clone().applyQuaternion(Bt.quaternion)),zt.wheel.reset()}}if(wb(t,e),!ve("help").hidden||Ue&&!ft)return;if(Rr&&Bs.visible){Uo.draw(pe,Ve,rn,!1);for(let r of zt.wheel.hands)r.arm.visible=r.glove.visible=!1;dt.render(Mt,lt);return}if(rn+=t,!ft&&!Ue){Pu.draw(t,lt.aspect,xi,P0);return}if(ft&&!Ve.winner&&!Rr){for(gi+=t;gi>=vn&&!Ve.winner;)gi-=vn,U0();for(let r of kt)r.group.visible&&r.display();(ld-=t)<=0&&(ve("msg").textContent=""),id%3==0&&Ab(),Tt&&(wr.frequency.setTargetAtTime(pe.k===4?78+Math.abs(pe.speed)*8+Math.abs(Hi)*26:34+Math.abs(pe.speed)*1.8+Math.abs(Hi)*13+Math.abs(pe.speed*3)%24,Tt.currentTime,.077),Nn.gain.setTargetAtTime(.038+Math.abs(Hi)*.048,Tt.currentTime,.07))}if(ft&&Ve.winner){for(gi+=t;gi>=vn;)gi-=vn,Cu.step(Ve.players,vn),ko.step();for(let r of Ve.players)r.display();Ve.spot.copy(Ve.winner.p),Nn&&(Nn.gain.value=0)}E0(t),N0(t,e);let n=Ue&&ft&&!Ve.winner&&Lt&&pe.dead<=0&&e?.getViewerPose(dt.xr.getReferenceSpace())?.transform;ed(Ve,rn,ft,!Ve.winner&&_i&&Ve.holder===pe);let s=xu.begin(i,Ue,ft);if(md(pe,!!Ve.winner),Q1(rn,pe),_0(pe.p,Ue||s>0),w0(),xb(rn),M0(),T0(pe.p,Ue||s>0),ft&&!Ve.winner){let r=zt.root.visible;zt.root.visible=!1,td(Ve,pe,Bt,null),v0.update(rn,pe,Ue,lt,s),zt.root.visible=r}a0.visible=!(pe.k===4&&zt.root.visible),Uo.draw(pe,Ve,rn,Ue&&ft&&!Rr),td(Ve,pe,Bt,n),Jf(ii.target?ii:Vt,ft&&!Er),dt.render(Mt,lt),Jf(Vt,!1),a0.visible=!0,xu.end()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
