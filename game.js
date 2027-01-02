import {ordnance} from './ordnance.js?v=1'
import {grabAngle,steeringTarget,handWeight} from './steering.js?v=2'
import {padReader,menuAxes,cross,directionRepeat,neighbor} from './gamepad.js?v=1'
const readCCPad=padReader()
import {preferences,settingsPanel,steerAxis} from './settings.js?v=3'
import {comfortState,comfortOverlay} from './comfort.js?v=1'
const userPrefs=preferences((()=>{try{return localStorage}catch{}})())
const optionsCC=userPrefs.values
import {groundPose,fenceProxy} from './grounding.js?v=1'
import {menuDirector,cameraObstacles} from './director.js?v=1'
import {drawBlocks,smoke,streets,cityCircuit,cityStart,placeItems,groundBlocks} from './district.js?v=3'
import {manete,mountManete} from './manete.js?v=1'
import {pilotFrame,sleeveSolver,jacketUpper} from './arms.js?v=1'
import {seatBase,groundCar,openCabin,cabinView} from './fit.js?v=3'
import {cockpitMirrors,rearGesture,reverseSeat} from './mirrors.js?v=2'
// One solver per hand. Angles in degrees, offsets in metres relative to the grip pivot.
function ttGrasp(model, fingers, thumb, wrist, race) {
  const palm = model.getObjectByName('Palm')
  const px = palm.position.x, wx = wrist.x, pz = palm.position.z, wz = wrist.z
  const open = [[4,7,4],[10,16,7],[13,21,10],[17,24,12]]
  const fist = [[69,86,48],[71,88,52],[74,89,54],[77,90,56]]
  const stick = [[24,46,36],[58,37,32],[48,36,31],[34,27,25]]
  const throttle = [[43,35,28],[48,34,30],[44,35,29],[36,30,24]]
  const rim = [[60,47,34],[66,52,42],[60,50,38],[48,44,33]]
  const brake = [[57,39,30],[59,37,33],[46,36,31],[31,32,26]]
  const rad = Math.PI / 180
  const mix = (a,b,t) => a+(b-a)*t
  const state = new Float64Array(21)
  const aim = (idx,target,rate,dt) => {
    const prev = state[idx]
    return state[idx] = mix(prev,target,1-Math.exp(-rate*dt))
  }
  let first = true
  return function grasp(trigger, squeeze, touch, held, secondary, near, dt) {
    dt = first ? 1 : Math.max(0,dt)
    first = false
    const pose = race ? (secondary ? brake : rim) : (secondary ? throttle : stick)
    const dx = aim(19,held ? (race ? (secondary ? -.002 : -.011) : (secondary ? .005 : 0)) : 0,31,dt)
    const dz = aim(20,held && race && !secondary ? .004 : 0,31,dt)
    palm.position.x=px+dx
    palm.position.z=pz+dz
    wrist.x=wx+(race?dx:0)
    wrist.z=wz+dz
    for(let i=0;i<4;i++) {
      const input = i===0 ? trigger : squeeze
      const finger = fingers[i]
      const splay = aim(12+i,held ? 0 : (1.45-i)*4.4*(1-input)*(near ? .45 : 1),24,dt)
      for(let j=0;j<3;j++) {
        const free = mix(open[i][j]*(near ? .63 : 1),fist[i][j],Math.pow(input, .82+j*.27))
        const press = i===0 ? trigger*(race||secondary ? 1 : (j===0?7:5)) : squeeze*.8
        const target = held ? pose[i][j]+press : free
        const idx=3*i+j
        const closing = target>state[idx]
        const rate = (i===0 ? 40 : 26+2*i) * (closing ? 1-j*.18 : .74+j*.18)
        const flex = aim(idx,target,rate,dt)
        finger[j].rotation.set(j===0?splay*rad:0,0,flex*rad)
      }
    }
    // Opposition at the base, then flexion at MCP and IP. Release tip first.
    const opp = held ? (race ? (secondary ? .78 : .62) : (secondary ? .76 : .97)) : .52*squeeze+.26*touch
    const base = aim(16,opp,27,dt)
    const knuckle = aim(17,opp*.82+.18*touch,22,dt)
    const tip = aim(18,opp*.65+.35*touch,18,dt)
    thumb[0].rotation.set(rad*mix(-39,-1,base),0,rad*mix(-38,0,base))
    thumb[1].rotation.set(rad*mix(-10,0,knuckle),0,rad*mix(0,-11,knuckle))
    thumb[2].rotation.set(0,0,rad*mix(-8,-32,tip))
  }
}

var kp=0,Hh=1,zp=2;var Wh=1,bc=2,Hi=3,In=0,jt=1,$t=2,xs=0,Qn=1,En=2,Xh=3,qh=4,Vp=5,Os=100,Gp=101,Hp=102,Wp=103,Xp=104,qp=200,Yp=201,Zp=202,Kp=203,nc=204,ic=205,$p=206,jp=207,Qp=208,Jp=209,em=210,tm=211,nm=212,im=213,sm=214,Sc=0,Tc=1,wc=2,ur=3,Ac=4,Ec=5,Rc=6,Cc=7,Ic=0,rm=1,om=2,ys=0,am=1,lm=2,cm=3,Pc=4,um=5,hm=6,fm=7,Ph="attached",dm="detached",Yh=300,Tr=301,wr=302,Lc=303,Dc=304,Ga=306,vn=1e3,Ni=1001,Eo=1002,hn=1003,Uc=1004;var Ar=1005;var St=1006,Fo=1007;var Rn=1008,Zh=1008,wi=1009,Kh=1010,$h=1011,Bo=1012,Nc=1013,zs=1014,si=1015,ko=1016,Oc=1017,Fc=1018,zo=1020,jh=35902,Qh=35899,Jh=1021,ef=1022,Xn=1023,Ro=1026,Vo=1027,Go=1028,Bc=1029,tf=1030,kc=1031;var zc=1033,Ha=33776,Wa=33777,Xa=33778,qa=33779,Vc=35840,Gc=35841,Hc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,Zc=37808,Kc=37809,$c=37810,jc=37811,Qc=37812,Jc=37813,eu=37814,tu=37815,nu=37816,iu=37817,su=37818,ru=37819,ou=37820,au=37821,lu=36492,cu=36494,uu=36495,hu=36283,fu=36284,du=36285,pu=36286;var hr=2300,fr=2301,tc=2302,Lh=2400,Dh=2401,Uh=2402,pm=2500;var nf=0,Ya=1,Ho=2,mm=3200,gm=3201;var mu=0,xm=1,vs="",je="srgb",fn="srgb-linear",Sa="linear",Rt="srgb";var cr=7680;var Nh=519,ym=512,vm=513,_m=514,sf=515,Mm=516,bm=517,Sm=518,Tm=519,sc=35044,_s=35048;var rf="300 es",Mi=2e3,Ta=2001;var us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qd=1234567,Ma=Math.PI/180,dr=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function of(i,e){return(i%e+e)%e}function Dx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ux(i,e,t){return i!==e?(t-i)/(e-i):0}function ba(i,e,t){return(1-t)*i+t*e}function Nx(i,e,t,n){return ba(i,e,1-Math.exp(-t*n))}function Ox(i,e=1){return e-Math.abs(of(i,e*2)-e)}function Fx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function kx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zx(i,e){return i+Math.random()*(e-i)}function Vx(i){return i*(.5-Math.random())}function Gx(i){i!==void 0&&(Qd=i);let e=Qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hx(i){return i*Ma}function Wx(i){return i*dr}function Xx(i){return(i&i-1)===0&&i!==0}function qx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var He={DEG2RAD:Ma,RAD2DEG:dr,generateUUID:bi,clamp:nt,euclideanModulo:of,mapLinear:Dx,inverseLerp:Ux,lerp:ba,damp:Nx,pingpong:Ox,smoothstep:Fx,smootherstep:Bx,randInt:kx,randFloat:zx,randFloatSpread:Vx,seededRandom:Gx,degToRad:Hx,radToDeg:Wx,isPowerOfTwo:Xx,ceilPowerOfTwo:qx,floorPowerOfTwo:Yx,setQuaternionFromProperEuler:Zx,normalize:Et,denormalize:_i},Ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let w=Math.sqrt(M),S=Math.atan2(w,p*v);m=Math.sin(m*S)/w,a=Math.sin(a*S)/w}let y=a*v;if(c=c*m+f*y,l=l*m+d*y,u=u*m+g*y,h=h*m+x*y,m===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new D,Jd=new dt,it=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],M=s[4],y=s[7],w=s[2],S=s[5],E=s[8];return r[0]=o*x+a*v+c*w,r[3]=o*m+a*M+c*S,r[6]=o*p+a*y+c*E,r[1]=l*x+u*v+h*w,r[4]=l*m+u*M+h*S,r[7]=l*p+u*y+h*E,r[2]=f*x+d*v+g*w,r[5]=f*m+d*M+g*S,r[8]=f*p+d*y+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ih.makeScale(e,t)),this}rotate(e){return this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ih=new it;function af(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wm(){let i=Co("canvas");return i.style.display="block",i}var ep={};function Io(i){i in ep||(ep[i]=!0,console.warn(i))}function Am(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var tp=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),np=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kx(){let i={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=Ao(s.r),s.g=Ao(s.g),s.b=Ao(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Io("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Io("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fn]:{primaries:e,whitePoint:n,transfer:Sa,toXYZ:tp,fromXYZ:np,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:tp,fromXYZ:np,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var ft=Kx();function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ro,rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ro===void 0&&(ro=Co("canvas")),ro.width=e.width,ro.height=e.height;let s=ro.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ro}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Co("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cs(t[n]/255)*255):t[n]=cs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$x=0,Po=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sh(s[o].image)):r.push(sh(s[o]))}else r=sh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jx=0,rh=new D,tn=class i extends us{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=St,o=Rn,a=Xn,c=wi,l=i.DEFAULT_ANISOTROPY,u=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=bi(),this.name="",this.source=new Po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Yh;tn.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(d+1)/2,w=(p+1)/2,S=(u+f)/4,E=(h+x)/4,C=(g+m)/4;return M>y&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=E/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=C/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=E/r,s=C/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oc=class extends us{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new tn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Po(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wa=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),El.copy(n.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ua),Rl.subVectors(this.max,ua),oo.subVectors(e.a,ua),ao.subVectors(e.b,ua),lo.subVectors(e.c,ua),Is.subVectors(ao,oo),Ps.subVectors(lo,ao),rr.subVectors(oo,lo);let t=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-rr.z,rr.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,rr.z,0,-rr.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-rr.y,rr.x,0];return!oh(t,oo,ao,lo,Rl)||(t=[1,0,0,0,1,0,0,0,1],!oh(t,oo,ao,lo,Rl))?!1:(Cl.crossVectors(Is,Ps),t=[Cl.x,Cl.y,Cl.z],oh(t,oo,ao,lo,Rl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new D,new D,new D,new D,new D,new D,new D,new D],xi=new D,El=new dn,oo=new D,ao=new D,lo=new D,Is=new D,Ps=new D,rr=new D,ua=new D,Rl=new D,Cl=new D,or=new D;function oh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){or.fromArray(i,r);let a=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),c=e.dot(or),l=t.dot(or),u=n.dot(or);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Qx=new dn,ha=new D,ah=new D,Pn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ha.subVectors(e,this.center);let t=ha.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ha,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ha.copy(e.center).add(ah)),this.expandByPoint(ha.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},is=new D,lh=new D,Il=new D,Ls=new D,ch=new D,Pl=new D,uh=new D,Ln=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lh.copy(e).add(t).multiplyScalar(.5),Il.copy(t).sub(e).normalize(),Ls.copy(this.origin).sub(lh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Il),a=Ls.dot(this.direction),c=-Ls.dot(Il),l=Ls.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lh).addScaledVector(Il,f),d}intersectSphere(e,t){is.subVectors(e.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,s,r){ch.subVectors(t,e),Pl.subVectors(n,e),uh.crossVectors(ch,Pl);let o=this.direction.dot(uh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ls.subVectors(this.origin,e);let c=a*this.direction.dot(Pl.crossVectors(Ls,Pl));if(c<0)return null;let l=a*this.direction.dot(ch.cross(Ls));if(l<0||c+l>o)return null;let u=-a*Ls.dot(uh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/co.setFromMatrixColumn(e,0).length(),r=1/co.setFromMatrixColumn(e,1).length(),o=1/co.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jx,e,ey)}lookAt(e,t,n){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Ds.crossVectors(n,Hn),Ds.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Ds.crossVectors(n,Hn)),Ds.normalize(),Ll.crossVectors(Hn,Ds),s[0]=Ds.x,s[4]=Ll.x,s[8]=Hn.x,s[1]=Ds.y,s[5]=Ll.y,s[9]=Hn.y,s[2]=Ds.z,s[6]=Ll.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],M=n[7],y=n[11],w=n[15],S=s[0],E=s[4],C=s[8],_=s[12],b=s[1],R=s[5],P=s[9],L=s[13],k=s[2],V=s[6],G=s[10],j=s[14],q=s[3],F=s[7],X=s[11],Y=s[15];return r[0]=o*S+a*b+c*k+l*q,r[4]=o*E+a*R+c*V+l*F,r[8]=o*C+a*P+c*G+l*X,r[12]=o*_+a*L+c*j+l*Y,r[1]=u*S+h*b+f*k+d*q,r[5]=u*E+h*R+f*V+d*F,r[9]=u*C+h*P+f*G+d*X,r[13]=u*_+h*L+f*j+d*Y,r[2]=g*S+x*b+m*k+p*q,r[6]=g*E+x*R+m*V+p*F,r[10]=g*C+x*P+m*G+p*X,r[14]=g*_+x*L+m*j+p*Y,r[3]=v*S+M*b+y*k+w*q,r[7]=v*E+M*R+y*V+w*F,r[11]=v*C+M*P+y*G+w*X,r[15]=v*_+M*L+y*j+w*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=h*m*l-x*f*l+x*c*d-a*m*d-h*c*p+a*f*p,M=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,y=u*x*l-g*h*l+g*a*d-o*x*d-u*a*p+o*h*p,w=g*h*c-u*x*c-g*a*f+o*x*f+u*a*m-o*h*m,S=t*v+n*M+s*y+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=v*E,e[1]=(x*f*r-h*m*r-x*s*d+n*m*d+h*s*p-n*f*p)*E,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*E,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*E,e[4]=M*E,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*E,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*E,e[8]=y*E,e[9]=(g*h*r-u*x*r-g*n*d+t*x*d+u*n*p-t*h*p)*E,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*E,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*E,e[12]=w*E,e[13]=(u*x*s-g*h*s+g*n*f-t*x*f-u*n*m+t*h*m)*E,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*E,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,v=c*l,M=c*u,y=c*h,w=n.x,S=n.y,E=n.z;return s[0]=(1-(x+p))*w,s[1]=(d+y)*w,s[2]=(g-M)*w,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(g+M)*E,s[9]=(m-v)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=co.set(s[0],s[1],s[2]).length(),o=co.set(s[4],s[5],s[6]).length(),a=co.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yi.copy(this);let l=1/r,u=1/o,h=1/a;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,t.setFromRotationMatrix(yi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Mi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Mi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ta)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Mi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Mi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ta)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},co=new D,yi=new Ve,Jx=new D(0,0,0),ey=new D(1,1,1),Ds=new D,Ll=new D,Hn=new D,ip=new Ve,sp=new dt,_n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ip.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ip,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sp.setFromEuler(this),this.setFromQuaternion(sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ty=0,rp=new D,uo=new dt,ss=new Ve,Dl=new D,fa=new D,ny=new D,iy=new dt,op=new D(1,0,0),ap=new D(0,1,0),lp=new D(0,0,1),cp={type:"added"},sy={type:"removed"},ho={type:"childadded",child:null},hh={type:"childremoved",child:null},pt=class i extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new _n,n=new dt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new it}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.multiply(uo),this}rotateOnWorldAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.premultiply(uo),this}rotateX(e){return this.rotateOnAxis(op,e)}rotateY(e){return this.rotateOnAxis(ap,e)}rotateZ(e){return this.rotateOnAxis(lp,e)}translateOnAxis(e,t){return rp.copy(e).applyQuaternion(this.quaternion),this.position.add(rp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(op,e)}translateY(e){return this.translateOnAxis(ap,e)}translateZ(e){return this.translateOnAxis(lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dl.copy(e):Dl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(fa,Dl,this.up):ss.lookAt(Dl,fa,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),uo.setFromRotationMatrix(ss),this.quaternion.premultiply(uo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cp),ho.child=e,this.dispatchEvent(ho),ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sy),hh.child=e,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cp),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,ny),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,iy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};pt.DEFAULT_UP=new D(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new D,rs=new D,fh=new D,os=new D,fo=new D,po=new D,up=new D,dh=new D,ph=new D,mh=new D,gh=new _t,xh=new _t,yh=new _t,ls=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vi.subVectors(e,t),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vi.subVectors(s,t),rs.subVectors(n,t),fh.subVectors(e,t);let o=vi.dot(vi),a=vi.dot(rs),c=vi.dot(fh),l=rs.dot(rs),u=rs.dot(fh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,os.x),c.addScaledVector(o,os.y),c.addScaledVector(a,os.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return gh.setScalar(0),xh.setScalar(0),yh.setScalar(0),gh.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,n),yh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gh,r.x),o.addScaledVector(xh,r.y),o.addScaledVector(yh,r.z),o}static isFrontFacing(e,t,n,s){return vi.subVectors(n,t),rs.subVectors(e,t),vi.cross(rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),vi.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;fo.subVectors(s,n),po.subVectors(r,n),dh.subVectors(e,n);let c=fo.dot(dh),l=po.dot(dh);if(c<=0&&l<=0)return t.copy(n);ph.subVectors(e,s);let u=fo.dot(ph),h=po.dot(ph);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(fo,o);mh.subVectors(e,r);let d=fo.dot(mh),g=po.dot(mh);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(po,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return up.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(up,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(fo,o).addScaledVector(po,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},Ul={h:0,s:0,l:0};function vh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=of(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vh(o,r,e+1/3),this.g=vh(o,r,e),this.b=vh(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=je){let n=Em[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=je){return ft.workingToColorSpace(yn.copy(this),e),Math.round(nt(yn.r*255,0,255))*65536+Math.round(nt(yn.g*255,0,255))*256+Math.round(nt(yn.b*255,0,255))}getHexString(e=je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=je){ft.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==je?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+t,Us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Us),e.getHSL(Ul);let n=ba(Us.h,Ul.h,t),s=ba(Us.s,Ul.s,t),r=ba(Us.l,Ul.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new ke;ke.NAMES=Em;var ry=0,Mn=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Qn,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qn&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==ic&&(n.blendDst=this.blendDst),this.blendEquation!==Os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ge=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new D,Nl=new Ye,oy=0,gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nl.fromBufferAttribute(this,t),Nl.applyMatrix3(e),this.setXY(t,Nl.x,Nl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_i(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_i(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_i(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sc&&(e.usage=this.usage),e}};var Aa=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ea=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ay=0,jn=new Ve,_h=new pt,mo=new D,Wn=new dn,da=new dn,an=new D,Mt=class i extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(af(e)?Ea:Aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return _h.lookAt(e),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];da.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Wn.min,da.min),Wn.expandByPoint(an),an.addVectors(Wn.max,da.max),Wn.expandByPoint(an)):(Wn.expandByPoint(da.min),Wn.expandByPoint(da.max))}Wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)an.fromBufferAttribute(a,l),c&&(mo.fromBufferAttribute(e,l),an.add(mo)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new D,c[C]=new D;let l=new D,u=new D,h=new D,f=new Ye,d=new Ye,g=new Ye,x=new D,m=new D;function p(C,_,b){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(R),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(R),a[C].add(x),a[_].add(x),a[b].add(x),c[C].add(m),c[_].add(m),c[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,_=v.length;C<_;++C){let b=v[C],R=b.start,P=b.count;for(let L=R,k=R+P;L<k;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let M=new D,y=new D,w=new D,S=new D;function E(C){w.fromBufferAttribute(s,C),S.copy(w);let _=a[C];M.copy(_),M.sub(w.multiplyScalar(w.dot(_))).normalize(),y.crossVectors(S,_);let R=y.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,R)}for(let C=0,_=v.length;C<_;++C){let b=v[C],R=b.start,P=b.count;for(let L=R,k=R+P;L<k;L+=3)E(e.getX(L+0)),E(e.getX(L+1)),E(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new gt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hp=new Ve,ar=new Ln,Ol=new Pn,fp=new D,Fl=new D,Bl=new D,kl=new D,Mh=new D,zl=new D,dp=new D,Vl=new D,Pe=class extends pt{constructor(e=new Mt,t=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){zl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Mh.fromBufferAttribute(h,e),o?zl.addScaledVector(Mh,u):zl.addScaledVector(Mh.sub(t),u))}t.add(zl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(Ol.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Ol,fp)===null||ar.origin.distanceToSquared(fp)>(e.far-e.near)**2))&&(hp.copy(r).invert(),ar.copy(e.ray).applyMatrix4(hp),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,w=M;y<w;y+=3){let S=a.getX(y),E=a.getX(y+1),C=a.getX(y+2);s=Gl(this,p,e,n,l,u,h,S,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Gl(this,o,e,n,l,u,h,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,w=M;y<w;y+=3){let S=y,E=y+1,C=y+2;s=Gl(this,p,e,n,l,u,h,S,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,M=m+1,y=m+2;s=Gl(this,o,e,n,l,u,h,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ly(i,e,t,n,s,r,o,a){let c;if(e.side===jt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===In,a),c===null)return null;Vl.copy(a),Vl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Vl);return l<t.near||l>t.far?null:{distance:l,point:Vl.clone(),object:i}}function Gl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Fl),i.getVertexPosition(c,Bl),i.getVertexPosition(l,kl);let u=ly(i,e,t,n,Fl,Bl,kl,dp);if(u){let h=new D;ls.getBarycoord(dp,Fl,Bl,kl,h),s&&(u.uv=ls.getInterpolatedAttribute(s,a,c,l,h,new Ye)),r&&(u.uv1=ls.getInterpolatedAttribute(r,a,c,l,h,new Ye)),o&&(u.normal=ls.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};ls.getNormal(Fl,Bl,kl,f.normal),u.face=f,u.barycoord=h}return u}var pn=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function g(x,m,p,v,M,y,w,S,E,C,_){let b=y/E,R=w/C,P=y/2,L=w/2,k=S/2,V=E+1,G=C+1,j=0,q=0,F=new D;for(let X=0;X<G;X++){let Y=X*R-L;for(let ae=0;ae<V;ae++){let re=ae*b-P;F[x]=re*v,F[m]=Y*M,F[p]=k,l.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[p]=S>0?1:-1,u.push(F.x,F.y,F.z),h.push(ae/E),h.push(1-X/C),j+=1}}for(let X=0;X<C;X++)for(let Y=0;Y<E;Y++){let ae=f+Y+V*X,re=f+Y+V*(X+1),se=f+(Y+1)+V*(X+1),B=f+(Y+1)+V*X;c.push(ae,re,B),c.push(re,se,B),q+=6}a.addGroup(d,q,_),d+=q,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=Er(i[t]);for(let s in n)e[s]=n[s]}return e}function cy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Rm={clone:Er,merge:Sn},uy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uy,this.fragmentShader=hy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=cy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ra=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ns=new D,pp=new Ye,mp=new Ye,kt=class extends Ra{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,pp,mp),t.subVectors(mp,pp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ma*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},go=-90,xo=1,lc=class extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(go,xo,e,t);s.layers=this.layers,this.add(s);let r=new kt(go,xo,e,t);r.layers=this.layers,this.add(r);let o=new kt(go,xo,e,t);o.layers=this.layers,this.add(o);let a=new kt(go,xo,e,t);a.layers=this.layers,this.add(a);let c=new kt(go,xo,e,t);c.layers=this.layers,this.add(c);let l=new kt(go,xo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ca=class extends tn{constructor(e=[],t=Tr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cc=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:xs});r.uniforms.tEquirect.value=t;let o=new Pe(s,r),a=t.minFilter;return t.minFilter===Rn&&(t.minFilter=St),new lc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},rt=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},fy={type:"move"},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Si=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wn=new D,Fs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_i(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ei=class extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yo,pa=new D,vo=new D,_o=new D,Mo=new Ye,ma=new Ye,Cm=new Ve,Hl=new D,ga=new D,Wl=new D,gp=new Ye,bh=new Ye,xp=new Ye,Ti=class extends pt{constructor(e=new ei){if(super(),this.isSprite=!0,this.type="Sprite",yo===void 0){yo=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mr(t,5);yo.setIndex([0,1,2,0,2,3]),yo.setAttribute("position",new Fs(n,3,0,!1)),yo.setAttribute("uv",new Fs(n,2,3,!1))}this.geometry=yo,this.material=e,this.center=new Ye(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vo.setFromMatrixScale(this.matrixWorld),Cm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_o.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vo.multiplyScalar(-_o.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Xl(Hl.set(-.5,-.5,0),_o,o,vo,s,r),Xl(ga.set(.5,-.5,0),_o,o,vo,s,r),Xl(Wl.set(.5,.5,0),_o,o,vo,s,r),gp.set(0,0),bh.set(1,0),xp.set(1,1);let a=e.ray.intersectTriangle(Hl,ga,Wl,!1,pa);if(a===null&&(Xl(ga.set(-.5,.5,0),_o,o,vo,s,r),bh.set(0,1),a=e.ray.intersectTriangle(Hl,Wl,ga,!1,pa),a===null))return;let c=e.ray.origin.distanceTo(pa);c<e.near||c>e.far||t.push({distance:c,point:pa.clone(),uv:ls.getInterpolation(pa,Hl,ga,Wl,gp,bh,xp,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Xl(i,e,t,n,s,r){Mo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ma.x=r*Mo.x-s*Mo.y,ma.y=s*Mo.x+r*Mo.y):ma.copy(Mo),i.copy(e),i.x+=ma.x,i.y+=ma.y,i.applyMatrix4(Cm)}var yp=new D,vp=new _t,_p=new _t,dy=new D,Mp=new Ve,ql=new D,Sh=new Pn,bp=new Ve,Th=new Ln,Ia=class extends Pe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ph,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ql),this.boundingBox.expandByPoint(ql)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ql),this.boundingSphere.expandByPoint(ql)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sh.copy(this.boundingSphere),Sh.applyMatrix4(s),e.ray.intersectsSphere(Sh)!==!1&&(bp.copy(s).invert(),Th.copy(e.ray).applyMatrix4(bp),!(this.boundingBox!==null&&Th.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Th)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;vp.fromBufferAttribute(s.attributes.skinIndex,e),_p.fromBufferAttribute(s.attributes.skinWeight,e),yp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=_p.getComponent(r);if(o!==0){let a=vp.getComponent(r);Mp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(dy.copy(yp).applyMatrix4(Mp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Uo=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ti=class extends tn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=hn,u=hn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sp=new Ve,py=new Ve,Pa=class i{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:py;Sp.multiplyMatrices(a,t[r]),Sp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ti(t,e,e,Xn,si);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Uo),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ni=class extends gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bo=new Ve,Tp=new Ve,Yl=[],wp=new dn,my=new Ve,xa=new Pe,ya=new Pn,nn=class extends Pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,my)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bo),wp.copy(e.boundingBox).applyMatrix4(bo),this.boundingBox.union(wp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bo),ya.copy(e.boundingSphere).applyMatrix4(bo),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),e.ray.intersectsSphere(ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bo),Tp.multiplyMatrices(n,bo),xa.matrixWorld=Tp,xa.raycast(e,Yl);for(let o=0,a=Yl.length;o<a;o++){let c=Yl[o];c.instanceId=r,c.object=this,t.push(c)}Yl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ti(new Float32Array(s*this.count),s,this.count,Go,si));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wh=new D,gy=new D,xy=new it,Ui=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=wh.subVectors(n,t).cross(gy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xy.getNormalMatrix(e),s=this.coplanarPoint(wh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},lr=new Pn,yy=new Ye(.5,.5),Zl=new D,Bs=class{constructor(e=new Ui,t=new Ui,n=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],M=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-o,d-u,p-g,w-v).normalize(),s[1].setComponents(l+o,d+u,p+g,w+v).normalize(),s[2].setComponents(l+a,d+h,p+x,w+M).normalize(),s[3].setComponents(l-a,d-h,p-x,w-M).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,w-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,w-y).normalize(),t===Mi)s[5].setComponents(l+c,d+f,p+m,w+y).normalize();else if(t===Ta)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);let t=yy.distanceTo(e.center);return lr.radius=.7071067811865476+t,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Zl.x=s.normal.x>0?e.max.x:e.min.x,Zl.y=s.normal.y>0?e.max.y:e.min.y,Zl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ks=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uc=new D,hc=new D,Ap=new Ve,va=new Ln,Kl=new Pn,Ah=new D,Ep=new D,hs=class extends pt{constructor(e=new Mt,t=new ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)uc.fromBufferAttribute(t,s-1),hc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=uc.distanceTo(hc);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kl.copy(n.boundingSphere),Kl.applyMatrix4(s),Kl.radius+=r,e.ray.intersectsSphere(Kl)===!1)return;Ap.copy(s).invert(),va.copy(e.ray).applyMatrix4(Ap);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=u.getX(x),v=u.getX(x+1),M=$l(this,e,va,c,p,v,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=$l(this,e,va,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=$l(this,e,va,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=$l(this,e,va,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $l(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(uc.fromBufferAttribute(a,s),hc.fromBufferAttribute(a,r),t.distanceSqToSegment(uc,hc,Ah,Ep)>n)return;Ah.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ah);if(!(l<e.near||l>e.far))return{distance:l,point:Ep.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Rp=new D,Cp=new D,La=class extends hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Rp.fromBufferAttribute(t,s),Cp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rp.distanceTo(Cp);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Da=class extends hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},No=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ip=new Ve,Oh=new Ln,jl=new Pn,Ql=new D,gr=class extends pt{constructor(e=new Mt,t=new No){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(s),jl.radius+=r,e.ray.intersectsSphere(jl)===!1)return;Ip.copy(s).invert(),Oh.copy(e.ray).applyMatrix4(Ip);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Ql.fromBufferAttribute(h,m),Pp(Ql,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ql.fromBufferAttribute(h,g),Pp(Ql,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pp(i,e,t,n,s,r,o){let a=Oh.distanceSqToPoint(i);if(a<t){let c=new D;Oh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var mt=class extends tn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ua=class extends tn{constructor(e,t,n=zs,s,r,o,a=hn,c=hn,l,u=Ro,h=1){if(u!==Ro&&u!==Vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Po(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Na=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Dn=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function v(){let y=new D,w=new D,S=0,E=(t-e)/n;for(let C=0;C<=r;C++){let _=[],b=C/r,R=b*(t-e)+e;for(let P=0;P<=s;P++){let L=P/s,k=L*c+a,V=Math.sin(k),G=Math.cos(k);w.x=R*V,w.y=-b*n+m,w.z=R*G,h.push(w.x,w.y,w.z),y.set(V,E,G).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-b),_.push(g++)}x.push(_)}for(let C=0;C<s;C++)for(let _=0;_<r;_++){let b=x[_][C],R=x[_+1][C],P=x[_+1][C+1],L=x[_][C+1];(e>0||_!==0)&&(u.push(b,R,L),S+=3),(t>0||_!==r-1)&&(u.push(R,P,L),S+=3)}l.addGroup(p,S,0),p+=S}function M(y){let w=g,S=new Ye,E=new D,C=0,_=y===!0?e:t,b=y===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let R=g;for(let P=0;P<=s;P++){let k=P/s*c+a,V=Math.cos(k),G=Math.sin(k);E.x=_*G,E.y=m*b,E.z=_*V,h.push(E.x,E.y,E.z),f.push(0,b,0),S.x=V*.5+.5,S.y=G*.5*b+.5,d.push(S.x,S.y),g++}for(let P=0;P<s;P++){let L=w+P,k=R+P;y===!0?u.push(k,k+1,L):u.push(k+1,k,L),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fc=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new D,y=new D,w=new D;for(let S=0;S<t.length;S+=3)d(t[S+0],M),d(t[S+1],y),d(t[S+2],w),c(M,y,w,v)}function c(v,M,y,w){let S=w+1,E=[];for(let C=0;C<=S;C++){E[C]=[];let _=v.clone().lerp(y,C/S),b=M.clone().lerp(y,C/S),R=S-C;for(let P=0;P<=R;P++)P===0&&C===S?E[C][P]=_:E[C][P]=_.clone().lerp(b,P/R)}for(let C=0;C<S;C++)for(let _=0;_<2*(S-C)-1;_++){let b=Math.floor(_/2);_%2===0?(f(E[C][b+1]),f(E[C+1][b]),f(E[C][b])):(f(E[C][b+1]),f(E[C+1][b+1]),f(E[C+1][b]))}}function l(v){let M=new D;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let v=new D;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;o.push(y,1-w)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],w=o[v+4],S=Math.max(M,y,w),E=Math.min(M,y,w);S>.9&&E<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let v=new D,M=new D,y=new D,w=new D,S=new Ye,E=new Ye,C=new Ye;for(let _=0,b=0;_<r.length;_+=9,b+=6){v.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),S.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),w.copy(v).add(M).add(y).divideScalar(3);let R=m(w);x(S,b+0,v,R),x(E,b+2,M,R),x(C,b+4,y,R)}}function x(v,M,y,w){w<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Oa=class i extends fc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var lt=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let M=0;M<l;M++){let y=M*h-r;g.push(y,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let M=v+l*p,y=v+l*(p+1),w=v+1+l*(p+1),S=v+1+l*p;d.push(M,y,S),d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xr=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/s,d=new D,g=new Ye;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,M=v,y=v+n+1,w=v+n+2,S=v+1;a.push(M,y,S),a.push(y,w,S)}}this.setIndex(a),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Un=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new D,f=new D,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],M=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let S=w/t;h.x=-e*Math.cos(s+S*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+S*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(S+y,1-M),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let M=u[p][v+1],y=u[p][v],w=u[p+1][v],S=u[p+1][v+1];(p!==0||o>0)&&d.push(M,y,S),(p!==n-1||c<Math.PI)&&d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yr=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new D,h=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Kt=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends Kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ii=class extends Mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dc=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pc=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _y(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Lp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Im(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mc=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:r=e,a=2*t-n;break;case Uh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dh:o=e,c=2*n-t;break;case Uh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+v*o[l+w]+M*o[c+w]+y*o[h+w];return r}},gc=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},xc=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jl(t,this.TimeBufferType),this.values=Jl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jl(e.times,Array),values:Jl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case tc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&vy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=fr;var ds=class extends Nn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=hr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="color";var Fi=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Fi.prototype.ValueTypeName="number";var yc=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)dt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Bi=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}};Bi.prototype.ValueTypeName="quaternion";Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Nn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=hr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};ki.prototype.ValueTypeName="vector";var Ba=class{constructor(e="",t=-1,n=[],s=pm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(by(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Nn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=_y(c);c=Lp(c,1,u),l=Lp(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Fi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,x){if(d.length!==0){let m=[],p=[];Im(d,m,p,g),m.length!==0&&x.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let M=f[g];m.push(M.time),p.push(M.morphTarget===x?1:0)}s.push(new Fi(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(ki,d+".position",f,"pos",s),n(Bi,d+".quaternion",f,"rot",s),n(ki,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function My(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return ki;case"color":return Fa;case"quaternion":return Bi;case"bool":case"boolean":return ds;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function by(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=My(i.type);if(i.times===void 0){let t=[],n=[];Im(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},vc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pm=new vc,zi=class{constructor(e){this.manager=e!==void 0?e:Pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var as={},Fh=class extends Error{constructor(e,t){super(e),this.response=t}},Oo=class extends zi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Oi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(as[e]!==void 0){as[e].push({onLoad:t,onProgress:n,onError:s});return}as[e]=[],as[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=as[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){v();function v(){h.read().then(({done:M,value:y})=>{if(M)p.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let S=0,E=u.length;S<E;S++){let C=u[S];C.onProgress&&C.onProgress(w)}p.enqueue(y),v()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Fh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Oi.add(`file:${e}`,l);let u=as[e];delete as[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=as[e];if(u===void 0)throw this.manager.itemError(e),l;delete as[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var So=new WeakMap,_c=class extends zi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=So.get(o);h===void 0&&(h=[],So.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Co("img");function c(){u(),t&&t(this);let h=So.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}So.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Oi.remove(`image:${e}`);let f=So.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}So.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ms=class extends zi{constructor(e){super(e)}load(e,t,n,s){let r=new tn,o=new _c(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},vr=class extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_r=class extends vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Eh=new Ve,Dp=new D,Up=new D,ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Dp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dp),Up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Up),t.updateMatrixWorld(),Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bh=class extends ka{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Mr=class extends vr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Bh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Np=new Ve,_a=new D,Rh=new D,kh=class extends ka{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ye(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_a.setFromMatrixPosition(e.matrixWorld),n.position.copy(_a),Rh.copy(n.position),Rh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Rh),n.updateMatrixWorld(),s.makeTranslation(-_a.x,-_a.y,-_a.z),Np.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Np,n.coordinateSystem,n.reversedDepth)}},Vi=class extends vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},br=class extends Ra{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zh=class extends ka{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Sr=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ch=new WeakMap,za=class extends zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Ch.has(o)===!0)s&&s(Ch.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Oi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ch.set(c,l),Oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mc=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var cf="\\[\\]\\.:\\/",Sy=new RegExp("["+cf+"]","g"),uf="[^"+cf+"]",Ty="[^"+cf.replace("\\.","")+"]",wy=/((?:WC+[\/:])*)/.source.replace("WC",uf),Ay=/(WCOD+)?/.source.replace("WCOD",Ty),Ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uf),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uf),Cy=new RegExp("^"+wy+Ay+Ey+Ry+"$"),Iy=["material","materials","bones","map"],Vh=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sy,"")}static parseTrackName(e){let t=Cy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Iy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Vh;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IS=new Float32Array(1);var Op=new Ve,An=class{constructor(e,t,n=0,s=1/0){this.ray=new Ln(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Lo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Op.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Op),this}intersectObject(e,t=!0,n=[]){return Gh(e,this,n,t),n.sort(Fp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Gh(e[s],this,n,t);return n.sort(Fp),n}};function Fp(i,e){return i.distance-e.distance}function Gh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Gh(r[o],e,t,!0)}}var Bp=new D,ec=new D,To=new D,wo=new D,Ih=new D,Py=new D,Ly=new D,Va=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Bp.subVectors(e,this.start),ec.subVectors(this.end,this.start);let n=ec.dot(ec),r=ec.dot(Bp)/n;return t&&(r=nt(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Py,n=Ly){let s=10000000000000001e-32,r,o,a=this.start,c=e.start,l=this.end,u=e.end;To.subVectors(l,a),wo.subVectors(u,c),Ih.subVectors(a,c);let h=To.dot(To),f=wo.dot(wo),d=wo.dot(Ih);if(h<=s&&f<=s)return t.copy(a),n.copy(c),t.sub(n),t.dot(t);if(h<=s)r=0,o=d/f,o=nt(o,0,1);else{let g=To.dot(Ih);if(f<=s)o=0,r=nt(-g/h,0,1);else{let x=To.dot(wo),m=h*f-x*x;m!==0?r=nt((x*d-g*f)/m,0,1):r=0,o=(x*r+d)/f,o<0?(o=0,r=nt(-g/h,0,1)):o>1&&(o=1,r=nt((x-g)/h,0,1))}}return t.copy(a).add(To.multiplyScalar(r)),n.copy(c).add(wo.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function hf(i,e,t,n){let s=Dy(n);switch(t){case Jh:return i*e;case Go:return i*e/s.components*s.byteLength;case Bc:return i*e/s.components*s.byteLength;case tf:return i*e*2/s.components*s.byteLength;case kc:return i*e*2/s.components*s.byteLength;case ef:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case zc:return i*e*4/s.components*s.byteLength;case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(e,8)/4;case Vc:case Hc:return Math.max(i,8)*Math.max(e,8)/2;case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case su:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ru:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ou:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case au:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lu:case cu:case uu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hu:case fu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case du:case pu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dy(i){switch(i){case wi:case Kh:return{byteLength:1,components:1};case Bo:case $h:case ko:return{byteLength:2,components:1};case Oc:case Fc:return{byteLength:2,components:4};case zs:case Nc:case si:return{byteLength:4,components:1};case jh:case Qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tg(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ny(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Oy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fy=`#ifdef USE_ALPHAHASH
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
#endif`,By=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ky=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gy=`#ifdef USE_AOMAP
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
#endif`,Hy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wy=`#ifdef USE_BATCHING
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
#endif`,Xy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ky=`#ifdef USE_IRIDESCENCE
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
#endif`,$y=`#ifdef USE_BUMPMAP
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
#endif`,jy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rv=`#define PI 3.141592653589793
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
} // validated`,ov=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,av=`vec3 transformedNormal = objectNormal;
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
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",dv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_v=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sv=`#ifdef USE_GRADIENTMAP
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
}`,Tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ev=`uniform bool receiveShadow;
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
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dv=`PhysicalMaterial material;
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
#endif`,Uv=`struct PhysicalMaterial {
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
}`,Nv=`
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xv=`#if defined( USE_POINTS_UV )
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
#endif`,qv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$v=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jv=`#ifdef USE_MORPHTARGETS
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
#endif`,Qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s_=`#ifdef USE_NORMALMAP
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
#endif`,r_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,__=`float getShadowMask() {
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
}`,M_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,S_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,w_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O_=`uniform sampler2D t2D;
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`#include <common>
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
}`,G_=`#if DEPTH_PACKING == 3200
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
}`,H_=`#define DISTANCE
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
}`,W_=`#define DISTANCE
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`uniform float scale;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,K_=`#include <common>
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
}`,$_=`uniform vec3 diffuse;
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
}`,j_=`#define LAMBERT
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
}`,Q_=`#define LAMBERT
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
}`,J_=`#define MATCAP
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
}`,e1=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,n1=`#define NORMAL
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
}`,i1=`#define PHONG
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
}`,s1=`#define PHONG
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
}`,r1=`#define STANDARD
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
}`,o1=`#define STANDARD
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
}`,a1=`#define TOON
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
}`,l1=`#define TOON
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
}`,c1=`uniform float size;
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
}`,u1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,f1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,p1=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Oy,alphahash_pars_fragment:Fy,alphamap_fragment:By,alphamap_pars_fragment:ky,alphatest_fragment:zy,alphatest_pars_fragment:Vy,aomap_fragment:Gy,aomap_pars_fragment:Hy,batching_pars_vertex:Wy,batching_vertex:Xy,begin_vertex:qy,beginnormal_vertex:Yy,bsdfs:Zy,iridescence_fragment:Ky,bumpmap_pars_fragment:$y,clipping_planes_fragment:jy,clipping_planes_pars_fragment:Qy,clipping_planes_pars_vertex:Jy,clipping_planes_vertex:ev,color_fragment:tv,color_pars_fragment:nv,color_pars_vertex:iv,color_vertex:sv,common:rv,cube_uv_reflection_fragment:ov,defaultnormal_vertex:av,displacementmap_pars_vertex:lv,displacementmap_vertex:cv,emissivemap_fragment:uv,emissivemap_pars_fragment:hv,colorspace_fragment:fv,colorspace_pars_fragment:dv,envmap_fragment:pv,envmap_common_pars_fragment:mv,envmap_pars_fragment:gv,envmap_pars_vertex:xv,envmap_physical_pars_fragment:Rv,envmap_vertex:yv,fog_vertex:vv,fog_pars_vertex:_v,fog_fragment:Mv,fog_pars_fragment:bv,gradientmap_pars_fragment:Sv,lightmap_pars_fragment:Tv,lights_lambert_fragment:wv,lights_lambert_pars_fragment:Av,lights_pars_begin:Ev,lights_toon_fragment:Cv,lights_toon_pars_fragment:Iv,lights_phong_fragment:Pv,lights_phong_pars_fragment:Lv,lights_physical_fragment:Dv,lights_physical_pars_fragment:Uv,lights_fragment_begin:Nv,lights_fragment_maps:Ov,lights_fragment_end:Fv,logdepthbuf_fragment:Bv,logdepthbuf_pars_fragment:kv,logdepthbuf_pars_vertex:zv,logdepthbuf_vertex:Vv,map_fragment:Gv,map_pars_fragment:Hv,map_particle_fragment:Wv,map_particle_pars_fragment:Xv,metalnessmap_fragment:qv,metalnessmap_pars_fragment:Yv,morphinstance_vertex:Zv,morphcolor_vertex:Kv,morphnormal_vertex:$v,morphtarget_pars_vertex:jv,morphtarget_vertex:Qv,normal_fragment_begin:Jv,normal_fragment_maps:e_,normal_pars_fragment:t_,normal_pars_vertex:n_,normal_vertex:i_,normalmap_pars_fragment:s_,clearcoat_normal_fragment_begin:r_,clearcoat_normal_fragment_maps:o_,clearcoat_pars_fragment:a_,iridescence_pars_fragment:l_,opaque_fragment:c_,packing:u_,premultiplied_alpha_fragment:h_,project_vertex:f_,dithering_fragment:d_,dithering_pars_fragment:p_,roughnessmap_fragment:m_,roughnessmap_pars_fragment:g_,shadowmap_pars_fragment:x_,shadowmap_pars_vertex:y_,shadowmap_vertex:v_,shadowmask_pars_fragment:__,skinbase_vertex:M_,skinning_pars_vertex:b_,skinning_vertex:S_,skinnormal_vertex:T_,specularmap_fragment:w_,specularmap_pars_fragment:A_,tonemapping_fragment:E_,tonemapping_pars_fragment:R_,transmission_fragment:C_,transmission_pars_fragment:I_,uv_pars_fragment:P_,uv_pars_vertex:L_,uv_vertex:D_,worldpos_vertex:U_,background_vert:N_,background_frag:O_,backgroundCube_vert:F_,backgroundCube_frag:B_,cube_vert:k_,cube_frag:z_,depth_vert:V_,depth_frag:G_,distanceRGBA_vert:H_,distanceRGBA_frag:W_,equirect_vert:X_,equirect_frag:q_,linedashed_vert:Y_,linedashed_frag:Z_,meshbasic_vert:K_,meshbasic_frag:$_,meshlambert_vert:j_,meshlambert_frag:Q_,meshmatcap_vert:J_,meshmatcap_frag:e1,meshnormal_vert:t1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:o1,meshtoon_vert:a1,meshtoon_frag:l1,points_vert:c1,points_frag:u1,shadow_vert:h1,shadow_frag:f1,sprite_vert:d1,sprite_frag:p1},Ae={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Wi={basic:{uniforms:Sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Sn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Sn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ke(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Sn([Ae.points,Ae.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Sn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Sn([Ae.common,Ae.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Sn([Ae.sprite,Ae.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Sn([Ae.common,Ae.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Sn([Ae.lights,Ae.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Wi.physical={uniforms:Sn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var gu={r:0,b:0,g:0},Rr=new _n,m1=new Ve;function g1(i,e,t,n,s,r,o){let a=new ke(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function x(M){let y=!1,w=g(M);w===null?p(a,c):w&&w.isColor&&(p(w,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let w=g(y);w&&(w.isCubeTexture||w.mapping===Ga)?(u===void 0&&(u=new Pe(new pn(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Er(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Rr.copy(y.backgroundRotation),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(Rr)),u.material.toneMapped=ft.getTransfer(w.colorSpace)!==Rt,(h!==w||f!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Pe(new lt(2,2),new qt({name:"BackgroundMaterial",uniforms:Er(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ft.getTransfer(w.colorSpace)!==Rt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(gu,lf(i)),n.buffers.color.setClear(gu.r,gu.g,gu.b,y,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m,dispose:v}}function x1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,R,P,L,k){let V=!1,G=h(L,P,R);r!==G&&(r=G,l(r.object)),V=d(b,L,P,k),V&&g(b,L,P,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(b,R,P,L),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,R,P){let L=P.wireframe===!0,k=n[b.id];k===void 0&&(k={},n[b.id]=k);let V=k[R.id];V===void 0&&(V={},k[R.id]=V);let G=V[L];return G===void 0&&(G=f(c()),V[L]=G),G}function f(b){let R=[],P=[],L=[];for(let k=0;k<t;k++)R[k]=0,P[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:L,object:b,attributes:{},index:null}}function d(b,R,P,L){let k=r.attributes,V=R.attributes,G=0,j=P.getAttributes();for(let q in j)if(j[q].location>=0){let X=k[q],Y=V[q];if(Y===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor)),X===void 0||X.attribute!==Y||Y&&X.data!==Y.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function g(b,R,P,L){let k={},V=R.attributes,G=0,j=P.getAttributes();for(let q in j)if(j[q].location>=0){let X=V[q];X===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(X=b.instanceColor));let Y={};Y.attribute=X,X&&X.data&&(Y.data=X.data),k[q]=Y,G++}r.attributes=k,r.attributesNum=G,r.index=L}function x(){let b=r.newAttributes;for(let R=0,P=b.length;R<P;R++)b[R]=0}function m(b){p(b,0)}function p(b,R){let P=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;P[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),k[b]!==R&&(i.vertexAttribDivisor(b,R),k[b]=R)}function v(){let b=r.newAttributes,R=r.enabledAttributes;for(let P=0,L=R.length;P<L;P++)R[P]!==b[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function M(b,R,P,L,k,V,G){G===!0?i.vertexAttribIPointer(b,R,P,k,V):i.vertexAttribPointer(b,R,P,L,k,V)}function y(b,R,P,L){x();let k=L.attributes,V=P.getAttributes(),G=R.defaultAttributeValues;for(let j in V){let q=V[j];if(q.location>=0){let F=k[j];if(F===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(F=b.instanceColor)),F!==void 0){let X=F.normalized,Y=F.itemSize,ae=e.get(F);if(ae===void 0)continue;let re=ae.buffer,se=ae.type,B=ae.bytesPerElement,T=se===i.INT||se===i.UNSIGNED_INT||F.gpuType===Nc;if(F.isInterleavedBufferAttribute){let z=F.data,W=z.stride,N=F.offset;if(z.isInstancedInterleavedBuffer){for(let ce=0;ce<q.locationSize;ce++)p(q.location+ce,z.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ce=0;ce<q.locationSize;ce++)m(q.location+ce);i.bindBuffer(i.ARRAY_BUFFER,re);for(let ce=0;ce<q.locationSize;ce++)M(q.location+ce,Y/q.locationSize,se,X,W*B,(N+Y/q.locationSize*ce)*B,T)}else{if(F.isInstancedBufferAttribute){for(let z=0;z<q.locationSize;z++)p(q.location+z,F.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let z=0;z<q.locationSize;z++)m(q.location+z);i.bindBuffer(i.ARRAY_BUFFER,re);for(let z=0;z<q.locationSize;z++)M(q.location+z,Y/q.locationSize,se,X,Y*B,Y/q.locationSize*z*B,T)}}else if(G!==void 0){let X=G[j];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(q.location,X);break;case 3:i.vertexAttrib3fv(q.location,X);break;case 4:i.vertexAttrib4fv(q.location,X);break;default:i.vertexAttrib1fv(q.location,X)}}}}v()}function w(){C();for(let b in n){let R=n[b];for(let P in R){let L=R[P];for(let k in L)u(L[k].object),delete L[k];delete R[P]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let P in R){let L=R[P];for(let k in L)u(L[k].object),delete L[k];delete R[P]}delete n[b.id]}function E(b){for(let R in n){let P=n[R];if(P[b.id]===void 0)continue;let L=P[b.id];for(let k in L)u(L[k].object),delete L[k];delete P[b.id]}}function C(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function y1(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function v1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Xn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===ko&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==wi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==si&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:w,maxSamples:S}}function _1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ui,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,M=v*4,y=p.clippingState||null;c.value=y,y=u(g,f,M,d);for(let w=0;w!==M;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=d;M!==x;++M,y+=4)o.copy(h[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function M1(i){let e=new WeakMap;function t(o,a){return a===Lc?o.mapping=Tr:a===Dc&&(o.mapping=wr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Lc||a===Dc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new cc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Xo=4,Lm=[.125,.215,.35,.446,.526,.582],Pr=20,ff=new br,Dm=new ke,df=null,pf=0,mf=0,gf=!1,Ir=(1+Math.sqrt(5))/2,Wo=1/Ir,Um=[new D(-Ir,Wo,0),new D(Ir,Wo,0),new D(-Wo,0,Ir),new D(Wo,0,Ir),new D(0,Ir,-Wo),new D(0,Ir,Wo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],b1=new D,Vs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=b1}=r;df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(df,pf,mf),this._renderer.xr.enabled=gf,e.scissorTest=!1,xu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Tr||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:St,minFilter:St,generateMipmaps:!1,type:ko,format:Xn,colorSpace:fn,depthBuffer:!1},s=Nm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S1(r)),this._blurMaterial=T1(r,e,t)}return s}_compileMaterial(e){let t=new Pe(this._lodPlanes[0],e);this._renderer.compile(t,ff)}_sceneToCubeUV(e,t,n,s,r){let c=new kt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Dm),h.toneMapping=ys,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Ge({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),m=new Pe(new pn,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(Dm),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let w=this._cubeSize;xu(s,y*w,M>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Tr||e.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Om());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;xu(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ff)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Um[(s-r-1)%Um.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Pe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Pr-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Pr;m>Pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pr}`);let p=[],v=0;for(let E=0;E<Pr;++E){let C=E/x,_=Math.exp(-C*C/2);p.push(_),E===0?v+=_:E<m&&(v+=2*_)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let y=this._sizeLods[s],w=3*y*(s>M-Xo?s-M+Xo:0),S=4*(this._cubeSize-y);xu(t,w,S,3*y,2*y),c.setRenderTarget(t),c.render(h,ff)}};function S1(i){let e=[],t=[],n=[],s=i,r=i-Xo+1+Lm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Xo?c=Lm[o-i+Xo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),M=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,C=S>2?0:-1,_=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];v.set(_,x*g*S),M.set(f,m*g*S);let b=[S,S,S,S,S,S];y.set(b,p*g*S)}let w=new Mt;w.setAttribute("position",new gt(v,x)),w.setAttribute("uv",new gt(M,m)),w.setAttribute("faceIndex",new gt(y,p)),e.push(w),s>Xo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nm(i,e,t){let n=new Jn(i,e,t);return n.texture.mapping=Ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xu(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function T1(i,e,t){let n=new Float32Array(Pr),s=new D(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Af(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function Om(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Af(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function Fm(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function Af(){return`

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
	`}function w1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Lc||c===Dc,u=c===Tr||c===wr;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Vs(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Vs(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function A1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Io("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function E1(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let M=0,y=v.length;M<y;M+=3){let w=v[M+0],S=v[M+1],E=v[M+2];f.push(w,S,S,E,E,w)}}else if(g!==void 0){let v=g.array;x=g.version;for(let M=0,y=v.length/3-1;M<y;M+=3){let w=M+0,S=M+1,E=M+2;f.push(w,S,S,E,E,w)}}else return;let m=new(af(f)?Ea:Aa)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function R1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function C1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function I1(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let _=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*w*4*h),E=new wa(S,y,w,h);E.type=si,E.needsUpdate=!0;let C=M*4;for(let b=0;b<h;b++){let R=m[b],P=p[b],L=v[b],k=y*w*4*b;for(let V=0;V<R.count;V++){let G=V*C;d===!0&&(s.fromBufferAttribute(R,V),S[k+G+0]=s.x,S[k+G+1]=s.y,S[k+G+2]=s.z,S[k+G+3]=0),g===!0&&(s.fromBufferAttribute(P,V),S[k+G+4]=s.x,S[k+G+5]=s.y,S[k+G+6]=s.z,S[k+G+7]=0),x===!0&&(s.fromBufferAttribute(L,V),S[k+G+8]=s.x,S[k+G+9]=s.y,S[k+G+10]=s.z,S[k+G+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:E,size:new Ye(y,w)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function P1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ng=new tn,Bm=new Ua(1,1),ig=new wa,sg=new ac,rg=new Ca,km=[],zm=[],Vm=new Float32Array(16),Gm=new Float32Array(9),Hm=new Float32Array(4);function Yo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=km[s];if(r===void 0&&(r=new Float32Array(s),km[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _u(i,e){let t=zm[e];t===void 0&&(t=new Int32Array(e),zm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function U1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function O1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Hm.set(n),i.uniformMatrix2fv(this.addr,!1,Hm),rn(t,n)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Gm.set(n),i.uniformMatrix3fv(this.addr,!1,Gm),rn(t,n)}}function B1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Vm.set(n),i.uniformMatrix4fv(this.addr,!1,Vm),rn(t,n)}}function k1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function H1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function W1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function Y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bm.compareFunction=sf,r=Bm):r=ng,t.setTexture2D(e||r,s)}function Z1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sg,s)}function K1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||rg,s)}function $1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ig,s)}function j1(i){switch(i){case 5126:return L1;case 35664:return D1;case 35665:return U1;case 35666:return N1;case 35674:return O1;case 35675:return F1;case 35676:return B1;case 5124:case 35670:return k1;case 35667:case 35671:return z1;case 35668:case 35672:return V1;case 35669:case 35673:return G1;case 5125:return H1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return $1}}function Q1(i,e){i.uniform1fv(this.addr,e)}function J1(i,e){let t=Yo(e,this.size,2);i.uniform2fv(this.addr,t)}function eM(i,e){let t=Yo(e,this.size,3);i.uniform3fv(this.addr,t)}function tM(i,e){let t=Yo(e,this.size,4);i.uniform4fv(this.addr,t)}function nM(i,e){let t=Yo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iM(i,e){let t=Yo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sM(i,e){let t=Yo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rM(i,e){i.uniform1iv(this.addr,e)}function oM(i,e){i.uniform2iv(this.addr,e)}function aM(i,e){i.uniform3iv(this.addr,e)}function lM(i,e){i.uniform4iv(this.addr,e)}function cM(i,e){i.uniform1uiv(this.addr,e)}function uM(i,e){i.uniform2uiv(this.addr,e)}function hM(i,e){i.uniform3uiv(this.addr,e)}function fM(i,e){i.uniform4uiv(this.addr,e)}function dM(i,e,t){let n=this.cache,s=e.length,r=_u(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ng,r[o])}function pM(i,e,t){let n=this.cache,s=e.length,r=_u(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sg,r[o])}function mM(i,e,t){let n=this.cache,s=e.length,r=_u(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||rg,r[o])}function gM(i,e,t){let n=this.cache,s=e.length,r=_u(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ig,r[o])}function xM(i){switch(i){case 5126:return Q1;case 35664:return J1;case 35665:return eM;case 35666:return tM;case 35674:return nM;case 35675:return iM;case 35676:return sM;case 5124:case 35670:return rM;case 35667:case 35671:return oM;case 35668:case 35672:return aM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return uM;case 36295:return hM;case 36296:return fM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return pM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}var yf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j1(t.type)}},vf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xM(t.type)}},_f=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},xf=/(\w+)(\])?(\[|\.)?/g;function Wm(i,e){i.seq.push(e),i.map[e.id]=e}function yM(i,e,t){let n=i.name,s=n.length;for(xf.lastIndex=0;;){let r=xf.exec(n),o=xf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Wm(t,l===void 0?new yf(a,i,e):new vf(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new _f(a),Wm(t,h)),t=h}}}var qo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);yM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Xm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vM=37297,_M=0;function MM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var qm=new it;function bM(i){ft._getMatrix(qm,ft.workingColorSpace,i);let e=`mat3( ${qm.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Sa:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ym(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+MM(i.getShaderSource(e),a)}else return r}function SM(i,e){let t=bM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function TM(i,e){let t;switch(e){case am:t="Linear";break;case lm:t="Reinhard";break;case cm:t="Cineon";break;case Pc:t="ACESFilmic";break;case hm:t="AgX";break;case fm:t="Neutral";break;case um:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yu=new D;function wM(){ft.getLuminanceCoefficients(yu);let i=yu.x.toFixed(4),e=yu.y.toFixed(4),t=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function EM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function RM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Za(i){return i!==""}function Zm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Km(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var CM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mf(i){return i.replace(CM,PM)}var IM=new Map;function PM(i,e){let t=Je[e];if(t===void 0){let n=IM.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Mf(t)}var LM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $m(i){return i.replace(LM,DM)}function DM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function UM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===bc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function NM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Tr:case wr:e="ENVMAP_TYPE_CUBE";break;case Ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function OM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===wr&&(e="ENVMAP_MODE_REFRACTION"),e}function FM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ic:e="ENVMAP_BLENDING_MULTIPLY";break;case rm:e="ENVMAP_BLENDING_MIX";break;case om:e="ENVMAP_BLENDING_ADD";break}return e}function BM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function kM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=UM(t),l=NM(t),u=OM(t),h=FM(t),f=BM(t),d=AM(t),g=EM(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Za).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Za).join(`
`),p.length>0&&(p+=`
`)):(m=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),p=[jm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ys?"#define TONE_MAPPING":"",t.toneMapping!==ys?Je.tonemapping_pars_fragment:"",t.toneMapping!==ys?TM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,SM("linearToOutputTexel",t.outputColorSpace),wM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Za).join(`
`)),o=Mf(o),o=Zm(o,t),o=Km(o,t),a=Mf(a),a=Zm(a,t),a=Km(a,t),o=$m(o),a=$m(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+m+o,y=v+p+a,w=Xm(s,s.VERTEX_SHADER,M),S=Xm(s,s.FRAGMENT_SHADER,y);s.attachShader(x,w),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(w)||"",k=s.getShaderInfoLog(S)||"",V=P.trim(),G=L.trim(),j=k.trim(),q=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,S);else{let X=Ym(s,w,"vertex"),Y=Ym(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+X+`
`+Y)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||j==="")&&(F=!1);F&&(R.diagnostics={runnable:q,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(w),s.deleteShader(S),C=new qo(s,x),_=RM(s,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,vM)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_M++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}var zM=0,bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sf(e),t.set(e,n)),n}},Sf=class{constructor(e){this.id=zM++,this.code=e,this.usedTimes=0}};function VM(i,e,t,n,s,r,o){let a=new Lo,c=new bf,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,R,P,L){let k=P.fog,V=L.geometry,G=_.isMeshStandardMaterial?P.environment:null,j=(_.isMeshStandardMaterial?t:e).get(_.envMap||G),q=j&&j.mapping===Ga?j.image.height:null,F=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let X=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Y=X!==void 0?X.length:0,ae=0;V.morphAttributes.position!==void 0&&(ae=1),V.morphAttributes.normal!==void 0&&(ae=2),V.morphAttributes.color!==void 0&&(ae=3);let re,se,B,T;if(F){let wt=Wi[F];re=wt.vertexShader,se=wt.fragmentShader}else re=_.vertexShader,se=_.fragmentShader,c.update(_),B=c.getVertexShaderID(_),T=c.getFragmentShaderID(_);let z=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),N=L.isInstancedMesh===!0,ce=L.isBatchedMesh===!0,he=!!_.map,Te=!!_.matcap,U=!!j,we=!!_.aoMap,oe=!!_.lightMap,le=!!_.bumpMap,Q=!!_.normalMap,me=!!_.displacementMap,de=!!_.emissiveMap,_e=!!_.metalnessMap,Ke=!!_.roughnessMap,Qe=_.anisotropy>0,O=_.clearcoat>0,A=_.dispersion>0,$=_.iridescence>0,ie=_.sheen>0,ue=_.transmission>0,te=Qe&&!!_.anisotropyMap,Ue=O&&!!_.clearcoatMap,be=O&&!!_.clearcoatNormalMap,Oe=O&&!!_.clearcoatRoughnessMap,Fe=$&&!!_.iridescenceMap,ye=$&&!!_.iridescenceThicknessMap,Ee=ie&&!!_.sheenColorMap,qe=ie&&!!_.sheenRoughnessMap,ze=!!_.specularMap,Re=!!_.specularColorMap,st=!!_.specularIntensityMap,H=ue&&!!_.transmissionMap,Me=ue&&!!_.thicknessMap,Se=!!_.gradientMap,De=!!_.alphaMap,xe=_.alphaTest>0,fe=!!_.alphaHash,Be=!!_.extensions,tt=ys;_.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(tt=i.toneMapping);let Bt={shaderID:F,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:se,defines:_.defines,customVertexShaderID:B,customFragmentShaderID:T,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ce,batchingColor:ce&&L._colorsTexture!==null,instancing:N,instancingColor:N&&L.instanceColor!==null,instancingMorph:N&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:fn,alphaToCoverage:!!_.alphaToCoverage,map:he,matcap:Te,envMap:U,envMapMode:U&&j.mapping,envMapCubeUVHeight:q,aoMap:we,lightMap:oe,bumpMap:le,normalMap:Q,displacementMap:f&&me,emissiveMap:de,normalMapObjectSpace:Q&&_.normalMapType===xm,normalMapTangentSpace:Q&&_.normalMapType===mu,metalnessMap:_e,roughnessMap:Ke,anisotropy:Qe,anisotropyMap:te,clearcoat:O,clearcoatMap:Ue,clearcoatNormalMap:be,clearcoatRoughnessMap:Oe,dispersion:A,iridescence:$,iridescenceMap:Fe,iridescenceThicknessMap:ye,sheen:ie,sheenColorMap:Ee,sheenRoughnessMap:qe,specularMap:ze,specularColorMap:Re,specularIntensityMap:st,transmission:ue,transmissionMap:H,thicknessMap:Me,gradientMap:Se,opaque:_.transparent===!1&&_.blending===Qn&&_.alphaToCoverage===!1,alphaMap:De,alphaTest:xe,alphaHash:fe,combine:_.combine,mapUv:he&&x(_.map.channel),aoMapUv:we&&x(_.aoMap.channel),lightMapUv:oe&&x(_.lightMap.channel),bumpMapUv:le&&x(_.bumpMap.channel),normalMapUv:Q&&x(_.normalMap.channel),displacementMapUv:me&&x(_.displacementMap.channel),emissiveMapUv:de&&x(_.emissiveMap.channel),metalnessMapUv:_e&&x(_.metalnessMap.channel),roughnessMapUv:Ke&&x(_.roughnessMap.channel),anisotropyMapUv:te&&x(_.anisotropyMap.channel),clearcoatMapUv:Ue&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:be&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(_.sheenRoughnessMap.channel),specularMapUv:ze&&x(_.specularMap.channel),specularColorMapUv:Re&&x(_.specularColorMap.channel),specularIntensityMapUv:st&&x(_.specularIntensityMap.channel),transmissionMapUv:H&&x(_.transmissionMap.channel),thicknessMapUv:Me&&x(_.thicknessMap.channel),alphaMapUv:De&&x(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Q||Qe),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(he||De),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:W,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ae,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:he&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===Rt,decodeVideoTextureEmissive:de&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===Rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===$t,flipSided:_.side===jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Be&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&_.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function p(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(v(b,_),M(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function v(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function M(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let b=g[_.type],R;if(b){let P=Wi[b];R=Rm.clone(P.uniforms)}else R=_.uniforms;return R}function w(_,b){let R;for(let P=0,L=u.length;P<L;P++){let k=u[P];if(k.cacheKey===b){R=k,++R.usedTimes;break}}return R===void 0&&(R=new kM(i,b,_,r),u.push(R)),R}function S(_){if(--_.usedTimes===0){let b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),_.destroy()}}function E(_){c.remove(_)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:C}}function GM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function HM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Qm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||HM),n.length>1&&n.sort(f||Qm),s.length>1&&s.sort(f||Qm)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function WM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Jm,i.set(n,[o])):s>=r.length?(o=new Jm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function XM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ke};break;case"SpotLight":t={position:new D,direction:new D,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function qM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var YM=0;function ZM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function KM(i){let e=new XM,t=qM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new Ve,o=new Ve;function a(l){let u=0,h=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,M=0,y=0,w=0,S=0,E=0;l.sort(ZM);for(let _=0,b=l.length;_<b;_++){let R=l[_],P=R.color,L=R.intensity,k=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=P.r*L,h+=P.g*L,f+=P.b*L;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],L);E++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,q=t.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=G,d++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(P).multiplyScalar(L),G.distance=k,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[x]=G;let j=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,j.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[x]=j.matrix,R.castShadow){let q=t.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=V,y++}x++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(P).multiplyScalar(L),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=G,m++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let j=R.shadow,q=t.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=G,g++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(L),G.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==M||C.numSpotShadows!==y||C.numSpotMaps!==w||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=M,C.numSpotShadows=y,C.numSpotMaps=w,C.numLightProbes=E,n.version=YM++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let M=l[p];if(M.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(M.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function eg(i){let e=new KM(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function $M(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new eg(i),e.set(s,[a])):r>=o.length?(a=new eg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var jM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QM=`uniform sampler2D shadow_pass;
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
}`;function JM(i,e,t){let n=new Bs,s=new Ye,r=new Ye,o=new _t,a=new dc({depthPacking:gm}),c=new pc,l={},u=t.maxTextureSize,h={[In]:jt,[jt]:In,[$t]:$t},f=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:jM,fragmentShader:QM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wh;let p=this.type;this.render=function(S,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let _=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(xs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=p!==Hi&&this.type===Hi,k=p===Hi&&this.type!==Hi;for(let V=0,G=S.length;V<G;V++){let j=S[V],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let F=q.getFrameExtents();if(s.multiply(F),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,q.mapSize.y=r.y)),q.map===null||L===!0||k===!0){let Y=this.type!==Hi?{minFilter:hn,magFilter:hn}:{};q.map!==null&&q.map.dispose(),q.map=new Jn(s.x,s.y,Y),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let X=q.getViewportCount();for(let Y=0;Y<X;Y++){let ae=q.getViewport(Y);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),P.viewport(o),q.updateMatrices(j,Y),n=q.getFrustum(),y(E,C,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===Hi&&v(q,C),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,b,R)};function v(S,E){let C=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Jn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,C,d,x,null)}function M(S,E,C,_){let b=null,R=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)b=R;else if(b=C.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let P=b.uuid,L=E.uuid,k=l[P];k===void 0&&(k={},l[P]=k);let V=k[L];V===void 0&&(V=b.clone(),k[L]=V,E.addEventListener("dispose",w)),b=V}if(b.visible=E.visible,b.wireframe=E.wireframe,_===Hi?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:h[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=i.properties.get(b);P.light=C}return b}function y(S,E,C,_,b){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Hi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let L=e.update(S),k=S.material;if(Array.isArray(k)){let V=L.groups;for(let G=0,j=V.length;G<j;G++){let q=V[G],F=k[q.materialIndex];if(F&&F.visible){let X=M(S,F,_,b);S.onBeforeShadow(i,S,E,C,L,X,q),i.renderBufferDirect(C,null,L,X,S,q),S.onAfterShadow(i,S,E,C,L,X,q)}}}else if(k.visible){let V=M(S,k,_,b);S.onBeforeShadow(i,S,E,C,L,V,null),i.renderBufferDirect(C,null,L,V,S,null),S.onAfterShadow(i,S,E,C,L,V,null)}}let P=S.children;for(let L=0,k=P.length;L<k;L++)y(P[L],E,C,_,b)}function w(S){S.target.removeEventListener("dispose",w);for(let C in l){let _=l[C],b=S.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}var eb={[Sc]:Tc,[wc]:Rc,[Ac]:Cc,[ur]:Ec,[Tc]:Sc,[Rc]:wc,[Cc]:Ac,[Ec]:ur};function tb(i,e){function t(){let H=!1,Me=new _t,Se=null,De=new _t(0,0,0,0);return{setMask:function(xe){Se!==xe&&!H&&(i.colorMask(xe,xe,xe,xe),Se=xe)},setLocked:function(xe){H=xe},setClear:function(xe,fe,Be,tt,Bt){Bt===!0&&(xe*=tt,fe*=tt,Be*=tt),Me.set(xe,fe,Be,tt),De.equals(Me)===!1&&(i.clearColor(xe,fe,Be,tt),De.copy(Me))},reset:function(){H=!1,Se=null,De.set(-1,0,0,0)}}}function n(){let H=!1,Me=!1,Se=null,De=null,xe=null;return{setReversed:function(fe){if(Me!==fe){let Be=e.get("EXT_clip_control");fe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Me=fe;let tt=xe;xe=null,this.setClear(tt)}},getReversed:function(){return Me},setTest:function(fe){fe?z(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(fe){Se!==fe&&!H&&(i.depthMask(fe),Se=fe)},setFunc:function(fe){if(Me&&(fe=eb[fe]),De!==fe){switch(fe){case Sc:i.depthFunc(i.NEVER);break;case Tc:i.depthFunc(i.ALWAYS);break;case wc:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=fe}},setLocked:function(fe){H=fe},setClear:function(fe){xe!==fe&&(Me&&(fe=1-fe),i.clearDepth(fe),xe=fe)},reset:function(){H=!1,Se=null,De=null,xe=null,Me=!1}}}function s(){let H=!1,Me=null,Se=null,De=null,xe=null,fe=null,Be=null,tt=null,Bt=null;return{setTest:function(wt){H||(wt?z(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(wt){Me!==wt&&!H&&(i.stencilMask(wt),Me=wt)},setFunc:function(wt,ts,Di){(Se!==wt||De!==ts||xe!==Di)&&(i.stencilFunc(wt,ts,Di),Se=wt,De=ts,xe=Di)},setOp:function(wt,ts,Di){(fe!==wt||Be!==ts||tt!==Di)&&(i.stencilOp(wt,ts,Di),fe=wt,Be=ts,tt=Di)},setLocked:function(wt){H=wt},setClear:function(wt){Bt!==wt&&(i.clearStencil(wt),Bt=wt)},reset:function(){H=!1,Me=null,Se=null,De=null,xe=null,fe=null,Be=null,tt=null,Bt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,y=null,w=null,S=null,E=new ke(0,0,0),C=0,_=!1,b=null,R=null,P=null,L=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=j>=2);let F=null,X={},Y=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),re=new _t().fromArray(Y),se=new _t().fromArray(ae);function B(H,Me,Se,De){let xe=new Uint8Array(4),fe=i.createTexture();i.bindTexture(H,fe),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Se;Be++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(Me+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return fe}let T={};T[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),T[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),T[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),T[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(ur),le(!1),Q(Hh),z(i.CULL_FACE),we(xs);function z(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function W(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function N(H,Me){return h[H]!==Me?(i.bindFramebuffer(H,Me),h[H]=Me,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Me),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function ce(H,Me){let Se=d,De=!1;if(H){Se=f.get(Me),Se===void 0&&(Se=[],f.set(Me,Se));let xe=H.textures;if(Se.length!==xe.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Be=xe.length;fe<Be;fe++)Se[fe]=i.COLOR_ATTACHMENT0+fe;Se.length=xe.length,De=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,De=!0);De&&i.drawBuffers(Se)}function he(H){return g!==H?(i.useProgram(H),g=H,!0):!1}let Te={[Os]:i.FUNC_ADD,[Gp]:i.FUNC_SUBTRACT,[Hp]:i.FUNC_REVERSE_SUBTRACT};Te[Wp]=i.MIN,Te[Xp]=i.MAX;let U={[qp]:i.ZERO,[Yp]:i.ONE,[Zp]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[em]:i.SRC_ALPHA_SATURATE,[Qp]:i.DST_COLOR,[$p]:i.DST_ALPHA,[Kp]:i.ONE_MINUS_SRC_COLOR,[ic]:i.ONE_MINUS_SRC_ALPHA,[Jp]:i.ONE_MINUS_DST_COLOR,[jp]:i.ONE_MINUS_DST_ALPHA,[tm]:i.CONSTANT_COLOR,[nm]:i.ONE_MINUS_CONSTANT_COLOR,[im]:i.CONSTANT_ALPHA,[sm]:i.ONE_MINUS_CONSTANT_ALPHA};function we(H,Me,Se,De,xe,fe,Be,tt,Bt,wt){if(H===xs){x===!0&&(W(i.BLEND),x=!1);return}if(x===!1&&(z(i.BLEND),x=!0),H!==Vp){if(H!==m||wt!==_){if((p!==Os||y!==Os)&&(i.blendEquation(i.FUNC_ADD),p=Os,y=Os),wt)switch(H){case Qn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case En:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}v=null,M=null,w=null,S=null,E.set(0,0,0),C=0,m=H,_=wt}return}xe=xe||Me,fe=fe||Se,Be=Be||De,(Me!==p||xe!==y)&&(i.blendEquationSeparate(Te[Me],Te[xe]),p=Me,y=xe),(Se!==v||De!==M||fe!==w||Be!==S)&&(i.blendFuncSeparate(U[Se],U[De],U[fe],U[Be]),v=Se,M=De,w=fe,S=Be),(tt.equals(E)===!1||Bt!==C)&&(i.blendColor(tt.r,tt.g,tt.b,Bt),E.copy(tt),C=Bt),m=H,_=!1}function oe(H,Me){H.side===$t?W(i.CULL_FACE):z(i.CULL_FACE);let Se=H.side===jt;Me&&(Se=!Se),le(Se),H.blending===Qn&&H.transparent===!1?we(xs):we(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let De=H.stencilWrite;a.setTest(De),De&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),de(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(H){b!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),b=H)}function Q(H){H!==kp?(z(i.CULL_FACE),H!==R&&(H===Hh?i.cullFace(i.BACK):H===zp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),R=H}function me(H){H!==P&&(G&&i.lineWidth(H),P=H)}function de(H,Me,Se){H?(z(i.POLYGON_OFFSET_FILL),(L!==Me||k!==Se)&&(i.polygonOffset(Me,Se),L=Me,k=Se)):W(i.POLYGON_OFFSET_FILL)}function _e(H){H?z(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function Ke(H){H===void 0&&(H=i.TEXTURE0+V-1),F!==H&&(i.activeTexture(H),F=H)}function Qe(H,Me,Se){Se===void 0&&(F===null?Se=i.TEXTURE0+V-1:Se=F);let De=X[Se];De===void 0&&(De={type:void 0,texture:void 0},X[Se]=De),(De.type!==H||De.texture!==Me)&&(F!==Se&&(i.activeTexture(Se),F=Se),i.bindTexture(H,Me||T[H]),De.type=H,De.texture=Me)}function O(){let H=X[F];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function be(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Oe(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Fe(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(H){re.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),re.copy(H))}function qe(H){se.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),se.copy(H))}function ze(H,Me){let Se=l.get(Me);Se===void 0&&(Se=new WeakMap,l.set(Me,Se));let De=Se.get(H);De===void 0&&(De=i.getUniformBlockIndex(Me,H.name),Se.set(H,De))}function Re(H,Me){let De=l.get(Me).get(H);c.get(Me)!==De&&(i.uniformBlockBinding(Me,De,H.__bindingPointIndex),c.set(Me,De))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},F=null,X={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,M=null,y=null,w=null,S=null,E=new ke(0,0,0),C=0,_=!1,b=null,R=null,P=null,L=null,k=null,re.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:W,bindFramebuffer:N,drawBuffers:ce,useProgram:he,setBlending:we,setMaterial:oe,setFlipSided:le,setCullFace:Q,setLineWidth:me,setPolygonOffset:de,setScissorTest:_e,activeTexture:Ke,bindTexture:Qe,unbindTexture:O,compressedTexImage2D:A,compressedTexImage3D:$,texImage2D:Fe,texImage3D:ye,updateUBOMapping:ze,uniformBlockBinding:Re,texStorage2D:be,texStorage3D:Oe,texSubImage2D:ie,texSubImage3D:ue,compressedTexSubImage2D:te,compressedTexSubImage3D:Ue,scissor:Ee,viewport:qe,reset:st}}function nb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,A){return d?new OffscreenCanvas(O,A):Co("canvas")}function x(O,A,$){let ie=1,ue=Qe(O);if((ue.width>$||ue.height>$)&&(ie=$/Math.max(ue.width,ue.height)),ie<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let te=Math.floor(ie*ue.width),Ue=Math.floor(ie*ue.height);h===void 0&&(h=g(te,Ue));let be=A?g(te,Ue):h;return be.width=te,be.height=Ue,be.getContext("2d").drawImage(O,0,0,te,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+te+"x"+Ue+")."),be}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),O;return O}function m(O){return O.generateMipmaps}function p(O){i.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(O,A,$,ie,ue=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let te=A;if(A===i.RED&&($===i.FLOAT&&(te=i.R32F),$===i.HALF_FLOAT&&(te=i.R16F),$===i.UNSIGNED_BYTE&&(te=i.R8)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.R8UI),$===i.UNSIGNED_SHORT&&(te=i.R16UI),$===i.UNSIGNED_INT&&(te=i.R32UI),$===i.BYTE&&(te=i.R8I),$===i.SHORT&&(te=i.R16I),$===i.INT&&(te=i.R32I)),A===i.RG&&($===i.FLOAT&&(te=i.RG32F),$===i.HALF_FLOAT&&(te=i.RG16F),$===i.UNSIGNED_BYTE&&(te=i.RG8)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RG8UI),$===i.UNSIGNED_SHORT&&(te=i.RG16UI),$===i.UNSIGNED_INT&&(te=i.RG32UI),$===i.BYTE&&(te=i.RG8I),$===i.SHORT&&(te=i.RG16I),$===i.INT&&(te=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RGB8UI),$===i.UNSIGNED_SHORT&&(te=i.RGB16UI),$===i.UNSIGNED_INT&&(te=i.RGB32UI),$===i.BYTE&&(te=i.RGB8I),$===i.SHORT&&(te=i.RGB16I),$===i.INT&&(te=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),$===i.UNSIGNED_INT&&(te=i.RGBA32UI),$===i.BYTE&&(te=i.RGBA8I),$===i.SHORT&&(te=i.RGBA16I),$===i.INT&&(te=i.RGBA32I)),A===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),A===i.RGBA){let Ue=ue?Sa:ft.getTransfer(ie);$===i.FLOAT&&(te=i.RGBA32F),$===i.HALF_FLOAT&&(te=i.RGBA16F),$===i.UNSIGNED_BYTE&&(te=Ue===Rt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function y(O,A){let $;return O?A===null||A===zs||A===zo?$=i.DEPTH24_STENCIL8:A===si?$=i.DEPTH32F_STENCIL8:A===Bo&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zs||A===zo?$=i.DEPTH_COMPONENT24:A===si?$=i.DEPTH_COMPONENT32F:A===Bo&&($=i.DEPTH_COMPONENT16),$}function w(O,A){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==hn&&O.minFilter!==St?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function S(O){let A=O.target;A.removeEventListener("dispose",S),C(A),A.isVideoTexture&&u.delete(A)}function E(O){let A=O.target;A.removeEventListener("dispose",E),b(A)}function C(O){let A=n.get(O);if(A.__webglInit===void 0)return;let $=O.source,ie=f.get($);if(ie){let ue=ie[A.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&_(O),Object.keys(ie).length===0&&f.delete($)}n.remove(O)}function _(O){let A=n.get(O);i.deleteTexture(A.__webglTexture);let $=O.source,ie=f.get($);delete ie[A.__cacheKey],o.memory.textures--}function b(O){let A=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(A.__webglFramebuffer[ie]))for(let ue=0;ue<A.__webglFramebuffer[ie].length;ue++)i.deleteFramebuffer(A.__webglFramebuffer[ie][ue]);else i.deleteFramebuffer(A.__webglFramebuffer[ie]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ie])}else{if(Array.isArray(A.__webglFramebuffer))for(let ie=0;ie<A.__webglFramebuffer.length;ie++)i.deleteFramebuffer(A.__webglFramebuffer[ie]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ie=0;ie<A.__webglColorRenderbuffer.length;ie++)A.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ie]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let $=O.textures;for(let ie=0,ue=$.length;ie<ue;ie++){let te=n.get($[ie]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove($[ie])}n.remove(O)}let R=0;function P(){R=0}function L(){let O=R;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),R+=1,O}function k(O){let A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function V(O,A){let $=n.get(O);if(O.isVideoTexture&&_e(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&$.__version!==O.version){let ie=O.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{T($,O,A);return}}else O.isExternalTexture&&($.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function G(O,A){let $=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){T($,O,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function j(O,A){let $=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){T($,O,A);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function q(O,A){let $=n.get(O);if(O.version>0&&$.__version!==O.version){z($,O,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}let F={[vn]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},X={[hn]:i.NEAREST,[Uc]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[Fo]:i.LINEAR_MIPMAP_NEAREST,[Rn]:i.LINEAR_MIPMAP_LINEAR},Y={[ym]:i.NEVER,[Tm]:i.ALWAYS,[vm]:i.LESS,[sf]:i.LEQUAL,[_m]:i.EQUAL,[Sm]:i.GEQUAL,[Mm]:i.GREATER,[bm]:i.NOTEQUAL};function ae(O,A){if(A.type===si&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===St||A.magFilter===Fo||A.magFilter===Ar||A.magFilter===Rn||A.minFilter===St||A.minFilter===Fo||A.minFilter===Ar||A.minFilter===Rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,F[A.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,F[A.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,F[A.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,X[A.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,X[A.minFilter]),A.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Y[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===hn||A.minFilter!==Ar&&A.minFilter!==Rn||A.type===si&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function re(O,A){let $=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",S));let ie=A.source,ue=f.get(ie);ue===void 0&&(ue={},f.set(ie,ue));let te=k(A);if(te!==O.__cacheKey){ue[te]===void 0&&(ue[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ue[te].usedTimes++;let Ue=ue[O.__cacheKey];Ue!==void 0&&(ue[O.__cacheKey].usedTimes--,Ue.usedTimes===0&&_(A)),O.__cacheKey=te,O.__webglTexture=ue[te].texture}return $}function se(O,A,$){return Math.floor(Math.floor(O/$)/A)}function B(O,A,$,ie){let te=O.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,$,ie,A.data);else{te.sort((ye,Ee)=>ye.start-Ee.start);let Ue=0;for(let ye=1;ye<te.length;ye++){let Ee=te[Ue],qe=te[ye],ze=Ee.start+Ee.count,Re=se(qe.start,A.width,4),st=se(Ee.start,A.width,4);qe.start<=ze+1&&Re===st&&se(qe.start+qe.count-1,A.width,4)===Re?Ee.count=Math.max(Ee.count,qe.start+qe.count-Ee.start):(++Ue,te[Ue]=qe)}te.length=Ue+1;let be=i.getParameter(i.UNPACK_ROW_LENGTH),Oe=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ye=0,Ee=te.length;ye<Ee;ye++){let qe=te[ye],ze=Math.floor(qe.start/4),Re=Math.ceil(qe.count/4),st=ze%A.width,H=Math.floor(ze/A.width),Me=Re,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,st),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,st,H,Me,Se,$,ie,A.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,be),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function T(O,A,$){let ie=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ie=i.TEXTURE_3D);let ue=re(O,A),te=A.source;t.bindTexture(ie,O.__webglTexture,i.TEXTURE0+$);let Ue=n.get(te);if(te.version!==Ue.__version||ue===!0){t.activeTexture(i.TEXTURE0+$);let be=ft.getPrimaries(ft.workingColorSpace),Oe=A.colorSpace===vs?null:ft.getPrimaries(A.colorSpace),Fe=A.colorSpace===vs||be===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let ye=x(A.image,!1,s.maxTextureSize);ye=Ke(A,ye);let Ee=r.convert(A.format,A.colorSpace),qe=r.convert(A.type),ze=M(A.internalFormat,Ee,qe,A.colorSpace,A.isVideoTexture);ae(ie,A);let Re,st=A.mipmaps,H=A.isVideoTexture!==!0,Me=Ue.__version===void 0||ue===!0,Se=te.dataReady,De=w(A,ye);if(A.isDepthTexture)ze=y(A.format===Vo,A.type),Me&&(H?t.texStorage2D(i.TEXTURE_2D,1,ze,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,ze,ye.width,ye.height,0,Ee,qe,null));else if(A.isDataTexture)if(st.length>0){H&&Me&&t.texStorage2D(i.TEXTURE_2D,De,ze,st[0].width,st[0].height);for(let xe=0,fe=st.length;xe<fe;xe++)Re=st[xe],H?Se&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Re.width,Re.height,Ee,qe,Re.data):t.texImage2D(i.TEXTURE_2D,xe,ze,Re.width,Re.height,0,Ee,qe,Re.data);A.generateMipmaps=!1}else H?(Me&&t.texStorage2D(i.TEXTURE_2D,De,ze,ye.width,ye.height),Se&&B(A,ye,Ee,qe)):t.texImage2D(i.TEXTURE_2D,0,ze,ye.width,ye.height,0,Ee,qe,ye.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){H&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,ze,st[0].width,st[0].height,ye.depth);for(let xe=0,fe=st.length;xe<fe;xe++)if(Re=st[xe],A.format!==Xn)if(Ee!==null)if(H){if(Se)if(A.layerUpdates.size>0){let Be=hf(Re.width,Re.height,A.format,A.type);for(let tt of A.layerUpdates){let Bt=Re.data.subarray(tt*Be/Re.data.BYTES_PER_ELEMENT,(tt+1)*Be/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,tt,Re.width,Re.height,1,Ee,Bt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Re.width,Re.height,ye.depth,Ee,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,ze,Re.width,Re.height,ye.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Re.width,Re.height,ye.depth,Ee,qe,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,ze,Re.width,Re.height,ye.depth,0,Ee,qe,Re.data)}else{H&&Me&&t.texStorage2D(i.TEXTURE_2D,De,ze,st[0].width,st[0].height);for(let xe=0,fe=st.length;xe<fe;xe++)Re=st[xe],A.format!==Xn?Ee!==null?H?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Re.width,Re.height,Ee,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,ze,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Se&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Re.width,Re.height,Ee,qe,Re.data):t.texImage2D(i.TEXTURE_2D,xe,ze,Re.width,Re.height,0,Ee,qe,Re.data)}else if(A.isDataArrayTexture)if(H){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,ze,ye.width,ye.height,ye.depth),Se)if(A.layerUpdates.size>0){let xe=hf(ye.width,ye.height,A.format,A.type);for(let fe of A.layerUpdates){let Be=ye.data.subarray(fe*xe/ye.data.BYTES_PER_ELEMENT,(fe+1)*xe/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,ye.width,ye.height,1,Ee,qe,Be)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ee,qe,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,ye.width,ye.height,ye.depth,0,Ee,qe,ye.data);else if(A.isData3DTexture)H?(Me&&t.texStorage3D(i.TEXTURE_3D,De,ze,ye.width,ye.height,ye.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ee,qe,ye.data)):t.texImage3D(i.TEXTURE_3D,0,ze,ye.width,ye.height,ye.depth,0,Ee,qe,ye.data);else if(A.isFramebufferTexture){if(Me)if(H)t.texStorage2D(i.TEXTURE_2D,De,ze,ye.width,ye.height);else{let xe=ye.width,fe=ye.height;for(let Be=0;Be<De;Be++)t.texImage2D(i.TEXTURE_2D,Be,ze,xe,fe,0,Ee,qe,null),xe>>=1,fe>>=1}}else if(st.length>0){if(H&&Me){let xe=Qe(st[0]);t.texStorage2D(i.TEXTURE_2D,De,ze,xe.width,xe.height)}for(let xe=0,fe=st.length;xe<fe;xe++)Re=st[xe],H?Se&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ee,qe,Re):t.texImage2D(i.TEXTURE_2D,xe,ze,Ee,qe,Re);A.generateMipmaps=!1}else if(H){if(Me){let xe=Qe(ye);t.texStorage2D(i.TEXTURE_2D,De,ze,xe.width,xe.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,qe,ye)}else t.texImage2D(i.TEXTURE_2D,0,ze,Ee,qe,ye);m(A)&&p(ie),Ue.__version=te.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function z(O,A,$){if(A.image.length!==6)return;let ie=re(O,A),ue=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+$);let te=n.get(ue);if(ue.version!==te.__version||ie===!0){t.activeTexture(i.TEXTURE0+$);let Ue=ft.getPrimaries(ft.workingColorSpace),be=A.colorSpace===vs?null:ft.getPrimaries(A.colorSpace),Oe=A.colorSpace===vs||Ue===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Fe=A.isCompressedTexture||A.image[0].isCompressedTexture,ye=A.image[0]&&A.image[0].isDataTexture,Ee=[];for(let fe=0;fe<6;fe++)!Fe&&!ye?Ee[fe]=x(A.image[fe],!0,s.maxCubemapSize):Ee[fe]=ye?A.image[fe].image:A.image[fe],Ee[fe]=Ke(A,Ee[fe]);let qe=Ee[0],ze=r.convert(A.format,A.colorSpace),Re=r.convert(A.type),st=M(A.internalFormat,ze,Re,A.colorSpace),H=A.isVideoTexture!==!0,Me=te.__version===void 0||ie===!0,Se=ue.dataReady,De=w(A,qe);ae(i.TEXTURE_CUBE_MAP,A);let xe;if(Fe){H&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,st,qe.width,qe.height);for(let fe=0;fe<6;fe++){xe=Ee[fe].mipmaps;for(let Be=0;Be<xe.length;Be++){let tt=xe[Be];A.format!==Xn?ze!==null?H?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be,0,0,tt.width,tt.height,ze,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be,st,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be,0,0,tt.width,tt.height,ze,Re,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be,st,tt.width,tt.height,0,ze,Re,tt.data)}}}else{if(xe=A.mipmaps,H&&Me){xe.length>0&&De++;let fe=Qe(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,st,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ye){H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ee[fe].width,Ee[fe].height,ze,Re,Ee[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,st,Ee[fe].width,Ee[fe].height,0,ze,Re,Ee[fe].data);for(let Be=0;Be<xe.length;Be++){let Bt=xe[Be].image[fe].image;H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be+1,0,0,Bt.width,Bt.height,ze,Re,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be+1,st,Bt.width,Bt.height,0,ze,Re,Bt.data)}}else{H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ze,Re,Ee[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,st,ze,Re,Ee[fe]);for(let Be=0;Be<xe.length;Be++){let tt=xe[Be];H?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be+1,0,0,ze,Re,tt.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be+1,st,ze,Re,tt.image[fe])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),te.__version=ue.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function W(O,A,$,ie,ue,te){let Ue=r.convert($.format,$.colorSpace),be=r.convert($.type),Oe=M($.internalFormat,Ue,be,$.colorSpace),Fe=n.get(A),ye=n.get($);if(ye.__renderTarget=A,!Fe.__hasExternalTextures){let Ee=Math.max(1,A.width>>te),qe=Math.max(1,A.height>>te);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,te,Oe,Ee,qe,A.depth,0,Ue,be,null):t.texImage2D(ue,te,Oe,Ee,qe,0,Ue,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),de(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ue,ye.__webglTexture,0,me(A)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ue,ye.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function N(O,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,O),A.depthBuffer){let ie=A.depthTexture,ue=ie&&ie.isDepthTexture?ie.type:null,te=y(A.stencilBuffer,ue),Ue=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=me(A);de(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,te,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,te,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,te,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,O)}else{let ie=A.textures;for(let ue=0;ue<ie.length;ue++){let te=ie[ue],Ue=r.convert(te.format,te.colorSpace),be=r.convert(te.type),Oe=M(te.internalFormat,Ue,be,te.colorSpace),Fe=me(A);$&&de(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Oe,A.width,A.height):de(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Oe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(A.depthTexture);ie.__renderTarget=A,(!ie.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),V(A.depthTexture,0);let ue=ie.__webglTexture,te=me(A);if(A.depthTexture.format===Ro)de(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(A.depthTexture.format===Vo)de(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function he(O){let A=n.get(O),$=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){let ie=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ie){let ue=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ie.removeEventListener("dispose",ue)};ie.addEventListener("dispose",ue),A.__depthDisposeCallback=ue}A.__boundDepthTexture=ie}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let ie=O.texture.mipmaps;ie&&ie.length>0?ce(A.__webglFramebuffer[0],O):ce(A.__webglFramebuffer,O)}else if($){A.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ie]),A.__webglDepthbuffer[ie]===void 0)A.__webglDepthbuffer[ie]=i.createRenderbuffer(),N(A.__webglDepthbuffer[ie],O,!1);else{let ue=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,te)}}else{let ie=O.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),N(A.__webglDepthbuffer,O,!1);else{let ue=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(O,A,$){let ie=n.get(O);A!==void 0&&W(ie.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&he(O)}function U(O){let A=O.texture,$=n.get(O),ie=n.get(A);O.addEventListener("dispose",E);let ue=O.textures,te=O.isWebGLCubeRenderTarget===!0,Ue=ue.length>1;if(Ue||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=A.version,o.memory.textures++),te){$.__webglFramebuffer=[];for(let be=0;be<6;be++)if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[be]=[];for(let Oe=0;Oe<A.mipmaps.length;Oe++)$.__webglFramebuffer[be][Oe]=i.createFramebuffer()}else $.__webglFramebuffer[be]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let be=0;be<A.mipmaps.length;be++)$.__webglFramebuffer[be]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let be=0,Oe=ue.length;be<Oe;be++){let Fe=n.get(ue[be]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&de(O)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let be=0;be<ue.length;be++){let Oe=ue[be];$.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[be]);let Fe=r.convert(Oe.format,Oe.colorSpace),ye=r.convert(Oe.type),Ee=M(Oe.internalFormat,Fe,ye,Oe.colorSpace,O.isXRRenderTarget===!0),qe=me(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Ee,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,$.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),N($.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),ae(i.TEXTURE_CUBE_MAP,A);for(let be=0;be<6;be++)if(A.mipmaps&&A.mipmaps.length>0)for(let Oe=0;Oe<A.mipmaps.length;Oe++)W($.__webglFramebuffer[be][Oe],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Oe);else W($.__webglFramebuffer[be],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let be=0,Oe=ue.length;be<Oe;be++){let Fe=ue[be],ye=n.get(Fe),Ee=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ee=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ye.__webglTexture),ae(Ee,Fe),W($.__webglFramebuffer,O,Fe,i.COLOR_ATTACHMENT0+be,Ee,0),m(Fe)&&p(Ee)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(be=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ie.__webglTexture),ae(be,A),A.mipmaps&&A.mipmaps.length>0)for(let Oe=0;Oe<A.mipmaps.length;Oe++)W($.__webglFramebuffer[Oe],O,A,i.COLOR_ATTACHMENT0,be,Oe);else W($.__webglFramebuffer,O,A,i.COLOR_ATTACHMENT0,be,0);m(A)&&p(be),t.unbindTexture()}O.depthBuffer&&he(O)}function we(O){let A=O.textures;for(let $=0,ie=A.length;$<ie;$++){let ue=A[$];if(m(ue)){let te=v(O),Ue=n.get(ue).__webglTexture;t.bindTexture(te,Ue),p(te),t.unbindTexture()}}}let oe=[],le=[];function Q(O){if(O.samples>0){if(de(O)===!1){let A=O.textures,$=O.width,ie=O.height,ue=i.COLOR_BUFFER_BIT,te=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(O),be=A.length>1;if(be)for(let Fe=0;Fe<A.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Oe=O.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Fe=0;Fe<A.length;Fe++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Fe]);let ye=n.get(A[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,$,ie,0,0,$,ie,ue,i.NEAREST),c===!0&&(oe.length=0,le.length=0,oe.push(i.COLOR_ATTACHMENT0+Fe),O.depthBuffer&&O.resolveDepthBuffer===!1&&(oe.push(te),le.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Fe=0;Fe<A.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Fe]);let ye=n.get(A[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let A=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function me(O){return Math.min(s.maxSamples,O.samples)}function de(O){let A=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _e(O){let A=o.render.frame;u.get(O)!==A&&(u.set(O,A),O.update())}function Ke(O,A){let $=O.colorSpace,ie=O.format,ue=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||$!==fn&&$!==vs&&(ft.getTransfer($)===Rt?(ie!==Xn||ue!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}function Qe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=Te,this.setupRenderTarget=U,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=W,this.useMultisampledRTT=de}function ib(i,e){function t(n,s=vs){let r,o=ft.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===Oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kh)return i.BYTE;if(n===$h)return i.SHORT;if(n===Bo)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===zs)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===ko)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===ef)return i.RGB;if(n===Xn)return i.RGBA;if(n===Ro)return i.DEPTH_COMPONENT;if(n===Vo)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===tf)return i.RG;if(n===kc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===Ha||n===Wa||n===Xa||n===qa)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===Yc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===qc)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zc||n===Kc||n===$c||n===jc||n===Qc||n===Jc||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===ou||n===au)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===iu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===su)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ru)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ou)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===au)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lu||n===cu||n===uu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lu)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hu||n===fu||n===du||n===pu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===du)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rb=`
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

}`,Tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qt({vertexShader:sb,fragmentShader:rb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wf=class extends us{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Tf,p={},v=t.getContextAttributes(),M=null,y=null,w=[],S=[],E=new Ye,C=null,_=new kt;_.viewport=new _t;let b=new kt;b.viewport=new _t;let R=[_,b],P=new Mc,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let z=w[T];return z===void 0&&(z=new Do,w[T]=z),z.getTargetRaySpace()},this.getControllerGrip=function(T){let z=w[T];return z===void 0&&(z=new Do,w[T]=z),z.getGripSpace()},this.getHand=function(T){let z=w[T];return z===void 0&&(z=new Do,w[T]=z),z.getHandSpace()};function V(T){let z=S.indexOf(T.inputSource);if(z===-1)return;let W=w[z];W!==void 0&&(W.update(T.inputSource,T.frame,l||o),W.dispatchEvent({type:T.type,data:T.inputSource}))}function G(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let T=0;T<w.length;T++){let z=S[T];z!==null&&(S[T]=null,w[T].disconnect(z))}L=null,k=null,m.reset();for(let T in p)delete p[T];e.setRenderTarget(M),d=null,f=null,h=null,s=null,y=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){r=T,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){a=T,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(T){l=T},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(T){if(s=T,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,N=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=v.stencil?Vo:Ro,N=v.stencil?zo:zs);let he={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(he),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Jn(f.textureWidth,f.textureHeight,{format:Xn,type:wi,depthTexture:new Ua(f.textureWidth,f.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let W={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Jn(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),B.setContext(s),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(T){for(let z=0;z<T.removed.length;z++){let W=T.removed[z],N=S.indexOf(W);N>=0&&(S[N]=null,w[N].disconnect(W))}for(let z=0;z<T.added.length;z++){let W=T.added[z],N=S.indexOf(W);if(N===-1){for(let he=0;he<w.length;he++)if(he>=S.length){S.push(W),N=he;break}else if(S[he]===null){S[he]=W,N=he;break}if(N===-1)break}let ce=w[N];ce&&ce.connect(W)}}let q=new D,F=new D;function X(T,z,W){q.setFromMatrixPosition(z.matrixWorld),F.setFromMatrixPosition(W.matrixWorld);let N=q.distanceTo(F),ce=z.projectionMatrix.elements,he=W.projectionMatrix.elements,Te=ce[14]/(ce[10]-1),U=ce[14]/(ce[10]+1),we=(ce[9]+1)/ce[5],oe=(ce[9]-1)/ce[5],le=(ce[8]-1)/ce[0],Q=(he[8]+1)/he[0],me=Te*le,de=Te*Q,_e=N/(-le+Q),Ke=_e*-le;if(z.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(Ke),T.translateZ(_e),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),ce[10]===-1)T.projectionMatrix.copy(z.projectionMatrix),T.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let Qe=Te+_e,O=U+_e,A=me-Ke,$=de+(N-Ke),ie=we*U/O*Qe,ue=oe*U/O*Qe;T.projectionMatrix.makePerspective(A,$,ie,ue,Qe,O),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}}function Y(T,z){z===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(z.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(s===null)return;let z=T.near,W=T.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(W=m.depthFar)),P.near=b.near=_.near=z,P.far=b.far=_.far=W,(L!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,k=P.far),P.layers.mask=T.layers.mask|6,_.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let N=T.parent,ce=P.cameras;Y(P,N);for(let he=0;he<ce.length;he++)Y(ce[he],N);ce.length===2?X(P,_,b):P.projectionMatrix.copy(_.projectionMatrix),ae(T,P,N)};function ae(T,z,W){W===null?T.matrix.copy(z.matrixWorld):(T.matrix.copy(W.matrixWorld),T.matrix.invert(),T.matrix.multiply(z.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(z.projectionMatrix),T.projectionMatrixInverse.copy(z.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=dr*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(T){c=T,f!==null&&(f.fixedFoveation=T),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=T)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(T){return p[T]};let re=null;function se(T,z){if(u=z.getViewerPose(l||o),g=z,u!==null){let W=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let N=!1;W.length!==P.cameras.length&&(P.cameras.length=0,N=!0);for(let U=0;U<W.length;U++){let we=W[U],oe=null;if(d!==null)oe=d.getViewport(we);else{let Q=h.getViewSubImage(f,we);oe=Q.viewport,U===0&&(e.setRenderTargetTextures(y,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(y))}let le=R[U];le===void 0&&(le=new kt,le.layers.enable(U),le.viewport=new _t,R[U]=le),le.matrix.fromArray(we.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(we.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(oe.x,oe.y,oe.width,oe.height),U===0&&(P.matrix.copy(le.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),N===!0&&P.cameras.push(le)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let U=h.getDepthInformation(W[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let U=0;U<W.length;U++){let we=W[U].camera;if(we){let oe=p[we];oe||(oe=new Na,p[we]=oe);let le=h.getCameraImage(we);oe.sourceTexture=le}}}}for(let W=0;W<w.length;W++){let N=S[W],ce=w[W];N!==null&&ce!==void 0&&ce.update(N,z,l||o)}re&&re(T,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let B=new tg;B.setAnimationLoop(se),this.setAnimationLoop=function(T){re=T},this.dispose=function(){}}},Cr=new _n,ob=new Ve;function ab(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,lf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,Cr.copy(y),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),m.envMapRotation.value.setFromMatrix4(ob.makeRotationFromEuler(Cr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lb(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){let y=M.program;n.uniformBlockBinding(v,y)}function l(v,M){let y=s[v.id];y===void 0&&(g(v),y=u(v),s[v.id]=y,v.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(v,w);let S=e.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function u(v){let M=h();v.__bindingPointIndex=M;let y=i.createBuffer(),w=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let M=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,E=y.length;S<E;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,b=C.length;_<b;_++){let R=C[_];if(d(R,S,_,w)===!0){let P=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],k=0;for(let V=0;V<L.length;V++){let G=L[V],j=x(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,P+k,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,M,y,w){let S=v.value,E=M+"_"+y;if(w[E]===void 0)return typeof S=="number"||typeof S=="boolean"?w[E]=S:w[E]=S.clone(),!0;{let C=w[E];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return w[E]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(v){let M=v.uniforms,y=0,w=16;for(let E=0,C=M.length;E<C;E++){let _=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,R=_.length;b<R;b++){let P=_[b],L=Array.isArray(P.value)?P.value:[P.value];for(let k=0,V=L.length;k<V;k++){let G=L[k],j=x(G),q=y%w,F=q%j.boundary,X=q+F;y+=F,X!==0&&w-X<j.storage&&(y+=w-X),P.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=j.storage}}}let S=y%w;return S>0&&(y+=w-S),v.__size=y,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var vu=class{constructor(e={}){let{canvas:t=wm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=je;let S=0,E=0,C=null,_=-1,b=null,R=new _t,P=new _t,L=null,k=new ke(0),V=0,G=t.width,j=t.height,q=1,F=null,X=null,Y=new _t(0,0,G,j),ae=new _t(0,0,G,j),re=!1,se=new Bs,B=!1,T=!1,z=new Ve,W=new D,N=new _t,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Te(){return C===null?q:1}let U=n;function we(I,Z){return t.getContext(I,Z)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){let Z="webgl2";if(U=we(Z,I),U===null)throw we(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let oe,le,Q,me,de,_e,Ke,Qe,O,A,$,ie,ue,te,Ue,be,Oe,Fe,ye,Ee,qe,ze,Re,st;function H(){oe=new A1(U),oe.init(),ze=new ib(U,oe),le=new v1(U,oe,e,ze),Q=new tb(U,oe),le.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),me=new C1(U),de=new GM,_e=new nb(U,oe,Q,de,le,ze,me),Ke=new M1(y),Qe=new w1(y),O=new Ny(U),Re=new x1(U,O),A=new E1(U,O,me,Re),$=new P1(U,A,O,me),ye=new I1(U,le,_e),be=new _1(de),ie=new VM(y,Ke,Qe,oe,le,Re,be),ue=new ab(y,de),te=new WM,Ue=new $M(oe),Fe=new g1(y,Ke,Qe,Q,$,d,c),Oe=new JM(y,$,le),st=new lb(U,me,le,Q),Ee=new y1(U,oe,me),qe=new R1(U,oe,me),me.programs=ie.programs,y.capabilities=le,y.extensions=oe,y.properties=de,y.renderLists=te,y.shadowMap=Oe,y.state=Q,y.info=me}H();let Me=new wf(y,U);this.xr=Me,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=oe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=oe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(I){I!==void 0&&(q=I,this.setSize(G,j,!1))},this.getSize=function(I){return I.set(G,j)},this.setSize=function(I,Z,J=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=I,j=Z,t.width=Math.floor(I*q),t.height=Math.floor(Z*q),J===!0&&(t.style.width=I+"px",t.style.height=Z+"px"),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(G*q,j*q).floor()},this.setDrawingBufferSize=function(I,Z,J){G=I,j=Z,q=J,t.width=Math.floor(I*J),t.height=Math.floor(Z*J),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(Y)},this.setViewport=function(I,Z,J,ee){I.isVector4?Y.set(I.x,I.y,I.z,I.w):Y.set(I,Z,J,ee),Q.viewport(R.copy(Y).multiplyScalar(q).round())},this.getScissor=function(I){return I.copy(ae)},this.setScissor=function(I,Z,J,ee){I.isVector4?ae.set(I.x,I.y,I.z,I.w):ae.set(I,Z,J,ee),Q.scissor(P.copy(ae).multiplyScalar(q).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(I){Q.setScissorTest(re=I)},this.setOpaqueSort=function(I){F=I},this.setTransparentSort=function(I){X=I},this.getClearColor=function(I){return I.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(I=!0,Z=!0,J=!0){let ee=0;if(I){let K=!1;if(C!==null){let ve=C.texture.format;K=ve===zc||ve===kc||ve===Bc}if(K){let ve=C.texture.type,Ce=ve===wi||ve===zs||ve===Bo||ve===zo||ve===Oc||ve===Fc,Ne=Fe.getClearColor(),Le=Fe.getClearAlpha(),Ze=Ne.r,$e=Ne.g,We=Ne.b;Ce?(g[0]=Ze,g[1]=$e,g[2]=We,g[3]=Le,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Ze,x[1]=$e,x[2]=We,x[3]=Le,U.clearBufferiv(U.COLOR,0,x))}else ee|=U.COLOR_BUFFER_BIT}Z&&(ee|=U.DEPTH_BUFFER_BIT),J&&(ee|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Fe.dispose(),te.dispose(),Ue.dispose(),de.dispose(),Ke.dispose(),Qe.dispose(),$.dispose(),Re.dispose(),st.dispose(),ie.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Di),Me.removeEventListener("sessionend",qd),ir.stop()};function Se(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let I=me.autoReset,Z=Oe.enabled,J=Oe.autoUpdate,ee=Oe.needsUpdate,K=Oe.type;H(),me.autoReset=I,Oe.enabled=Z,Oe.autoUpdate=J,Oe.needsUpdate=ee,Oe.type=K}function xe(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function fe(I){let Z=I.target;Z.removeEventListener("dispose",fe),Be(Z)}function Be(I){tt(I),de.remove(I)}function tt(I){let Z=de.get(I).programs;Z!==void 0&&(Z.forEach(function(J){ie.releaseProgram(J)}),I.isShaderMaterial&&ie.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,J,ee,K,ve){Z===null&&(Z=ce);let Ce=K.isMesh&&K.matrixWorld.determinant()<0,Ne=Ex(I,Z,J,ee,K);Q.setMaterial(ee,Ce);let Le=J.index,Ze=1;if(ee.wireframe===!0){if(Le=A.getWireframeAttribute(J),Le===void 0)return;Ze=2}let $e=J.drawRange,We=J.attributes.position,ht=$e.start*Ze,Pt=($e.start+$e.count)*Ze;ve!==null&&(ht=Math.max(ht,ve.start*Ze),Pt=Math.min(Pt,(ve.start+ve.count)*Ze)),Le!==null?(ht=Math.max(ht,0),Pt=Math.min(Pt,Le.count)):We!=null&&(ht=Math.max(ht,0),Pt=Math.min(Pt,We.count));let Zt=Pt-ht;if(Zt<0||Zt===1/0)return;Re.setup(K,ee,Ne,J,Le);let Gt,Nt=Ee;if(Le!==null&&(Gt=O.get(Le),Nt=qe,Nt.setIndex(Gt)),K.isMesh)ee.wireframe===!0?(Q.setLineWidth(ee.wireframeLinewidth*Te()),Nt.setMode(U.LINES)):Nt.setMode(U.TRIANGLES);else if(K.isLine){let Xe=ee.linewidth;Xe===void 0&&(Xe=1),Q.setLineWidth(Xe*Te()),K.isLineSegments?Nt.setMode(U.LINES):K.isLineLoop?Nt.setMode(U.LINE_LOOP):Nt.setMode(U.LINE_STRIP)}else K.isPoints?Nt.setMode(U.POINTS):K.isSprite&&Nt.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Io("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Nt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Xe=K._multiDrawStarts,Wt=K._multiDrawCounts,vt=K._multiDrawCount,Vn=Le?O.get(Le).bytesPerElement:1,so=de.get(ee).currentProgram.getUniforms();for(let Gn=0;Gn<vt;Gn++)so.setValue(U,"_gl_DrawID",Gn),Nt.render(Xe[Gn]/Vn,Wt[Gn])}else if(K.isInstancedMesh)Nt.renderInstances(ht,Zt,K.count);else if(J.isInstancedBufferGeometry){let Xe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Wt=Math.min(J.instanceCount,Xe);Nt.renderInstances(ht,Zt,Wt)}else Nt.render(ht,Zt)};function Bt(I,Z,J){I.transparent===!0&&I.side===$t&&I.forceSinglePass===!1?(I.side=jt,I.needsUpdate=!0,Al(I,Z,J),I.side=In,I.needsUpdate=!0,Al(I,Z,J),I.side=$t):Al(I,Z,J)}this.compile=function(I,Z,J=null){J===null&&(J=I),p=Ue.get(J),p.init(Z),M.push(p),J.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),I!==J&&I.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let ee=new Set;return I.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ve=K.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let Ne=ve[Ce];Bt(Ne,J,K),ee.add(Ne)}else Bt(ve,J,K),ee.add(ve)}),p=M.pop(),ee},this.compileAsync=function(I,Z,J=null){let ee=this.compile(I,Z,J);return new Promise(K=>{function ve(){if(ee.forEach(function(Ce){de.get(Ce).currentProgram.isReady()&&ee.delete(Ce)}),ee.size===0){K(I);return}setTimeout(ve,10)}oe.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let wt=null;function ts(I){wt&&wt(I)}function Di(){ir.stop()}function qd(){ir.start()}let ir=new tg;ir.setAnimationLoop(ts),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(I){wt=I,Me.setAnimationLoop(I),I===null?ir.stop():ir.start()},Me.addEventListener("sessionstart",Di),Me.addEventListener("sessionend",qd),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(Z),Z=Me.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Z,C),p=Ue.get(I,M.length),p.init(Z),M.push(p),z.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),se.setFromProjectionMatrix(z,Mi,Z.reversedDepth),T=this.localClippingEnabled,B=be.init(this.clippingPlanes,T),m=te.get(I,v.length),m.init(),v.push(m),Me.enabled===!0&&Me.isPresenting===!0){let ve=y.xr.getDepthSensingMesh();ve!==null&&eh(ve,Z,-1/0,y.sortObjects)}eh(I,Z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(F,X),he=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,he&&Fe.addToRenderList(m,I),this.info.render.frame++,B===!0&&be.beginShadows();let J=p.state.shadowsArray;Oe.render(J,I,Z),B===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,K=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let ve=Z.cameras;if(K.length>0)for(let Ce=0,Ne=ve.length;Ce<Ne;Ce++){let Le=ve[Ce];Zd(ee,K,I,Le)}he&&Fe.render(I);for(let Ce=0,Ne=ve.length;Ce<Ne;Ce++){let Le=ve[Ce];Yd(m,I,Le,Le.viewport)}}else K.length>0&&Zd(ee,K,I,Z),he&&Fe.render(I),Yd(m,I,Z);C!==null&&E===0&&(_e.updateMultisampleRenderTarget(C),_e.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(y,I,Z),Re.resetDefaultState(),_=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],B===!0&&be.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function eh(I,Z,J,ee){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)J=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||se.intersectsSprite(I)){ee&&N.setFromMatrixPosition(I.matrixWorld).applyMatrix4(z);let Ce=$.update(I),Ne=I.material;Ne.visible&&m.push(I,Ce,Ne,J,N.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||se.intersectsObject(I))){let Ce=$.update(I),Ne=I.material;if(ee&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),N.copy(I.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),N.copy(Ce.boundingSphere.center)),N.applyMatrix4(I.matrixWorld).applyMatrix4(z)),Array.isArray(Ne)){let Le=Ce.groups;for(let Ze=0,$e=Le.length;Ze<$e;Ze++){let We=Le[Ze],ht=Ne[We.materialIndex];ht&&ht.visible&&m.push(I,Ce,ht,J,N.z,We)}}else Ne.visible&&m.push(I,Ce,Ne,J,N.z,null)}}let ve=I.children;for(let Ce=0,Ne=ve.length;Ce<Ne;Ce++)eh(ve[Ce],Z,J,ee)}function Yd(I,Z,J,ee){let K=I.opaque,ve=I.transmissive,Ce=I.transparent;p.setupLightsView(J),B===!0&&be.setGlobalState(y.clippingPlanes,J),ee&&Q.viewport(R.copy(ee)),K.length>0&&wl(K,Z,J),ve.length>0&&wl(ve,Z,J),Ce.length>0&&wl(Ce,Z,J),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Zd(I,Z,J,ee){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new Jn(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?ko:wi,minFilter:Rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let ve=p.state.transmissionRenderTarget[ee.id],Ce=ee.viewport||R;ve.setSize(Ce.z*y.transmissionResolutionScale,Ce.w*y.transmissionResolutionScale);let Ne=y.getRenderTarget(),Le=y.getActiveCubeFace(),Ze=y.getActiveMipmapLevel();y.setRenderTarget(ve),y.getClearColor(k),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),he&&Fe.render(J);let $e=y.toneMapping;y.toneMapping=ys;let We=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),B===!0&&be.setGlobalState(y.clippingPlanes,ee),wl(I,J,ee),_e.updateMultisampleRenderTarget(ve),_e.updateRenderTargetMipmap(ve),oe.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Pt=0,Zt=Z.length;Pt<Zt;Pt++){let Gt=Z[Pt],Nt=Gt.object,Xe=Gt.geometry,Wt=Gt.material,vt=Gt.group;if(Wt.side===$t&&Nt.layers.test(ee.layers)){let Vn=Wt.side;Wt.side=jt,Wt.needsUpdate=!0,Kd(Nt,J,ee,Xe,Wt,vt),Wt.side=Vn,Wt.needsUpdate=!0,ht=!0}}ht===!0&&(_e.updateMultisampleRenderTarget(ve),_e.updateRenderTargetMipmap(ve))}y.setRenderTarget(Ne,Le,Ze),y.setClearColor(k,V),We!==void 0&&(ee.viewport=We),y.toneMapping=$e}function wl(I,Z,J){let ee=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,ve=I.length;K<ve;K++){let Ce=I[K],Ne=Ce.object,Le=Ce.geometry,Ze=Ce.group,$e=Ce.material;$e.allowOverride===!0&&ee!==null&&($e=ee),Ne.layers.test(J.layers)&&Kd(Ne,Z,J,Le,$e,Ze)}}function Kd(I,Z,J,ee,K,ve){I.onBeforeRender(y,Z,J,ee,K,ve),I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),K.onBeforeRender(y,Z,J,ee,I,ve),K.transparent===!0&&K.side===$t&&K.forceSinglePass===!1?(K.side=jt,K.needsUpdate=!0,y.renderBufferDirect(J,Z,ee,K,I,ve),K.side=In,K.needsUpdate=!0,y.renderBufferDirect(J,Z,ee,K,I,ve),K.side=$t):y.renderBufferDirect(J,Z,ee,K,I,ve),I.onAfterRender(y,Z,J,ee,K,ve)}function Al(I,Z,J){Z.isScene!==!0&&(Z=ce);let ee=de.get(I),K=p.state.lights,ve=p.state.shadowsArray,Ce=K.state.version,Ne=ie.getParameters(I,K.state,ve,Z,J),Le=ie.getProgramCacheKey(Ne),Ze=ee.programs;ee.environment=I.isMeshStandardMaterial?Z.environment:null,ee.fog=Z.fog,ee.envMap=(I.isMeshStandardMaterial?Qe:Ke).get(I.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,Ze===void 0&&(I.addEventListener("dispose",fe),Ze=new Map,ee.programs=Ze);let $e=Ze.get(Le);if($e!==void 0){if(ee.currentProgram===$e&&ee.lightsStateVersion===Ce)return jd(I,Ne),$e}else Ne.uniforms=ie.getUniforms(I),I.onBeforeCompile(Ne,y),$e=ie.acquireProgram(Ne,Le),Ze.set(Le,$e),ee.uniforms=Ne.uniforms;let We=ee.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(We.clippingPlanes=be.uniform),jd(I,Ne),ee.needsLights=Cx(I),ee.lightsStateVersion=Ce,ee.needsLights&&(We.ambientLightColor.value=K.state.ambient,We.lightProbe.value=K.state.probe,We.directionalLights.value=K.state.directional,We.directionalLightShadows.value=K.state.directionalShadow,We.spotLights.value=K.state.spot,We.spotLightShadows.value=K.state.spotShadow,We.rectAreaLights.value=K.state.rectArea,We.ltc_1.value=K.state.rectAreaLTC1,We.ltc_2.value=K.state.rectAreaLTC2,We.pointLights.value=K.state.point,We.pointLightShadows.value=K.state.pointShadow,We.hemisphereLights.value=K.state.hemi,We.directionalShadowMap.value=K.state.directionalShadowMap,We.directionalShadowMatrix.value=K.state.directionalShadowMatrix,We.spotShadowMap.value=K.state.spotShadowMap,We.spotLightMatrix.value=K.state.spotLightMatrix,We.spotLightMap.value=K.state.spotLightMap,We.pointShadowMap.value=K.state.pointShadowMap,We.pointShadowMatrix.value=K.state.pointShadowMatrix),ee.currentProgram=$e,ee.uniformsList=null,$e}function $d(I){if(I.uniformsList===null){let Z=I.currentProgram.getUniforms();I.uniformsList=qo.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function jd(I,Z){let J=de.get(I);J.outputColorSpace=Z.outputColorSpace,J.batching=Z.batching,J.batchingColor=Z.batchingColor,J.instancing=Z.instancing,J.instancingColor=Z.instancingColor,J.instancingMorph=Z.instancingMorph,J.skinning=Z.skinning,J.morphTargets=Z.morphTargets,J.morphNormals=Z.morphNormals,J.morphColors=Z.morphColors,J.morphTargetsCount=Z.morphTargetsCount,J.numClippingPlanes=Z.numClippingPlanes,J.numIntersection=Z.numClipIntersection,J.vertexAlphas=Z.vertexAlphas,J.vertexTangents=Z.vertexTangents,J.toneMapping=Z.toneMapping}function Ex(I,Z,J,ee,K){Z.isScene!==!0&&(Z=ce),_e.resetTextureUnits();let ve=Z.fog,Ce=ee.isMeshStandardMaterial?Z.environment:null,Ne=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:fn,Le=(ee.isMeshStandardMaterial?Qe:Ke).get(ee.envMap||Ce),Ze=ee.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$e=!!J.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),We=!!J.morphAttributes.position,ht=!!J.morphAttributes.normal,Pt=!!J.morphAttributes.color,Zt=ys;ee.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Zt=y.toneMapping);let Gt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Nt=Gt!==void 0?Gt.length:0,Xe=de.get(ee),Wt=p.state.lights;if(B===!0&&(T===!0||I!==b)){let Tn=I===b&&ee.id===_;be.setState(ee,I,Tn)}let vt=!1;ee.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Wt.state.version||Xe.outputColorSpace!==Ne||K.isBatchedMesh&&Xe.batching===!1||!K.isBatchedMesh&&Xe.batching===!0||K.isBatchedMesh&&Xe.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Xe.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Xe.instancing===!1||!K.isInstancedMesh&&Xe.instancing===!0||K.isSkinnedMesh&&Xe.skinning===!1||!K.isSkinnedMesh&&Xe.skinning===!0||K.isInstancedMesh&&Xe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Xe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Xe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Xe.instancingMorph===!1&&K.morphTexture!==null||Xe.envMap!==Le||ee.fog===!0&&Xe.fog!==ve||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==be.numPlanes||Xe.numIntersection!==be.numIntersection)||Xe.vertexAlphas!==Ze||Xe.vertexTangents!==$e||Xe.morphTargets!==We||Xe.morphNormals!==ht||Xe.morphColors!==Pt||Xe.toneMapping!==Zt||Xe.morphTargetsCount!==Nt)&&(vt=!0):(vt=!0,Xe.__version=ee.version);let Vn=Xe.currentProgram;vt===!0&&(Vn=Al(ee,Z,K));let so=!1,Gn=!1,ca=!1,Xt=Vn.getUniforms(),Kn=Xe.uniforms;if(Q.useProgram(Vn.program)&&(so=!0,Gn=!0,ca=!0),ee.id!==_&&(_=ee.id,Gn=!0),so||b!==I){Q.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Xt.setValue(U,"projectionMatrix",I.projectionMatrix),Xt.setValue(U,"viewMatrix",I.matrixWorldInverse);let Cn=Xt.map.cameraPosition;Cn!==void 0&&Cn.setValue(U,W.setFromMatrixPosition(I.matrixWorld)),le.logarithmicDepthBuffer&&Xt.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Xt.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,Gn=!0,ca=!0)}if(K.isSkinnedMesh){Xt.setOptional(U,K,"bindMatrix"),Xt.setOptional(U,K,"bindMatrixInverse");let Tn=K.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Xt.setValue(U,"boneTexture",Tn.boneTexture,_e))}K.isBatchedMesh&&(Xt.setOptional(U,K,"batchingTexture"),Xt.setValue(U,"batchingTexture",K._matricesTexture,_e),Xt.setOptional(U,K,"batchingIdTexture"),Xt.setValue(U,"batchingIdTexture",K._indirectTexture,_e),Xt.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&Xt.setValue(U,"batchingColorTexture",K._colorsTexture,_e));let $n=J.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&ye.update(K,J,Vn),(Gn||Xe.receiveShadow!==K.receiveShadow)&&(Xe.receiveShadow=K.receiveShadow,Xt.setValue(U,"receiveShadow",K.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Kn.envMap.value=Le,Kn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&Z.environment!==null&&(Kn.envMapIntensity.value=Z.environmentIntensity),Gn&&(Xt.setValue(U,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&Rx(Kn,ca),ve&&ee.fog===!0&&ue.refreshFogUniforms(Kn,ve),ue.refreshMaterialUniforms(Kn,ee,q,j,p.state.transmissionRenderTarget[I.id]),qo.upload(U,$d(Xe),Kn,_e)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(qo.upload(U,$d(Xe),Kn,_e),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Xt.setValue(U,"center",K.center),Xt.setValue(U,"modelViewMatrix",K.modelViewMatrix),Xt.setValue(U,"normalMatrix",K.normalMatrix),Xt.setValue(U,"modelMatrix",K.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Tn=ee.uniformsGroups;for(let Cn=0,th=Tn.length;Cn<th;Cn++){let sr=Tn[Cn];st.update(sr,Vn),st.bind(sr,Vn)}}return Vn}function Rx(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function Cx(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,Z,J){let ee=de.get(I);ee.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),de.get(I.texture).__webglTexture=Z,de.get(I.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:J,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Z){let J=de.get(I);J.__webglFramebuffer=Z,J.__useDefaultFramebuffer=Z===void 0};let Ix=U.createFramebuffer();this.setRenderTarget=function(I,Z=0,J=0){C=I,S=Z,E=J;let ee=!0,K=null,ve=!1,Ce=!1;if(I){let Le=de.get(I);if(Le.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(U.FRAMEBUFFER,null),ee=!1;else if(Le.__webglFramebuffer===void 0)_e.setupRenderTarget(I);else if(Le.__hasExternalTextures)_e.rebindTextures(I,de.get(I.texture).__webglTexture,de.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let We=I.depthTexture;if(Le.__boundDepthTexture!==We){if(We!==null&&de.has(We)&&(I.width!==We.image.width||I.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(I)}}let Ze=I.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ce=!0);let $e=de.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray($e[Z])?K=$e[Z][J]:K=$e[Z],ve=!0):I.samples>0&&_e.useMultisampledRTT(I)===!1?K=de.get(I).__webglMultisampledFramebuffer:Array.isArray($e)?K=$e[J]:K=$e,R.copy(I.viewport),P.copy(I.scissor),L=I.scissorTest}else R.copy(Y).multiplyScalar(q).floor(),P.copy(ae).multiplyScalar(q).floor(),L=re;if(J!==0&&(K=Ix),Q.bindFramebuffer(U.FRAMEBUFFER,K)&&ee&&Q.drawBuffers(I,K),Q.viewport(R),Q.scissor(P),Q.setScissorTest(L),ve){let Le=de.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le.__webglTexture,J)}else if(Ce){let Le=Z;for(let Ze=0;Ze<I.textures.length;Ze++){let $e=de.get(I.textures[Ze]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ze,$e.__webglTexture,J,Le)}}else if(I!==null&&J!==0){let Le=de.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Le.__webglTexture,J)}_=-1},this.readRenderTargetPixels=function(I,Z,J,ee,K,ve,Ce,Ne=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=de.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le){Q.bindFramebuffer(U.FRAMEBUFFER,Le);try{let Ze=I.textures[Ne],$e=Ze.format,We=Ze.type;if(!le.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-ee&&J>=0&&J<=I.height-K&&(I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ne),U.readPixels(Z,J,ee,K,ze.convert($e),ze.convert(We),ve))}finally{let Ze=C!==null?de.get(C).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(I,Z,J,ee,K,ve,Ce,Ne=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=de.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le)if(Z>=0&&Z<=I.width-ee&&J>=0&&J<=I.height-K){Q.bindFramebuffer(U.FRAMEBUFFER,Le);let Ze=I.textures[Ne],$e=Ze.format,We=Ze.type;if(!le.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ht),U.bufferData(U.PIXEL_PACK_BUFFER,ve.byteLength,U.STREAM_READ),I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ne),U.readPixels(Z,J,ee,K,ze.convert($e),ze.convert(We),0);let Pt=C!==null?de.get(C).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,Pt);let Zt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Am(U,Zt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ht),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ve),U.deleteBuffer(ht),U.deleteSync(Zt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Z=null,J=0){let ee=Math.pow(2,-J),K=Math.floor(I.image.width*ee),ve=Math.floor(I.image.height*ee),Ce=Z!==null?Z.x:0,Ne=Z!==null?Z.y:0;_e.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,Ce,Ne,K,ve),Q.unbindTexture()};let Px=U.createFramebuffer(),Lx=U.createFramebuffer();this.copyTextureToTexture=function(I,Z,J=null,ee=null,K=0,ve=null){ve===null&&(K!==0?(Io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=K,K=0):ve=0);let Ce,Ne,Le,Ze,$e,We,ht,Pt,Zt,Gt=I.isCompressedTexture?I.mipmaps[ve]:I.image;if(J!==null)Ce=J.max.x-J.min.x,Ne=J.max.y-J.min.y,Le=J.isBox3?J.max.z-J.min.z:1,Ze=J.min.x,$e=J.min.y,We=J.isBox3?J.min.z:0;else{let $n=Math.pow(2,-K);Ce=Math.floor(Gt.width*$n),Ne=Math.floor(Gt.height*$n),I.isDataArrayTexture?Le=Gt.depth:I.isData3DTexture?Le=Math.floor(Gt.depth*$n):Le=1,Ze=0,$e=0,We=0}ee!==null?(ht=ee.x,Pt=ee.y,Zt=ee.z):(ht=0,Pt=0,Zt=0);let Nt=ze.convert(Z.format),Xe=ze.convert(Z.type),Wt;Z.isData3DTexture?(_e.setTexture3D(Z,0),Wt=U.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(_e.setTexture2DArray(Z,0),Wt=U.TEXTURE_2D_ARRAY):(_e.setTexture2D(Z,0),Wt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Z.unpackAlignment);let vt=U.getParameter(U.UNPACK_ROW_LENGTH),Vn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),so=U.getParameter(U.UNPACK_SKIP_PIXELS),Gn=U.getParameter(U.UNPACK_SKIP_ROWS),ca=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Gt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Gt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ze),U.pixelStorei(U.UNPACK_SKIP_ROWS,$e),U.pixelStorei(U.UNPACK_SKIP_IMAGES,We);let Xt=I.isDataArrayTexture||I.isData3DTexture,Kn=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isDepthTexture){let $n=de.get(I),Tn=de.get(Z),Cn=de.get($n.__renderTarget),th=de.get(Tn.__renderTarget);Q.bindFramebuffer(U.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,th.__webglFramebuffer);for(let sr=0;sr<Le;sr++)Xt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.get(I).__webglTexture,K,We+sr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.get(Z).__webglTexture,ve,Zt+sr)),U.blitFramebuffer(Ze,$e,Ce,Ne,ht,Pt,Ce,Ne,U.DEPTH_BUFFER_BIT,U.NEAREST);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||I.isRenderTargetTexture||de.has(I)){let $n=de.get(I),Tn=de.get(Z);Q.bindFramebuffer(U.READ_FRAMEBUFFER,Px),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,Lx);for(let Cn=0;Cn<Le;Cn++)Xt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$n.__webglTexture,K,We+Cn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$n.__webglTexture,K),Kn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tn.__webglTexture,ve,Zt+Cn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Tn.__webglTexture,ve),K!==0?U.blitFramebuffer(Ze,$e,Ce,Ne,ht,Pt,Ce,Ne,U.COLOR_BUFFER_BIT,U.NEAREST):Kn?U.copyTexSubImage3D(Wt,ve,ht,Pt,Zt+Cn,Ze,$e,Ce,Ne):U.copyTexSubImage2D(Wt,ve,ht,Pt,Ze,$e,Ce,Ne);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Kn?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(Wt,ve,ht,Pt,Zt,Ce,Ne,Le,Nt,Xe,Gt.data):Z.isCompressedArrayTexture?U.compressedTexSubImage3D(Wt,ve,ht,Pt,Zt,Ce,Ne,Le,Nt,Gt.data):U.texSubImage3D(Wt,ve,ht,Pt,Zt,Ce,Ne,Le,Nt,Xe,Gt):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ve,ht,Pt,Ce,Ne,Nt,Xe,Gt.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ve,ht,Pt,Gt.width,Gt.height,Nt,Gt.data):U.texSubImage2D(U.TEXTURE_2D,ve,ht,Pt,Ce,Ne,Nt,Xe,Gt);U.pixelStorei(U.UNPACK_ROW_LENGTH,vt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Vn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,so),U.pixelStorei(U.UNPACK_SKIP_ROWS,Gn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ca),ve===0&&Z.generateMipmaps&&U.generateMipmap(Wt),Q.unbindTexture()},this.initRenderTarget=function(I){de.get(I).__webglFramebuffer===void 0&&_e.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?_e.setTextureCube(I,0):I.isData3DTexture?_e.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?_e.setTexture2DArray(I,0):_e.setTexture2D(I,0),Q.unbindTexture()},this.resetState=function(){S=0,E=0,C=null,Q.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var og=i=>Math.max(0,Math.min(1,i)),Mu=i=>og(i)**2*(3-2*og(i));function ag(i,e,t=new Float32Array(i.length)){for(let n=0;n<i.length;n+=3){let s=i[n],r=i[n+1],o=i[n+2],a=s,c=r,l=o;for(let{point:[u,h,f],normal:[d,g,x],radius:m,depth:p}of e){let v=(u-s)*d+(h-r)*g+(f-o)*x,M=Math.sqrt((s-u+v*d)**2+(r-h+v*g)**2+(o-f+v*x)**2);if(M>=m||v>m)continue;let y=Mu(1-M/m)*Mu(1-Math.max(0,v)/(m*.95));if(!y)continue;let w=Math.sin(15*v+3*s+2*o)+.42*Math.sin(23*r+7*o-5*s),S=p*y*(1+.065*w);a-=S*d,c-=S*g*(.36+.64*Mu((Math.abs(s)-.12)/.42)),l-=S*x,c+=p*y*(Math.abs(x)*Mu((r+.04)/.42)*(.14+.16*w)+d*.22*w),a+=p*y*(x*.055+g*.23)*w,l+=p*y*(d+g)*.15*w}t[n]=s+Math.sign(a-s)*Math.min(Math.abs(a-s),Math.max(0,Math.abs(s)-.59)+.035),t[n+1]=r+Math.max(-.37,Math.min(.62,c-r)),t[n+2]=o+Math.sign(l-o)*Math.min(Math.abs(l-o),Math.max(0,Math.abs(o)-.84)+.03)}return t}var Ef="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",Gs="00000000000000",lg=[2.1,2.65,2.57,2.5,2.37,2.84,2.33];function cb(i,e,t,n,s){if(n<4.5||!Number.isFinite(n)||i.dead>0||i.p.y>180)return;let r=t.y>.68;if(t.y<-.52)return;let o=Math.abs(t.z)>=Math.abs(t.x),a=r?4:o?t.z>0?0:1:t.x>0?2:3,c=o?e.x:e.z/lg[i.k],l=r?12+ +(e.x>0):a*3+(c<-.31?0:c>.31?2:1);if(s-(i.lastDent[l]??-100)<18)return;i.lastDent[l]=s;let u=Math.min(63,Ef.indexOf(i.dents[l])+Math.round(Math.min(50,(n-3)*[1.95,1.12,1.46,1.84,2.05,1.43,1.65][i.k])));i.dents=i.dents.slice(0,l)+Ef[u]+i.dents.slice(l+1)}function cg(i,e,t){let n=new Map(t.map(a=>[i.getPointer(a.b),a])),s=new i.ContactListenerJS,r=0,o=!1;return s.OnContactValidate=()=>i.ValidateResult_AcceptAllContactsForThisBodyPair,s.OnContactRemoved=s.OnContactPersisted=()=>{},s.OnContactAdded=(a,c,l)=>{if(!o)return;let u=n.get(a),h=n.get(c);if(!u&&!h)return;let f=i.wrapPointer(l,i.ContactManifold),d=f.mWorldSpaceNormal,g=new D(d.GetX(),d.GetY(),d.GetZ()),x=(u?.vel.dot(g)||0)-(h?.vel.dot(g)||0);if(x<4.5)return;let m=f.mRelativeContactPointsOn1,p=m.size();if(!p)return;let v=new D,M=f.mBaseOffset;for(let y=0;y<p;y++){let w=m.at(y);v.x+=w.GetX(),v.y+=w.GetY(),v.z+=w.GetZ()}v.multiplyScalar(1/p).add(new D(M.GetX(),M.GetY(),M.GetZ()));for(let y of[u,h])if(y){let w=y.group.quaternion.clone().invert();cb(y,v.clone().sub(y.p).applyQuaternion(w),g.clone().multiplyScalar(y===u?1:-1).applyQuaternion(w),x,r)}},e.SetContactListener(s),a=>{o=a,r++}}var ub=[1.52,2.04,2.19,1.28,.93,1.19,1.31],hb=[.87,1.13,1.04,1.05,1.06,1.02,1.13];function ug(i,e,t){let n=Math.floor(e/3),s=n<2,r=n%2?-1:1,o=e%3-1,a=lg[i],c=hb[i],l=[.22,.03,.53,.2,.09,.12,.15][i],u=n===0?a:-a,h=Ef.indexOf(t)/63;return n===4?{point:[e===12?-.46:.46,ub[i],i===2?.65:-.27],normal:[0,1,0],radius:1.32,depth:.25*h}:{point:s?[o*.67*c,l,u]:[r*c,l,o*.63*a],normal:s?[0,0,r]:[r,0,0],radius:s?1.64*c:1.34,depth:h*(s?.64:.39)}}var ri,hg=new Map;function fg(i){if(!(typeof Worker>"u"))try{ri=new Worker(new URL("./dent-worker.js?v=0700-dents1",import.meta.url)),ri.onmessage=({data:e})=>hg.get(e.id)?.(e),ri.onerror=()=>{ri?.terminate(),ri=null;for(let e of i)e.panels?.fallback()};for(let e of i)e.panels=dg(e.group,e.k)}catch(e){ri?.terminate(),ri=null,console.warn("Deforma\xE7\xE3o local",e)}}function dg(i,e){let t=i.getObjectByName("Body")||i.getObjectByName("Body_shell");if(!t)throw Error("Body ausente");let n=[],s=0,r=[],o=!1,a=!1;i.updateWorldMatrix(!0,!0);let c=i.matrixWorld.clone().invert();if(t.traverse(h=>{if(!h.isMesh)return;let f=h.geometry,d=h.geometry=f.clone();for(let p of["position","normal"]){let v=f.attributes[p];if(!v)continue;let M=new gt(new Float32Array(v.count*3),3);for(let y=0;y<v.count;y++)M.setXYZ(y,v.getX(y),v.getY(y),v.getZ(y));d.setAttribute(p,M)}let g=d.attributes.position;d.computeBoundingSphere(),d.boundingSphere.radius+=1,d.computeBoundingBox(),d.boundingBox.expandByScalar(1);let x=c.clone().multiply(h.matrixWorld),m=g.clone().applyMatrix4(x).array.slice();n.push({m:h,g:d,old:f,p:g,base:m,rest:g.array.slice(),normal:d.attributes.normal?.array.slice(),back:x.invert()})}),!n.length)throw Error("Body sem malhas");function l(){o=!0,a=!1,ri.postMessage({id:e,hits:r,revision:s})}ri&&(ri.postMessage({id:e,init:n.map(({base:h,back:f,g:d})=>({base:h,back:f.elements,index:d.index?.array}))}),hg.set(e,({revision:h,result:f})=>{if(o=!1,h===s)for(let d=0;d<n.length;d++){let{g,p:x}=n[d],m=g.attributes.normal;x.array.set(f[d].p),x.needsUpdate=!0,m&&(m.array.set(f[d].n),m.needsUpdate=!0)}a&&r.length&&ri&&l()}));function u(h){if(r=h,s++,ri&&h.length){o?a=!0:l();return}a=!1;for(let{g:f,p:d,base:g,back:x,rest:m,normal:p}of n)h.length?(ag(g,h,d.array),d.applyMatrix4(x),f.computeVertexNormals()):(d.copyArray(m),p&&f.attributes.normal.copyArray(p)),d.needsUpdate=!0,f.attributes.normal&&(f.attributes.normal.needsUpdate=!0)}return{apply:u,get pending(){return o},fallback(){o=!1,r.length&&u(r)},reset:()=>u([]),dispose(){for(let{m:h,g:f,old:d}of n)h.geometry=d,f.dispose()}}}function Ka(i,e=i.dents){if(typeof e!="string"||e.length!==14||e===(i.paintState??Gs)||!/^[0-9a-zA-Z_-]+$/.test(e))return;i.panels??=dg(i.group);let t=[];for(let n=0;n<14;n++)e[n]!=="0"&&t.push(ug(i.k,n,e[n]));i.panels.apply(t),i.paintState=e}function pg(i,e){let t=[2603775,16726345],n=new xr(1.35,1.47,24).rotateX(-Math.PI/2),s=e.map(r=>{let o=new Pe(n,new Ge({transparent:!0,opacity:.79,depthWrite:!1})),a=document.createElement("canvas");a.width=256,a.height=72;let c=a.getContext("2d"),l=new mt(a);l.colorSpace=je;let u=new Ti(new ei({map:l,transparent:!0,depthWrite:!1}));return i.add(u,o),u.visible=o.visible=!1,{c:r,tag:u,ink:c,map:l,floor:o}});return(r,o,a)=>{for(let c of s){let{c:l,tag:u,floor:h,ink:f,map:d}=c,g=l.team>=0,x=g&&o.team===l.team;if(u.visible=h.visible=!!(a&&r.mode&&!r.winner&&l!==o&&l.group.visible&&!l.dead&&(g||l===r.leader||l.guard>0)),!u.visible)continue;let m=l.guard>0?16777215:g?t[l.team]:16762421;h.material.color.setHex(m),h.position.copy(l.p),h.position.y-=l.k===1?1.25:l.k===2?.95:.68,u.position.copy(l.p),u.position.y+=l.k===1?3.1:2.44;let p=Math.min(6,1.9+o.p.distanceTo(l.p)*.045);u.scale.set(p,p*.281,1);let v=l.guard>0?"PROTEGIDO":x?"ALIADO":g?"RIVAL":"PROCURADO",M=x?Math.ceil(l.hp/10):0,y=v+M+m;c.key!==y&&(c.key=y,f.fillStyle="#091523",f.fillRect(0,0,256,72),f.fillStyle="#"+m.toString(16).padStart(6,"0"),f.fillRect(0,0,9,72),f.font="bold 32px sans-serif",f.textAlign="center",f.fillText(v,132,44,225),f.fillRect(0,59,x?M*5.12:256,12),d.needsUpdate=!0)}}}var Ms=["Coroa","Mata-mata","Mata-mata em equipe"],Lr=["F\xE1cil","Normal","Dif\xEDcil"],$a=[{reaction:.65,lead:.44,range:35,delay:.72,alt:5,cruise:32,steer:1.45,gas:.67,boost:23},{reaction:.24,lead:1,range:48,delay:.49,alt:3.5,cruise:42,steer:1.7,gas:.83,boost:35},{reaction:.09,lead:1,range:67,delay:.24,alt:1.8,cruise:55,steer:2,gas:1,boost:46}];function Ko(i={}){let e=[1,2].includes(i.mode)?i.mode:0;return{arena:[1,2].includes(i.arena)?i.arena:0,mode:e,level:[0,2].includes(i.level)?i.level:1,limit:[5,10,15,25,35].includes(i.limit)?i.limit:e===2?25:10,minutes:[3,5,7,10].includes(i.minutes)?i.minutes:e===2?7:5,ff:e===2&&i.ff===!0}}var on=(i,e)=>i&&e&&i!==e&&i.team>=0&&i.team===e.team;function mg(i,e){Object.assign(i,Ko(e),{clock:0,sudden:!1,leader:null,totals:[0,0]}),i.players.forEach((t,n)=>Object.assign(t,{team:i.mode===2?n%2:-1,level:i.level,ff:i.ff,mode:i.mode,kills:0,deaths:0,assists:0,dealt:0,taken:0,streak:0,best:0,guard:0,quiet:0,hits:new Map,out:!1,focusTime:0,focusEnemy:null,notice:""}))}function Dr(i,e){return!(i.guard>0||i.out||on(i,e)&&!i.ff)}function gg(i,e,t,n){if(!i.mode)return;let s=Math.max(0,n-e.hp-e.shield);if(e.quiet=0,e.taken+=s,t&&t!==e&&!on(e,t)){t.dealt+=s;let o=e.hits.get(t)||[];o.push([i.clock,s]),e.hits.set(t,o.filter(([a])=>a>=i.clock-10))}if(e.hp>0)return;e.deaths++,e.streak=0,e.kind=null,e.ammo=0,e.burstLeft=0;let r=t||e;if(r===e||on(e,r))r.kills--;else{r.kills++,r.best=Math.max(r.best,++r.streak);for(let[o,a]of e.hits)o!==r&&a.reduce((c,[l,u])=>c+(l>=i.clock-10?u:0),0)>=100&&o.assists++}e.hits.clear(),i.sudden&&(e.out=!0)}var Zo=(i,e)=>e.kills-i.kills||i.deaths-e.deaths||e.dealt-i.dealt;function xg(i,e){i.clock+=e;let t=i.players,n=[...t].sort(Zo),s=n[0];i.leader=i.mode===1&&s.kills>0&&s.kills>n[1].kills?s:null;let r=i.totals=[0,0];for(let o of t)o.team>=0&&(r[o.team]+=o.kills),!(o.dead>0)&&(o.guard=Math.max(0,o.guard-e),o.quiet+=e,!i.sudden&&o.quiet>=5&&(o.shield=Math.min(100,o.shield+e*10)));if(i.sudden){let o=t.filter(a=>!a.out);if(o.length===0){i.winner=s;return}(i.mode===2?o.every(a=>a.team===o[0].team):o.length===1)&&(i.winner=o.sort(Zo)[0]);return}if(!(i.clock<i.minutes*60&&(i.mode===2?Math.max(...r):s.kills)<i.limit))if(i.mode===2&&r[0]!==r[1])i.winner=n.find(o=>o.team===+(r[1]>r[0]));else if(i.mode===1&&Zo(s,n[1])!==0)i.winner=s;else{i.sudden=!0;for(let o of t)i.mode===1&&Zo(s,o)!==0?(o.out=!0,o.dead=999,o.group.visible=!1,o.park()):o.dead>0&&(o.dead=.001)}}function yg(i,e){i.clock=e[0],i.sudden=e[1],i.leader=i.players[e[2]],i.totals=e[3],i.players.forEach((t,n)=>{[t.kills,t.deaths,t.assists,t.dealt,t.taken,t.best,t.streak,t.guard,t.out]=e[4][n]})}function vg(i,e=!0){return (arenaNames[i.arena||0]+" • ")+Ms[i.mode]+"  \u2022  "+(e?"CPU "+Lr[i.level]:"Sem CPU")}function _g(i,e,t,n,s){let r=new URLSearchParams(location.search),a=location.protocol==="http:"?"ws://"+location.hostname+":8787":"wss://crown-crash-rooms.onrender.com",c,l,u=/^\d{4}$/.test(r.get("sala"))?r.get("sala"):"",h=!0,f="",d=0,g=0,x=0;function m(S){f=S,d++}function p(S){return c?.readyState===1&&c.bufferedAmount<8192?(c.send(JSON.stringify(S)),!0):!1}function v(){let S=c;c=l=null,g=x=0,S?.close(1e3),m("")}function M(S,E){E||v(),m(E?"Reconectando\u2026":"Conectando \u2022 o servidor pode levar 1 min");let C=c=new WebSocket(a),_=setTimeout(()=>{c===C&&C.close()},E?2200:85e3);C.onopen=()=>{c===C&&p({v:7,city:true,plant:true,code:S,bots:h,session:E,...e()})},C.onmessage=b=>{if(C!==c)return;clearTimeout(_);let R=JSON.parse(b.data);if(R.error){let P=!!g;v(),m(R.error),P&&s(R.error);return}if(R.notice){m(R.notice);return}R.code?(l=R,u=R.code,x=0,m(R.field?"Preparando a arena\u2026":R.host?"Voc\xEA \xE9 o anfitri\xE3o":"Aguardando o anfitri\xE3o")):R.state&&l&&(g!==l.round&&(g=l.round,t(l)),n(R))},C.onclose=()=>{if(clearTimeout(_),c!==C)return;if(g&&l&&(x||=performance.now()+4900,performance.now()<x)){setTimeout(()=>{C===c&&M(l.code,l.session)},350);return}let b=!!g;v(),m("Sem conex\xE3o \u2022 tente novamente"),b&&s(f)}}function y(S){c||(u=S==="del"?u.slice(0,-1):(u+S).slice(0,4),m(""))}function w(S,E,C,_,b){if(S("MULTIPLAYER",32,120,52,"white","Race"),S(f||vg(e().opts,h),34,159,20,_),l)S("SALA   "+l.code,34,237,55,C,"Race"),S(vg(l.opts,l.bots),34,269,20,_),S(l.opts.mode?l.opts.minutes+" min   /   "+l.opts.limit+" pontos"+(l.opts.ff?"   /   Fogo amigo":""):"90 s de posse",34,293,17,"white"),l.roster.forEach(({k:R,online:P},L)=>S(L+1+"    "+(l.opts.mode===2?L%2?"VERMELHO   ":"AZUL   ":"")+i[R]+(L===l.i?"   \u2022   VOC\xCA":"")+(P?"":"   \u2022   reconectando"),34,326+L*31,22,L===l.i?C:"white")),l.host&&E(34,510,412,57,"Iniciar partida",()=>p({start:!0})),E(34,576,412,50,"Copiar convite",async()=>{try{await navigator.clipboard.writeText(location.origin+location.pathname+"?sala="+l.code),m("Link copiado")}catch{m("Compartilhe o c\xF3digo "+l.code)}});else if(!c){E(34,184,236,58,"Criar sala",()=>M("")),E(280,184,166,58,h?"CPU ligada":"Sem CPU",()=>{h=!h,d++}),S("ENTRAR COM C\xD3DIGO",34,299,20,_),S(u.padEnd(4,"\u2013"),284,303,37,C,"Race");for(let R=1;R<=10;R++)E(34+84*((R-1)%5),330+73*Math.floor((R-1)/5),76,64,String(R%10),()=>y(R%10));E(34,484,133,59,"Apagar",()=>y("del")),E(177,484,269,59,"Entrar na sala",()=>u.length===4?M(u):m("Digite os quatro n\xFAmeros")),S("Cada piloto escolhe um carro diferente.",34,591,19,_)}E(34,636,412,55,"Voltar \xE0 garagem",b)}return{get key(){return d},get info(){return l},get live(){return!!g},get invited(){return!!r.get("sala")},send:p,leave:v,draw:w,digit:y,again(){l?.host&&p({start:!0})}}}var Hs=()=>new D,$o=()=>new dt;function Mg(){let i=[],e=[],t=Hs(),n=Hs(),s=$o(),r,o=-1/0,a=-1,c=0,l=-1/0;function u(){i.length=e.length=0,r=void 0,o=l=-1/0,a=-1,c=0}function h(g,x){i.push({seq:g,p:x.p.clone(),q:x.group.quaternion.clone(),v:x.vel.clone()}),i.length>18&&i.shift()}function f(g,x,m,p){let v=g.frame/60,M=g.state[x];if(v<=o)return!1;p-l>.65&&u(),r=Math.min(p-v,(r??1/0)+6e-4),l=p,o=v,e.push(g),e.length>10&&e.shift();let y=Hs().fromArray(M),w=$o().fromArray(M,3).normalize(),S=Hs().fromArray(M,7),E=i.find(C=>C.seq===M[20]);if(a!==M[19]||M[17]>0||y.distanceTo(m.p)>42)M[17]||m.sync(y,w,S,!0),i.length=0,t.setScalar(0),n.setScalar(0),s.identity(),a=M[19];else{let C=Math.max(0,Math.min(.25,p-r-v));E&&i.at(-1).seq-E.seq<=15?(y.add(m.p).sub(E.p),w.multiply(E.q.clone().invert()).multiply(m.group.quaternion),S.add(m.vel).sub(E.v)):y.addScaledVector(S,C),t.copy(y).sub(m.p).clampLength(0,Math.max(1.8,y.distanceTo(m.p)-6)),n.copy(S).sub(m.vel).clampLength(0,20),s.copy(w).multiply(m.group.quaternion.clone().invert())}return!0}function d(g,x,m,p){if(!e.length||p-l>.25)return!1;let v=1-Math.exp(-8*g);x.dead||(x.sync(x.p.clone().addScaledVector(t,v),$o().slerp(s,v).multiply(x.group.quaternion),x.vel.clone().addScaledVector(n,v)),t.multiplyScalar(1-v),n.multiplyScalar(1-v),s.slerp($o(),v));let M=p-r-.1;for(c=c?Math.min(M,c+g+Math.min(.004,Math.max(0,(M-c-g)*.15))):M;e.length>1&&e[1].frame/60<=c;)e.shift();let[y,w]=e,S=Math.max(0,Math.min(.25,c-y.frame/60)),E=w?Math.min(1,S*60/(w.frame-y.frame)):0;return m.forEach((C,_)=>{if(C===x||C.dead)return;let b=y.state[_],R=w?.state[_],P=e.at(-1).state[_],L=b[19]!==P[19]||b[17]>0,k=L?P:b,V=Hs().fromArray(k),G=$o().fromArray(k,3).normalize(),j=Hs().fromArray(k,7);!L&&R?(V.lerp(Hs().fromArray(R),E),j.lerp(Hs().fromArray(R,7),E),G.slerp($o().fromArray(R,3).normalize(),E)):L||V.addScaledVector(j,S),C.sync(V,G,j,L)}),!0}return{reset:u,receive:f,step:d,record:h,fresh:g=>g-l<=.25}}var bu=240,Qa=[[0,20,1],[-44,-132,1],[56,136,-1],[-112,68,-1],[120,-76,1],[16,-92,1]],ja=new D;function Ur(i){let e=i.p.length();if(e<bu-65)return bu-e;ja.copy(i.p).applyQuaternion(i.group.quaternion.clone().invert());let t=Math.abs(ja.x)+(i.k===4?1.29:i.k===3?1.275:i.k===2?1.36:i.k?1.66:1.2),n=Math.abs(ja.z)+(i.k===5?3.02:i.k===4?2.43:i.k?2.63:2.08),s=Math.max(ja.y+(i.k===2?2.26:i.k?1.36:1.29),-ja.y+(i.k===4?.98:i.k===3?1.04:i.k===2?1.14:i.k?1.57:.94));return bu-Math.sqrt(t*t+s*s+n*n)}function bg(i){let e={time:{value:0},danger:{value:0}},t=new qt({transparent:!0,side:$t,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 p;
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
 }`});t.forceSinglePass=!0;let n=new Pe(new Un(bu,96,28,0,Math.PI*2,0,Math.PI*.52),t);return n.name="Arena dome",n.renderOrder=-2,i.add(n),(s,r)=>{e.time.value=s,e.danger.value=r.dead>0?1:1-He.smoothstep(Ur(r),9,49)}}function Sg(i){for(let[e,t,n]of[["Crate",0,-3],["Fence",-5,5],["Barrel",-3,14],["Crate",4,14],["Barrel",6,17],["Fence",-27,5],["Crate",25.5,26],["Crate",27,26],["Barrel",29,26],["Fence",17,-9],["Barrel",-11,-14],["Crate",-12.34,-14]])i(e,t,n);for(let[e,t]of[[-86,-104],[84,-93],[140,23],[-96,104],[105,126],[-144,5],[-5,148],[6,-153],[-78,56],[62,-42],[82,38],[-70,-38],[66,64],[-38,-67]]){let n=t<0?1:-1;i("Fence",e,t+n*8),i("Barrel",e-3.7,t+n*6),i("Crate",e+3.7,t+n*6),i("Crate",e+5.2,t+n*6)}for(let[e,t,n]of Qa)for(let s of[-1,1])i("Fence",e+s*7.5,t-n*2)}function Su(i){let e=new Float32Array(16641),t=i.geometry.attributes.position;for(let n=0;n<t.count;n++)e[Math.round(t.getX(n)/4)+64+129*(64+Math.round(t.getZ(n)/4))]=t.getY(n);return function(s,r){let o=He.clamp(s/4+64,0,127.999),a=He.clamp(r/4+64,0,127.999),c=Math.floor(o)+Math.floor(a)*129,l=o%1,u=a%1;return l+u<=1?e[c]*(1-l-u)+l*e[c+1]+u*e[c+129]:e[c+130]*(l+u-1)+(1-l)*e[c+129]+(1-u)*e[c+1]}}function Tg(i,e){let t=[];for(let n=0;n<36;n++){let s=2*Math.PI*(n+.5)/36,r=226*Math.sin(s),o=226*Math.cos(s),a=Math.PI+s,c=Math.cos(a),l=-Math.sin(a),u=1/0;for(let f=-6;f<=6;f++)u=Math.min(u,e(r+c*f,o+l*f));let h=u+2.03;t.push([r,h,o,a]),i.push([r,h,o,12.4,3.32,.24,a]);for(let f of[-4.4,4.4])i.push([r+f*c,h-1.7,o+f*l,.23,6.6,.23,a])}return t}function Ws(i){if(i===Es){const old=Ws(i.slice());return(ray,dist)=>cityOn?district.test(ray,dist):old(ray,dist)}let e=i.map(([s,r,o,a,c,l,u=0])=>{let h=new D(s,r,o),f=new D(a,c,l),d=new dn().setFromCenterAndSize(new D,f),g=new Ve().makeRotationY(u).setPosition(h).invert();return{center:h,box:d,inverse:g,radius:f.length()*.5}}),t=new Ln,n=new D;return(s,r)=>{for(let o of e)if(!(s.origin.distanceToSquared(o.center)>(r+o.radius)**2)&&(t.copy(s).applyMatrix4(o.inverse),t.intersectBox(o.box,n)&&t.origin.distanceToSquared(n)<=r*r))return!0;return!1}}var Ja=[174,232,292,349,74,134].map(i=>{let e=i*Math.PI/180;return{x:206*Math.sin(e),z:16+206*Math.cos(e),yaw:e+Math.PI,y:0}});function wg(i){let e=Su(i),t=i.geometry,n=t.attributes.position;for(let s of Ja){let{x:r,z:o}=s;s.y=o>200?(e(r,o)+e(r+Math.sin(s.yaw)*23,o+Math.cos(s.yaw)*23))*.5:e(r,o);for(let a=0;a<n.count;a++){let c=Math.hypot(n.getX(a)-r,n.getZ(a)-o);c<33&&n.setY(a,He.lerp(s.y,n.getY(a),He.smoothstep(c,15,33)))}}n.needsUpdate=!0,t.computeVertexNormals(),t.computeBoundingSphere()}function Ag(i,e){let t=new Ve,n=new pt;e.updateMatrixWorld(!0),e.traverse(s=>{if(!s.isMesh)return;let r=new nn(s.geometry,s.material,6);r.receiveShadow=!0,Ja.forEach(({x:o,y:a,z:c,yaw:l},u)=>{n.position.set(o,a+.025,c),n.rotation.y=l,n.updateMatrix(),r.setMatrixAt(u,t.multiplyMatrices(n.matrix,s.matrixWorld))}),i.add(r)})}function fb(i,e,t,n){let s=Math.hypot(i,e),r=s?100*Math.atan(s/40)/Math.atan(480/40)/s:0;return[(e*t-i*n)*r,-(i*t+e*n)*r]}function Eg(i){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=new mt(e);n.colorSpace=je,n.generateMipmaps=!1,n.minFilter=St;let s=new Pe(new lt(.365,.365),new Ge({map:n,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));s.name="Minimapa",s.position.set(-.61,.275,-1.38),s.lookAt(0,0,0),s.renderOrder=900,s.visible=!1,i.add(s);let r=!0,o=-1;try{r=localStorage.getItem("cc-radar")!=="off"}catch{}let a="#051621",c="#80f4ff",l="#ffda39";function u(){r=!r,optionsCC.radar=+r,o=-1,s.visible=!1;try{localStorage.setItem("cc-radar",r?"on":"off")}catch{}}function h(m,p,v,M,y,w=2){t.beginPath(),t.arc(m,p,v,0,Math.PI*2),M&&(t.fillStyle=M,t.fill()),y&&(t.strokeStyle=y,t.lineWidth=w,t.stroke())}function f(m,p,v,M){t.save(),t.translate(m,p),t.beginPath();for(let[y,w]of v)t.lineTo(y,w);t.closePath(),t.lineJoin="round",t.strokeStyle=a,t.lineWidth=5,t.stroke(),t.fillStyle=M,t.fill(),t.restore()}let d=[[0,-15],[11,12],[0,7],[-11,12]],g=[[-16,-9],[-7,-3],[0,-14],[7,-3],[16,-9],[12,9],[-12,9]];function x(m,p,v,M){if(!(M&&r&&p.enabled&&!p.winner&&m.dead<=0)){s.visible=!1;return}if(s.visible&&v-o<1/15)return;o=v,s.visible=!0;s.scale.setScalar([1,1.18,1.32][optionsCC.size]);let{x:w,z:S}=m.dir,E=Math.hypot(w,S)||1,C=_=>fb(_.x-m.p.x,_.z-m.p.z,w/E,S/E);t.setTransform(1,0,0,1,128,128),t.clearRect(-128,-128,256,256),h(0,0,119,"rgba(4,18,32,.61)","#beeaffac",3),h(0,0,91,null,"#aedff749"),h(0,0,52,null,"#aedff749");if(cityOn)drawBlocks(t,district.roads,C);for(let _=0;_<12;_++)t.save(),t.rotate(_*Math.PI/6),t.fillStyle=_?"#ceebff99":c,t.fillRect(-2,-117,4,_%3?6:12),t.restore();for(let _ of p.players){if(_===m||_===p.holder||_.dead>0||!_.group.visible)continue;let[b,R]=C(_.p);_===p.leader&&h(b,R,14,null,l,4),h(b,R,8,_.team===0?"#48caff":"#ff6956",a,4),h(b,R,8,null,"#ffded4",1.6)}if(p.mode)p.leader===m&&h(0,0,18,null,l,3);else if(p.holder===m)h(0,0,22,null,l,4),f(0,-35,g,l);else{let[_,b]=C(p.holder?.p||p.spot);p.holder&&h(_,b,18,"#321d19","#ff6956",4),f(_,b,g,l)}f(0,0,d,m.team===1?"#ff6956":c),n.needsUpdate=!0}return{get enabled(){return r},get visible(){return s.visible},toggle:u,draw:x}}function Rg(i,e,t,n){let s=document.createElement("canvas"),r=s.getContext("2d");s.width=960,s.height=1440,s.id="frontPanel",s.style.cssText="position:fixed;left:4vw;top:50%;transform:translateY(-50%);width:min(57vh,86vw);height:auto;z-index:9;touch-action:none;cursor:pointer",document.body.append(s);let o=new mt(s);o.colorSpace=je,o.anisotropy=4;function a(R,P,L){let k=new Pe(R,new Ge({...P,toneMapped:!1,depthTest:!1,depthWrite:!1,transparent:!0}));return k.renderOrder=L,k.visible=!1,k}let c=a(new lt(1,1.5),{map:o},500);e.add(c);let l=["left","right"].map((R,P)=>{let L=a(new Dn(.0016,.0016,1,6),{color:P?16764486:8121082},501),k=a(new Un(.009),{color:16777215},502);return t.add(L,k),{line:L,dot:k,hand:R}}),u="",h=[],f=0,d={},g=!0,x="",m=!1,p={},v=new An,M=new D(0,1,0);let padConnected=false,padFocus=false,settingsOrigin=0
const repeatCC=directionRepeat()
function navigateCC(index){f=panelCC.active?index:settingsOrigin;x="";y()}
function moveCC(dx,dy){
 if(dx&&h[f]?.adjust)h[f].adjust(dx)
 else if(dx&&!panelCC.active&&u==="home"&&f===0){n.opts.arena=((n.opts.arena||0)+dx+3)%3;Cs();return}
 else if(dx&&u==="rules"&&f<3){
  const key=["mode","level","arena"][f],next=((n.opts[key]||0)+dx+3)%3
  if(!f)Object.assign(n.opts,Ko({mode:next,level:n.opts.level,arena:n.opts.arena}))
  else n.opts[key]=next
 }else f=neighbor(h,f,dx,dy)
 y()
}
function y(){let R=[padConnected,panelCC.revision,n.net.key,JSON.stringify(n.opts),u,f,m,n.level(),n.offset().toArray()].join();if(x===R)return;x=R,h=[],r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,480,720);let P="#ffca32",L="#8feafd",k="#091321";function V(F,X,Y,ae,re){r.fillStyle=optionsCC.contrast&&re==="#23394d"?"#000913":re,r.fillRect(F,X,Y,ae)}function G(F,X,Y,ae,re="white",se="Bar",B=416){r.font=(se==="Bar"?"bold ":"")+ae+"px "+se,r.fillStyle=re,r.fillText(F,X,Y,B)}function j(F,X,Y,ae,re,se){let B=f===h.length;h.push({x:F,y:X,w:Y,h:ae,fn:se}),V(F,X,Y,ae,B?P:"#23394d"),G(re,F+(Y<80?17:19),X+ae*.67,Y<80?28:23,B?k:"white","Bar",Y-20),Y>280&&G("\u203A",F+Y-36,X+ae*.67,30,B?k:L)}let q=r.createLinearGradient(0,0,420,720);q.addColorStop(0,"#152638fa"),q.addColorStop(1,"#060f1bf4"),V(0,0,480,720,q),V(0,0,480,6,P);for(let F=0;F<3;F++)r.save(),r.translate(40+F*13,35),r.transform(1,0,-.35,1,0,0),V(0,0,7,18,P),r.restore();G("T W I N   T A I L S",92,51,18)
if(panelCC.active)panelCC.draw({gamepad:padConnected,rect:V,text:G,items:h,focus:f,navigate:navigateCC})
else if(u==="home"){G("CROWN",29,158,107,"white","Race"),G("CRASH",29,250,107,P,"Race"),V(35,284,10,10,"#ff6048"),j(34,270,412,43,"Arena    /    "+(arenaNames[n.opts.arena||0]),()=>{n.opts.arena=(n.opts.arena+1)%3;Cs()});let F=[["Jogar",()=>n.configure(!1)],["Multiplayer",()=>n.configure(!0)],["Treino livre",()=>n.garage(!1)],["Configurações",()=>{settingsOrigin=f;navigateCC(panelCC.open())}]];!m&&!document.getElementById("xr").hidden&&F.unshift(["Entrar em VR",n.xr]),F.forEach(([X,Y],ae)=>j(34,322+67*ae,412,57,X,Y)),G(padConnected?"↑↓  Navegar     ← →  Arena     A  Confirmar":m?"Gatilho para selecionar  \u2022  A para confirmar":"Escolha o carro e as armas na garagem",34,681,19,"#c2d4e2")}else if(u==="rules"){let F=n.opts,X=(Y,ae)=>()=>{F[Y]=ae[(ae.indexOf(F[Y])+1)%ae.length],y()};G(n.online()?"MULTIPLAYER":"JOGAR",32,122,53,"white","Race"),G(n.online()?"Quem cria a sala define as regras":"Partida local   /   Voc\xEA e 5 bots",34,157,20,L),j(34,184,412,60,"Modo    /    "+Ms[F.mode],()=>{Object.assign(F,Ko({mode:(F.mode+1)%3,level:F.level,arena:F.arena})),y()}),j(34,256,412,59,"Bots    /    "+Lr[F.level],X("level",[0,1,2])),j(34,324,412,43,"Arena    /    "+(arenaNames[F.arena||0]),X("arena",[0,1,2])),F.mode?(j(34,374,202,55,"Tempo    "+F.minutes+" min",X("minutes",[3,5,7,10])),j(244,374,202,55,"Meta    "+F.limit,X("limit",[5,10,15,25,35])),F.mode===2&&j(34,441,412,52,"Fogo amigo    /    "+(F.ff?"Ligado":"Desligado"),X("ff",[!1,!0])),G(F.mode===2?"Azul \xD7 Vermelho   \u2022   Pontos por equipe":"Todos contra todos   \u2022   1 ponto por elimina\xE7\xE3o",34,526,19,L)):(G("90 SEGUNDOS",34,438,41,P,"Race"),G("Acumule tempo com a coroa para vencer.",34,477,21,L)),j(34,550,412,64,"Escolher carro",()=>n.garage(!0,n.online())),j(34,626,412,53,"Menu inicial",n.home);if(padConnected)G("↑↓  Navegar    ← →  Ajustar    A  OK    B  Voltar",34,705,17,L)}else if(u==="room")n.net.draw(G,j,P,L,n.back);else{G("CABINE",30,126,62,"white","Race"),G(n.car().toUpperCase()+"   /   AJUSTE DO BANCO",34,164,20,L),j(34,522,412,70,n.online()?"Confirmar e abrir salas":"Confirmar e pilotar",n.drive);for(let[F,X,Y]of[[0,"y","Altura"],[1,"z","Dist\xE2ncia"],[2,"x","Lateral"]]){let ae=202+76*F;G(Y,34,ae+38,22),G(Math.round(n.offset()[X]*100)+" cm",204,ae+38,22,P);for(let re of[-1,1])j(314+35*(re+1),ae,60,58,re<0?"\u2212":"+",()=>n.adjust(X,re))}j(34,444,412,55,"Restaurar padr\xE3o",()=>n.adjust()),j(34,608,412,54,"Voltar \xE0 garagem",n.back),G(padConnected?"Direcional para escolher    A  Aplicar    B  Voltar":"Ajustes salvos por carro",34,697,18,L)}f=Math.min(f,h.length-1),o.needsUpdate=!0}function w(R,P){panelCC.close();p.left=p.right=-1,u=R,m=P,g=!0,d={},f=0,x="",s.hidden=!R||m,c.visible=!!R&&m;for(let k of l)k.line.visible=k.dot.visible=!1;if(!R)return;let L=u!=="seat";c.scale.setScalar(L?1.12:.56),c.position.set(L?-.92:-.63,L?-.17:-.09,L?-1.94:-.86),c.rotation.y=L?.45:.63,y()}function S(R,P){return h.findIndex(L=>R>=L.x&&R<=L.x+L.w&&P>=L.y&&P<=L.y+L.h)}function E(R){let P=s.getBoundingClientRect();return S((R.clientX-P.left)*480/P.width,(R.clientY-P.top)*720/P.height)}s.onpointermove=R=>{let P=E(R);P>=0&&(f=P,y())},s.onclick=R=>{
 const bounds=s.getBoundingClientRect()
 const P=E(R)
 if(P>=0)activateCC(P,(R.clientX-bounds.left)*480/bounds.width)
}
function activateCC(index,px){
 f=index
 const item=h[index]
 if(item?.adjust&&px>=243&&px<294)item.adjust(-1)
 else if(item?.adjust&&px>=391)item.adjust(1)
 else item?.fn()
 y()
};function C(R){f=(f+R+h.length)%h.length,y()}function _(R){
 if(panelCC.active){
  if(R==="Escape"||R==="Backspace")return navigateCC(panelCC.back())
  if(h[f]?.adjust&&(R==="ArrowLeft"||R==="ArrowRight")){
   h[f].adjust(R==="ArrowLeft"?-1:1);y();return
  }
  if(R==="Enter"||R==="Space")return activateCC(f)
 }
 u==="room"&&/^(Digit|Numpad)[0-9]$/.test(R)&&n.net.digit(R.at(-1)),u==="room"&&R==="Backspace"&&n.net.digit("del"),y(),(R==="Enter"||R==="Space")&&h[f].fn(),(R==="ArrowUp"||R==="ArrowLeft")&&C(-1),(R==="ArrowDown"||R==="ArrowRight")&&C(1),R==="Escape"&&u==="rules"&&n.home(),R==="Escape"&&(u==="seat"||u==="room")&&n.back()}function b(R,P){
 padConnected=!!P
 const [padX,padY]=menuAxes(P)
 let px=0,axis=padX,L={},k=-1,V=padY;if(L.a=P?.buttons[0]?.pressed||P?.buttons[9]?.pressed,L.b=P?.buttons[1]?.pressed,m){let j=i.xr.getReferenceSpace();t.updateMatrixWorld(!0);for(let{line:q,dot:F,hand:X}of l){let Y=Array.from(i.xr.getSession().inputSources).find(z=>z.handedness===X),ae=Y&&R.getPose(Y.targetRaySpace,j),re=Y?.gamepad;if(X==="right"?(L.a||=re?.buttons[4]?.pressed,L.b||=re?.buttons[5]?.pressed):(V=padY||re?.axes[3]||0,axis=padX||re?.axes[2]||0),L[X]=(re?.buttons[0]?.value||0)>.5,q.visible=F.visible=!!ae,!ae)continue;let se=v.ray;se.origin.copy(ae.transform.position),se.direction.set(0,0,-1).applyQuaternion(ae.transform.orientation),q.position.copy(se.origin),q.quaternion.setFromUnitVectors(M,se.direction),se.applyMatrix4(t.matrixWorld);let B=v.intersectObject(c,!1)[0],T=B?B.distance:1;if(F.visible=!!B,F.position.set(0,T-.005,0).applyQuaternion(q.quaternion).add(q.position),q.scale.y=T,q.position.lerp(F.position,.5),B){let z=S(B.uv.x*480,(1-B.uv.y)*720);if(L[X])padFocus=false;z>=0&&(!padFocus&&(z!==p[X]||L[X])&&(f=z),p[X]=z,L[X]&&!d[X]&&(k=z,px=B.uv.x*480))}}}const direction=Math.abs(V)>.55?(V<0?'up':'down'):Math.abs(axis)>.55?(axis<0?'left':'right'):''
 const G=d;d=L
 if(!P)padFocus=false
 if(P&&(L.a||L.b||Math.abs(padX)>.55||Math.abs(padY)>.55))padFocus=true
 if(g){
  if(!direction&&!Object.values(L).some(Boolean)){g=false;repeatCC('',0)}
  y();return
 }
 y()
 if(L.b&&!G.b){
  if(panelCC.active)return navigateCC(panelCC.back())
  if(u==="rules")return n.home()
  if(u==="seat"||u==="room")return n.back()
 }
 if(k>=0||L.a&&!G.a){
  return activateCC(k>=0?k:f,px)
 }
 if(repeatCC(direction,performance.now())){
  moveCC(direction==="left"?-1:direction==="right"?1:0,direction==="up"?-1:direction==="down"?1:0)
 }
}return w("",!1),{show:w,step:b,keyboard:_}}function db(i,e){let t=[],n=[],s=[],r=new D,o=new Ve,a=new ke;i.group.updateMatrixWorld(!0);let c=i.group.matrixWorld.clone().invert();for(let h of i.group.children)h.name==="Cabine"||h.name==="Steer"||h.traverse(f=>{if(!f.isMesh||!f.geometry.index)return;let d=f.geometry,g=d.attributes.position,x=d.index.array;o.multiplyMatrices(c,f.matrixWorld),f.material.userData.distant?a.fromArray(f.material.userData.distant).multiplyScalar(1.14):a.copy(f.material.color).multiplyScalar(1.3),f.material.emissive&&a.add(f.material.emissive);let m=new Uint32Array(g.count),p=new Map;for(let v=0;v<g.count;v++){r.fromBufferAttribute(g,v).applyMatrix4(o);let M=Math.round(r.x*10)*65536+Math.round(r.y*10)*256+Math.round(r.z*10),y=p.get(M);y===void 0&&(y=t.length/3,p.set(M,y),t.push(r.x,r.y,r.z),n.push(a.r,a.g,a.b)),m[v]=y}for(let v=0;v<x.length;v+=3){let M=m[x[v]],y=m[x[v+1]],w=m[x[v+2]];M!==y&&M!==w&&y!==w&&s.push(M,y,w)}});let l=new Mt;l.setAttribute("position",new ot(t,3)),l.setAttribute("color",new ot(n,3)),l.setIndex(s),l.computeVertexNormals();let u=new Pe(l,e);return u.name="Distante "+i.title,u.visible=!1,u}function Cg(i,e){let t=new ii({vertexColors:!0});for(let n of i)n.proxy=db(n,t),e.add(n.proxy),n.parts=n.group.children.filter(s=>s.visible&&s.name!=="Steer");return(n,s=!1,r=!1)=>{for(let o of i){let a=!r&&o.group.visible&&(s||o!==n&&o.p.distanceToSquared(n.p)>(o.distant?12:16)**2);if(a!==o.distant){for(let c of o.parts)c.visible=!a;o.distant=a}o.proxy.visible=a,a&&(o.proxy.position.copy(o.p),o.proxy.quaternion.copy(o.group.quaternion))}}}function Rf(i,e,t=!1){let n=i.getObjectByName("Wheel");i.remove(n);for(let s=0;s<4;s++){let r=new rt,o=n.clone();r.name="Wheel"+s,r.position.set((s%2?-1:1)*(t?1.008:s<2?.866:.831),-.378,t?s<2?1.36:-1.36:s<2?1.65:-1.604),o.position.setScalar(0),o.name="RimSet",s%2&&(o.rotation.y=Math.PI),r.add(o),i.add(r)}for(let s of["Shock","Link"])i.add(e.getObjectByName(s).clone());return i.traverse(s=>{let r=s.material;r&&(s.castShadow=s.receiveShadow=!0,r.name.startsWith("Giroflex")&&(r.emissiveIntensity=1.6))}),i}var pb=[[0,-12],[-14,46],[29,22],[-28,12],[21,-5],[-27,35]];function If(i,e,t=!1){let{x:n,y:s,z:r,yaw:o}=Ja[e];if(t){let[a,c]=(cityOn?cityStart:pb)[e];i.reset(a,c,Math.atan2(-a,16-c),.5)}else i.reset(n,r,o,s+.15);i.demo=t,i.dead=0,i.group.visible=!0,i.boost=100,i.ai={slot:e,route:e%5,stuck:0,reverse:0},i.before=new D,i.nextImpact=0}function Pf(i,e,t=!1){let n=i.ai.slot,s=n;if(i.mode&&e&&!t){let r=-1/0;Ja.forEach((o,a)=>{let c=500,l=300;for(let h of e)if(h!==i&&h.group.visible){let f=Math.hypot(o.x-h.p.x,o.z-h.p.z);on(i,h)?l=Math.min(l,f):c=Math.min(c,f)}let u=c-l*.22-(l<12?500:0);u>r&&(s=a,r=u)}),i.guard=3,i.quiet=0}If(i,s,i.demo),i.ai.slot=n}var Nr=new D;function el(i,e,t=-2,n=null,s=null){let r=-1/0,o=null;for(let a of e.players){if(i===a||on(i,a)||!a.group.visible||a.dead>0)continue;Nr.subVectors(a.p,i.p);let c=Nr.length(),l=Nr.dot(i.dir)/Math.max(.001,c);if(l<t||n&&(c<3||c>135))continue;let u=l*80-Math.min(c,200)*.35+(a===e.holder?58:0)+(s===a?125:0);u>r&&(!n||n(i,a))&&(r=u,o=a)}return o}var Cf=[[50,30],[48,-40],[-39,-48],[-52,27],[0,62]],ln=new D;function Ig(i,e,t,n){let s=i.ai,r=$a[i.level??1],o=e.mode&&i.enemy?.group.visible&&!on(i,i.enemy)?i.enemy:e.holder;if(!o)ln.subVectors(e.spot,i.p);else if(o===i){let[l,u]=(cityOn?cityCircuit:Cf)[s.route];ln.set(l-i.p.x,0,u-i.p.z),ln.lengthSq()<196&&(s.route=(s.route+1)%Cf.length)}else{ln.subVectors(o.p,i.p);let l=ln.length();ln.addScaledVector(o.vel,Math.min(l/42,.18+s.slot*.13)*(i.level===2?1.28:r.lead));let u=(s.slot-3)*Math.min(3,Math.max(0,l-10)*.13);ln.x+=o.dir.z*u,ln.z-=o.dir.x*u}if(cityOn)district.plan(i,ln,n);else for(let[l,,u,h]of t){let f=l-i.p.x,d=u-i.p.z,g=f*f+d*d;if(g>256||g>ln.lengthSq()||f*i.dir.x+d*i.dir.z<0)continue;let x=f*i.dir.z-d*i.dir.x;if(Math.abs(x)>h/2+2)continue;let m=x>0?1.25:-1.25;ln.normalize(),ln.x-=i.dir.z*m,ln.z+=i.dir.x*m;break}Ur(i)<18&&i.p.dot(i.dir)>0&&ln.copy(i.p).multiplyScalar(-1);let a=Math.atan2(i.dir.x*ln.z-i.dir.z*ln.x,i.dir.x*ln.x+i.dir.z*ln.z);s.stuck=Math.abs(i.speed)<1.6?s.stuck+n:0,s.stuck>1.45&&(s.route=(s.route+1)%Cf.length,s.reverse=1.05,s.stuck=0),s.reverse-=n;let c=s.reverse>0;i.input(c?-1:i.speed>Math.max(10,r.cruise-Math.abs(a)*19)?.03:r.gas,He.clamp(a*r.steer,-1,1)*(c?-1:1),!1,!c&&Math.abs(a)<.12&&ln.lengthSq()>1764&&i.speed<r.boost)}function Pg(i,e,t,n,s){for(let r=0;r<i.length;r++){let o=i[r];for(let a=r+1;a<i.length;a++){let c=i[a];if(on(o,c)||o.guard>0||c.guard>0||o.dead>0||c.dead>0||o.nextImpact>e||c.nextImpact>e||o.p.distanceToSquared(c.p)>29.16)continue;let l=Math.max(o.before.distanceTo(o.vel),c.before.distanceTo(c.vel));if(l<2.2)continue;o.nextImpact=c.nextImpact=e+.65,Nr.subVectors(c.p,o.p).normalize();let u=Math.min(72,l*(c.dir.dot(Nr)<-.5?3.2:1.9)*c.mass/1650),h=Math.min(72,l*(o.dir.dot(Nr)>.5?3.2:1.9)*o.mass/1650);n(Nr.lerpVectors(o.p,c.p,.5),!1),s(.68),t(o,u,!1,"impact",c),t(c,h,!1,"impact",o)}}}var Tu=()=>new D,mb=He.clamp;function tl(i,e,t){let n=t*t-e.lengthSq(),s=i.dot(e);return n<=0?0:(s+Math.sqrt(s*s+n*i.lengthSq()))/n}function Lg(i,e,t){let n=Ws(i),s=new Ln,r=Tu(),o=Tu(),a=Tu(),c=null,l=0,u=0,h=!1;function f(g){c=null,l=u=0,h=!1,g&&t(g)}let d={reset:f,request(){h=!0},get target(){return c},point:Tu(),angle:0,aligned:!1,distance:0,update(g,x,m,p,v){if(!c&&!h)return x;let M=P=>(f(P),x);if(!g.group.visible||g.dead>0)return M();if(c&&h)return M("DIRE\xC7\xC3O MANUAL");if(Math.abs(x)>.24||p||m<-.15||g.dodgeRequest||g.dodgeTicks)return M(c?"DIRE\xC7\xC3O MANUAL":"CENTRALIZE A DIRE\xC7\xC3O");if(g.speed<(c?1:2.5))return M("ACELERE PARA SEGUIR");let y=g.enemy;if(!y||!y.group.visible||y.dead>0||c&&c!==y)return M("SEM RIVAL");r.subVectors(y.p,g.p);let w=r.length(),S=g.dir.dot(r)/w;if(!c&&(w<6||w>135||S<.5))return M("MIRE \xC0 FRENTE \u2022 AT\xC9 135 M");if(w>165||S<=0||w<4.5)return M("ALVO PERDIDO");if(!e(g,y))return M("ALVO ENCOBERTO");a.set(g.dir.x,0,g.dir.z).normalize();let E=5+Math.max(0,g.speed)*.79;if(o.copy(g.p).addScaledVector(a,E).length()>234)return M("MANUAL \u2022 DOMO");s.direction.copy(a);let C=g.k===1?1.6:1.1;for(let P of[-C,0,C])if(s.origin.copy(g.p),s.origin.x+=P*a.z,s.origin.z-=P*a.x,n(s,E))return M("MANUAL \u2022 OBST\xC1CULO");c||t("PERSEGUI\xC7\xC3O ATIVA"),c=y,h=!1,l+=v,d.distance=w;let _=tl(r,y.vel,108+g.speed);d.point.copy(y.p).addScaledVector(y.vel,Math.min(1.2,_)),o.subVectors(d.point,g.p),d.aligned=S>.925&&_<1.2,d.angle=Math.atan2(a.x*o.z-a.z*o.x,a.dot(o));let b=.88*Math.min(1,l/.32),R=mb(d.angle*2.25,-b,b);return u=He.damp(u,R,12,v),u}};return d}function Dg(i){let e=new rt;i.add(e);function t(r,o=1){let a=document.createElement("canvas");a.width=a.height=256;let c=a.getContext("2d");for(let[h,f]of[[16,"#051625"],[8,"#fff"]])c.strokeStyle=f,c.lineWidth=h*o,c.beginPath(),r(c),c.stroke();let l=new mt(a),u=new Ti(new ei({map:l,transparent:!0,depthWrite:!1,toneMapped:!1}));return e.add(u),u}let n=t(r=>{for(let o of[-1,1])for(let a of[-1,1])r.moveTo(128+o*58,128+a*97),r.lineTo(128+o*110,128+a*97),r.lineTo(128+o*110,128+a*53)}),s=t(r=>{r.moveTo(128,22),r.lineTo(234,128),r.lineTo(128,234),r.lineTo(22,128),r.closePath()},3.5);return(r,o)=>{if(e.visible=!!(o&&r.target),!e.visible)return;let a=Math.max(5.8,r.distance*.133);n.position.copy(r.target.p),n.position.y+=.43,n.scale.set(a,a*.79,1),s.scale.setScalar(a*.28),s.position.copy(r.point),s.position.y+=.36,s.material.depthTest=!1,s.renderOrder=18,n.material.color.set(r.aligned?5898204:16760359),s.material.color.copy(n.material.color)}}function Ug(){let i=new D,e=!1,t;return{target:null,point:new D,distance:0,aligned:!0,aiming:!1,reset(){this.target=null,this.aiming=e=!1,t=void 0},read(n,s,r){if(n<.1){this.target=null,this.aiming=e=!1;return}n>=.18&&(this.aiming=!0),this.aiming&&(this.track(s,r),n>=.8&&!e&&(e=!0,t=this.target))},track(n,s){this.target=null;let r=n.enemy;if(!n.ammo||n.kind==="Mine"||!r?.group.visible||r.dead>0||n.dead>0)return;let o=i.subVectors(r.p,n.p).length();if(o<3||o>135||i.dot(n.dir)<o*(n.kind==="Missile"?.45:.925)||!s(n,r))return;this.target=r,this.distance=o;let a=(n.kind==="Missile"?54:139)+Math.max(0,n.speed);this.point.copy(r.p).addScaledVector(r.vel,Math.min(o/a,tl(i,r.vel,a)))},consume(){let n=t;return t=void 0,n}}}function Ng(i){let e=new Map,t=new Map,n=i.clone();return Og(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Og(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Og(i.children[n],e.children[n],t)}var Lf=new Map;function Xs(i){if(Lf.has(i))return Lf.get(i);let e=256,t=new Float32Array(e*e),n=new Uint8Array(e*e*4),s=new Uint8Array(n.length),r=37491,o=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296-.5,a=f=>Math.sin(Math.PI*f);for(let f=0;f<e;f++){let d=o();for(let g=0;g<e;g++){let x=f*e+g,m=o(),p=0,v=.83;if(i==="weave"){let M=((g>>4)+(f>>4))%4<2,y=M?g:f,w=M?f:g,S=a((y%16+.5)/16),E=a(y/2),C=S*a((w%16+.5)/16);p=.85*S+.09*E,v=.39+.29*S+.19*C+.08*E+(M?.14:0)+.06*m}else if(i==="tread"){let M=(g+f)%64-32,y=(g-f+288)%64-32;p=Math.max(0,1-Math.hypot(M/23,y/7))*3+.12*m,v=.54+.13*p+.24*m}else if(i==="hide")p=.21*m+.12*Math.sin((g+3*a(f/8))*Math.PI/4)*a(f/4),v=.75+.35*m+.3*p;else if(i==="skin"){let M=Math.min(g,f),y=g===6&&f%32===6||f===6&&g%32===6;p=M===0?-1.15:y?-.6:.045*m,v=M===0?.51:y?.29:.91+.065*m+.028*d}else p=.13*d+.06*m,v=.81+.23*d+.15*m+.045*a(f/32);t[x]=p,n.fill(Math.round(255*He.clamp(v,0,1)),4*x,4*x+3),n[4*x+3]=255}}let c=(f,d)=>t[(d&255)*e+(f&255)],l=new D;for(let f=0;f<e;f++)for(let d=0;d<e;d++){l.set(c(d-1,f)-c(d+1,f),c(d,f-1)-c(d,f+1),1).normalize();let g=(f*e+d)*4;s.set([128+126*l.x,128+126*l.y,128+126*l.z,255],g)}function u(f){let d=new ti(f,e,e);return d.wrapS=d.wrapT=vn,d.anisotropy=4,d.generateMipmaps=!0,d.minFilter=Rn,d.magFilter=St,d.needsUpdate=!0,d}let h={map:u(n),normalMap:u(s)};return Lf.set(i,h),h}var Fg=new D(0,0,1),Or=Math.PI/180,Bg=new D(0,0,-1),kg=new D,zg=new D,Vg=new dt;function Gg(i,e,t=e){return kg.copy(Bg).applyQuaternion(e),zg.copy(Bg).applyQuaternion(t),Vg.setFromUnitVectors(kg,zg),i.copy(e).premultiply(Vg)}var driverFrame=pilotFrame(D),upperGeometry=jacketUpper(Mt,gt)
function Hg(i,e,arm){let t=new rt;arm.add(t);let n=Ng(i),s=n.getObjectByName("Jacket"),r=s.position.clone();s.removeFromParent(),s.position.set(0,0,0),t.add(s),e.add(n);for(let f of[n,s])f.traverse(d=>{if(!d.isMesh)return;d.frustumCulled=!1,d.receiveShadow=d.castShadow=!0;let g=d.material;if(g.normalMap)return;let x={FlightHide:"hide",GripRubber:"hide",Webbing:"weave",Nomex:"weave",Knuckle:"brushed",Latch:"brushed"}[g.name];if(x){if(Object.assign(g,Xs(x)),x==="weave"){let m=g.name==="Nomex"?6:2;for(let p of["map","normalMap"])g[p]=g[p].clone(),g[p].repeat.set(m,m*.36)}g.normalScale.setScalar(x==="weave"?.48:x==="hide"?.68:.27),g.roughnessMap=g.map,g.envMapIntensity=.74}});let o=Array.from({length:4},(f,d)=>[0,1,2].map(g=>n.getObjectByName("Digit"+d+"_"+g))),a=[0,1,2].map(f=>n.getObjectByName("Thumb"+f)),c=ttGrasp(n,o,a,r,true),pose=sleeveSolver(D,driverFrame),h=n.getObjectByName("Gauntlet").children.find(f=>f.material.name==="Rescue");const upper=new Pe(upperGeometry,s.children.find(part=>part.material.name==="Nomex").material)
arm.add(upper)
return h.material=h.material.clone(),function(d,g,x,m,p,v,M,y){e.scale.x=d;c(g,x,m,p,v,M,y);h.material.emissive.setHex(p?21560:M?7421960:0),t.position.copy(r),t.position.x*=d,t.position.applyQuaternion(e.quaternion).add(e.position),pose(d,t,upper)}}var gb=new D(0,1,0),Wg=new D(-1.45,2,6.55),Df=new D(0,.04,0);function Xg(){let i=Wg.clone(),e=new D,t=new D,n=0,s=null,r=0,o=!1;function a(){i.copy(Wg),n=0,s=null,o=!1}function c(h,f,d,g,x,m){!o&&Math.abs(g)>.72&&(n-=Math.sign(g)*Math.PI/6,o=!0),Math.abs(g)<.36&&(o=!1),e.copy(x).setY(0),e.lengthSq()<.001&&e.set(-Math.sin(n),0,-Math.cos(n)),e.normalize(),t.crossVectors(e,gb);let p=Math.min(.055,m)*2.5/Math.max(1,Math.hypot(h,f));i.addScaledVector(e,-f*p).addScaledVector(t,h*p),i.x=He.clamp(i.x,-8,8),i.z=He.clamp(i.z,-5,10),i.y=He.clamp(i.y-d*p*.7,.35,5)}function l(h){(h===void 0||s===h)&&(s=null)}function u(h,f,d,g){f||l(h);let x=g.direction,m=g.origin,p=x.y<-.015?(Df.y-m.y)/x.y:-1,v=m.x+p*x.x-Df.x,M=m.z+p*x.z-Df.z,y=Math.hypot(v,M),w=p>0&&p<40&&y<3.94,S=Math.atan2(v,M);d&&f&&w&&s===null&&(s=h,r=S);let E=0;return s===h&&p>0&&y>.18&&(E=Math.atan2(Math.sin(S-r),Math.cos(S-r)),Math.abs(E)>.75&&(E=0),r=S),{over:w,delta:E,holding:s===h,distance:p}}return{position:i,reset:a,move:c,drag:u,release:l,get yaw(){return n}}}var Ai=i=>document.getElementById(i);function qg(i,e,t){let n=new rt,s=new kt(70,1,.04,70),r=Xg(),o=new D,a=new D(0,1,0),c=new dt,l=new _n,u=new D,h=new An,f=new rt;f.add(n),n.add(s);let d=document.createElement("canvas");d.width=960,d.height=1440;let g=d.getContext("2d"),x=new mt(d);x.colorSpace=je,x.anisotropy=4;let m=new Pe(new lt(1.32,1.98),new Ge({map:x,toneMapped:!1}));m.position.set(-2.95,1.93,4.18),m.rotation.y=.565,f.add(m);let p=["left","right"].map(()=>{let P=new Pe(new Dn(.002,.002,1,6),new Ge({color:8515071,toneMapped:!1})),L=new Pe(new Un(.014),new Ge({color:16764722,toneMapped:!1}));return f.add(P,L),{line:P,dot:L}}),v=!0,M=0,y="",w={},S=!1,E=!0,C=[];
let garageFocus=5,usingPad=false
const garageRepeat=directionRepeat()
function _(P){let L=Ai("menu").style.getPropertyValue("--tone"),k="#bdd6e6",V="#ffcc41";g.setTransform(1.5,0,0,1.5,0,0),C.length=0;function G(X,Y,ae,re,se){g.fillStyle=se,g.fillRect(X,Y,ae,re)}function j(X,Y,ae,re,se="white",B="Bar",T=576){g.font=(B==="Bar"?"bold ":"")+re+"px "+B,g.fillStyle=se,g.fillText(X,Y,ae,T)}function q(X,Y,ae,re,se,B,T=!1){let z=P===C.length;C.push({x:X,y:Y,w:ae,h:re,fn:B}),G(X,Y,ae,re,z?"white":T?V:"#1c354c"),j(se,X+15,Y+re*.68,T?34:26,z||T?"#091827":"white",T?"Race":"Bar",ae-30)}G(0,0,640,960,"#091522"),G(0,0,8,960,L),j("CROWN CRASH   /   GARAGEM",32,46,26,V,"Race"),j(Ai("category").textContent.toUpperCase(),32,90,23,L),j(Ai("name").textContent,32,169,76,"white","Race",380),q(436,103,78,70,"  \u2039",()=>t.change(-1)),q(525,103,78,70,"  \u203A",()=>t.change(1)),j(Ai("stat").textContent,32,208,23,k);let F=263;for(let X of document.querySelectorAll(".metric"))j(X.querySelector("span").textContent,32,F,26),j(X.querySelector("strong").textContent,457,F,26,L,"Bar",150),G(32,F+12,571,7,"#324657"),G(32,F+12,5.71*parseFloat(X.querySelector("i").style.width),7,L),F+=55;j("ESPECIAL     "+Ai("skill").textContent,32,553,26,V),j(Ai("hint").textContent,32,586,23,k),q(32,611,296,61,"Arma   /   "+Ai("payload").textContent,t.weapon),q(340,611,264,61,Ai("bot").textContent,t.mode),q(32,688,296,76,"Explorar garagem",()=>{S=!0}),q(340,688,264,76,"CABINE    \u203A\u203A",t.play,!0),q(32,782,572,58,"Menu inicial",t.home),j("Explorar   /   Esquerdo move \xB7 Direito vira e eleva",32,862,23,k),j(usingPad?"Direcional    A  Selecionar    B  Voltar":"B ou Y volta ao painel",32,904,23,k),x.needsUpdate=!0}function b(P,L){garageFocus=5;usingPad=false;garageRepeat("",0);r.reset(),S=!1,v=!P,P&&(o.copy(P),M=-L),w={},y="",E=!0,e.space.add(f)}function R(P,L){const pad=vl();let k=i.xr.getReferenceSpace(),V=P.getViewerPose(k);if(!V)return;let G=V.transform;v&&(t.calibrate(G),o.copy(G.position),M=-l.setFromQuaternion(c.copy(G.orientation),"YXZ").y,v=!1);let j={},q={},F=i.xr.getSession().inputSources;for(let U of F)U.gamepad&&(q[U.handedness]=U.gamepad);let X=(U,we)=>Math.abs(U?.axes[we]||0)>.2?U.axes[we]:0,Y=(U,we)=>(j[U]=!!we,j[U]&&!w[U]),ae=q.left,re=q.right,se=X(ae,2)||(S?pad?.axes[0]||0:0),B=X(ae,3)||(S?pad?.axes[1]||0:0),T=X(re,2)||pad?.axes[2]||0,z=Y("a",re?.buttons[4]?.pressed);Y("b",re?.buttons[5]?.pressed||ae?.buttons[5]?.pressed)&&(S=!1,r.reset()),Y("stick",se)&&!S&&t.change(Math.sign(se)),S&&r.move(se,B,X(re,3)||pad?.axes[3]||0,T,u.set(0,0,-1).applyQuaternion(c.copy(G.orientation)).applyAxisAngle(a,M+r.yaw),L),n.rotation.y=M+r.yaw,n.position.copy(o).applyQuaternion(n.quaternion).negate().add(r.position),m.visible=!S,f.updateMatrixWorld(!0);let W=-1,N=!1,ce=!1,he=null;for(let[U,we]of["left","right"].entries()){let oe=Array.from(F).find($=>$.handedness===we),le=oe&&P.getPose(oe.targetRaySpace,k),{line:Q,dot:me}=p[U];if(Q.visible=me.visible=!!le&&!S,!le){r.release(we);continue}let de=q[we]?.buttons[0]?.value>.5,_e=Y(we,de);ce||=de;let Ke=h.ray;Ke.origin.copy(le.transform.position).applyMatrix4(n.matrixWorld),Ke.direction.set(0,0,-1).applyQuaternion(c.copy(le.transform.orientation)).applyQuaternion(n.quaternion);let Qe=!S&&h.intersectObject(m,!1)[0],O=r.drag(we,de,_e&&!Qe,Ke);if(Qe&&!O.holding){let $=Qe.uv.x*640,ie=(1-Qe.uv.y)*960,ue=C.findIndex(te=>$>te.x&&$<te.x+te.w&&ie>te.y&&ie<te.y+te.h);ue>=0&&(W=ue,_e&&(he=C[ue].fn))}O.holding&&(N=!0,e.rotate(O.delta));let A=Qe?Qe.distance:O.over?O.distance:1;Q.scale.y=A,Q.position.copy(Ke.origin).addScaledVector(Ke.direction,A/2),Q.quaternion.setFromUnitVectors(a,Ke.direction),me.position.copy(Ke.origin).addScaledVector(Ke.direction,A-.006)}const [dx,dy]=menuAxes(pad)
 const padButton=id=>pad?.buttons[id]?.pressed
 const confirm=Y("padA",padButton(0)||padButton(9)),back=Y("padB",padButton(1))
 const direction=Math.abs(dx)>.55?Math.sign(dx):Math.abs(dy)>.55?2*Math.sign(dy):0
 const move=garageRepeat(direction,performance.now())
 if(!pad||ce||z)usingPad=false
 if(!E&&pad&&C.length){
  if(back){
   if(S){S=false;r.reset()}
   else{t.home();return}
  }else if(!S){
   if(move||confirm)usingPad=true
   if(move)garageFocus=neighbor(C,garageFocus,Math.abs(direction)===1?direction:0,Math.abs(direction)===2?direction/2:0)
   if(confirm)he=C[garageFocus].fn
   if(usingPad)W=garageFocus
  }
 }
 if(w=j,!ce&&!re?.buttons[4]?.pressed&&!j.padA&&!j.padB&&(E=!1),!E&&he===t.home){t.home();return}if(!E&&he===t.play?z=!0:!E&&he&&he(),z&&!E&&!S){f.removeFromParent(),t.play();return}let Te=[usingPad,W,Ai("name").textContent,Ai("payload").textContent,Ai("bot").textContent].join();Te!==y&&(_(W),y=Te),e.spin(L,N||S,S?0:T),i.render(e.space,s)}return{reset:b,draw:R,close:()=>f.removeFromParent()}}var wu=class extends Si{constructor(){super();let e=new pn;e.deleteAttribute("uv");let t=new Kt({side:jt}),n=new Kt,s=new Vi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Pe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new nn(e,n,6),a=new pt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Pe(e,jo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Pe(e,jo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Pe(e,jo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Pe(e,jo(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Pe(e,jo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Pe(e,jo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function jo(i){return new ii({color:0,emissive:16777215,emissiveIntensity:i})}var Fr=[{grip:1.16,armor:7,impact:10},{grip:.98,armor:13,impact:25},{grip:1.04,armor:16,impact:17},{grip:.94,armor:9,impact:12},{grip:1.09,armor:4,impact:5},{grip:1.06,armor:12,impact:20},{grip:1.12,armor:8,impact:14}];function xb(i,e,t="weapon"){return e*(1-(t==="weapon"?Fr[i].armor:t==="impact"?Fr[i].impact:0)/100)}function Uf(i){i.hp=i.maxHP=500,i.shield=i.maxShield=100}function Yg(i,e,t){if(t==="wall")return;let n=xb(i.k,e,t),s=Math.min(i.shield,n);i.shield-=s,i.hp=Math.max(0,i.hp-(n-s))}var Xi=i=>document.getElementById(i),yb=(...i)=>new D(...i),Zg=[["Buggy de trilha","Turbo",321,1.67,"#59ceff"],["Monster truck","V8",330,1.45,"#ffb23a"],["Oficina m\xF3vel","Boxer",336,1.15,"#4eebcf"],["Hot rod","V8",333,1.32,"#ff7042"],["Interceptor","El\xE9trico",342,.93,"#ffe13a"],["Patrulha \u2022 Unidade 13","V8",328,1.5,"#f4c988"],["Circo mec\xE2nico","V8 compressor",334,1.25,"#ff6960"]];function Nf(i,e,t,n,s,r,o,a){let c=document.createElement("canvas");c.width=768,c.height=192;let l=c.getContext("2d");l.fillStyle="#0a1321",l.fillRect(0,0,768,192),l.fillStyle=a,l.fillRect(0,0,12,192),l.fillRect(756,0,12,192),l.textAlign="center",l.font="italic 900 130px Arial",l.fillText(e,384,141,702);let u=new mt(c);u.colorSpace=je;let h=new Pe(new lt(r,o),new Ge({map:u,toneMapped:!1}));h.position.set(t,n,s),i.add(h)}function Kg(i,e,t,n){let s=new Si,r=new kt(31,1,.06,65),o=new rt,a=new Vs(i),c=new wu;s.environment=a.fromScene(c,.015).texture,a.dispose(),c.dispose(),s.environmentIntensity=.88,s.background=new ke(792354),s.fog=new pr(1056824,.035);let l=e.getObjectByName("Turntable");s.add(e,o),o.add(l),e.traverse(k=>{if(!k.isMesh)return;let V=k.material;if(!(V.emissiveIntensity>0&&V.emissive?.getHex())&&["Deck","Beam","Iron","Paint","Tools"].includes(V.name)){let G=Xs(V.name==="Deck"?"tread":"brushed");V.map=G.map,V.normalMap=G.normalMap,V.normalScale.setScalar(V.name==="Deck"?.38:.2)}});let u=new Mr(16774108,360,18,.73,.65,2);u.position.set(-2.7,6.5,3.8);let h=new Gi(9166079,1.9);h.position.set(3,3,-4);let f=new Vi(16741689,96,10);f.position.set(-4,2,-3.4);let d=new Vi(4636671,110,10);d.position.set(5,2.5,-3.3),s.add(u,h,f,d,new _r(12769791,6699320,.53)),Nf(s,"CROWN  CRASH",0,4.92,-6.38,5.8,1.07,"#ffc131"),Nf(s,"SERVICE",-6.6,4.89,-6.39,4.6,1.02,"#70d8ff"),Nf(s,"PIT   /   02",6.6,4.89,-6.39,4.6,1.02,"#70d8ff");let g=document.createElement("canvas");g.width=g.height=256;let x=g.getContext("2d"),m=x.createRadialGradient(128,128,0,128,128,128);m.addColorStop(0,"#000"),m.addColorStop(.55,"#000d"),m.addColorStop(1,"#0000"),x.fillStyle=m,x.fillRect(0,0,256,256);let p=new Ge({map:new mt(g),transparent:!0,depthWrite:!1});function v(k,V,G,j){let q=new Pe(new lt(G,j),p);return q.position.set(k,.005,V),q.rotation.x=-Math.PI/2,q}let M=[],y=[],w,S=-.8,E=!matchMedia("(prefers-reduced-motion: reduce)").matches,C=0,_=10,b=1,R=()=>{Xi("turn").textContent=E?"\u2161\u3000GIRO 360\xB0":"\u25B6\u3000GIRO 360\xB0",Xi("turn").setAttribute("aria-pressed",E)};Xi("turn").onclick=()=>{E=!E,C=0,R()},R();for(let[k,V]of t.entries()){let G=document.createElement("button");G.innerHTML="<span>0"+(k+1)+"</span>"+(k===6?"Laugh":k===5?"Verdict":V),G.style.setProperty("--tone",Zg[k][4]),G.onclick=()=>n(k),Xi("fleet").append(G),y.push(G)}function P(k){let V=k.k,[G,j,q,F,X]=Zg[V],{grip:Y,armor:ae,impact:re}=Fr[V];if(w&&(w.visible=!1),!M[V]){let B=k.group.clone();B.position.set(0,0,0),B.quaternion.identity(),B.visible=!0,B.traverse(N=>{N.userData.batchPart&&(N.visible=!0),N.name==="Cabine"&&(N.visible=!1)}),B.updateMatrixWorld(!0);let T=new dn;B.traverseVisible(N=>{N.isMesh&&(N.geometry.boundingBox||N.geometry.computeBoundingBox(),T.union(N.geometry.boundingBox.clone().applyMatrix4(N.matrixWorld)))});let z=T.getSize(yb()),W=new rt;groundCar(B,yb(),T.min.y),W.add(B,v(0,0,z.x*1.58,z.z*1.42));for(let N of k.wheels)W.add(v(N.position.x,N.position.z,V===1?1.55:1.06,V===1?1.7:1.1));W.userData.size=z,M[V]=W,o.add(W)}w=M[V],w.visible=!0,S=-.84,C=1.1,b=w.userData.size.y*.47,Xi("menu").style.setProperty("--tone",X),Xi("name").style.fontSize=V>=5?"2.43em":"",Xi("name").textContent=t[V],Xi("category").textContent="0"+(V+1)+"   /   "+G,Xi("stat").textContent=k.mass.toLocaleString("pt-BR")+" kg   \u2022   "+j+"   \u2022   4\xD74",Xi("metrics").innerHTML=[["Velocidade",q+" km/h",q/360],["0 \u2013 100 km/h",F.toFixed(2).replace(".",",")+" s",.9/F],["Ader\xEAncia",Y.toFixed(2).replace(".",",")+"\xD7",Y/1.2],["Defesa \xB7 armas","\u2212"+ae+"%",ae/20],["Resist\xEAncia \xB7 impacto","\u2212"+re+"%",re/25]].map(([B,T,z])=>'<div class="metric"><span>'+B+"</span><strong>"+T+'</strong><div><i style="width:'+z*100+'%"></i></div></div>').join(""),y.forEach((B,T)=>B.setAttribute("aria-pressed",T===V))}function L(k,V,G,j){C-=k,(G!==null||j)&&(C=2.6),E&&C<0&&(S+=k*.32),S-=j*k*2.8;let q=w.userData.size;_=Math.max(9.6,q.y*2.15+4,q.z*3.25/V),r.aspect=V,r.position.set(0,b+_*.24,_),r.lookAt(0,b,0),r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=-.285,r.projectionMatrix.elements[9]=-.075,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),o.rotation.y=S,i.render(s,r)}return{space:s,spin(k,V,G){(V||G)&&(C=2.6),C-=k,E&&C<0&&(S+=k*.32),S-=G*k*2.8,o.rotation.y=S},display:P,draw:L,rotate:k=>S+=k}}var Au=(...i)=>new D(...i);function $g(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new mt(t);return n.colorSpace=je,n.generateMipmaps=!1,n.minFilter=St,[n,t.getContext("2d")]}var jg=i=>({map:i,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1});function Qg(i){let[e,t]=$g(384,144),n=new Pe(new lt(.28,.105),new Ge(jg(e)));n.name="Rumo da coroa",n.renderOrder=110,i.add(n),n.visible=!1;let s=Au(),r=Au(),o=new dt,a="",c=1;return(l,u,h,f)=>{if(n.visible=!!(f&&!l.mode&&l.enabled&&!l.winner&&u.dead<=0&&l.holder!==u),!n.visible)return;r.copy(f.position).applyQuaternion(h.quaternion).add(h.position),n.quaternion.copy(f.orientation).premultiply(h.quaternion),s.subVectors(l.spot,r),s.y+=l.holder?3.9:2.7,s.applyQuaternion(o.copy(n.quaternion).invert());let d=Math.round(u.p.distanceTo(l.spot)),g=s.z>=0;Math.abs(s.x)>.05*Math.abs(s.z)&&(c=Math.sign(s.x));let x=g?c*.64:He.clamp(s.x/-s.z,-.64,.64),m=g?-.07:He.clamp(s.y/-s.z,-.19,.33),p=g?"back":Math.abs(s.x)>-.64*s.z?"side":s.y<.33*-s.z?"down":"up",v=Math.max(2,Math.min(140,s.length()));n.position.set(x,m,-1).multiplyScalar(v).applyQuaternion(n.quaternion).add(r),n.scale.setScalar(v*.64);let M=[d,c,p,!!l.holder].join();a!==M&&(a=M,t.clearRect(0,0,384,144),t.fillStyle="#10141dec",t.beginPath(),t.roundRect(6,6,372,132,26),t.fill(),t.fillStyle="#ffce30",t.textAlign="center",t.font="bold 36px Bar, sans-serif",t.fillText(g?"ATR\xC1S":l.holder?"RIVAL":"LIVRE",242,51),t.font="bold 68px Bar, sans-serif",t.fillText(d+" m",242,117,225),t.save(),t.translate(66,72),t.rotate(p==="down"?Math.PI/2:p==="up"?-Math.PI/2:g?Math.PI/2-c*.67:c<0?Math.PI:0),t.beginPath(),t.moveTo(40,0),t.lineTo(-31,-41),t.lineTo(-14,0),t.lineTo(-31,41),t.fill(),t.restore(),e.needsUpdate=!0)}}function Jg(i){let e=i.getObjectByName("Arena dome"),t=["VOC\xCA","01","02","03","04","05"].map((m,p)=>{let[v,M]=$g(256,112);M.fillStyle="#091624",M.fillRect(1,0,254,80),M.fillStyle=p?"#ff8662":"#62efff",M.textAlign="center",M.font="bold 60px Bar, sans-serif",M.fillText(m,128,61),M.beginPath(),M.moveTo(96,80),M.lineTo(128,112),M.lineTo(160,80),M.fill();let y=new Ti(new ei(jg(v)));return y.center.set(.5,0),y.renderOrder=90,y.visible=!1,i.add(y),y}),n=!1,s,r,o=[[[-48,25],[0,62],[60,42],[58,-40],[0,-64],[-50,-40]],[[70,-35],[87,35],[0,86],[-85,30],[-76,-42],[0,-76]]],a=t.map((m,p)=>o[p%2].map(([v,M])=>[v*(1+.31*Math.floor(p/2)),M*(1+.31*Math.floor(p/2))])),c=a.map(()=>({index:0,idle:0,reverse:0})),l=Au(),u=Au(0,245,408);function h(m,p){m.reset(...a[p][p],p?Math.PI:0,.6),m.dead=0,m.group.visible=!0}function f(m,p){n=!0,s=i.fog.density,r=m.far,i.fog.density=.00125,m.far=1e3,m.updateProjectionMatrix(),e.visible=!1,p.forEach((v,M)=>{(v.dead>0||!v.group.visible)&&h(v,M),v.surge=0,v.nitro=!1,v.dodgeTicks=v.dodgeRequest=0;let y=c[M];y.index=0,y.idle=y.reverse=0;let w=1/0;a[M].forEach(([S,E],C)=>{let _=(S-v.p.x)**2+(E-v.p.z)**2-48*((S-v.p.x)*v.dir.x+(E-v.p.z)*v.dir.z);_<w&&(w=_,y.index=C)})})}function d(m,p){for(let v=0;v<m.length;v++){let M=m[v],y=c[v],w=a[v];(Ur(M)<3||M.p.y<-8||y.idle>4)&&(h(M,v),y.idle=0);let[S,E]=w[y.index];l.set(S-M.p.x,0,E-M.p.z),l.lengthSq()<225&&(y.index=(y.index+1)%w.length),y.idle=Math.abs(M.speed)<1?y.idle+p:0,y.idle>1&&y.reverse<=0&&(y.reverse=1.2,y.index=(y.index+1)%w.length),y.reverse-=p;let C=Math.atan2(M.dir.x*l.z-M.dir.z*l.x,M.dir.x*l.x+M.dir.z*l.z);M.input(y.reverse>0?-1:M.speed>24-Math.min(12,Math.abs(C)*11)?0:.91,He.clamp(C*1.7,-1,1)*(y.reverse>0?-1:1),!1,!1)}}function g(m,p,v,M,y,w,S){y?(p.rotation.set(0,-M,0),p.position.copy(u).sub(l.copy(v).applyQuaternion(p.quaternion))):(m.position.set(0,270,344),m.fov=72,m.lookAt(0,0,0),m.updateProjectionMatrix()),w.position.copy(u),w.scale.setScalar(1.85);for(let E=0;E<S.length;E++){let C=t[E];C.visible=!0,C.position.copy(S[E].p),C.position.y+=3;for(let b=0;b<E;b++)C.position.distanceToSquared(t[b].position)<1225&&(C.position.y+=22);let _=C.position.distanceTo(u)*(E?.054:.079);C.scale.set(_,_*.4375,1)}}function x(m,p){if(n){n=!1,i.fog.density=s,m.far=r,m.updateProjectionMatrix(),p.scale.setScalar(1),e.visible=!0;for(let v of t)v.visible=!1}}return{enter:f,step:d,draw:g,leave:x}}var bs=new D,vb=new D,Qo=new D,Eu=new An;function e0(i,e,t){let n=Ws(i);function s(r,o){if(!o?.group.visible||o.dead>0||r.ground<2||r.speed<8||o.speed<5||r.dir.dot(o.dir)<.82)return!1;bs.subVectors(o.p,r.p);let a=bs.length();if(a<5||a>30||Math.abs(bs.x*o.dir.z-bs.z*o.dir.x)>3.8||bs.dot(r.dir)<.92*a||(Qo.copy(r.p),Qo.y+=.32,Eu.set(Qo,bs.normalize()),Eu.far=a,n(Eu.ray,a)||Eu.intersectObject(cityOn?district.jumps:t,!0).length))return!1;for(let c=1;c<a;c+=1.5)if(e(Qo.x+bs.x*c,Qo.z+bs.z*c)>Qo.y+bs.y*c)return!1;return!0}return(r,o,a,c)=>{if(r.k!==3)return;if(r.rest=Math.max(0,r.rest-o),!(a>.15&&!c&&r.dead<=0&&r.wallDistance>49)){r.charge=r.surge=0;return}if(r.surge>0)r.ground>=2&&r.speed<48&&!r.nitro&&r.force(vb.set(r.dir.x,0,r.dir.z).multiplyScalar(12)),r.surge=r.surge<=o+1e-6?0:r.surge-o;else if(!r.rest&&(r.charge=s(r,r.enemy)?r.charge+o:0,r.charge>=1-1e-6))return r.charge=0,r.surge=1.5,r.rest=16,!0}}function Ru(i){return i.surge>0?"V\xC1CUO":i.charge>0?"V\xC1CUO "+Math.floor(i.charge*100)+"%":""}var zt=i=>document.getElementById(i),_b={crown:"M1 5l6 4 5-7 5 7 6-4-3 12H4zM4 19h16v3H4z",shield:"M12 1l10 4v6q-1 8-10 12Q3 19 2 11V5zm0 3L5 7v4q1 6 7 9z",camera:"M2 6h4l2-3h8l2 3h4v14H2zm10 2a5 5 0 1 0 .01 0zM12 10a3 3 0 1 1-.01 0z",menu:"M2 4h20v3H2zm0 6h20v3H2zm0 6h20v3H2z",bolt:"M12 1h8l-6 8h7L6 23l4-10H3z",boost:"M2 10l10-8 10 8v5l-10-8-10 8zm0 8l10-8 10 8v5l-10-8-10 8z",target:"M11 0h2v3a9 9 0 0 1 8 8h3v2h-3a9 9 0 0 1-8 8v3h-2v-3a9 9 0 0 1-8-8H0v-2h3a9 9 0 0 1 8-8zm1 5a7 7 0 1 0 .01 0zM12 9a3 3 0 1 1-.01 0z",gun:"M2 5l2-4 2 4v12H2zm7 0l2-4 2 4v12H9zm7 0l2-4 2 4v12h-4zM2 19h18v3H2z",left:"M18 2L6 12l12 10v-6l-5-4 5-4z",right:"M6 2l12 10L6 22v-6l5-4-5-4z",reverse:"M2 9l9-7v5h5a7 7 0 0 1 0 14H7v-4h9a3 3 0 0 0 0-6h-5v5z",gas:"M6 1h12v22H6zM8 4v3h8V4zm0 6v3h8v-3zm0 6v3h8v-3z",drift:"M6 1h12l3 7v6H3V8zm2 2L7 7h10l-1-4zm-2 7v2h3v-2zm9 0v2h3v-2zM5 15h3q4 3-2 5l1 3H4q-2-3 2-5zm10 0h3q4 3-2 5l1 3h-3q-2-3 2-5z",missile:"M6 11l-1-4 4-3 2 2Q16 1 23 1q0 7-5 12l2 2-3 4-4-1-5 5-1-6-6-1zM1 23l1-5 4 1zM17 5a2 2 0 1 0 .01 0z",mine:"M1 14l4-4h14l4 4v5l-3 2H4l-3-2zM8 9V6h8v3zm3-5V1h2v3zM3 5l2-1 2 3-2 1zm14 2l2-3 2 1-2 3z",cannon:"M1 17l9-9 6 6-9 9zm10-10q5-6 12-6 0 7-6 12zM2 11H0l7-7h2zm11 11l7-7v2l-7 7z"},Cu=i=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path fill-rule="evenodd" d="'+_b[i]+'"/></svg>',Ss=(i,e)=>{let t=zt(i);t.textContent!==String(e)&&(t.textContent=e)},t0=(i,e)=>zt(i).style.width=Math.max(0,Math.min(100,e))+"%";function Of(){for(let s of zt("hud").querySelectorAll("[data-art]"))s.innerHTML=Cu(s.dataset.art);for(let s of zt("hud").querySelectorAll("[data-symbol]"))s.insertAdjacentHTML("afterbegin",Cu(s.dataset.symbol));let i=zt("ticks");for(let s=0;s<41;s++){let r=-100+5*s;i.insertAdjacentHTML("beforeend",'<path transform="rotate('+r+' 110 113)" d="M107 9h6v'+(s%5?11:19)+'h-6z"/>')}let e=()=>{zt("toolList").hidden=!0,zt("moreHUD").setAttribute("aria-expanded","false")};zt("moreHUD").onclick=()=>{let s=zt("toolList").hidden;zt("toolList").hidden=!s,zt("moreHUD").setAttribute("aria-expanded",String(s))},zt("toolList").addEventListener("click",e),document.addEventListener("pointerdown",s=>{!s.target.closest(".tools")&&!zt("toolList").hidden&&e()});let t="",n=-1;return(s,r,o,a,c,l)=>{let u=Math.max(0,Math.ceil(s.hp));Ss("hp",u),Ss("pilotName",a+"  \xB7  BL "+Math.ceil(s.shield||0)),t0("lifeFill",u*100/(s.maxHP||100)),zt("hud").classList.toggle("critical",u<=(s.maxHP||100)*.3),Ss("enemyHP",o?"RIVAL  "+Math.max(0,Math.ceil(r.hp*100/(r.maxHP||100)))+"%":"TREINO"),Ss("extra",Ru(s)||(s.repair?"REPARO  "+Math.floor(s.repair*100/3)+"%":s.k===4?"DESVIO  "+(s.recharge>0?Math.ceil(s.recharge)+"s":"OK"):""));let h=s.kind||"Missile",f=s.ammo||0;t!==h&&(t=h,zt("loadIcon").innerHTML=Cu(h.toLowerCase()),zt("alt").innerHTML=Cu(h.toLowerCase())+"ARMA",zt("ammoTicks").innerHTML="<i></i>".repeat({Missile:3,Cannon:5,Mine:4}[h]),zt("combat").dataset.kind=h);for(let[m,p]of Array.from(zt("ammoTicks").children).entries())p.classList.toggle("spent",m>=f);Ss("loadName",f?{Missile:"M\xCDSSEIS",Cannon:"CANH\xC3O",Mine:"MINAS"}[h]:"SEM MUNI\xC7\xC3O"),Ss("rounds",f),zt("combat").classList.toggle("empty",!f),zt("combat").classList.toggle("reloading",s.delay>0&&f>0),zt("alt").classList.toggle("spent",!f),zt("special").classList.toggle("spent",!!l);let d=zt("special").lastChild,g=l?l+" s":"ESPECIAL";d.nodeValue!==g&&(d.nodeValue=g),t0("heatLevel",100*s.heat),zt("heatLevel").parentNode.parentNode.classList.toggle("hot",s.hot),Ss("powerName",c),Ss("powerTime",l?l+"s":"OK"),zt("powerTime").parentNode.classList.toggle("charging",!!l),Ss("n2o",Math.round(s.boost));let x=Math.min(41,Math.round(s.vel.length()*3.6/5.5));if(n!==x){n=x;for(let m=0;m<41;m++)i.children[m].style.fill=m<x?m>34?"#ff653d":"#ffcf44":""}}}function n0(i,e,t,n){let s=new nn(new pn,new Kt({metalness:.55,roughness:.38}),40);s.count=0,s.visible=!1,s.frustumCulled=!1,s.name="AmmoDebris",i.add(s);let r=Array.from({length:40},()=>({o:new pt,v:new D,color:new ke,life:0})),o=0,a={Mine:16756285,Missile:3337727,Cannon:11897599};function c(u,h){let f=u.o.position;n(.32);for(let d=0;d<8;d++){let g=r[o++%r.length],x=d%4,m=d>=4,p=x*Math.PI/2+u.o.rotation.y,v=Math.sin(p),M=Math.cos(p);g.life=.82+Math.random()*.42,g.o.position.copy(f),g.o.position.x+=v*.57,g.o.position.z+=M*.57,g.o.position.y+=m?.36:-.31,g.o.rotation.set(0,p,0),g.color.set(m?a[u.kind]:1593742),g.v.copy(h.vel).multiplyScalar(.32).add(new D(v*(4+Math.random()*4),m?5+Math.random()*3:2,M*(4+Math.random()*4))),t(g.o.position.clone(),g.v.clone(),a[u.kind],.68,.32,!0)}}function l(u){s.count=0;for(let h of r){if((h.life-=u)<=0)continue;let f=h.o,d=f.position;h.v.y-=19*u,d.addScaledVector(h.v,u);let g=e(d.x,d.z)+.13;d.y<g&&h.v.y<0&&(d.y=g,h.v.multiplyScalar(.56),h.v.y*=-.6),f.rotation.x+=u*h.v.z,f.rotation.z+=u*h.v.x,f.scale.set(.94,.43,.09).multiplyScalar(Math.min(1,h.life*4)),f.updateMatrix(),s.setMatrixAt(s.count,f.matrix),s.setColorAt(s.count++,h.color)}s.visible=s.count>0,s.visible&&(s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0)}return{crack:c,update:l,reset(){for(let u of r)u.life=0;s.visible=!1}}}var Ei=(...i)=>new D(...i),Br=[["ESTILHA\xC7O",12,"Leque frontal de 9 disparos"],["TERREMOTO",17,"Onda de impacto em 16 m"],["CAMPO MINADO",15,"Tr\xEAs minas atr\xE1s da Kombi"],["BARRAGEM",18,"Salva de tr\xEAs m\xEDsseis"],["REL\xC2MPAGO",14,"Descarga autom\xE1tica em 42 m"],["SENTEN\xC7A",16,"Disparo duplo de canh\xE3o"],["GARGALHADA",17,"Tr\xEAs obuses em leque"]],nl=["Missile","Mine","Cannon"],il={Missile:"M\xEDsseis",Mine:"Minas",Cannon:"Canh\xE3o"};function i0({scene:i,cars:e,kit:t,props:n,solid:s,hit:r,damage:o,sound:a,burst:c,particle:l,msg:u,floor:h,player:f,ground:d,yard:g}){let x=n0(i,h,l,a),m=null,p=[],v=[],M=Ei(0,0,1),y=Ws(s),w=new An,S=g.getObjectByName("Jumps");for(let F of e){if(F.k>=3||F.k===1)continue;let X=t("Guns");X.position.set(0,F.k===3?-.045:F.k===2?.58:F.k?.585:.56,F.k===3?1.75:F.k===2?2.19:F.k?1.61:1.01),F.group.add(X)}for(let[F,X]of[["Round",48],["Missile",14],["Mine",20]])for(let Y=0;Y<X;Y++){let ae=t(F);i.add(ae),ae.visible=!1,p.push({o:ae,type:F,life:0,v:Ei()})}for(let[F,[X,Y]]of[[0,-6],[-6,10],[12,15],[-17,-14],[-26,33],[46,10],[0,52],[27,-23],[-60,-5],[55,-49],[-36,61],[4,-65],[-44,-142],[-112,78],[56,146],[120,-86],[16,-102],[-133,-78],[92,110],[0,172],[-162,24],[152,46],[90,-158],[-8,-174],[-138,123],[-82,-145],[182,-25],[-185,-28]].entries()){let ae=t("Ammo"),re=F>1&&F%3===2?"Cannon":F%2?"Mine":"Missile",se=t(re==="Cannon"?"Round":re);se.scale.setScalar(re==="Cannon"?2.7:.88),se.position.y=1.35,se.rotation.x=re==="Mine"?0:-.75,ae.add(se),ae.position.set(X,h(X,Y)+.98,Y),i.add(ae),v.push({o:ae,kind:re,icon:se,phase:F*2.4,wait:0})}let E=new Pe(new xr(.92,1,64),new Ge({color:16744483,side:$t,transparent:!0,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.visible=!1,i.add(E);let C=new hs(new Mt().setAttribute("position",new gt(new Float32Array(45),3)),new ks({color:6093823}));C.frustumCulled=!1,C.visible=!1,i.add(C);let _=0,b=0;function R(F,X){F.kind=X,F.ammo={Mine:4,Missile:3,Cannon:5}[X]||0}function P(F,X){let Y=X.p.clone().sub(F.p),ae=Y.length();if(w.set(F.p,Y.normalize()),w.far=ae,y(w.ray,ae)||w.intersectObject(cityOn?district.jumps:S,!0).length)return!1;for(let re=1;re<ae;re+=1.5){let se=w.ray.at(re,Ei());if(se.y<h(se.x,se.z))return!1}return!0}function L(F){if(F.specialCD>0||!F.group.visible)return!1;let X=F.enemy,Y=F.k,ae=F.p.distanceTo(X.p);if(Y===4&&(on(F,X)||!Dr(X,F)||!X.group.visible||ae>42||!P(F,X)))return F===f()&&u("SEM ALVO LIVRE \u2022 42 M"),!1;if(Y===6){if(p.filter(re=>re.type==="Round"&&re.life<=0).length<3)return!1;for(let re of[-1,0,1])V(F,"Cannon",re*2,!0)}else if(Y===5){if(p.filter(re=>re.type==="Round"&&re.life<=0).length<2)return!1;V(F,"Cannon"),V(F,"Cannon")}else if(Y===0||Y===2||Y===3){let re=["Round",null,"Mine","Missile"][Y],se=Y===0?9:3;if(p.filter(B=>B.type===re&&B.life<=0).length<se)return!1;for(let B=0;B<se;B++)V(F,re,B-(se-1)/2,!0)}else if(Y===1){E.position.copy(F.p),E.position.y=h(F.p.x,F.p.z)+.09,_=.48,a(.89);gunFX.wave(F.p);for(let re of e)re!==F&&Dr(re,F)&&re.group.visible&&F.p.distanceToSquared(re.p)<=256&&P(F,re)&&(c(re.p,!0),o(re,55,!1,"weapon",F))}else{b=.32,a(.7);let re=C.geometry.attributes.position;for(let se=0;se<15;se++){let B=F.p.clone().lerp(X.p,se/14);se&&se!==14&&(B.y+=Math.random()*.95,B.x+=Math.random()-.5),re.setXYZ(se,B.x,B.y,B.z)}gunFX.arc(re);re.needsUpdate=!0,c(X.p,!1),o(X,44,!1,"weapon",F)}return F.guard=0,F.specialCD=Br[Y][1],F===f()&&u(Br[Y][0]),!0}function k(F=0){gunFX.reset();x.reset(),_=b=0,E.visible=C.visible=!1;for(let X of e)Object.assign(X,{specialCD:0,heat:0,hot:!1,burstLeft:0,cool:0,delay:0,ammo:0,kind:null,side:1});for(let X of p)X.life=0,X.o.visible=!1;for(let[X,Y]of v.entries())Y.repair=!!F&&[6,8,9,11].includes(X),Y.icon.rotation.x=Y.repair||Y.kind==="Mine"?0:-.75,Y.icon.scale.setScalar(!Y.repair&&Y.kind==="Cannon"?2.7:.88),Y.wait=0,Y.o.visible=!0}function V(F,X,Y=0,ae=!1,re=void 0){let se=X==="Cannon";se&&(X="Round");let B=p.find(Te=>Te.type===X&&Te.life<=0);if(!B)return!1;F.guard=0,B.power=se&&ae?25:ae?X==="Round"?10:X==="Mine"?33:23:se?32:X==="Round"?4:42,B.o.scale.setScalar(se?2.9:ae&&X==="Round"?1.7:1);let T=re||F.enemy,z=X==="Mine",W=X==="Missile";if(B.owner=F,B.enemy=T,B.o.visible=!0,B.life=z?16:W?3:1.2,B.o.position.copy(F.p).addScaledVector(F.dir,z?-3.3:F.k===5?3.08:F.k===4?2.37:F.k===3?2.54:F.k===2?2.96:F.k?2.516:1.98),z)return B.o.position.addScaledVector(Ei(F.dir.z,0,-F.dir.x),Y*3.55),B.o.position.y=h(B.o.position.x,B.o.position.z)+.05,B.o.rotation.set(0,0,0),!0;B.o.position.add(Ei(F.side*(F.k===6?.765:F.k===5?.774:F.k===4?.585:F.k===1?.573:.48),F.k===6?.495:F.k===5?.368:F.k===4?.161:F.k===3?-.045:F.k===2?.58:F.k?.585:.56,0).applyQuaternion(F.group.quaternion)),F.side*=-1;let N=F.dir.clone();N.y-=.026;let ce=T.p.clone().sub(B.o.position),he=(W?54:se?139:108)+Math.max(0,F.speed);if(B.locked=!on(F,T)&&(re!==void 0?re===T&&T.group.visible&&P(F,T):T.group.visible&&ce.clone().normalize().dot(N)>(W?.45:.925)),B.locked){let Te=(m===T||re===T||F.cpu&&F.level===2)&&!W?tl(ce,T.vel,he):ce.length()/he*(F.cpu?$a[F.level??1].lead:1);N.copy(ce.addScaledVector(T.vel,Te))}else{let Te=38;for(let U of n)if(U.o.visible){let we=U.o.position.clone().sub(B.o.position),oe=we.length(),le=we.dot(F.dir);le>.4&&oe<Te&&Math.abs(we.x*F.dir.z-we.z*F.dir.x)<.9+le*.055&&(N.copy(we),Te=oe)}}return ae&&N.applyAxisAngle(Ei(0,1,0),Y*(W?.29:.061)),B.v.copy(N).normalize().multiplyScalar(he),B.o.quaternion.setFromUnitVectors(M,B.v.clone().normalize()),gunFX.launch(B),Y||a(W||se||ae?.49:.15),!0}function G(F,X,Y,contact=F.o.position){F.life=0,F.o.visible=!1;let ae=F.power>=20,re=contact;Y&&r(F.owner,Y,!0),ae?(c(re,!0),a(.84)):Y||c(re,!1),X&&X.dead<=0&&(o(X,F.power,!1,"weapon",F.owner),ae&&X.dead<=0&&X.force(Ei(0,12,0)),F.owner===f()&&X.dead<=0&&u("ACERTO  \u2212"+F.power))}function j(F,X,Y,ae,re=!1,se=null,B=void 0){x.update(F),m=se,_-=F,b-=F,C.visible=b>0,E.visible=_>0,_>0&&(E.scale.setScalar(16*(1-_/.48)),E.material.opacity=_*2);for(let T of v){if(T.wait>0){T.wait-=F,T.o.visible=T.wait<=0;continue}let z=Math.sin(X*3.4+T.phase);let W=T.o.position;(T.x!==W.x||T.z!==W.z)&&(T.x=W.x,T.z=W.z,T.baseY=h(W.x,W.z)+.98),W.y=T.baseY+.14*z,T.icon.position.y=1.42+.14*z,T.icon.rotation.y=X*1.65;for(let N of e)if(N.group.visible&&!(N.dead>0)&&T.o.position.distanceToSquared(N.p)<5.6){if(T.repair&&N.hp>=500)continue;x.crack(T,N),T.repair?N.hp=Math.min(500,N.hp+100):R(N,T.kind),T.wait=12,T.o.visible=!1,N===f()&&u(T.repair?"Reparo \u2022 "+Math.ceil(N.hp)+" HP":q(N));break}}for(let T of e)if(T.group.visible){let z=T.command,W=!z&&T!==f(),N=T.enemy,ce=N.p.clone().sub(T.p),he=ce.length(),Te=ce.normalize().dot(T.dir),U=$a[T.level??1];T.cpu=W,T.focusEnemy!==N&&(T.focusEnemy=N,T.focusTime=0),T.focusTime=N.group.visible&&!on(T,N)&&!N.guard?(T.focusTime||0)+F:0;let we=T.focusTime>=U.reaction;T.cool-=F,T.delay-=F,T.specialCD=Math.max(0,T.specialCD-F),(W?we&&X>6&&N.group.visible&&(T.k===1?he<15:T.k===2?he<26&&Te<-.4:T.k===4?he<40:Te>.9&&he<32):z?z.special:re)&&L(T);let oe=W?we&&X>4&&he<U.range&&Te>.94:z?z.fire:Y;if(T.k===4?(T.heat=Math.max(0,T.heat-F*(T.hot||!oe?.54:.08)),T.hot&&T.heat<.18&&(T.hot=!1),oe&&!T.hot&&T.cool<=0&&(V(T,"Round"),T.cool=.066,T.heat=Math.min(1,T.heat+.083),T.heat>=1&&(T.hot=!0,u("ARMAS \u2022 RESFRIANDO")))):T.k===3?(oe&&T.cool<=0&&!T.burstLeft&&(T.burstLeft=3),T.burstLeft&&T.cool<=0&&(V(T,"Round"),T.cool=--T.burstLeft?.083:.23)):T.cool<=0&&(W?we&&X>4&&he<U.range&&Te>.94:z?z.fire:Y)&&(V(T,"Round"),T.cool=W?U.delay:.117),T.delay<=0&&T.ammo&&(W?we&&X>2&&N.group.visible&&he<U.range*.75&&(T.kind==="Mine"?Te<-.6:Te>.78):z?z.alt:ae)){if(!V(T,T.kind,0,!1,W?void 0:z?z.lock:B))continue;T.ammo--,T.delay=W?U.alt:.74}}for(let T of p)if(T.life>0){T.life-=F;let z=T.o.position,W=T.enemy;if(T.life<=0){T.o.visible=!1;continue}if(T.type==="Mine"){for(let me of e)if(me!==T.owner&&Dr(me,T.owner)&&me.group.visible&&z.distanceToSquared(me.p)<10.24){G(T,me);break}continue}if(T.type==="Missile"){if(W.group.visible&&T.locked){let me=T.v.length(),de=W.p.clone().sub(z).normalize();T.v.lerp(de.multiplyScalar(me),F*5).normalize().multiplyScalar(me),T.o.quaternion.setFromUnitVectors(M,T.v.clone().normalize())}}let N=T.v.clone().normalize(),ce=T.v.length()*F;w.set(z,N);w.far=ce
 if(y(w.ray,ce)){
  let lo=0,hi=ce
  for(let pass=0;pass<6;pass++){
   const mid=(lo+hi)/2
   if(y(w.ray,mid))hi=mid
   else lo=mid
  }
  // Some physical walls sit behind facade trim. On a confirmed hit
  // refine only the visual contact, without changing collision or damage.
  if(cityOn){
   w.ray.origin.addScaledVector(N,-2.2)
   w.far=hi+2.4
   const face=w.intersectObjects(district.faces,false)[0]
   G(T,null,null,w.ray.at(face?Math.max(0,face.distance-.14):lo+2.12,Ei()))
  }else G(T,null,null,w.ray.at(Math.max(0,lo-.08),Ei()))
  continue
 }
 const rampHit=w.intersectObject(cityOn?district.jumps:S,!0)[0]
 if(rampHit){G(T,null,null,rampHit.point);continue}let Te=z.clone();if(z.addScaledVector(T.v,F),z.y<h(z.x,z.z)){
  const start=Te.y-h(Te.x,Te.z),below=h(z.x,z.z)-z.y
  G(T,null,null,start>0?Te.lerp(z,start/(start+below)):Te);continue
 }let U=new Va(Te,z),we=me=>U.closestPointToPoint(me,!0,Ei()).distanceTo(me),oe=n.find(me=>me.o.visible&&me.o.position.distanceToSquared(z)<17&&we(me.o.position)<(me.type==="Fence"?1.48:1.09));if(oe){G(T,null,oe);continue}let le=null,Q=1/0;for(let me of e){if(!Dr(me,T.owner)||me===T.owner||!me.group.visible||z.distanceToSquared(me.p)>49)continue;let de=Te.distanceToSquared(me.p);de<Q&&we(me.p)<(me.k?2.02:1.57)&&(Q=de,le=me)}le&&G(T,le)}}let q=F=>F.ammo?il[F.kind].toUpperCase()+" \xD7"+F.ammo:"SEM CARGA";return{debris:x,clear:P,step:j,reset:k,special:L,equip:R,label:q,rounds:p,boxes:v}}var Mb={Missile:"#60ebff",Mine:"#ffb851",Cannon:"#c6a3ff"},bb={Missile:"M8 48 L26 30 L24 19 L34 9 L39 17 Q50 4 65 4 Q65 19 52 30 L60 35 L50 45 L39 43 L21 61 L19 50 Z M5 64 L16 53 L13 63 Z",Mine:"M4 37 L14 27 H54 L64 37 V49 L56 55 H12 L4 49 Z M21 23 V16 H47 V23 Z M31 13 V3 H37 V13 Z M10 8 L19 17 L15 21 L6 12 Z M58 8 L62 12 L53 21 L49 17 Z",Cannon:"M6 47 L28 25 L43 40 L21 62 Z M31 22 L39 14 Q50 4 63 5 Q62 18 54 26 L46 37 Z M1 53 L16 68 L20 64 L5 49 Z"};function s0(i){let e=document.getElementById("ammoHUD"),t=e.getContext("2d"),n=new mt(e);n.colorSpace=je,n.generateMipmaps=!1,n.minFilter=St;let s=new Pe(new lt(.278,.066),new Ge({map:n,transparent:!0,toneMapped:!1,depthWrite:!1}));s.position.set(.344,-.116,-.695),s.rotation.y=-.32,s.visible=!1,i.add(s);let r=Object.fromEntries(Object.entries(bb).map(([l,u])=>[l,new Path2D(u)])),o=(l,u,h,f,d)=>{t.fillStyle=d,t.fillRect(l,u,h,f)},a=(l,u,h,f,d,g)=>{t.font="bold "+f+"px Bar,Arial",t.fillStyle=d,t.fillText(l,u,h,g)},c="";return(l,u,h)=>{let f=h?.target?"ALVO TRAVADO":h?.aiming&&l.kind!=="Mine"?"SEM TRAVA":"",d=l.kind||"Missile",g=l.ammo||0,x=Math.ceil(l.specialCD),m=Math.round(l.heat*12),p=Math.max(0,Math.ceil(l.delay*10)),v=[d,g,x,m,l.hot,p,l.k,u,f].join(",");if(s.visible=u,!u||v===c)return;c=v;let M=g?Mb[d]:"#ff8466",y="#abc0d6";t.clearRect(0,0,672,160),o(0,0,672,160,"#061222f2"),o(0,0,8,160,M),o(8,0,103,160,"#162938"),t.save(),t.translate(21,35),t.scale(1.14,1.14),t.fillStyle=M,t.fill(r[d]),t.restore(),a(il[d].toUpperCase(),131,65,49,"white",216),a(String(g),371,67,62,M,56);let w={Mine:4,Missile:3,Cannon:5}[d];for(let S=0;S<w;S++)o(132+S*285/w,81,285/w-6,13,S<g?M:"#36485a");a(g?p?"RECARREGANDO":f||(d==="Mine"?"SOLTAR ATR\xC1S":"DISPARO FRONTAL"):"SEM MUNI\xC7\xC3O",131,135,27,h?.target?"#59ffdc":M,284),o(435,18,2,124,"#384f68"),a(l.hot?"RESFRIANDO":"METRALHADORA",454,42,24,l.hot?"#ff7150":y,200);for(let S=0;S<12;S++)o(455+S*16.6,54,13,12,S<m?S>=8?"#ff6940":"#ffd257":"#33455b");a(Br[l.k][0],454,107,28,"white",199),a(x?"ESPECIAL  "+x+"s":"ESPECIAL OK",454,138,24,x?y:"#62f2b3",195),n.needsUpdate=!0}}var r0=`<defs>
<linearGradient id="shell" x2=".75" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#dbe4eb"/><stop offset=".8" stop-color="#8c9fae"/><stop offset="1" stop-color="#eef4fb"/></linearGradient>
<linearGradient id="face" x2=".3" y2="1"><stop stop-color="#49596d"/><stop offset=".48" stop-color="#222f41"/><stop offset="1" stop-color="#101621"/></linearGradient>
<linearGradient id="side" x2=".9" y2=".35"><stop stop-color="#eef4ff"/><stop offset=".4" stop-color="#bac8d6"/><stop offset=".8" stop-color="#77899b"/><stop offset="1" stop-color="#d2dfe9"/></linearGradient>
<radialGradient id="cap" cx=".34" cy=".23" r=".79"><stop stop-color="#4d5a6c"/><stop offset=".85" stop-color="#162131"/><stop offset="1" stop-color="#070d17"/></radialGradient>
<pattern id="knurl" width="6" height="6" patternUnits="userSpaceOnUse"><circle r="1.25" cx="2" cy="2" fill="#101929" opacity=".47"/></pattern>
<linearGradient id="sunset" x2="0" y2="1"><stop stop-color="#af623e"/><stop offset="1" stop-color="#ffd893"/></linearGradient>
</defs>`,gn="#ffca38",Ts="#63e6fa",kr="#f6f9ff",Ft=(i,e,t,n=20,s=kr,r="middle",o="Bar,Arial,sans-serif")=>`<text x="${i}" y="${e}" fill="${s}" text-anchor="${r}" font-size="${n}" font-family="${o}" font-weight="700">${t}</text>`,mn=(i,e,t,n,s,r,o="none")=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" rx="${s}" fill="${r}" stroke="${o}" stroke-width="2"/>`,qi=(i,e,t,n,s="none")=>`<circle cx="${i}" cy="${e}" r="${t}" fill="${n}" stroke="${s}" stroke-width="2"/>`,yt=(i,e,t="none",n=2)=>`<path d="${i}" fill="${e}" stroke="${t}" stroke-width="${n}" stroke-linejoin="round" stroke-linecap="round"/>`,Pu=(i,e)=>i?`<g transform="translate(1200 0) scale(-1 1)">${e}</g>`:e,qs=(i,e,t,n,s=kr)=>qi(i,e+3,t+2,"#050b12")+qi(i,e,t,"url(#cap)","#627185")+Ft(i,e+t*.39,n,t*1.12,s),Ff=(i,e,t)=>qi(i,e+5,t+10,"#070e19","#687684")+qi(i,e+4,t+5,"url(#face)")+qi(i,e,t,"url(#cap)","#768695")+qi(i,e,t-6,"url(#knurl)","#121d29"),Sb=yt("M584 146l8 7 8-12 8 12 8-7-4 19h-24zM589 169h22",gn,gn);function cn(i,e,t,n,s,r,o=337,a=r){let c=i?1182:18,l=i?"end":"start",u=i?gn:Ts,h=e===384?"M278 384H487L544 327V168":`M278 ${e}H${o}L${o+Math.min(68,Math.abs(a-e))} ${a}L${s} ${r}`;return'<g class="pin">'+Pu(i,yt(h,"none","#0b1321",5)+yt(h,"none",u,2)+qi(s,r,5.5,u,"#0e1927"))+Ft(c,e-(n.length>1?17:4),t,26,kr,l)+n.map((f,d)=>Ft(c,e+(n.length>1?9:22)+d*24,f,20,u,l)).join("")+"</g>"}function o0(){let i=yt("M434 116Q485 51 532 99Q595 137 557 223L511 276Q475 399 433 414Q367 435 362 370Q360 316 403 210Z","url(#side)","#edf4ff",3)+yt("M410 203Q446 225 485 227Q465 350 421 398Q404 417 381 395Q349 371 410 203","url(#shell)")+yt("M413 227Q447 250 475 242Q444 390 401 401Q363 396 381 325Z","url(#knurl)")+yt("M539 103Q581 101 581 155L574 193L538 208L527 165Z","#798795","#0e1827",3)+yt("M540 112Q570 111 576 141L572 184L545 193Z","url(#shell)")+yt("M482 216L522 212L502 280Q491 308 455 285Q432 261 463 236Z","#334456","#586c82",3)+yt("M484 219L515 214L496 278Q485 299 463 280Q445 260 471 239Z","url(#shell)")+yt("M391 172Q406 89 502 64Q574 46 565 138Q559 221 500 232L431 237Q382 234 391 172Z","url(#shell)","#ecf7ff",3)+yt("M397 166Q418 93 501 70Q566 53 559 128Q551 192 480 215Q389 230 397 166Z","url(#face)","#8694a4",3)+yt("M411 139Q455 68 530 73","none","#93a2b6",2)+Ff(460,118,26)+qi(421,170,12,"#131d2e","#718193")+qi(533,113,3,"#afffff");return[0,1].map(e=>Pu(e,i)+qs(e?686:514,145,19,e?"B":"Y")+qs(e?732:468,186,19,e?"A":"X")+(e?mn(771,166,16,8,4,"none","#dbe5f1"):yt("M415 166h12M415 170h12M415 174h12","none",kr,1.6))+Ft(e?795:405,32,e?"DIREITO":"ESQUERDO",18,e?gn:Ts)+cn(e,43,e!==optionsCC.triggers?"Metralhadora":"Arma equipada",e!==optionsCC.triggers?["Segure o gatilho"]:["Meio gatilho \xB7 Travar","At\xE9 o fim \xB7 Disparar"],575,142,534,51)+cn(e,128,e?"Anal\xF3gico direito":"Dire\xE7\xE3o",e?["\u2191 Seguir    \u2193 Especial","R3: mapa / segure: olhar atr\xE1s"]:["\u2194 Virar","Clique \xB7 Freio de m\xE3o"],432,117,350)+cn(e,230,e?"Frear e dar r\xE9":"Menu de pausa",[e?"Bot\xE3o B":"Menu ou Y \xB7 Segure p/ guia"],498,151,339,151)+cn(e,304,e?"Acelerar":"Nitro",[e?"Bot\xE3o A":"Bot\xE3o X"],451,195,331,256)+cn(e,389,e?"Volante / alavanca":"Volante / manete",e?["Lateral · Puxe para si"]:["Lateral · Empurre ou puxe","F · Frente   P · Parar   R · Ré"],487,269,316,352)).join("")}function Tb(){let i=yt("M388 104Q391 52 415 39H471Q488 48 489 100Z","url(#face)","#8295a8")+yt("M362 143L377 88Q390 65 492 77L511 112Z","#667482","#a9b9cc")+yt("M600 108L502 102C441 74 379 95 359 165C338 243 303 370 350 394C403 425 443 300 479 290L600 288Z","url(#face)","#a9baca",3)+yt("M600 111L506 106Q387 55 359 177L330 309Q326 373 354 380Q383 381 433 288L469 266L600 268Z","url(#shell)")+yt("M600 112L506 107C422 80 367 104 362 184Q355 243 448 261L490 287H600Z","url(#face)")+yt("M351 245Q356 273 422 277Q366 402 344 365Q329 342 351 245","url(#knurl)")+yt("M361 189Q361 252 451 263","none",gn,4),e=yt("M479 212h26v25h25v26h-25v25h-26v-25h-25v-26h25Z","url(#face)","#8b9cb0",2);return Pu(0,i)+Pu(1,i)+mn(581,118,38,146,6,"#233044")+Sb+Ff(435,172,35)+Ff(708,250,35)+qi(492,250,45,"#0b111e")+e+qs(765,131,18,"Y",gn)+qs(723,172,18,"X",Ts)+qs(807,172,18,"B","#ff8274")+qs(765,213,18,"A","#95f299")+qs(544,154,12,"\u25E7")+qs(656,154,12,"\u2630")+Ft(442,64,"LT",17)+Ft(441,94,"LB",16)+Ft(758,64,"RT",17)+Ft(759,94,"RB",16)+[0,1].map(t=>cn(t,38,t?"Acelerar":"Frear e dar r\xE9",[t?"RT \xB7 Gatilho":"LT \xB7 Gatilho"],412,56,347)+cn(t,111,t?"Metralhadora":"Arma equipada",[t?"RB \xB7 Superior":"LB \xB7 Superior"],394,88,325)+cn(t,187,t?"Y  C\xE2mera   X  Especial":"Dire\xE7\xE3o",t?["A  Nitro    B  Drift"]:["Anal\xF3gico L \xB7 L3 rep\xF5e"],t?376:399,172,310)+cn(t,278,t?"Olhar ao redor":"Direcional",t?["Anal\xF3gico R \xB7 R3 atr\xE1s"]:["\u2191 M\xFAsica    \u2193 Seguir","\u2194 Esquiva da Vespa"],t?451:456,250,351)+cn(t,384,t?"Garagem":"Abrir controles",[t?"Start \xB7 Fora do VR":"Select / View"],544,168,396,384)).join("")}function wb(){let i=[["W","Acelerar"],["S","Frear e dar r\xE9"],["A  D","Virar"],["Shift","Nitro"],["Espa\xE7o","Drift"],["R","Menu de pausa"],["T","Seguir"],["Z  X","Esquiva da Vespa"],["C","Trocar c\xE2mera"],["Q","Olhar para tr\xE1s"],["G","Gravar drone"],["Esc","Garagem"]];return yt("M591 57Q485 64 485 178V279Q488 400 595 401Q699 402 705 277V180Q705 62 591 57Z","url(#face)","#9baec1",3)+yt("M590 63Q490 67 491 175V204L588 196Z","url(#shell)")+yt("M600 63Q701 67 699 175V204L601 196Z","url(#side)")+mn(576,98,38,91,19,"#0e1723")+mn(583,109,24,60,12,"url(#face)",gn)+Array.from({length:6},(t,n)=>yt("M587 "+(117+9*n)+"h16","none","#748191")).join("")+Ft(537,154,"F",30,"#152034")+Ft(651,154,"E",30,"#152034")+Ft(595,253,"V",30,gn)+Ft(595,282,"Especial",21)+Ft(595,306,"Clique central",19,Ts)+Ft(595,351,"\u2194",31,gn)+Ft(595,374,"Arrastar \xB7 Olhar",17)+Ft(486,37,"Metralhadora",22,Ts)+Ft(711,37,"Arma equipada",22,gn)+yt("M486 50l45 62","none",Ts)+yt("M707 50l-53 62","none",gn)+i.map(([t,n],s)=>{let r=s<6?20:859,o=34+70*(s%6);return mn(r,o-23,100,48,8,"#10192b","#65798c")+mn(r+3,o-21,94,39,6,"url(#face)")+Ft(r+50,o+6,t,22,s<6?Ts:gn)+Ft(r+118,o+8,n,23,kr,"start")}).join("")}function Ab(){let i=mn(295,72,610,300,35,"#111722","#8696ac")+mn(306,83,588,278,26,"url(#sunset)")+yt("M306 195l53-34 29 18 54-45 51 45 26-7 52 33 103-61 38 22 41-24 75 32 66-24v179q0 32-26 32H332q-26 0-26-32Z","#964c35")+yt("M306 211l588-9v132q0 27-26 27H332q-26 0-26-27Z","#b97046")+yt("M575 207L414 361H760L618 207Z","#d89a64")+yt("M565 271l10-34h49l12 34","none","#202b3a",6)+mn(555,260,90,35,6,"#1c2432")+mn(561,265,78,12,3,"#2876e6")+[552,629].map(e=>mn(e,270,20,38,3,"#151925")+mn(e+1,273,18,5,2,"#ff584b")).join("")+mn(332,101,84,30,6,"#141f30")+Ft(374,122,"DRONE",17)+mn(766,101,108,30,6,"#16283e")+Ft(820,122,"C\xC2MERA",17)+mn(788,165,86,32,6,"#123e52")+Ft(831,187,"SEGUIR",17,Ts);for(let[e,t,n,s,r]of[[325,295,54,"\u25C0"],[386,295,54,"\u25B6"],[325,244,54,"\xAB"],[386,244,54,"\xBB"],[665,245,52,"ESP",gn],[723,245,45,"TIRO","#c3381b"],[775,245,47,"ITEM","#06657b"],[828,245,54,"N\u2082O"],[690,298,74,"DRIFT"],[772,298,45,"R\xC9"],[823,298,59,"G\xC1S",gn]])i+=mn(e,t,n,40,9,r||"#1b2330")+Ft(e+n/2,t+26,s,17,r===gn?"#151e2a":kr);return i+cn(0,51,"Gravar v\xEDdeo",["Drone \xB7 Sem \xE1udio"],340,112,316)+cn(0,154,"Olhar ao redor",["Arraste na pista"],479,201,336)+cn(0,260,"Esquiva da Vespa",["\xAB   ou   \xBB"],323,263,312)+cn(0,376,"Virar",["Segure \u25C0 ou \u25B6"],334,335,306)+cn(1,51,"Trocar c\xE2mera",["Cabine ou externa"],329,114,297)+cn(1,163,"Perseguir",["Toque em Seguir"],326,179,299)+cn(1,257,"Combate e nitro",["Especial \xB7 Tiro","Arma equipada \xB7 Nitro"],320,265,298)+cn(1,376,"Pilotagem",["Drift \xB7 R\xE9 \xB7 G\xE1s"],323,338,298)}var Iu=["Quest 3","GameSir","Teclado e mouse","Celular","Como jogar"],Eb=["Menu ou Y pausa. Segure Y para o guia. Para repor o carro, abra o menu de pausa.","\u2190 \u2192 carro\u3000 \xB7\u3000 Anal\xF3gico D gira\u3000 \xB7\u3000 X modo\u3000 \xB7\u3000 Y arma\u3000 \xB7\u3000 A pilotar","Garagem \xB7 \u2190 \u2192 carro \xB7 Arraste para girar \xB7 T modo \xB7 E arma \xB7 Enter pilotar \xB7 H guia \xB7 M m\xFAsica.","Os bot\xF5es de toque aparecem em paisagem quando n\xE3o h\xE1 controle conectado.","Ao vencer ou perder, pressione A ou Enter para a revanche."],Rb=[["Coroa","Passe pelo feixe dourado. Some 90 segundos de posse para vencer. Se o l\xEDder explodir, a coroa cai."],["Seguir","Com a dire\xE7\xE3o neutra, acelere at\xE9 9 km/h e mire no rival entre 6 e 135 m. Esterce para retomar o controle."],["Mira","O losango antecipa o disparo. Verde indica alinhamento. Voc\xEA controla os tiros e o acelerador."],["Arsenal","Escolha a arma na garagem. Caixas azuis trocam a carga. Cada carro tem um especial ofensivo com recarga pr\xF3pria."],["Domo","Volte ao centro quando a malha ficar laranja. O domo rebate o carro sem tirar vida, escudo ou coroa."],["Nitro e drone","Solte o nitro para recarregar. No modo tela, use Drone ou G para gravar sem \xE1udio. Salve o v\xEDdeo antes de sair."]];function a0(i,e){let t=0,n=i.querySelector("nav"),s=i.querySelector("article"),r=i.querySelector("aside"),o=[o0,Tb,wb,Ab];function a(c){t=(c+Iu.length)%Iu.length,Array.from(n.children).forEach((l,u)=>l.setAttribute("aria-pressed",u===t)),s.innerHTML=t===4?'<div class="rules">'+Rb.map(([l,u],h)=>`<div><strong>0${h+1}\u3000${l}</strong><p>${u}</p></div>`).join("")+"</div>":`<svg role="img" aria-label="Comandos de ${Iu[t]}" viewBox="0 0 1200 440" xmlns="http://www.w3.org/2000/svg">${r0}${o[t]()}</svg>`,r.textContent=Eb[t],s.scrollTop=0}return Iu.forEach((c,l)=>{let u=document.createElement("button");u.textContent=c,u.onclick=()=>a(l),n.append(u)}),i.querySelector("#close").onclick=e,{open(c){i.hidden=!1,a(c),i.querySelector("#close").focus({preventScroll:!0})},move:c=>a(t+c)}}function l0(){return`<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1280" viewBox="0 0 1200 640">
 ${r0}${mn(2,2,1196,636,35,"#0c1626","#618099")}
 ${Ft(38,59,"CONTROLES",37,kr,"start")}${Ft(1162,57,"QUEST 3    /    PAUSA",25,gn,"end")}
 ${yt("M38 85H1162M38 550H1162","none","#42546a")}
 <g transform="translate(0 93)">${o0()}</g>
 ${Ft(38,602,"Teste os bot\xF5es",26,Ts,"start")}${Ft(1162,602,"Y   \u2022   Voltar \xE0 pista",27,gn,"end")}
 </svg>`}function c0(i,e,t){let n=new rt,s=[];n.name="Guia Quest",n.visible=!1,e.add(n),n.position.set(0,0,-1.64);let r=null,o=!1,a=!1,c=!1;function l(B,T,z){let W=new Pe(B,new Ge({...T,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return W.renderOrder=1e4+z,W.frustumCulled=!1,n.add(W),W}let triggerGuide=-1
 function u(){
  if(n.children.length){
   if(triggerGuide!==optionsCC.triggers){
    triggerGuide=optionsCC.triggers
    a=false
    const previous=h.material.map
    const guide=new ms().load("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(l0()),()=>{a=true})
    guide.colorSpace=je;guide.anisotropy=4;h.material.map=guide
    previous.dispose()
   }
   return
  }
  triggerGuide=optionsCC.triggers
  l(new Un(5,16,12),{color:198419,side:jt,opacity:.69},0);let B="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(l0()),T=new ms().load(B,()=>{a=!0});T.colorSpace=je,T.anisotropy=4,h=l(new lt(1.88,1.0026667),{map:T},1);for(let z=0;z<2;z++)for(let[W,N,ce,he,Te]of[[0,570,156,15,1.95],[1,482,254,24,1.45],[3,460,118,35,1],[4,468,186,22,1],[5,514,145,22,1]]){let U=l(new yr(he*.001566667,.004,8,40),{color:z?16763698:4258559},2);U.position.set((z?600-N:N-600)*.001566667,(227-ce)*.001566667,.004),U.scale.y=Te,s.push({ring:U,s:z,i:W})}}let h,f,d,g,x=0,m="",p={},v=!1,M=new An,y=new D,w=new dt,S=["Continuar","Controles","Repor carro","Voltar \xE0 garagem","Sair do VR","Minimapa"],E=new D(0,1,0),C=new rt;i.add(C);function _(B,T,z){let W=new Pe(B,new Ge({color:T,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}));return W.renderOrder=1e4+z,W.visible=!1,C.add(W),W}let b=["left","right"].map((B,T)=>{let z=T?16763973:4779775,W=_(new Dn(.0016,.0016,1,8),z,4),N=_(new Un(.009,12,8),z,5);return W.name="Raio "+B,N.name="Cursor "+B,{line:W,dot:N,side:B,color:z}});function R(){C.visible=!1}function P(B,T,z,W){C.visible=!0,i.updateWorldMatrix(!0,!0);let N=-1,ce=-1;for(let{side:he,color:Te,line:U,dot:we}of b){U.visible=we.visible=!1;let oe=Array.from(B.session.inputSources).find(_e=>_e.handedness===he&&_e.targetRaySpace&&_e.gamepad),le=oe&&B.getPose(oe.targetRaySpace,T)?.transform;if(!le)continue;y.set(0,0,-1).applyQuaternion(w.copy(le.orientation)),M.ray.set(le.position,y).applyMatrix4(i.matrixWorld);let Q=M.intersectObject(m==="result"?L:m==="pause"?f:h,!1)[0],me=Q?Q.distance:1.35;if(U.visible=!0,U.scale.y=me,U.position.copy(le.position).addScaledVector(y,me/2),U.quaternion.setFromUnitVectors(E,y),!Q)continue;if(we.visible=!0,we.position.copy(le.position).addScaledVector(y,me-.004),we.material.color.setHex(Te),m==="result"){let _e=Q.uv.x*1280-46,Ke=(1-Q.uv.y)*704;if(Ke<570||Ke>670||_e<0||_e>1188||_e%608>580)continue;N=Math.floor(_e/608)}else{if(m!=="pause"||Q.uv.x<.064||Q.uv.x>.936)continue;let _e=(1-Q.uv.y)*1100-210;if(_e<0||_e>=S.length*124||_e%124>110)continue;N=Math.floor(_e/124)}we.material.color.setHex(16777215);let de=he==="left"?"l":"r";z[de]&&!W[de]&&ce<0&&(ce=N)}return{hover:N,chosen:ce}}let L,k,V,G=["REPETIR","GARAGEM"];function j(B){if(G[0]=B.waitHost?"AGUARDE":"REPETIR",!L){let z=document.createElement("canvas");z.width=1280,z.height=704,V=z.getContext("2d"),k=new mt(z),k.colorSpace=je,L=l(new lt(1.48,.814),{map:k},3),L.name="Posse final",L.position.y=.228}let T=V;T.fillStyle="#091523",T.fillRect(0,0,1280,704),T.fillStyle="#ffca32",T.fillRect(0,0,1280,9),T.font="76px Race",T.fillText(B.won??B[0].me?"VIT\xD3RIA":"DERROTA",46,93),T.fillStyle="#cbdff2",T.font="bold 33px Bar",T.textAlign="right",T.fillText(B.mode?"PONTOS    MORTES    ASSIST.    DANO":"COROA    /    TEMPO DE POSSE",1230,81),B.forEach(({me:z,name:W,slot:N,seconds:ce,human:he},Te)=>{let U=115+Te*74;if(T.fillStyle=z?"#17475b":"#172c42",T.fillRect(46,U,1188,66),T.fillStyle=Te?"#acc4d7":"#ffcc39",T.fillRect(46,U,8,66),B.mode){let we=B[Te];T.fillStyle=we.team<0?"#ffd258":we.team?"#ff6974":"#6ad6ff",T.font="bold 36px Bar",T.textAlign="left",T.fillText((z?"VOC\xCA \u2022 ":"")+W,78,U+44,292),T.fillStyle="white",T.font="bold 29px Bar",T.fillText(we.badge,385,U+44,160),T.textAlign="right",we.stats.forEach((oe,le)=>T.fillText(oe,700+164*le,U+45));return}T.textAlign="left",T.font="bold 44px Bar",T.fillText(Te+1+"\xBA    "+(z?"VOC\xCA":he?"P"+(N+1):"CPU "+N)+"   /   "+W.toUpperCase(),82,U+48,530),T.fillStyle="#091523",T.fillRect(620,U+26,370,14),T.fillStyle=Te?"#81deff":"#ffcc39",T.fillRect(620,U+26,370*ce/90,14),T.textAlign="right",T.fillText(ce.toFixed(2).replace(".",",")+" s",1198,U+48)}),T.textAlign="center",T.font="bold 48px Bar",G.forEach((z,W)=>{T.fillStyle=W===x?"#ffca32":"#294663",T.fillRect(46+W*608,570,580,100),T.fillStyle=W===x?"#081421":"white",T.fillText(z,336+W*608,635)}),T.textAlign="left",k.needsUpdate=!0}function q(B){u(),R(),m="result",x=0,v=!0,n.visible=!0;for(let T of n.children)T.visible=!1;j(B),L.visible=!0}function F(B,T,z,W,N,ce){let{hover:he,chosen:Te}=P(B,T,{l:z?.buttons[0]?.value>.5,r:W?.buttons[0]?.value>.5},p),U=!!(W?.buttons[4]?.pressed||ce?.buttons[0]?.pressed),we=!!(W?.buttons[5]?.pressed||ce?.buttons[1]?.pressed),oe=menuAxes(ce)[0]||z?.axes[2]||W?.axes[2]||0,le={a:U,b:we,axis:oe,l:z?.buttons[0]?.value>.5,r:W?.buttons[0]?.value>.5,hover:he},Q=p;if(p=le,v)return v=!!(U||we||le.l||le.r),-1;let me=x;return he>=0&&he!==Q.hover&&(me=he),Math.abs(oe)>.62&&Math.abs(Q.axis||0)<.62&&(me=oe>0?1:0),me!==x&&(x=me,j(N)),Te>=0?Te:we&&!Q.b?1:U&&!Q.a?x:-1}function X(B){if(!f){let z=document.createElement("canvas");z.width=1e3,z.height=1100,g=z.getContext("2d"),d=new mt(z),d.colorSpace=je,f=l(new lt(1.05,1.155),{map:d},3)}let T=g;T.fillStyle="#091626",T.fillRect(0,0,1e3,1100),T.fillStyle="#ffc538",T.fillRect(0,0,12,1100),T.font="bold 34px Bar",T.fillText("CROWN CRASH     /     QUEST 3",64,72),T.fillStyle="white",T.font="88px Race",T.fillText(B?"FIM DE PARTIDA":"PAUSA",64,170),S[5]=t.enabled?"Ocultar minimapa  \xB7  Toque R3":"Mostrar minimapa  \xB7  Toque R3",S.forEach((z,W)=>{T.fillStyle=W===x?"#ffc538":"#182e47",T.fillRect(64,210+W*124,872,110),T.fillStyle=W===x?"#081524":"white",T.font="bold 45px Bar",T.fillText((W===x?"\u203A   ":"")+(B&&W===0?"Ver resultado":z),99,281+W*124)}),T.fillStyle="#93e0ff",T.font="bold 31px Bar",T.fillText("Anal\xF3gico + A    /    Aponte e use o gatilho",64,1e3),T.fillText("Menu ou Y para fechar",64,1051),d.needsUpdate=!0}function Y(B,T,z,W){R(),n.children[0].visible=!0,L&&(L.visible=!1),m=B,n.visible=!0,v=!0,x=0,m==="pause"&&X(W),h.visible=m==="guide";for(let N of s)N.ring.visible=!1;f&&(f.visible=m==="pause"),n.updateWorldMatrix(!0,!0)}function ae(){R(),r=null,o=c=n.visible=v=!1,m="",p={}}function re(){R(),m="",n.visible=!1,c=!0}function se(B,T,z,W,N,ce){const pad=vl();let he=!!z?.buttons[5]?.pressed,Te=!!(z?.buttons[7]?.pressed||pad?.buttons[9]?.pressed),U=!!(W?.buttons[4]?.pressed||pad?.buttons[0]?.pressed),we=!!(W?.buttons[5]?.pressed||pad?.buttons[1]?.pressed),oe=menuAxes(pad)[1]||z?.axes[3]||W?.axes[3]||0,le={down:he,menu:Te,a:U,b:we,stick:oe,l:(z?.buttons[0]?.value||0)>.5,r:(W?.buttons[0]?.value||0)>.5},Q=p;p=le;let me=U||we||Te||he||[z,W].some(Qe=>Qe&&(Qe.buttons[0]?.value>.12||Qe.buttons[3]?.pressed||Qe.buttons[4]?.pressed||Math.hypot(Qe.axes[2],Qe.axes[3])>.3));if(c)return c=!!me,!0;if(!he&&o&&(o=!1,r=null),N||Te&&!Q.menu||n.visible&&he&&!Q.down)return r=null,o=he,n.visible?re():Y(N&&a?"guide":"pause",B,T,ce.winner),!0;if(!n.visible)return he&&!o?(r??=performance.now(),performance.now()-r>=600&&(o=!0,Y(a?"guide":"pause",B,T,ce.winner))):!he&&r!==null&&(r=null,z&&Y("pause",B,T,ce.winner)),n.visible;let{hover:de,chosen:_e}=P(B,T,le,Q);if(m==="guide"){if(we&&!Q.b){re();return true}for(let{ring:Qe,s:O,i:A}of s){let $=O?W:z;Qe.visible=!!$&&($.buttons[A]?.value>.12||A===3&&Math.hypot($.axes[2],$.axes[3])>.35)}return!0}if(v)return v=!!me,!0;if(we&&!Q.b)return re(),!0;le.hover=de;let Ke=x;return de>=0&&de!==Q.hover&&(Ke=de),Math.abs(oe)>.65&&Math.abs(Q.stick||0)<.65&&(Ke=(x+Math.sign(oe)+S.length)%S.length),x!==Ke&&(x=Ke,X(ce.winner)),U&&!Q.a&&(_e=x),_e<0||(_e===1?a&&Y("guide",B,T,ce.winner):(re(),_e===2&&!ce.winner&&ce.recover(),_e===3&&(ae(),ce.garage()),_e===4&&ce.exit(),_e===5&&t.toggle())),!0}return{prepare:u,reset:ae,step:se,finish:q,resultInput:F,get visible(){return n.visible},get page(){return m},get selected(){return x}}}var sl=90;function u0(i){let e=new D,t=new D;return{spot:e,holder:null,winner:null,enabled:!1,reset(s,r,o,a=[s,r],c={}){this.enabled=o,this.winner=this.holder=null,this.players=a,mg(this,c);for(let l of a)l.possession=0;this.home()},home(){e.set(0,i(0,16)+1,16),t.copy(e)},drop(s,r=!1){this.holder===s&&(this.holder=null,r||Math.hypot(s.p.x,s.p.z)>200?this.home():e.copy(t),e.y=i(e.x,e.z)+1)},step(s){if(!this.enabled||this.winner)return;if(this.mode)return xg(this,s);if(!this.holder){let o=16;for(let a of this.players){let c=a.p.distanceToSquared(e);a.group.visible&&a.dead<=0&&c<o&&(o=c,this.holder=a,t.copy(e))}}let r=this.holder;r&&(e.copy(r.p),r.ground>=2&&r.p.y-i(r.p.x,r.p.z)<2.6&&t.copy(r.p),r.possession+=s,r.possession>=sl-1e-6&&(r.possession=sl,this.winner=r))},bearing(s){let r=this.holder===s?s.enemy.p:e;if(this.holder===s&&!s.enemy.group.visible)return"PROTEJA";let o=r.x-s.p.x,a=r.z-s.p.z,c=Math.atan2(s.dir.x*a-s.dir.z*o,s.dir.x*o+s.dir.z*a);return["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(8+Math.round(c*4/Math.PI))%8]+" "+Math.round(Math.hypot(o,a))+" m"}}}function h0(i){let e=new rt,t=[],n=[];for(let c=0;c<16;c++){let l=c*Math.PI/8,u=c%2?.37:1;t.push(.83*Math.sin(l),0,.83*Math.cos(l),Math.sin(l),u,Math.cos(l));let h=c*2,f=(h+2)%32;n.push(h,f,h+1,h+1,f,f+1)}let s=new Mt;s.setAttribute("position",new ot(t,3)),s.setIndex(n),s.computeVertexNormals();let r=new Kt({color:16759312,emissive:16755712,emissiveIntensity:1.16,metalness:.61,roughness:.24,side:$t});e.add(new Pe(s,r));let o=new Pe(new yr(.83,.11,6,32),r);o.rotation.x=Math.PI/2,e.add(o);let a=new Pe(new Dn(.12,1,14,10),new Ge({color:16761392,transparent:!0,opacity:.22,depthWrite:!1,blending:En}));return a.position.y=5,e.add(a),i.add(e),(c,l,u,h)=>{e.visible=u&&!c.mode&&c.enabled&&!h,e.visible&&(a.visible=!c.holder,e.position.copy(c.spot),e.position.y+=(c.holder?2.65:1.05)+Math.sin(l*3)*.18,e.scale.setScalar(c.holder?.83:1.35),e.rotation.y=l*1.8)}}function f0(i,e=!1){let t=document.createElement("canvas");t.width=1024,t.height=160;let n=t.getContext("2d"),s=new mt(t);s.colorSpace=je;let r=new Pe(new lt(e?.39:.278,e?.061:.06),new Ge({map:s,toneMapped:!1,depthTest:!e,depthWrite:!1,transparent:!0}));r.name=e?"Resultado VR":"Placar VR",e?(r.position.set(0,-.108,-.69),r.renderOrder=999):(r.position.set(-.344,-.116,-.695),r.rotation.y=.32),r.visible=!1,i.add(r);let o="";return(a,c,l)=>{r.visible=a,!(!a||o===c+l)&&(o=c+l,n.fillStyle="#091420",n.fillRect(0,0,1024,160),n.textAlign="center",n.font="bold 58px sans-serif",n.fillStyle="#ffcc32",n.fillText(c,512,66,992),n.font="bold 50px sans-serif",n.fillStyle="#baf5ff",n.fillText(l,512,135,992),s.needsUpdate=!0)}}var rl=He.clamp;function Lu(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function Cb(){let e=Lu(822),t=new Float32Array(256*256),n=new Uint8Array(256*256*4);for(let o=4;o<=128;o*=2){let a=Float32Array.from({length:o*o},()=>e()-.5);for(let c=0;c<256;c++)for(let l=0;l<256;l++){let u=l*o/256,h=c*o/256,f=Math.floor(u),d=Math.floor(h),g=u-f,x=h-d,m=g*g*(3-2*g),p=x*x*(3-2*x),v=(f+1)%o,M=(d+1)%o;t[c*256+l]+=((1-p)*((1-m)*a[d*o+f]+m*a[d*o+v])+p*((1-m)*a[M*o+f]+m*a[M*o+v]))*(4/o)**.62}}let s=(o,a)=>t[(o&255)+256*(a&255)];for(let o=0;o<256*256;o++){let a=o%256,c=o>>8;n[o*4]=rl(128+820*(s(a+1,c)-s(a-1,c)),0,255),n[o*4+1]=rl(128+820*(s(a,c+1)-s(a,c-1)),0,255),n[o*4+2]=rl(128+t[o]*178,0,255),n[o*4+3]=rl(128+550*(s(a,c)-s(a+4,c+3)),0,255)}let r=new ti(n,256,256);return r.wrapS=r.wrapT=vn,r.generateMipmaps=!0,r.magFilter=St,r.minFilter=Zh,r.needsUpdate=!0,r}function d0(i,e,t){let n=e.geometry.attributes.position,s=129,r=new Uint8Array(s*s);for(let g=0;g<n.count;g++){let x=Math.round(n.getX(g)/4)+64,m=Math.round(n.getZ(g)/4)+64;r[m*s+x]=rl(-n.getY(g)*700,0,255)}let o=new ti(r,s,s,Go);o.magFilter=o.minFilter=St,o.needsUpdate=!0;let a=document.createElement("canvas");a.width=a.height=256;let c=a.getContext("2d"),l=new mt(a);l.flipY=!1,l.generateMipmaps=!1,l.minFilter=St,c.fillStyle="black",c.fillRect(0,0,256,256);let u={time:{value:0},bed:{value:o},detail:{value:Cb()},tracks:{value:l}};i.material=new qt({uniforms:u,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 worldPos;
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
 }`}),i.renderOrder=-1;let h=0,f=0,d=new D;return(g,x)=>{if(u.time.value=g,g-h<1/32)return;let m=g-h;h=g,f>0&&(c.fillStyle="rgba(0,0,0,"+(1-Math.exp(-m*2.25))+")",c.fillRect(0,0,256,256),f-=m,l.needsUpdate=!0,f<=0&&(c.fillStyle="black",c.fillRect(0,0,256,256)));for(let p of t){if(!x||!p.group.visible||!p.wet||!p.ground||p.vel.length()<.7)continue;let v=Math.min(1,p.vel.length()/17);for(let M=0;M<4;M++){if(!p.vc.GetWheel(M).HasContact())continue;p.wheels[M].getWorldPosition(d);let y=(d.x-4)*256/46,w=(d.z+19)*256/46;c.save(),c.translate(y,w),c.rotate(-Math.atan2(p.vel.x,p.vel.z)),c.fillStyle="rgba(255,255,255,"+(.27+.68*v)+")",c.beginPath(),c.ellipse(0,-2,p.k?3:2,3+v*6,(M%2?-1:1)*.41,0,Math.PI*2),c.fill(),c.restore()}f=2,l.needsUpdate=!0}}}function p0(i,e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));for(let[s,[r,o]]of Object.entries(n)){let[a,c]=s.split("/"),l=i[a].getObjectByName(c),u=4+t;u+=r,(l.isMesh?[l]:l.children).forEach(({geometry:f,material:d},g)=>{let x=o[g];if(f.attributes.position.count!==x)throw Error("Bake incompat\xEDvel \u2022 "+s);let m=new Uint8Array(3*x),p=new Uint8Array(e,u,x);for(let v=0;v<x;v++)m.fill(p[v],3*v,3*v+3);u+=x,f.setAttribute("color",new gt(m,3,!0)),d.vertexColors=!0})}}function m0(){let e=Lu(691),t=new Uint8Array(256*256*4),n=new Float32Array(256*256);for(let a of[4,8,16,32,64,128,256]){let c=Float32Array.from({length:a*a},()=>e()-.5);for(let l=0;l<256;l++)for(let u=0;u<256;u++){let h=u*a/256,f=l*a/256,d=Math.floor(h),g=Math.floor(f),x=(d+1)%a,m=(g+1)%a,p=h-d,v=f-g;p*=p*(3-2*p),v*=v*(3-2*v),n[l*256+u]+=((1-v)*(c[g*a+d]*(1-p)+c[g*a+x]*p)+v*(c[m*a+d]*(1-p)+c[m*a+x]*p))*(4/a)**.46}}let s=(a,c)=>n[(c&255)*256+(a&255)],r=a=>He.clamp(a,0,255);for(let a=0;a<256;a++)for(let c=0;c<256;c++){let l=4*(a*256+c);t[l]=r(128+(s(c+1,a)-s(c-1,a))*596),t[l+1]=r(128+(s(c,a+1)-s(c,a-1))*596),t[l+2]=r(128+s(c,a)*150),t[l+3]=r(127+170*(e()-.5))}let o=new ti(t,256,256);return o.wrapS=o.wrapT=vn,o.generateMipmaps=!0,o.minFilter=Rn,o.magFilter=St,o.needsUpdate=!0,o}function g0(i,e){let t=i.material,n=i.geometry,s=t.name.startsWith("Strata"),r=["Tread","Rubber"].includes(t.name),o=["Cobalt","Inferno","Ochre","Volta","Laguna","Copper","Sulfur","Pearl"].includes(t.name);if(s||r||o){if(!n.userData.projected){let a=n.attributes.position,c=n.attributes.normal,l=new Float32Array(a.count*2),u=s?.092:r?3.4:1.3;for(let h=0;h<a.count;h++){let f=Math.abs(c.getX(h)),d=Math.abs(c.getY(h)),g=Math.abs(c.getZ(h));l[h*2]=(f>d&&f>g?a.getZ(h):a.getX(h))*u,l[h*2+1]=(d>f&&d>g?a.getZ(h):a.getY(h))*u}n.setAttribute("uv1",new gt(l,2)),n.userData.projected=!0}t.normalMap=e,t.normalScale.setScalar(s?.48:r?.32:.028),t.roughnessMap=e,t.roughness=s?.92:r?.9:t.name==="Sulfur"?.35:.32,t.onBeforeCompile=a=>{Bf(a),a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`
   vec4 patchTex=texture2D(roughnessMap,vRoughnessMapUv);
   float roughnessFactor=roughness*(.55+.51*patchTex.b+.15*patchTex.a);
   diffuseColor.rgb*=.99+${s?".48":r?".21":".052"}*(patchTex.b-.5);
  `)},t.customProgramCacheKey=()=>s?"rock12":r?"tyre12":"coat12"}}function x0(i,e,t,n){let s=new nn(new lt(1,1).rotateX(-Math.PI/2),new Ge({map:t,transparent:!0,depthWrite:!1,color:1969684,opacity:.88,polygonOffset:!0,polygonOffsetFactor:-2}),e.length*4);s.frustumCulled=!1,s.instanceMatrix.setUsage(_s),i.add(s);let r=new D,o=new Ve;return()=>{s.count=0;for(let a of e)if(a.group.visible&&a.ground){let c=a.k===1?1.32:.84;for(let l=0;l<4;l++){if(!a.vc.GetWheel(l).HasContact())continue;r.copy(a.wheels[l].position).applyQuaternion(a.group.quaternion).add(a.p);let{x:u,z:h}=r,f=n(u,h);r.y-f>1.05||(o.makeScale(c,1,c),o.elements[1]=c*(n(u+.5,h)-n(u-.5,h)),o.elements[9]=c*(n(u,h+.5)-n(u,h-.5)),s.setMatrixAt(s.count++,o.setPosition(u,f+.018,h)))}}s.instanceMatrix.needsUpdate=!0}}function y0(i,e,t){let n=Lu(831),s=new pt,r=[];for(let d=0;d<8;d++){let g=n()*6.28,x=.22*Math.sin(g),m=.22*Math.cos(g),p=.32+n()*.51;r.push(x-.037,0,m,x+.037,0,m+.041,x*2.1,p,m*2.1)}let o=new Mt;o.setAttribute("position",new ot(r,3)),o.computeVertexNormals();let a=new nn(o,new ii({color:11963209,side:$t}),1500),c=new nn(new Oa(1,0),new ii({color:10706491}),800);a.count=c.count=0;let l=new ke;for(let[d,,g,x,m,p,v=0]of e)if(!(m<15||x<6||p<6))for(let M=0;M<76;M++){let y=n()*6.28,w=1.03+n()**2*.48,S=Math.cos(y)*x*w*.6,E=Math.sin(y)*p*w*.6,C=d+S*Math.cos(v)+E*Math.sin(v),_=g-S*Math.sin(v)+E*Math.cos(v),b=M%3?a:c,R=.32+n()*.85;s.position.set(C,t(C,_)-.063,_),s.rotation.set(0,n()*6.28,0),b===a?s.scale.setScalar(R):s.scale.set(R*.63,R*.33,R*.42),s.updateMatrix(),b.setColorAt(b.count,l.setScalar(.44+n()*.78)),b.setMatrixAt(b.count++,s.matrix)}let u=[a,c].map(d=>(d.receiveShadow=!0,i.add(d),{b:d,n:d.count,mat:d.instanceMatrix.array.slice(),rgb:d.instanceColor.array.slice()})),h=new D(1/0,0,0),f;return(d,g)=>{if(!(g===f&&(!g||d.distanceToSquared(h)<64))){f=g,h.copy(d);for(let{b:x,n:m,mat:p,rgb:v}of u){let M=0;for(let y=0;y<m;y++){let w=16*y,S=p[w+12]-d.x,E=p[w+14]-d.z;if(!(g&&S*S+E*E>11025)){for(let C=0;C<16;C++)x.instanceMatrix.array[M*16+C]=p[w+C];for(let C=0;C<3;C++)x.instanceColor.array[M*3+C]=v[y*3+C];M++}}x.count=M,x.visible=M>0,x.instanceColor.needsUpdate=x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere()}}}}function v0(i,e,t){let n=[[.46,.12,1.982,.46,.38,-1.994],[1.018,.346,2.491,1.161,.66,-2.61],[.731,.31,2.51,.801,.21,-2.522],[.616,.239,2.353,.814,.227,-2.486],[.989,.047,2.32,.66,.43,-2.253],[.737,-.035,2.66,.83,.017,-2.625],[.74,.145,2.29,.74,.155,-2.261]],s=new Sr,r=new lt;s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv);let o=()=>new ni(new Float32Array(128),4).setUsage(_s),a=o(),c=o();s.setAttribute("spot",a),s.setAttribute("rgba",c);let l=new Pe(s,new qt({uniforms:{halo:{value:t}},transparent:!0,blending:En,depthWrite:!1,vertexShader:`attribute vec4 spot,rgba;varying vec4 ink;varying vec2 st;
  void main(){vec4 v=viewMatrix*vec4(spot.xyz,1.);v.xy+=position.xy*spot.w;ink=rgba;st=uv;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform sampler2D halo;varying vec4 ink;varying vec2 st;
  void main(){float s=texture2D(halo,st).a;gl_FragColor=vec4(ink.rgb,ink.a*s*s);}`}));l.frustumCulled=!1,i.add(l);let u=new D,h=[],f=[];for(let x of e)x.group.traverse(m=>{m.material?.name==="Tail"&&(h[x.slot??x.k]=m.material),m.material?.name==="Ion"&&(f[x.slot??x.k]=m.material)});let d;function g(x,m,p,v,M,y,w,S,E){u.set(m,p,v).applyQuaternion(x.group.quaternion).add(x.p),a.setXYZW(d,u.x,u.y,u.z,M),c.setXYZW(d++,y,w,S,E)}return x=>{d=0;for(let m of e)if(m.group.visible){let[p,v,M,y,w,S]=n[m.k],E=m.dodgeTicks>0||m.nitro;h[m.slot??m.k]&&(h[m.slot??m.k].emissiveIntensity=m.brakeLight?5:1.15),f[m.slot??m.k]&&(f[m.slot??m.k].emissiveIntensity=E?3.8:1.12);for(let C of[-1,1])g(m,p*C,v,M,.76,.74,.89,1,.37),g(m,y*C,w,S,m.brakeLight?.97:.57,1,.11,.025,m.brakeLight?.88:.42),m.k===5&&!m.group.getObjectByName("Cabine")?.visible&&g(m,.479*C,1.123,-.157,.89,C<0?1:.07,.14,C<0?.07:1,.22+.54*Math.sin(x*4+C*.785)**2),m.k===1&&g(m,.938*C,1.814,.519,.78,1,.41,.04,.14+.71*Math.pow(.5+.5*C*Math.sin(x*6),4)),m.k===4&&g(m,.658*C,.08,-2.384,E?1.19:.82,.03,.79,1,E?.76:.32)}s.instanceCount=d,a.needsUpdate=c.needsUpdate=!0}}function Bf(i){i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",Je.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z=1.;mapN.xy *= normalScale;"))}function _0(i,e){return i.k!==2||i.dead>0?!1:(i.coolRepair=Math.max(0,(i.coolRepair||0)-e),i.coolRepair||i.hp>=(i.maxHP||100)||i.ground<3||i.vel.lengthSq()>6.25?(i.repair=0,!1):(i.repair=(i.repair||0)+e,i.repair+1e-6<3?!1:(i.hp=Math.min(i.maxHP||100,i.hp+22),i.coolRepair=26,i.repair=0,!0)))}var ol=new D;function oi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ol.copy(e),ol[n]=0,ol.normalize();let l=.5*o/(o+a),u=1-ol.angleTo(i)/c;return Math.sign(ol[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Du=class i extends pn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,u=new D(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new D,m=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=oi(x,l,"z","y",r,n),d[v+1]=1-oi(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-oi(x,l,"z","y",r,n),d[v+1]=1-oi(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-oi(x,l,"x","z",r,e),d[v+1]=oi(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-oi(x,l,"x","z",r,e),d[v+1]=1-oi(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-oi(x,l,"x","y",r,e),d[v+1]=1-oi(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=oi(x,l,"x","y",r,e),d[v+1]=1-oi(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function b0(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Mt,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=M0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=M0(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function M0(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new gt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function kf(i,e){if(e===nf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ho||e===Ya){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ho)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function S0(){let i=new rt,e=new Map;i.name="Unidade 13 \u2022 R\xE1dio";let t=Xs("hide"),n=new Kt({color:2697522,map:t.map,normalMap:t.normalMap,roughness:.86}),s=new Kt({color:1581098,metalness:.41,roughness:.43}),r=new Kt({color:9728839,metalness:.62,roughness:.32});function o(h,f,d,g,x,m,p,v=0,M=.005){let y=new Du(x,m,p,1,M);y.rotateX(v),y.translate(f,d,g),e.has(h)||e.set(h,[]),e.get(h).push(y)}o(s,0,.17,.27,1.55,.033,1.2);for(let h=-3;h<=3;h++)o(n,h*.212,.154,.28,.211,.028,1.172,0,.012);o(n,0,.154,-.315,1.54,.035,.046,0,.009),o(s,0,.141,-.256,.302,.075,.135,.36,.012),o(r,0,.104,-.245,.297,.004,.106,.36);for(let h of[-1,1])o(n,.395*h,.143,-.237,.454,.031,.158,-.11,.011),o(r,.395*h,.124,-.183,.405,.005,.009,-.11);for(let[h,f]of e)i.add(new Pe(b0(f),h));let a=document.createElement("canvas");a.width=1024,a.height=192;let c=a.getContext("2d");c.fillStyle="#10151c",c.fillRect(0,0,1024,192),c.fillStyle="#060c13",c.fillRect(175,21,666,150),c.fillStyle="#ffcf72",c.font="72px Race",c.fillText("UNIT 13",201,123),c.fillStyle="#d7e6ec",c.font="bold 42px Bar",c.fillText("CH 07",610,119);for(let h=0;h<6;h++)c.fillStyle="#82ecff",c.fillRect(727+h*13,118-h*9,8,10+h*9);for(let h of[85,939])for(let f=0;f<6;f++)c.fillStyle="#435160",c.fillRect(h-48,38+f*22,96,11),c.fillStyle="#06090f",c.fillRect(h-48,41+f*22,96,9);let l=new mt(a);l.colorSpace=je,l.anisotropy=4;let u=new Pe(new lt(.276,.052),new Ge({map:l,toneMapped:!1}));return u.position.set(0,.117,-.192),u.rotation.x=.36,i.add(u),i}var Yi=(...i)=>new D(...i),Nu=()=>new dt,E0=Yi(1,0,0),W2=Yi(0,1,0),Ib=Yi(0,0,1),Ys=Math.PI,zf=Yi(0,-.379,-.458),Uu=Nu().setFromAxisAngle(E0,-.29),Pb=Uu.clone().invert(),T0=Yi(.416,-.42,-.31),Vf=Yi(.416,-.285,-.279),Gf=.181,al=1.36,ll=He.clamp,w0=i=>Math.atan2(Math.sin(i),Math.cos(i));function Lb(){const lever=manete();let i=[-1,1].map(t=>({sign:t,held:!1,near:!1,pos:Yi(),q:Nu(),tracked:!1,anchor:0,releaseTime:0,missing:0,lever:!1})),e={manete:lever,hands:i,angle:0,manual:!1,reset(){lever.reset();e.manual=!1,e.angle=e.pull=0,e.brake=!1;for(let t of i)t.held=t.near=t.tracked=!1,t.grip=t.releaseTime=t.missing=0,t.lever=t.released=!1,t.was=void 0},step(t,n,s,r){let o=0,a=0;s=Math.min(s,.05),e.pull=e.pull||0,r&&(e.manual=!1,lever.reset());for(let u of i){let h=t?.[u.sign<0?0:1];if(!h||r){if(u.missing+=s,!r&&u.tracked&&u.missing<(u.held?.5:.35))continue;if(u.sign<0&&lever.active)lever.reset(true);u.held=u.lever=u.tracked=u.near=!1,u.grip=u.releaseTime=u.trigger=0,u.touch=!1;continue}let f=u.missing>0;u.missing=0,u.tracked=!0,u.pos.copy(h.pos),u.q.copy(h.q),u.grip=h.grip,u.trigger=h.trigger,u.touch=h.touch,u.releaseTime=u.grip<.28?u.releaseTime+s:0,u.grip<.28&&(u.lever=u.released=!1,u.releaseTime>=.085&&(u.held=!1));let d=u.sign===1?u.pos.distanceTo(Vf)<.105:lever.track(u,h,f);
if(u.sign<0&&lever.held){u.near=e.manual=true;continue}
if(u.sign===1&&d&&!u.released&&!u.held&&!u.lever&&u.grip>.58&&(u.lever=!0,u.startZ=u.pos.z,e.manual=!0,h.pulse?.()),u.lever&&u.pos.distanceTo(Vf)>.28&&(u.lever=!1,u.released=!0),u.lever){u.near=!0;continue}let g=u.pos.clone().sub(zf).applyQuaternion(Pb),x=Math.atan2(g.y,g.x),m=Math.hypot(g.x,g.y),p=Math.hypot(m-Gf,g.z);if(u.near=u.held||d||p<(u.near?.16:.14)&&m>.07,!u.released&&!d&&!u.held&&u.near&&u.grip>.58){let v=i[u.sign<0?1:0];(!v.held||Math.abs(w0(x-v.anchor-e.angle))>.61)&&(u.held=!0,u.rebase=!1,u.anchor=x-e.angle,grabAngle(u,x,e.angle),e.manual=!0,h.pulse?.())}if(u.held){
 if(u.releaseTime)continue
 if(f||u.rebase){
  grabAngle(u,u.anchor+e.angle,e.angle)
  u.rebase=false
 }
 const target=steeringTarget(u,al,optionsCC.wheel,s)
 const weight=i[u.sign<0?1:0].held?handWeight(u):1
 if(weight>0){o+=target*weight;a+=weight}
}}
let l=i[1];if(e.pull=He.damp(e.pull,l.lever?ll((l.pos.z-l.startZ-.01)/.09,0,1):0,28,s),e.brake=l.lever&&e.pull>(e.brake?.25:.48),a>0){
 const error=o/a-e.angle
 const response=1-Math.exp(-s*(28+Math.min(20,Math.abs(error)*175)))
 e.angle=ll(e.angle+ll(error*response,-10*s,10*s),-al,al)
 if(Math.abs(e.angle)<.006&&Math.abs(o/a)<.006)e.angle=0
}else{if(i.some(u=>u.held))return-e.angle/al;e.angle=He.damp(e.angle,-al*n,20,s);if(!n&&Math.abs(e.angle)<.002)e.angle=0}return a?-e.angle/al:n}};return e}function R0(i,e,t){let n=i.geometry,s=n.attributes.position;n.computeBoundingBox();let r=n.boundingBox.max.x,o=n.boundingBox.max.y,a=[];for(let u=0;u<s.count;u++)a.push(.5+.5*s.getX(u)/r,.5+.5*s.getY(u)/o);n.setAttribute("uv",new ot(a,2));let c=document.createElement("canvas");c.width=e,c.height=t;let l=new mt(c);return l.colorSpace=je,l.generateMipmaps=!1,l.minFilter=St,i.material=new Ge({map:l,toneMapped:!1}),{c:c.getContext("2d"),map:l}}function On(i,e,t,n,s,r="#edf7ff",o="Bar"){i.fillStyle=r,i.font=s+"px "+o+",sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n)}function A0(i,e){let{c:t,map:n}=R0(i,512,512),s=e?8:400,r=document.createElement("canvas");r.width=r.height=512;let o=r.getContext("2d"),a="",c="";return function(l,u,h){let f=u+(h?e?Math.round(h.heat*100)+"/"+h.hot:Math.ceil(h.recharge*30/13)+"/"+Math.ceil(h.recharge):Math.round(l*400/s));if(f!==c){if(c=f,h){t.fillStyle="#071118",t.fillRect(0,0,512,512);let d=e?h.heat:1-(h.recharge||0)/13,g=e?h.hot?"#ff4826":u:"#73f9ff";t.lineWidth=29;for(let x=0;x<30;x++){let m=Ys*(.72+x*.052);t.strokeStyle=x/30<d?g:"#223844",t.beginPath(),t.arc(256,256,214,m,m+.041*Ys),t.stroke()}On(t,e?"CALOR":"DESVIO",256,152,50,g),On(t,e?Math.round(d*100)+"%":h.recharge>0?Math.ceil(h.recharge)+"s":"OK",256,264,137,"#ffffff","Race"),On(t,e?"CANH\xD5ES":"VETOR",256,363,37,g),n.needsUpdate=!0;return}if(a!==u){a=u,o.fillStyle="#07101b",o.fillRect(0,0,512,512),o.save(),o.translate(256,256);for(let d=0;d<=40;d++){let g=Ys*(.74+1.52*d/40),x=Math.cos(g),m=Math.sin(g),p=d%5===0;o.strokeStyle=d>32?"#ff5334":p?"#f5fcff":a,o.lineWidth=p?9:4,o.beginPath(),o.moveTo(x*236,m*236),o.lineTo(x*(p?197:216),m*(p?197:216)),o.stroke(),p&&On(o,String(s*d/40),x*162,m*162,38)}o.restore(),On(o,e?"RPM \xD7 1000":"KM/H",256,364,28,u),On(o,e?"TWIN TAILS":"RACING",256,406,22,"#a9b8c4")}t.drawImage(r,0,0),t.save(),t.translate(256,256),t.rotate(Ys*(.74+1.52*ll(l/s,0,1))),t.fillStyle="#ff5237",t.beginPath(),t.moveTo(-37,-11),t.lineTo(220,0),t.lineTo(-37,11),t.fill(),t.restore(),t.fillStyle="#b0c1ca",t.beginPath(),t.arc(256,256,19,0,2*Ys),t.fill(),n.needsUpdate=!0}}}function C0(i,e){let t=new rt,n=new rt,s=i.getObjectByName("Rim"),r=i.getObjectByName("Interior"),o=i.getObjectByName("Shaft"),a=i.getObjectByName("Display"),c=i.getObjectByName("Dial"),l=c.clone();openCabin(r),t.name="Cabine",t.rotation.y=Ys,t.add(r,n,a,c,l),n.position.copy(zf),n.quaternion.copy(Uu),n.add(o,s),a.position.set(0,-.211,-.615),c.position.set(-.315,-.365,-.56),l.position.set(.315,-.365,-.56);let u=A0(c,!0),h=A0(l,!1),{c:f,map:d}=R0(a,1024,320),g=new Set,x=new Set;for(let _ of[r,s,o])_.traverse(b=>{if(!b.isMesh)return;let R=b.material,P={Carbon:"weave",Hide:"hide",Grip:"hide",Treadplate:"tread",Nickel:"brushed",Gunmetal:"brushed"}[R.name];if(P){let L=Xs(P);R.map=L.map,R.roughnessMap=L.map,R.normalMap=L.normalMap,R.normalScale.setScalar(P==="tread"?.95:P==="brushed"?.33:.49)}R.name==="Trim"&&g.add(R),R.name==="Signal"&&x.add(R),R.envMapIntensity=.64});let m=i.getObjectByName("Handbrake");m&&t.add(m);let p=Lb(),showLever=mountManete(t,{Group:rt,Mesh:Pe,Box:Du,Metal:Kt,Light:Ge,Plane:lt,Texture:mt,sRGB:je,merge:b0});for(let _ of p.hands){let b=new rt,R=new rt;t.add(b,R),_.animate=Hg(e,b,R),_.glove=b,_.arm=R,_.snap=Yi(),_.free=Yi(),_.target=Nu(),_.seatPos=Yi(),_.seatQ=Nu()}let v=S0();v.position.y=.138;t.add(v),v.visible=!1;let M=-1,y,w=-1,S="";function E(_){if(_.group!==t.parent&&_.group.add(t),t.position.set(0,_.k===6?.904:_.k===5?.565:_.k===4?.886:_.k===3?.943:_.k===2?1.071:_.k?1.048:.974,_.k===6?-.246:_.k===5?.06:_.k===4?-.321:_.k===3?-.501:_.k===2?1.08:-.29),_.k!==M){M=_.k,v.visible=_.k===5,y=_.k===6?"#ff8271":_.k===5?"#ffe09b":_.k===4?"#ffdf10":_.k===3?"#ffae54":_.k===2?"#62ffcb":_.k?"#ffc342":"#43edff";for(let b of g)b.color.set(_.k===6?12264732:_.k===5?11433781:_.k===4?16764416:_.k===3?15357473:_.k===2?372116:_.k?16756748:425451);for(let b of x)b.color.set(y),b.emissive.set(y),b.emissiveIntensity=1.1}}function C(_,b,R,P,L,k,V){E(_),showLever(p.manete),s.rotation.z=p.angle;let G=p.hands[1].lever?p.pull:_.brakeLight&&_.handbrake?1:0;m&&(m.rotation.x=He.damp(m.rotation.x,.76*G,24,b));for(let B of p.hands){if(B.vrLighting!==P){B.vrLighting=P;for(let he of[B.arm,B.glove])he.traverse(Te=>{Te.isMesh&&(Te.castShadow=Te.receiveShadow=!P)})}let T=!P||L||!B.tracked&&!p.manual&&(!B.was||B.was==="wheel"),z=B.lever||T&&B.sign>0&&_.handbrake;B.arm.visible=B.glove.visible=!0;let throttle=B.sign<0&&p.manete.held,W=T||B.held||z||throttle;if(throttle)p.manete.pose(B.snap),B.target.identity();else if(z)B.target.setFromAxisAngle(E0,m?.rotation.x||0),B.snap.copy(Vf).sub(T0).applyQuaternion(B.target).add(T0);else if(W){let he=B.held?B.anchor+p.angle:(B.sign<0?Ys:0)+p.angle;B.snap.set(Gf*Math.cos(he),Gf*Math.sin(he),0).applyQuaternion(Uu).add(zf),B.target.setFromAxisAngle(Ib,he-(B.sign<0?Ys:0)).premultiply(Uu)}else{let he=!B.tracked,Te=B.was?1-Math.exp(-(he?7:75)*b):1;B.seatPos.lerp(he?B.free.set(.26*B.sign,-.49,-.19):B.pos,Te),B.seatQ.slerp(he?B.target.identity():B.q,Te),B.target.copy(B.seatQ).premultiply(V),B.snap.copy(B.seatPos).applyQuaternion(V).sub(B.free.set(.046*B.sign,0,.024).applyQuaternion(B.target))}W&&B.tracked&&(B.seatPos.copy(B.pos),B.seatQ.copy(B.q));let N=throttle?"manete":z?"lever":W?"wheel":"free";B.was!==N&&(B.blend=B.was===void 0?0:.085),B.blend=Math.max(0,B.blend-b);let ce=B.blend?1-Math.exp(-40*b):1;B.glove.position.lerp(B.snap,ce),B.glove.quaternion.slerp(B.target,ce),B.was=N,B.animate(B.sign,B.trigger||0,B.grip||0,B.touch?1:0,W,z||throttle,B.near,b)}if(R-w<.05)return;w=R;let j=Math.round(_.vel.length()*3.6),q=_.drive.GetEngine().GetCurrentRPM(),F=_.drive.GetTransmission().GetCurrentGear(),X=_.k===4?_:null;h(j,y,X),u(q/1e3,y,X);let Y=_.wallDistance<20?"DOMO "+Math.ceil(_.wallDistance)+" M":Ru(_)||(_.repair?"REPARO "+Math.floor(_.repair*100/3)+"%":k),ae=_.k===3?_.surge>0?"V8  \u2022  BOOST":_.rest>0?"V\xC1CUO "+Math.ceil(_.rest)+"s":"V\xC1CUO OK":X?_.nitro?"BOOST":_.dodgeTicks?"DESVIO":"EV  \u2022  AWD":Math.round(q)+" RPM",re=[p.manete.active?p.manete.label:"",_.k,j,F,Y,ae,Math.ceil(_.shield),Math.ceil(_.hp),Math.round(_.boost),Math.ceil(_.hp/5),Math.ceil(_.boost/5)].join("|");if(re===S)return;S=re,f.fillStyle="#050f19",f.fillRect(0,0,1024,320),f.fillStyle="#152633",f.fillRect(310,0,404,161),On(f,String(j),479,77,147,"white","Race"),On(f,"KM/H",646,107,36),On(f,p.manete.active?p.manete.label:_.k===6?"LAUGH / 07":_.k===5?"UNIT   /   13":_.k===4?"VESPA / 27":_.k===3?"BRASA / 21":_.k===2?"MAR\xC9  /  08":_.k?"TITAN  /  12":"NOMAD  /  07",146,38,42,y),On(f,"MARCHA",109,119,34),On(f,F<0?"R":_.k===4?"D":F||"N",229,108,89,y,"Race"),On(f,Y,870,43,42,_.wallDistance<20?"#ff633b":"#ffce54"),On(f,ae,870,122,_.k>=3?36:47);function se(B,T,z,W,N){On(f,T+Math.ceil(z),B+95,182,38,N);for(let ce=0;ce<19;ce++)f.fillStyle=z>ce*W/19?N:"#253647",f.fillRect(B+ce*10,208,8,26)}se(12,"N\u2082O ",_.boost,100,"#ffbe32"),se(613,"HP ",_.hp,_.maxHP,"#51ffbb"),se(820,"BL ",_.shield,_.maxShield,"#6edfff"),d.needsUpdate=!0}return{root:t,wheel:p,update:C,attach:E}}var Zi=(...i)=>new D(...i);function I0(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,i,e);let r=new mt(n);return r.colorSpace=je,r.anisotropy=4,r}function Hf(i){let e=i.geometry,t=e.attributes.position;e.computeBoundingBox();let n=[],s=e.boundingBox.max;for(let r=0;r<t.count;r++)n.push(.5+.5*t.getX(r)/s.x,.5+.5*t.getY(r)/s.y);return e.setAttribute("uv",new ot(n,2)),i}function Db(i,e,t,n,s,r,o){i.fillStyle=s,i.fillRect(0,0,e,t),i.save(),i.transform(1,0,-.19,1,t*.1,0),i.fillStyle=r;for(let a of[13,48,83,e-101,e-66,e-31])i.fillRect(a,0,21,t);i.textAlign="center",i.font="italic 1000 139px sans-serif",i.fillText(n,e/2,161,e-266),i.font="bold 33px sans-serif",i.fillStyle="#fff5e1",i.fillText(o,e/2,214),i.restore()}function P0(i,e,t,n,s,r){i=desertScene;let o=[["TWIN TAILS","#111623","#ffb920","M O T O R S P O R T"],["RIFT","#dd331d","#fff5d7","OFF-ROAD  \u2022  TIRES"],["VOLTZ","#0d3439","#58ffcf","ENERGY    //    RACING"],["APEX 98","#1e307c","#fff","PERFORMANCE   FUELS"]],a=Hf(e("Board")),c=e("Rail"),l=new Ve;function u(se,B,T,z){let W=new nn(se.geometry,T?new Ge({map:T,toneMapped:!1}):se.material,B.length);B.forEach(([N,ce,he,Te],U)=>{l.makeRotationY(Te).setPosition(N,ce,he),W.setMatrixAt(U,l.multiply(new Ve().makeTranslation(0,0,z)))}),i.add(W)}c.traverse(se=>{se.isMesh&&u(se,r,null,0)}),o.forEach((se,B)=>u(a,r.filter((T,z)=>z%4===B),I0(1024,256,(T,z,W)=>Db(T,z,W,...se)),.072));let h=n?448:768,f=h*9/16,d=new Jn(h,f,{depthBuffer:!0});d.texture.colorSpace=je;let g=new kt(54,16/9,.4,510),x=Hf(e("Screen"));x.material=new Ge({map:d.texture,toneMapped:!1});let m=Hf(e("Board"));m.material=new Ge({map:I0(768,192,(se,B,T)=>{se.fillStyle="#ca181b",se.fillRect(0,0,B,T),se.fillStyle="white",se.font="900 104px sans-serif",se.fillText("\u25CF AO VIVO",49,134)}),toneMapped:!1});let p=new rt;i.add(p);for(let[se,B,T]of[[35,41,Math.PI+.57],[-32,-57,.51]]){let z=e("Stage");z.position.set(se,10.54,B),z.rotation.y=T,i.add(z);for(let W of[-1,1]){let N=new rt,ce=x.clone(),he=m.clone();N.position.copy(z.position),N.rotation.y=T+(W===1?0:Math.PI),ce.position.z=.636,he.position.set(-6.84,4.28,.68),he.scale.setScalar(.303),N.add(ce,he),p.add(N)}for(let W of[-1,1])s.push([se+9.5*W*Math.cos(T),4,B-9.5*W*Math.sin(T),2,13,2])}let v=document.getElementById("record"),M=document.getElementById("clip"),y=document.createElement("canvas"),w=y.getContext("2d",{alpha:!1}),S=n?1280:1920,E=S*9/16,C=30,_=null,b,R=0,P=!0,L=0;v.hidden=!(window.MediaRecorder&&y.captureStream);function k(){let se=_;se&&(_=null,R=0,d.setSize(h,f),v.textContent="\u25CF Drone",v.classList.remove("live"),se.rec.state==="recording"?(v.disabled=!0,se.rec.stop()):se.stream.getTracks().forEach(B=>B.stop()))}v.onclick=()=>{if(_)return k();let se;try{y.width=S,y.height=E,se=y.captureStream(C);let B=new MediaRecorder(se,{videoBitsPerSecond:n?75e5:14e6}),T={rec:B,stream:se,seq:0,shown:0,slots:Array.from({length:2},()=>{let W=w.createImageData(S,E);return{pixels:W,bytes:new Uint8Array(W.data.buffer),busy:!1}}),row:new Uint8Array(S*4)},z=[];B.ondataavailable=W=>{W.data.size&&z.push(W.data)},B.onstop=()=>{v.disabled=!1,se.getTracks().forEach(W=>W.stop()),_===T&&k(),z.length&&(b&&URL.revokeObjectURL(b),b=URL.createObjectURL(new Blob(z,{type:B.mimeType})),M.download="Crown-Crash-Drone-"+E+"p."+(B.mimeType.includes("mp4")?"mp4":"webm"),M.href=b,M.hidden=!1)},d.setSize(S,E),R=0,_=T,v.classList.add("live"),v.textContent="\u25A0 Parar \xB7 "+E+"p"}catch(B){se?.getTracks().forEach(T=>T.stop()),k(),console.warn("Drone",B),v.hidden=!0}};function V(se,B){let T=++se.seq,{pixels:z,bytes:W}=B,N=se.row,ce=N.length;B.busy=!0,t.readRenderTargetPixelsAsync(d,0,0,S,E,W).then(()=>{if(!(_!==se||T<=se.shown)){for(let he=0,Te=W.length-ce;he<Te;he+=ce,Te-=ce)N.set(W.subarray(he,he+ce)),W.copyWithin(he,Te,Te+ce),W.set(N,Te);se.shown||se.rec.start(1e3),se.shown=T,w.putImageData(z,0,0)}}).catch(he=>{_===se&&(console.warn("Drone",he),k())}).finally(()=>B.busy=!1)}let G=Zi(),j=Zi(),q=Zi();function F(){P=!0,R=0,k()}let X=new Bs,Y=new Ve;function ae(se,B){if(!B)return p.children.some(z=>q.subVectors(z.position,se.position).normalize().dot(se.getWorldDirection(G))>.15);let T=t.xr.getCamera().cameras;for(let z of T){X.setFromProjectionMatrix(Y.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));for(let W of p.children)if(X.intersectsObject(W.children[0]))return!0}return!1}function re(se,B,T,z,W=0){let N=performance.now()/1e3;if(!B.group.visible||N+.001<R)return;let ce=_?.slots.find(de=>!de.busy);if(_&&!ce)return;if(!(_||ae(z,T))){R=N+.08,P=!0;return}if(T&&!_&&!P&&t.shadowMap.needsUpdate)return;let Te=_?C:T?W===2?4:7:W===2?5:W===1?8:n?10:15;R=T&&!_?N+1/Te:Math.max(R+1/Te,N+.5/Te);let U=.23*se+.56;q.set(Math.cos(U)*11,8.6,Math.sin(U)*11),j.copy(B.p).add(q).addScaledVector(B.vel,.085);let we=P||j.distanceTo(g.position)>32?1:1-Math.exp(-6*(se-L));L=se,g.position.lerp(j,we),G.lerp(B.p.clone().addScaledVector(B.vel,.19),we),g.lookAt(G),P=!1;let oe=t.getRenderTarget(),le=t.xr.enabled,Q=t.shadowMap.autoUpdate,me=t.shadowMap.needsUpdate;try{t.xr.enabled=!1,t.shadowMap.needsUpdate=!1,t.shadowMap.autoUpdate=!1,p.visible=!1,t.setRenderTarget(d),t.render(bt,g),_&&V(_,ce)}finally{t.setRenderTarget(oe),p.visible=!0,t.xr.enabled=le,t.shadowMap.autoUpdate=Q,t.shadowMap.needsUpdate=me}}return{reset:F,update:re}}function L0(i,e){let n=(m,p)=>new gt(new Float32Array(m*p),p).setUsage(_s),s=new Mt,r=n(2400*4,3),o=n(2400*4,2),a=n(2400*4,1),c=[];a.array.fill(-40),s.setAttribute("position",r),s.setAttribute("uv",o),s.setAttribute("birth",a);for(let m=0;m<2400*4;m+=4)c.push(m,m+1,m+2,m+2,m+1,m+3);s.setIndex(c);let l={value:0},u=new Pe(s,new qt({uniforms:{time:l},side:$t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:"attribute float birth;uniform float time;varying vec2 road;varying float fade;void main(){road=uv;fade=1.-smoothstep(10.,19.,time-birth);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 road;varying float fade;
 void main(){
 float u=abs(road.x-.5)*2.;
 float block=smoothstep(.24,.33,fract(road.y*4.+u*.49));
 float strength=(1.-smoothstep(.85,1.,u))*(.18+.29*block+.09*smoothstep(.6,.74,u));
 gl_FragColor=vec4(.13,.049,.014,fade*strength);
 #include <colorspace_fragment>
 }`}));u.frustumCulled=!1,u.material.forceSinglePass=!0,i.add(u);let h=0,f=0,d=new Map;function g(){d.clear(),h=f=0,u.visible=!1,s.setDrawRange(0,0)}function x(m){l.value=m;let p=h;for(let v of e)if(v.group.visible)for(let M=0;M<4;M++){let y=v.vc.GetWheel(M),w=(v.slot??v.k)*4+M;if(v.wet||!v.group.visible||!y.HasContact()){d.delete(w);continue}let S=y.GetContactPosition(),E=Zi(S.GetX(),S.GetY()+.021,S.GetZ()),C=d.get(w),_=C?.p.distanceTo(E)||0;if(C&&_<.17)continue;let b=Zi(1,0,0).applyAxisAngle(Zi(0,1,0),y.GetSteerAngle()).applyQuaternion(v.group.quaternion).multiplyScalar(v.k===1?.311:v.k===2?.213:.178),R=C&&_<3?C.len+_:0;if(R){for(let P=0;P<4;P++){let L=P%2?1:-1,k=P<2?C.p:E,V=P<2?C.edge:b;r.setXYZ(h+P,k.x+L*V.x,k.y+L*V.y,k.z+L*V.z),o.setXY(h+P,P%2,P<2?C.len:R),a.setX(h+P,m)}h=(h+4)%(2400*4),f=Math.min(2400,f+1)}d.set(w,{p:E,edge:b,len:R})}if(p!==h){u.visible=!0,s.setDrawRange(0,f*6);for(let v of[r,o,a]){let M=v.itemSize;v.clearUpdateRanges(),v.addUpdateRange(p*M,((h>p?h:2400*4)-p)*M),h<p&&h&&v.addUpdateRange(0,h*M),v.needsUpdate=!0}}}return{draw:x,reset:g}}function D0(i){let t=new Mt,n=new gt(new Float32Array(750*3),3),s=new gt(new Float32Array(750*3),3),r=new gt(new Float32Array(750),1);t.setAttribute("position",n),t.setAttribute("dust",s),t.setAttribute("radius",r);let o=new gr(t,new qt({transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 dust;attribute float radius;varying vec3 c;void main(){c=dust;vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(radius*320./max(1.,-v.z),1.,14.);gl_Position=radius>0.?projectionMatrix*v:vec4(3.,3.,3.,1.);}",fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.-smoothstep(.2,.5,length(gl_PointCoord-.5)));
 #include <colorspace_fragment>
 }`}));i.add(o),o.frustumCulled=!1;let a=Array.from({length:750},()=>({vel:Zi(),life:0})),c=0;function l(f,d,g,x){let m=c++%750,p=a[m];p.vel.copy(d),p.life=.31+Math.random()*.43,p.r=x,n.setXYZ(m,f.x,f.y,f.z),s.setXYZ(m,...g),s.needsUpdate=!0}function u(f,d=!1){for(let g=0;g<(d?50:18);g++)l(f,Zi(Math.random()-.5,Math.random()*.82,Math.random()-.5).multiplyScalar(d?18:10),d?[1,.52,.04]:[.73,.39,.09],.07+Math.random()*.13)}function h(f,d){for(let g of d)if(g.group.visible&&g.vel.length()>3)for(let x=0;x<4;x++){let m=g.vc.GetWheel(x);if(!m.HasContact())continue;let p=m.GetContactPosition(),v=Zi(p.GetX(),p.GetY()+.13,p.GetZ()),M=Math.min(1.5,.25+g.vel.length()*.035+Math.abs(g.angle)*.6);for(let y=0;y<Math.floor(Math.random()+f*M*(g.wet?95:48));y++){let w=Zi(Math.random()*4-2,Math.random()*(g.wet?6:3),Math.random()*4-2).addScaledVector(g.dir,-2).multiplyScalar(M);l(v,w,g.wet?[.74,.96,1]:[.42,.183,.045],.04+Math.random()*.105)}}a.forEach((g,x)=>{g.life<=0||(g.life-=f,g.vel.y-=14*f,n.setXYZ(x,n.getX(x)+g.vel.x*f,n.getY(x)+g.vel.y*f,n.getZ(x)+g.vel.z*f),r.setX(x,g.r*Math.min(1,Math.max(0,g.life*5))))}),n.needsUpdate=r.needsUpdate=!0}return{draw:h,spray:u}}function U0(i,e,t){let n=[Qn,En].map(s=>{let r=new lt,o=new Sr;o.index=r.index,o.setAttribute("position",r.attributes.position),o.setAttribute("uv",r.attributes.uv);let a=()=>new ni(new Float32Array(4*e.length),4).setUsage(_s),c=a(),l=a();o.setAttribute("loc",c),o.setAttribute("ink",l);let u=new Pe(o,new qt({uniforms:{smoke:{value:t}},transparent:!0,blending:s,depthWrite:!1,vertexShader:`attribute vec4 loc,ink;varying vec4 shade;varying vec2 tex;
  void main(){vec4 a=modelViewMatrix*vec4(loc.xyz,1.);a.xy+=position.xy*loc.w;gl_Position=projectionMatrix*a;shade=ink;tex=uv;}`,fragmentShader:`uniform sampler2D smoke;varying vec4 shade;varying vec2 tex;
  void main(){gl_FragColor=shade*texture2D(smoke,tex);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));return u.frustumCulled=!1,u.renderOrder=s===Qn?2:3,i.add(u),{geo:o,ink:l,loc:c,mesh:u,blending:s}});return()=>{for(let{geo:s,ink:r,loc:o,mesh:a,blending:c}of n){let l=0;for(let{o:u}of e)if(u.visible&&u.material.blending===c){let{r:h,g:f,b:d}=u.material.color;r.setXYZW(l,h,f,d,u.material.opacity),o.setXYZW(l++,u.position.x,u.position.y,u.position.z,u.scale.x)}a.visible=l>0,s.instanceCount=l,o.needsUpdate=r.needsUpdate=!0}}}var Ou=class extends zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $f(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ud(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=gs.extractUrlBase(e);o=gs.resolveURL(l,this.path)}else o=gs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Oo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===k0){try{o[ct.KHR_BINARY_GLTF]=new hd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new yd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ct.KHR_MATERIALS_UNLIT:o[h]=new Zf;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[h]=new fd(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[h]=new dd;break;case ct.KHR_MESH_QUANTIZATION:o[h]=new pd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Ub(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Yf=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ke(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],fn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Gi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Vi(u),l.distance=h;break;case"spot":l=new Mr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ki(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Zf=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Ge}extendParams(e,t,n){let s=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],fn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,je))}return Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},$f=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(a,a)}return Promise.all(r)}},jf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Qf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Jf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],fn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,je)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},td=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],fn),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},id=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],fn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,je)),Promise.all(r)}},sd=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:bn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},od=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ad=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ld=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},cd=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},ud=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ai.TRIANGLES&&l.mode!==ai.TRIANGLE_STRIP&&l.mode!==ai.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let x=new Ve,m=new D,p=new dt,v=new D(1,1,1),M=new nn(g.geometry,g.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&v.fromBufferAttribute(c.SCALE,y),M.setMatrixAt(y,x.compose(m,p,v));for(let y in c)if(y==="_COLOR_0"){let w=c[y];M.instanceColor=new ni(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);pt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},k0="glTF",cl=12,N0={JSON:1313821514,BIN:5130562},hd=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,cl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==k0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-cl,r=new DataView(e,cl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===N0.JSON){let l=new Uint8Array(e,cl+o,a);this.content=n.decode(l)}else if(c===N0.BIN){let l=cl+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=gd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=gd[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Jo[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}h(d)},a,l,fn,f)})})}},dd=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},pd=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},Fu=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,v=1-m,M=p-f+h;for(let y=0;y!==a;y++){let w=o[x+y+a],S=o[x+y+c]*u,E=o[g+y+a],C=o[g+y]*u;r[y]=v*w+M*S+m*E+p*C}return r}},Nb=new dt,md=class extends Fu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Nb.fromArray(r).normalize().toArray(r),r}},ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Jo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},O0={9728:hn,9729:St,9984:Uc,9985:Fo,9986:Ar,9987:Rn},F0={33071:Ni,33648:Eo,10497:vn},Wf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ob={CUBICSPLINE:void 0,LINEAR:fr,STEP:hr},Xf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Fb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Kt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:In})),i.DefaultMaterial}function zr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Bb(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function kb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zb(i){let e,t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qf(t.attributes):e=i.indices+":"+qf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+qf(i.targets[n]);return e}function qf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function xd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Gb=new Ve,yd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ub,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ms(this.options.manager):this.textureLoader=new za(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Oo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return zr(r,a,s),Ki(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Wf[s.type],a=Jo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new gt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Wf[s.type],l=Jo[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==h){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(v);M||(x=new l(a,p*d,s.count*d/u),M=new mr(x,d/u),t.cache.add(v,M)),m=new Fs(M,c,f%d/u,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new gt(x,c,g);if(s.sparse!==void 0){let p=Wf.SCALAR,v=Jo[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new v(o[1],M,s.sparse.count*p),S=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,C=w.length;E<C;E++){let _=w[E];if(m.setX(_,S[E*c]),c>=2&&m.setY(_,S[E*c+1]),c>=3&&m.setZ(_,S[E*c+2]),c>=4&&m.setW(_,S[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=O0[f.magFilter]||St,u.minFilter=O0[f.minFilter]||Rn,u.wrapS=F0[f.wrapS]||vn,u.wrapT=F0[f.wrapT]||vn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==hn&&u.minFilter!==St,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new tn(x);m.needsUpdate=!0,f(m)}),t.load(gs.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Ki(h,o),h.userData.mimeType=o.mimeType||Vb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new No,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ks,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Kt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){let h=s[ct.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],fn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,je)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=$t);let u=r.alphaMode||Xf.OPAQUE;if(u===Xf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Xf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ge&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ye(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ge&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ge){let h=r.emissiveFactor;a.emissive=new ke().setRGB(h[0],h[1],h[2],fn)}return r.emissiveTexture!==void 0&&o!==Ge&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,je)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ki(h,r),t.associations.set(h,{materials:e}),r.extensions&&zr(s,h,r),h})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return B0(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=zb(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=B0(new Mt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Fb(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],m=o[d],p,v=l[d];if(m.mode===ai.TRIANGLES||m.mode===ai.TRIANGLE_STRIP||m.mode===ai.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ia(x,v):new Pe(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ai.TRIANGLE_STRIP?p.geometry=kf(p.geometry,Ya):m.mode===ai.TRIANGLE_FAN&&(p.geometry=kf(p.geometry,Ho));else if(m.mode===ai.LINES)p=new La(x,v);else if(m.mode===ai.LINE_STRIP)p=new hs(x,v);else if(m.mode===ai.LINE_LOOP)p=new Da(x,v);else if(m.mode===ai.POINTS)p=new gr(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&kb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ki(p,r),m.extensions&&zr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&zr(s,h[0],r),h[0];let f=new rt;r.extensions&&zr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new kt(He.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new br(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Ve;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Pa(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let M=0,y=f.length;M<y;M++){let w=f[M],S=d[M],E=g[M],C=x[M],_=m[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let b=n._createAnimationTracks(w,S,E,C,_);if(b)for(let R=0;R<b.length;R++)p.push(b[R])}let v=new Ba(r,void 0,p);return Ki(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Gb)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Uo:l.length>1?u=new rt:l.length===1?u=l[0]:u=new pt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ki(u,r),r.extensions&&zr(n,u,r),r.matrix!==void 0){let h=new Ve;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new rt;n.name&&(r.name=s.createUniqueName(n.name)),Ki(r,n),n.extensions&&zr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Mn||f instanceof tn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Zs[r.path]===Zs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Zs[r.path]){case Zs.weights:l=Fi;break;case Zs.rotation:l=Bi;break;case Zs.translation:case Zs.scale:l=ki;break;default:n.itemSize===1?l=Fi:l=ki;break}let u=s.interpolation!==void 0?Ob[s.interpolation]:fr,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+Zs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Bi?md:Fu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Hb(i,e,t){let n=e.attributes,s=new dn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let u=xd(Jo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,c=new D;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=xd(Jo[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Pn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function B0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=gd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ft.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),Ki(i,e),Hb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Bb(i,e.targets,t):i})}function z0(i,e,t,n){let s=new Si,r=t.clone();r.material=t.material.clone(),r.material.fragmentShader=r.material.fragmentShader.replace("gl_FragColor=vec4(c,1.);","gl_FragColor=vec4(mix(vec3(.35,.156,.068),c,smoothstep(-.13,.04,v.y)),1.);"),s.add(r);let o=n.getObjectByName("Canyon").clone();o.position.y=-3,o.traverse(c=>{c.isMesh&&(c.material=new Ge({color:c.material.color.clone().multiplyScalar(.73)}))}),s.add(o);let a=new Vs(e);i.environment=a.fromScene(s,.035,.1,600).texture,i.environmentIntensity=.61,o.traverse(c=>{c.isMesh&&c.material.dispose()}),a.dispose(),r.material.dispose(),Je.fog_vertex=Je.fog_vertex.replace("vFogDepth = - mvPosition.z;",`
 float rise=dot(mvPosition.xyz,viewMatrix[1].xyz);
 float h0=max(0.,cameraPosition.y),h1=max(0.,cameraPosition.y+rise);
 float dy=(h1-h0)*.052;
 float rho=exp(-h0*.052)*(abs(dy)<.005?1.-.5*dy:(1.-exp(-dy))/dy);
 vFogDepth=max(0.,-mvPosition.z)*(.48+.52*rho);
 `)}function V0(i,e){let t=X0,n=0,s=0,r=0,o=0,a=0,c="\u2026",l=0,u=null,h=null,f=null,d=i.getContext(),g=d.getExtension("EXT_disjoint_timer_query_webgl2"),x=new URLSearchParams(location.search),m=x.has("fixed"),p=document.createElement("div");p.style.cssText="position:fixed;bottom:2%;left:50%;transform:translateX(-50%);background:#091523db;color:#ffd07c;font:12px monospace;padding:5px;pointer-events:none;z-index:12;white-space:nowrap",p.hidden=!x.has("stats"),document.body.append(p),document.addEventListener("visibilitychange",()=>{a=s=n=0}),window.addEventListener("keydown",y=>{y.code==="F3"&&(y.preventDefault(),p.hidden=!p.hidden)}),i.info.autoReset=!1;let previous=optionsCC.quality
function v(y,w,S){
 if(previous!==optionsCC.quality){
  previous=optionsCC.quality
  t=Math.max(0,previous-1)
  r=o=s=n=0
  e(t)
 }
 let E=a?y-a:0;if(a=y,l++,E>0&&S&&!document.hidden&&(n++,s+=E,s>=1200)){c=Number((n*1e3/s).toFixed(1)),r=c<55?r+1:0,o=c>=59?o+1:0;let _=r>=2?Math.min(2,t+1):o>=8?Math.max(0,t-1):t;_!==t&&!m&&!optionsCC.quality&&(t=_,r=o=0,e(t)),n=s=0}let C=w||t>0||optionsCC.shadows;return i.shadowMap.autoUpdate=!C,C&&l%(optionsCC.shadows?4:t===2?3:2)===0&&(i.shadowMap.needsUpdate=!0),h&&d.getQueryParameter(h,d.QUERY_RESULT_AVAILABLE)&&(u=d.getParameter(g.GPU_DISJOINT_EXT)?null:d.getQueryParameter(h,d.QUERY_RESULT)/1e6,d.deleteQuery(h),h=null),!p.hidden&&l%12===0&&(p.textContent=(c===0?"<0,1":c)+" FPS \xB7 GPU "+(u==null?"\u2014":u.toFixed(1)+" ms")+" \xB7 "+i.info.render.calls+" chamadas \xB7 "+(w?"XR":["Alta","M\xE9dia","Leve"][t]),g&&!h&&!w&&!d.getQuery(g.TIME_ELAPSED_EXT,d.CURRENT_QUERY)&&(f=d.createQuery(),d.beginQuery(g.TIME_ELAPSED_EXT,f))),i.info.reset(),t}function M(){f&&(d.endQuery(g.TIME_ELAPSED_EXT),h=f,f=null)}return{begin:v,end:M}}function qn(i,e,t,n,s=!1){let r=new nn(e,t,n);return r.castShadow=s,r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,r.instanceMatrix.setUsage(_s),i.add(r),r}function Ks(i,e){i.setMatrixAt(i.count++,e)}function $s(i){i.visible=i.count>0,i.visible&&(i.instanceMatrix.needsUpdate=!0)}function Wb(i,e,t,n){let s=i==="Barrel"?new Dn(.5,.5,t,10):i==="Fence"?fenceProxy(pn):new pn(e,t,n),{uv:r,normal:o}=s.attributes;for(let a=0;a<r.count;a++){let c=Math.abs(o.getY(a))>.8,l=i==="Ammo"?c?7:5:i==="Fence"?6:i==="Barrel"?c?1:4:0,u=r.getX(a),h=r.getY(a);r.setXY(a,(l%4+.012+.976*u)/4,1-(Math.floor(l/4)+.012+.976*h)/2)}return s}function G0(i,e,t,n,s,r){let o=P=>e.getObjectByName(P),a=o("Ammo").material;a.normalScale.setScalar(.8),a.map.anisotropy=4;let c=o("Gantry");c.castShadow=c.receiveShadow=!0,i.add(c);let l=new Kt({color:13689325,emissive:16770738,emissiveIntensity:3.1,roughness:.29}),u=qn(i,new pn(1.1,.235,.67),l,6);for(let P of[-1,1])for(let L=0;L<3;L++)Ks(u,new Ve().makeTranslation(P*(7.3-L*2.5),7.96,9));$s(u);let h=o("Deck"),f=qn(i,h.geometry,a,Qa.length),d=new pt;for(let[P,L,k]of Qa)d.position.set(P,s(P,L)-.079,L),d.rotation.set(-Math.atan2(3.08,12),k<0?Math.PI:0,0,"YXZ"),d.scale.z=Math.hypot(3.08,12)/12,d.updateMatrix(),Ks(f,d.matrix);$s(f);let g=qn(i,new lt().rotateX(-Math.PI/2),new Ge({map:r,color:2166280,transparent:!0,depthWrite:!1,opacity:.83,polygonOffset:!0,polygonOffsetFactor:-2}),128),x=qn(i,new Dn(.095,.11,.13,10),new Ge({color:16756002,toneMapped:!1}),40),m=qn(i,new lt().rotateX(-Math.PI/2),new Ge({color:2211839,transparent:!0,blending:En,map:r,opacity:.64,depthWrite:!1}),n.length),p=qn(i,new pn(1.12,.041,1.353),new Ge({color:6878975,toneMapped:!1}),n.length),v=n.map(P=>({box:P,o:P.o,type:"Ammo",kind:P.kind,icon:P.o.children[0]})),M=[];for(let[P,L]of[[.36,1.28],[1.28,.36]])M.push({kind:"Repair",b:qn(i,new pn(P,L,.35),new Ge({color:5046166,toneMapped:!1}),n.length)});for(let P of["Missile","Mine","Cannon"])v.find(k=>k.kind===P).icon.traverse(k=>{k.isMesh&&M.push({kind:P,b:qn(i,k.geometry,k.material,n.length)})});let y=new Ve,w=new Ve,S=qn(i,new lt().rotateX(-Math.PI/2),new Ge({color:16764039,transparent:!0,blending:En,map:r,opacity:.19,depthWrite:!1}),6);for(let P of[-1,1])for(let L=0;L<3;L++)_(S,P*(7.3-L*2.5),9,5,9);$s(S);desertScene.add(c,u,f,S);let E=new ii({map:a.map}),C=[];for(let[P,L,k,V,G]of[["Crate",1.32,1.32,1.32,11234361],["Fence",4.5,.49,.21,15492137],["Barrel",1,1.35,1,12137235],["Ammo",1.4,1.4,1.4,1678522]]){let j=P==="Ammo"?v:t.filter(Y=>Y.type===P),q=qn(i,o(P).geometry,a,j.length,!0),F=Wb(P,L,k,V),X=qn(i,F,E,j.length);for(let{o:Y}of j)Y.removeFromParent();q.name=P+" near",X.name=P+" distant",C.push({near:q,far:X,list:j,type:P})}function _(P,L,k,V,G){let j=s(L,k);w.makeScale(V,1,G),w.elements[1]=V*(s(L+.5,k)-s(L-.5,k)),w.elements[9]=G*(s(L,k+.5)-s(L,k-.5)),Ks(P,w.setPosition(L,j+.018,k))}const up=new D(0,1,0),normal=new D,rotation=new dt,point=new D
 let b=new D(1/0,0,0),R,arena
 return(P,L)=>{
 const changed=arena!==cityOn
 arena=cityOn
 let k=changed||b.distanceToSquared(P)>4||R!==L;k&&(b.copy(P),R=L),g.count=x.count=m.count=p.count=0;for(let{b:V}of M)V.count=0;for(let V of C){let{near:G,far:j,list:q,type:F}=V,X=F==="Ammo",Y=X||k||q.some(ae=>ae.drawn!==ae.o.visible);G.count=j.count=0;for(let ae of q){let{o:re,kind:se,icon:B}=ae;if(ae.drawn=re.visible,!re.visible)continue;let T=re.position.distanceToSquared(b),z=T<=(L?34:49)**2,W=z?G:j;
 if(ae.arena!==arena||ae.px!==re.position.x||ae.pz!==re.position.z){
  ae.arena=arena
  ae.px=re.position.x
  ae.pz=re.position.z
  ae.nearPose=ae.farPose=null
 }
 const key=z?'nearPose':'farPose'
 const pose=ae[key]??=groundPose(new Ve,W.geometry,re.position,s,up,normal,rotation,point)
 if(Y)Ks(W,pose)
 else W.count++
 if(!z&&(!B||T>19600))continue
 let{x:N,z:ce}=re.position;if(F==="Fence")for(let he of[-1,1])_(g,N+he*1.88,ce,1.55,1.87),Ks(x,y.multiplyMatrices(pose,w.makeTranslation(he*1.88,.38,0)));else if(z){let he=F==="Barrel"?1.9:2.49;_(g,N,ce,he,he)}if(B){B.updateMatrix(),y.multiplyMatrices(pose,B.matrix);for(let he of M)he.kind===(ae.box.repair?"Repair":se)&&Ks(he.b,y);T<6400&&_(m,N,ce,3.4,3.4),Ks(p,y.multiplyMatrices(pose,w.makeTranslation(0,-.426,0)))}}Y&&($s(G),$s(j))}for(let{b:V}of M)$s(V);for(let V of[g,m,x,p])$s(V)}}function H0(i,e){let t=[];for(let n of e){let s=new Map;for(let o of n.group.children)!o.visible||!/^Shock|^Link/.test(o.name)||o.traverse(a=>{if(!a.isMesh)return;let c=a.geometry.uuid+a.material.uuid;s.has(c)||s.set(c,[]),s.get(c).push(a)});for(let o of s.values()){if(o.length<2)continue;let a=qn(i,o[0].geometry,o[0].material,o.length,!1);for(let c of o)c.visible=!1,c.userData.batchPart=!0;t.push({b:a,list:o,car:n})}let r=[];n.wheels[0].traverse(o=>{o.isMesh&&r.push(o)});for(let o of r){let a=n.wheels.map(l=>{let u=[];return l.traverse(h=>{h.isMesh&&u.push(h)}),u[r.indexOf(o)]});if(!a.every(l=>l&&l.geometry===o.geometry&&l.material===o.material))continue;let c=qn(i,o.geometry,o.material,4,o.material.name==="Rubber");for(let l of a)l.visible=!1,l.userData.batchPart=!0;t.push({b:c,list:a,car:n})}}return()=>{for(let n of e)n.group.visible&&n.group.updateMatrixWorld();for(let{b:n,list:s,car:r}of t){if(n.count=0,r.group.visible&&!r.distant)for(let o of s)Ks(n,o.matrixWorld);$s(n),n.count&&(n.frustumCulled=!0,n.computeBoundingSphere())}}}import Xb from"./jolt-physics.wasm.js";var Yn=(...i)=>new D(...i),vd=Yn(0,1,0);function W0(i,e,t,n,s){let r=new i.JoltSettings,o=new i.ObjectLayerPairFilterTable(2);o.EnableCollision(0,1),o.EnableCollision(1,1);let a=new i.BroadPhaseLayerInterfaceTable(2,2);for(let S of[0,1])a.MapObjectToBroadPhaseLayer(S,new i.BroadPhaseLayer(S));r.mObjectLayerPairFilter=o,r.mBroadPhaseLayerInterface=a,r.mObjectVsBroadPhaseLayerFilter=new i.ObjectVsBroadPhaseLayerFilterTable(a,2,o,2);let c=new i.JoltInterface(r),l=c.GetPhysicsSystem(),u=l.GetBodyInterface();i.destroy(r);let h=(...S)=>new i.Vec3(...S),f=(S,E=Yn())=>E.set(S.GetX(),S.GetY(),S.GetZ());function d(S,E,C,_,b=0,R=0){let P=new i.RVec3(E,C,_),L=new i.Quat(0,Math.sin(R/2),0,Math.cos(R/2)),k=new i.BodyCreationSettings(S,P,L,b?i.EMotionType_Dynamic:i.EMotionType_Static,+!!b);k.mFriction=b?.39:1.45,b&&(k.mOverrideMassProperties=i.EOverrideMassProperties_CalculateInertia,k.mMassPropertiesOverride.mMass=b,k.mMotionQuality=i.EMotionQuality_LinearCast,k.mInertiaMultiplier=1.55,k.mAngularDamping=.56,k.mLinearDamping=.085);let V=u.CreateBody(k);if(!b)sets[active].push(V);return u.AddBody(V.GetID(),b?i.EActivation_Activate:i.EActivation_DontActivate),i.destroy(k),i.destroy(P),i.destroy(L),V}const sets=[[],[],[]];let active=0
function install(e,n){for(let S of["Ground","Jumps"]){let E=e.getObjectByName(S);for(let{geometry:C}of E.geometry?[E]:E.children){let _=C.attributes.position,b=C.index.array,R=new i.TriangleList;R.resize(b.length/3);for(let k=0;k<b.length;k++){let V=R.at(Math.floor(k/3)).get_mV(k%3),G=b[k];V.x=_.getX(G),V.y=_.getY(G),V.z=_.getZ(G)}let P=new i.PhysicsMaterialList,L=new i.MeshShapeSettings(R,P);d(L.Create().Get(),0,0,0),i.destroy(R),i.destroy(P)}}for(let[S,E,C,_,b,R,P]of n)d(new i.BoxShape(h(_/2,b/2,R/2)),S,E,C,0,P)}
install(e,n)
function select(city){
 const next=+city
 if(active===next)return
 for(const body of sets[active])u.RemoveBody(body.GetID())
 active=next
 if(!sets[active].length)install(district.asset,district.blocks)
 else for(const body of sets[active])u.AddBody(body.GetID(),i.EActivation_DontActivate)
}
let g=h(0,0,0),x=h(0,0,0),m=new i.RVec3,p=new i.Quat;function v(S,E){let C=S.userData.modelIndex??E,_=C===6,b=C===5,R=C===4,P=C===3||b||_,L=P||R?0:C,k=oe=>S.getObjectByName(oe),V=L===2,G=_?1780:b?2110:R?1530:P?1680:V?2240:L?3200:1390,j=b?.345:R?.459:P?.469:V?.69:L?.91:.395,q=new i.BoxShapeSettings(h(_?1.13:b?1.015:R?1.062:P?1.028:V?1.02:L?1.08:.875,b?.402:R?.394:P?.437:V?.87:L?.7:.365,_?2.29:b?2.795:R?2.362:P?2.449:L?2.48:1.94)),F=L?new i.RotatedTranslatedShapeSettings(h(0,V?.66:-.25,0),new i.Quat(0,0,0,1),q):q,X=new i.OffsetCenterOfMassShapeSettings(h(0,-j+(V?-.66:L?.25:0),0),F).Create().Get(),Y=d(X,L?8:0,2,-11,G),ae=new i.VehicleConstraintSettings,re=new i.WheeledVehicleControllerSettings;ae.mMaxPitchRollAngle=.43,ae.mWheels.clear();let se=S.children.filter(oe=>oe.name.startsWith("Wheel")),B=[];for(let[oe,le]of se.entries()){let Q=new i.WheelSettingsWV;Q.mPosition=h(le.position.x,V?-.045:L?-.12:0,le.position.z),Q.mSuspensionMinLength=L?.17:.105,Q.mSuspensionMaxLength=V?.61:L?.73:.54,Q.mSuspensionSpring.mFrequency=L?2.03:2.24,Q.mSuspensionSpring.mDamping=1.08,Q.mRadius=_?.455:b?.382:R?.449:P?.477:V?.565:L?.78:.46,Q.mWidth=b?.25:V?.44:L?.64:.36,Q.mMaxSteerAngle=oe<2?b?.54:L?.78:.735:0,Q.mMaxHandBrakeTorque=oe<2?0:9e3,Q.mMaxBrakeTorque=R?5080:P?4930:L?8900:3780,Q.mMaxBrakeTorque*=1.5,Q.mInertia=V?6:L?14:2,ae.mWheels.push_back(Q);let me=k("Shock").clone(),de=k("Link").clone(),_e=de.clone();S.add(me,de,_e),B.push([me,de,_e])}k("Shock").visible=k("Link").visible=!1,re.mEngine.mMaxTorque=_?1220:b?1190:R?1250:P?1150:V?1620:L?2670:795,re.mEngine.mMaxTorque*=1.22*1.85,re.mTransmission.mClutchStrength=R?27:P?24:L?50:15,re.mDifferentials.clear();for(let oe of[0,2]){let le=new i.VehicleDifferentialSettings;le.mLeftWheel=oe,le.mRightWheel=oe+1,le.mEngineTorqueRatio=.5,le.mDifferentialRatio=_?3.24:b?2.92:R?3.16:P?3.31:V?4.37:L?5.8:3.58,le.mDifferentialRatio*=.9/1.75,re.mDifferentials.push_back(le);let Q=new i.VehicleAntiRollBar;Q.mLeftWheel=oe,Q.mRightWheel=oe+1,Q.mStiffness=R?16600:P?17800:V?21300:L?28400:11300,ae.mAntiRollBars.push_back(Q)}ae.mController=re;let T=new i.VehicleConstraint(Y,ae);T.SetVehicleCollisionTester(new i.VehicleCollisionTesterCastSphere(1,L?.23:.15)),l.AddConstraint(T),l.AddStepListener(new i.VehicleConstraintStepListener(T));let z=i.castObject(T.GetController(),i.WheeledVehicleController),W=k("Steer"),N={slot:E,k:C,b:Y,group:S,drive:z,vc:T,wheels:se,mass:G,vel:Yn(),dir:Yn(),p:S.position,ground:0,boost:100,nitro:!1,angle:0,air:0},ce=[2,3].map(oe=>i.castObject(T.GetWheel(oe),i.WheelWV).GetSettings().mLateralFriction),he=[0,3,6,10,15,20,30,45,90].map(oe=>[oe,ce[0].GetValue(oe)]);for(let oe of[0,1,2,3]){let le=i.castObject(T.GetWheel(oe),i.WheelWV).GetSettings().mLateralFriction;le.Clear();for(let[Q,me]of he)le.AddPoint(Q,me*Fr[C].grip)}let Te=0;function U(oe){if(oe!==Te){Te=oe;for(let le of ce){le.Clear();for(let[Q,me]of he)le.AddPoint(Q,me*Fr[C].grip*(1-.78*Te/10))}}}N.park=()=>{N.reset(13*E,0,0,220),u.SetGravityFactor(Y.GetID(),0),z.SetDriverInput(0,0,1,0)},N.reset=(oe,le,Q=0,me=0)=>{N.dents=Gs,N.lastDent=[],u.SetGravityFactor(Y.GetID(),1),z.SetDriverInput(0,0,1,0),m.Set(oe,(V?1.32:L?1.74:1.14)+me,le),p.Set(0,Math.sin(Q/2),0,Math.cos(Q/2)),u.SetPositionAndRotation(Y.GetID(),m,p,i.EActivation_Activate),Y.SetLinearVelocity(g),Y.SetAngularVelocity(g);for(let de=0;de<4;de++)T.GetWheel(de).SetAngularVelocity(0);N.handbrake=!1,U(0),N.drift=N.dodgeTicks=N.dodgeRequest=N.angle=0,N.read()},N.sync=(oe,le,Q,me=!1)=>{m.Set(oe.x,oe.y,oe.z),p.Set(le.x,le.y,le.z,le.w),u.SetPositionAndRotation(Y.GetID(),m,p,i.EActivation_Activate),x.Set(Q.x,Q.y,Q.z),Y.SetLinearVelocity(x),me&&Y.SetAngularVelocity(g),N.read()},N.read=()=>{f(Y.GetPosition(),N.p);let oe=Y.GetRotation();S.quaternion.set(oe.GetX(),oe.GetY(),oe.GetZ(),oe.GetW()),f(Y.GetLinearVelocity(),N.vel),N.dir.set(0,0,1).applyQuaternion(S.quaternion),N.speed=N.vel.dot(N.dir),N.ground=0;for(let le=0;le<4;le++)N.ground+=+T.GetWheel(le).HasContact();N.wet=!cityOn&&Math.hypot(N.p.x-27,N.p.z-4)<18.4+Math.sin(N.p.x*.51)*1.6+Math.sin(N.p.z*.39)*1.4&&N.p.y<(L?1.65:1.1)},N.stabilize=()=>{if(N.p.y>140)return;let oe=Y.GetLinearVelocity(),le=Y.GetAngularVelocity(),Q=Math.hypot(oe.GetX(),oe.GetZ()),me=Math.min(.88+.305*Math.max(0,Q-3),Math.max(0,N.vel.y)+.64+Q*.042);oe.GetY()>me&&(x.Set(oe.GetX(),me,oe.GetZ()),Y.SetLinearVelocity(x));let de=Math.hypot(le.GetX(),le.GetZ()),_e=Math.min(N.ground<2?.957:.99,(.55+.043*Math.min(Q,18))/Math.max(de,.001)),Ke=He.clamp(le.GetY(),-1.98,1.98);(_e<1||Ke!==le.GetY())&&(x.Set(le.GetX()*_e,Ke,le.GetZ()*_e),Y.SetAngularVelocity(x))},N.display=()=>{for(let[oe,le]of se.entries()){let Q=T.GetWheel(oe),me=le.position,de=Math.sign(me.x);me.y=(V?-.045:L?-.12:0)-Q.GetSuspensionLength(),le.rotation.set(Q.GetRotationAngle(),Q.GetSteerAngle(),0,"YXZ"),B[oe].forEach((_e,Ke)=>{_e.position.set(de*(Ke?.31:L?.86:.615),Ke?-.18:L?.335:.32,me.z+(Ke===1?.22:Ke===2?-.22:0));let Qe=Yn(me.x-de*(V?.16:L?.28:.13),me.y,me.z).sub(_e.position);_e.scale.y=Qe.length()/(Ke?1:.64),_e.quaternion.setFromUnitVectors(vd,Qe.normalize())})}W.rotation.z=N.angle*2.3},N.rebound=oe=>{let le=N.p.clone().normalize(),Q=N.vel.clone(),me=Q.dot(le),de=.12-oe;m.Set(N.p.x-le.x*de,N.p.y-le.y*de,N.p.z-le.z*de),u.SetPosition(Y.GetID(),m,i.EActivation_Activate),me>0&&Q.addScaledVector(le,-me-Math.min(19,3+.32*me)),x.Set(Q.x,Q.y,Q.z),Y.SetLinearVelocity(x),N.read()},N.force=oe=>{x.Set(oe.x*G,oe.y*G,oe.z*G),Y.AddForce(x)};let we=Yn();return N.input=(oe,le,Q,me,stop=false)=>{if(stop){oe=0;me=false}if(R&&(N.recharge=Math.max(0,(N.recharge||0)-1/60),N.dodgeRequest&&!N.recharge&&N.ground>=3&&(we.set(-N.dir.z,0,N.dir.x).normalize().multiplyScalar(N.dodgeRequest),N.dodgeTicks=21,N.recharge=13),N.dodgeRequest=0,N.dodgeTicks)){let ie=N.vel.dot(we);if(N.ground<2||N.dodgeTicks<17&&ie<1.5)N.dodgeTicks=0;else{let ue=N.dodgeTicks>6?10:1.5*N.dodgeTicks;N.force(we.clone().multiplyScalar(He.clamp((ue-ie)*26,-50,96))),N.dodgeTicks--}}u.ActivateBody(Y.GetID());let de=stop||oe*N.speed<-.45;N.handbrake=Q,N.brakeLight=Q||de;let _e=Math.abs(N.speed),Ke=Math.abs(le),Qe=Q&&N.speed>0&&N.ground>=2?He.smoothstep(_e,6,14)*He.smoothstep(Ke,.08,.55):0;N.drift=He.damp(N.drift,Qe,Qe>N.drift?13:6,1/60);let O=Math.abs(N.vel.x*N.dir.z-N.vel.z*N.dir.x),A=He.smoothstep(O/Math.max(_e,7),.22,.57);if(U(Math.round(N.drift*10*(1-A))),!de&&!Q&&oe>0&&N.speed>0&&N.ground>=2){let ie=(R?3.9:P?3.65:V?2.55:L?2.85:3.2)*[2.45,2.65,5.25,3.25,5.15,2.75,3.48][C]*oe*(1-.88*Ke)*(1-He.smoothstep(_e,80,101));N.force(Yn(N.dir.x,0,N.dir.z).multiplyScalar(ie*N.ground*.25))}let $=1/(1+.013*_e+.00125*_e*_e);if(N.angle=He.damp(N.angle,le*$,17,1/60),N.ground>=2){let ie=Yn(N.dir.x,0,N.dir.z).normalize(),ue=Yn(ie.z,0,-ie.x),te=N.ground*.25,Ue=N.vel.dot(ue),be=He.smoothstep(Ke,.16,.98),Oe=N.angle/$,Fe=-(1+N.drift*(.34-.92*A))*Oe*Math.sign(N.speed)*Math.min(_e*(L?.225:.265),(L?1.85:2.12)/(1+.017*_e)),ye=Y.GetAngularVelocity().GetY(),Ee=He.clamp((Fe-ye)*8,-8,8);x.Set(0,G*(L?3.45:2.24)*Ee*te*(Q?.48+.46*N.drift:1),0),Y.AddTorque(x);let qe=N.dodgeTicks?0:Q?.16+.8*A:1-.8*N.drift,ze=He.clamp(-Ue*4.8+Fe*N.speed*.36,-19,19);N.force(ue.multiplyScalar(ze*te*qe)),!me&&!Q&&be>0&&_e>9&&(oe*=1-.78*be*He.smoothstep(_e,9,20),N.force(ie.multiplyScalar(-Math.sign(N.speed)*Math.min(10,(_e-9)*.63)*be*te)))}if(z.SetDriverInput(de?0:Q?oe*.68*Qe:oe,N.angle,de?1:0,Q?1-.78*Qe:0),N.nitro=me&&N.boost>1&&N.ground>=2&&N.speed<108.5,N.boost=He.clamp(N.boost+(N.nitro?-28:me?0:6)/60,0,100),N.nitro&&N.force(Yn(N.dir.x,0,N.dir.z).multiplyScalar(L?21:26)),N.ground>=2){let ie=Math.min(5.25,.008*N.speed*N.speed)*N.ground*.25;N.force(Yn(0,-ie,0));let ue=Yn(1,0,0).applyQuaternion(S.quaternion).y,te=f(Y.GetAngularVelocity()).dot(N.dir),Ue=-(L?1.8:1)*G*(Math.sign(ue)*Math.max(0,Math.abs(ue)-.09)*34+te*3.7);x.Set(N.dir.x*Ue,N.dir.y*Ue,N.dir.z*Ue),Y.AddTorque(x)}if(N.ground<2){let ue=vd.clone().applyQuaternion(S.quaternion).cross(vd).multiplyScalar(G*(L?19:12));x.Set(ue.x,0,ue.z),Y.AddTorque(x),N.force(Yn(0,-4.2,0))}N.wet&&N.force(N.vel.clone().multiplyScalar(-.57)),N.vel.length()>96.25&&N.force(N.vel.clone().multiplyScalar(-.17)),N.p.y<-8&&N.reset(0,-10)},s.add(S),N.reset(L?7:0,E?53+E*7:-12,L?Math.PI:0,1),N}let M=t.map(v),y=cg(i,l,M);function w(S=!1){y(S),c.Step(1/60,2);for(let E of M)E.stabilize(),E.read()}for(let S=0;S<90;S++)w();return{cars:M,step:w,select}}var ge=i=>document.getElementById(i),Dt=(...i)=>new D(...i),ex=He.clamp,ji=Math.PI,ia=matchMedia("(pointer:coarse)").matches,xt=new vu({antialias:!0,powerPreference:"high-performance",alpha:!1});document.body.prepend(xt.domElement);var bt=new Si,at=new kt(59,1,.055,550),Lt=new rt;bt.add(Lt);Lt.add(at);var sa=new rt;Lt.add(sa);var ra=Eg(sa),Js=c0(Lt,sa,ra),js=!1;xt.xr.enabled=!0;xt.xr.setReferenceSpaceType("local");xt.toneMapping=Pc;xt.toneMappingExposure=1.02;xt.shadowMap.enabled=!0;xt.shadowMap.type=bc;var X0=Math.max(0,optionsCC.quality-1);function Gu(i){typeof i=="number"&&(X0=i),!xt.xr.isPresenting&&(at.aspect=innerWidth/innerHeight,at.updateProjectionMatrix(),xt.setPixelRatio(Math.min(devicePixelRatio,ia?1.2:1.5)*[1,.85,.7][X0]),xt.setSize(innerWidth,innerHeight))}Gu();onresize=Gu;var gi=new Gi(16768942,3.42),qb=new _r(13032703,15111260,.52);gi.castShadow=!0;gi.shadow.mapSize.setScalar(ia?1024:2048);gi.shadow.normalBias=.028;gi.shadow.bias=-14e-5;var tx=new Gi(13426175,.38);tx.position.set(4,2,4);bt.add(gi,gi.target,qb,tx);function nx(i){Object.assign(gi.shadow.camera,{left:-i,right:i,bottom:-i,top:i,near:.5,far:145}),gi.shadow.camera.updateProjectionMatrix()}bt.fog=new pr(16764333,.00418);var Hu=m0(),Cd=Hu.clone();Cd.channel=1;Cd.needsUpdate=!0;var oa=new Pe(new Un(436,42,25),new qt({side:jt,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",uniforms:{clouds:{value:Hu}},fragmentShader:`varying vec3 ray; uniform sampler2D clouds;
void main(){vec3 v=normalize(ray);float h=max(v.y,0.);float d=distance(v,normalize(vec3(-44.,26.,19.)));
vec3 c=mix(vec3(1.48,.68,.29),vec3(.12,.43,.79),smoothstep(-.08,.36,h));c=mix(c,vec3(.012,.088,.30),smoothstep(.28,1.,h));c+=vec3(1.,.68,.23)*(.06/(.02+d*d)+7.*(1.-smoothstep(.047,.051,d)));vec2 uvSky=v.xz*.38/max(.075,h+.03);
float cloud=texture2D(clouds,uvSky*vec2(.34,.76)).b*.78+texture2D(clouds,uvSky*1.48).b*.22;
c=mix(c,vec3(1.65,1.09,.72)+.17/(.07+d*d),smoothstep(.54,.87,cloud)*smoothstep(.02,.23,h)*.72);
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));bt.add(oa);var Yb=bg(bt),ku=V0(xt,Gu),Zb=new Ou,Kb=0;async function Fn(i){let e=(await Zb.loadAsync(i+".glb"+(["nomad","titan","brasa","mare","vespa","laugh"].includes(i)?"?v=rusted1":i==="brasa"?"?v=0213":i==="vespa"?"?v=0212":i==="driver"?"?v=grip2":i==="interior"?"?v=034":i==="yard"?"?v=028":""))).scene;return ge("loading").textContent="Preparando a arena  "+ ++Kb+"/13",e}var[$b,Pi,Id,Pd,Ld,fl,ml,Es,jb,Qb,Jb,Wu,eS,ix,tS,nS,iS,sS]=await Promise.all([Xb(),Fn("yard"),Fn("nomad"),Fn("titan"),Fn("mare"),Fn("brasa"),Fn("vespa"),fetch("solid.json?v=028").then(i=>i.json()),Fn("event"),Fn("interior"),Fn("driver"),Fn("track"),Fn("depot"),new ms().loadAsync("lighting.webp?v=0212"),fetch("occlusion.bin?v=rusted1").then(i=>i.arrayBuffer()),Fn("deck"),Fn("verdict"),Fn("laugh")]);const districtScene=new rt,desertScene=new rt
let cityOn=0
const arenaNames=['Cânion','Distrito Zero','Usina 09']
const sharedMaps=['normal','orm'].map(type=>new ms().loadAsync('quadras-'+type+'.webp?v=2'))
async function loadDistrict(districtScene,industrial=false){
 const prefix=industrial?'usina':'distrito'
 const [asset,map,layout,color,normal,orm]=await Promise.all([
  fetch(prefix+'.bin?v=2').then(async r=>{
   const data=await r.arrayBuffer()
   const raw=new Uint8Array(data)[0]===31?await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():data
   return (await Zb.parseAsync(raw,'')).scene
  }),new ms().loadAsync(prefix+'.webp'),fetch(prefix+'.json').then(r=>r.json()),
  new ms().loadAsync(industrial?'usina-aco.webp':'quadras-cor.webp?v=2'),...sharedMaps])
 const blocks=industrial?layout.blocks:layout
 const roads=industrial?groundBlocks(blocks):blocks
 for(const texture of [color,normal,orm]){texture.flipY=false;texture.anisotropy=4}
 color.colorSpace=je
 map.flipY=false;map.colorSpace=je;map.anisotropy=8
 const asphalt=new Kt({map,roughness:.92})
 const ruins=new Kt({vertexColors:true,side:$t,map:color,normalMap:normal,roughnessMap:orm,metalnessMap:orm,aoMap:orm,metalness:1,roughness:1,envMapIntensity:.63})
 ruins.normalScale.setScalar(.74)
 ruins.aoMapIntensity=.68
 if(industrial){ruins.emissiveMap=color;ruins.emissive.setHex(0xffffff)}
 for(const material of [asphalt,ruins]){
  material.onBeforeCompile=shader=>{
   shader.uniforms.grit={value:Hu}
   shader.vertexShader='varying vec3 districtPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ndistrictPos=position;')
   shader.fragmentShader='uniform sampler2D grit;varying vec3 districtPos;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 uvCity=${material===asphalt?'districtPos.xz':'vec2(districtPos.x+districtPos.z,districtPos.y)'};
    vec3 dust=texture2D(grit,uvCity*.19).rgb;
    diffuseColor.rgb*=.68+.57*dust.r+.24*dust.g;
    ${material===asphalt?'diffuseColor.rgb*=.56+.89*texture2D(grit,uvCity*1.83).r;':'diffuseColor.rgb*=mix(.54,1.,smoothstep(0.,4.,districtPos.y));'}
   `)
   if(industrial&&material===ruins)shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    vec2 uvLamp=vEmissiveMapUv;
    totalEmissiveRadiance*=(uvLamp.x>.5 && uvLamp.x<.75 && uvLamp.y>.75 && uvLamp.y<.875)?2.3:.03;`)
  }
  material.customProgramCacheKey=()=>material===asphalt?'districtAsphalt':industrial?'plantAtlas':'districtAtlas2'
 }
 asset.traverse(mesh=>{
  if(!mesh.isMesh)return
  mesh.material=['Ground','Jumps'].includes(mesh.name)?asphalt:ruins
  mesh.geometry.computeVertexNormals()
  mesh.receiveShadow=true
  mesh.castShadow=false
 })
 districtScene.add(asset)
 districtScene.visible=false
 bt.add(districtScene)
 const faces=[]
 asset.traverse(m=>{if(m.isMesh&&m.material===ruins)faces.push(m)})
 return {asset,blocks,roads,faces,camera:cameraObstacles(blocks,layout),source:industrial?layout.smoke:blocks,plan:streets(roads),floor:Su(asset.getObjectByName('Ground')),test:Ws(blocks),jumps:asset.getObjectByName('Jumps')}
}
const plantScene=new rt
bt.add(desertScene)
const [city,plant]=await Promise.all([loadDistrict(districtScene),loadDistrict(plantScene,true)])
let district=city
const vapors=[null,...[city,plant].map((d,i)=>smoke(i?plantScene:districtScene,d.source,{Mesh:Pe,Plane:lt,Basic:Ge,CanvasTexture:mt,random:Lu},i?[0,1,3,5,6,7]:undefined))]
function switchDistrict(enabled){
 if(cityOn===enabled)return
 cityOn=enabled
 district=enabled===2?plant:city
 to.select(enabled)
 districtScene.visible=enabled===1
 plantScene.visible=enabled===2
 desertScene.visible=!enabled
 Ja.forEach((pad,i)=>pad.y=enabled?0:oldY[i])
 placeItems(no,Li,enabled,true)
 placeItems(Jt.boxes,Li,enabled)
 bt.fog.density=enabled?.0051:.00418
}
z0(bt,xt,oa,Pi);ix.flipY=!1;p0({nomad:Id,titan:Pd,mare:Ld,brasa:fl,vespa:ml},tS);var Vt=C0(Qb,Jb),ttRear=rearGesture(),ttGlass=cockpitMirrors({Mesh:Pe,Group:rt,Geometry:Mt,Attribute:gt,Material:Ge,Camera:kt,Target:Jn,Box:pn,Vector:D,Quaternion:dt,srgb:je},bt,xt,Vt.root,oa,Lt),rS=["Crate","Chip","Fence","Barrel"],_l=Object.fromEntries(rS.map(i=>[i,Pi.getObjectByName(i)]));for(let i of Object.values(_l))i.removeFromParent();function sx(i){let e=(i==="Ammo"?Wu:jb).getObjectByName(i).clone();return e.position.set(0,0,0),e}for(let i of["Fence","Barrel","Crate"])_l[i]=Wu.getObjectByName(i);wg(Pi.getObjectByName("Ground"));Ag(desertScene,nS)
const oldY=Ja.map(p=>p.y),desertFloor=Su(Pi.getObjectByName("Ground"))
Ja.forEach(p=>p.y=0);Ag(districtScene,nS);Ag(plantScene,nS);Ja.forEach((p,i)=>p.y=oldY[i])
var Li=(x,z)=>cityOn?district.floor(x,z):desertFloor(x,z),rx=y0(desertScene,Es,Li),q0=[...new Set(Object.values(Wu.getObjectByName("Ammo").material).filter(i=>i?.isTexture))],ox=P0(bt,sx,xt,ia,Es,Tg(Es,Li)),Y0=Ws(Es),Vr=new Ln,Xu=Pi.getObjectByName("Ground"),oS=Pi.getObjectByName("Pond");for(let i of[Pi,Id,Pd,Ld,fl,ml,...Object.values(_l)])i.traverse(e=>{if(!e.isMesh)return;let t=e.material;if(!t.userData.rusted&&["Cobalt","Inferno","Ochre","Laguna","Copper","Volta","Sulfur","Obsidian"].includes(t.name)){let n=new bn;Kt.prototype.copy.call(n,t),n.defines={STANDARD:"",PHYSICAL:""},n.clearcoat=.93,n.clearcoatRoughness=.15,n.envMap=bt.environment,n.envMapIntensity=t.name==="Obsidian"?1.21:1.04,t=e.material=n}e.castShadow=!["Dirt","Water","Agave"].includes(t.name)&&(!t.name.startsWith("Strata")||e.parent.name==="Outcrops"),e.receiveShadow=!t.name.startsWith("Strata")||e.parent.name==="Outcrops",t.name==="Obsidian"&&(t.side=In,t.clearcoatRoughness=.08),i===ml&&(e.castShadow=["Volta","Sulfur","Obsidian"].includes(t.name)),t.userData.rusted||g0(e,Cd),t.shadowSide=In,t.map&&(t.map.wrapS=t.map.wrapT=vn,t.map.anisotropy=4),["Pearl","Chrome"].includes(t.name)&&(t.envMapIntensity=1.35),t.name=="Dirt"&&(t.normalMap=Hu,t.normalScale.setScalar(.47),t.color.multiplyScalar(.62))});var aS=Xu.material;aS.onBeforeCompile=i=>{Bf(i),i.vertexShader=`varying vec2 yardPos;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
yardPos=position.xz;`),i.uniforms.baked={value:ix},i.uniforms.grainMap={value:Hu},i.fragmentShader=`uniform sampler2D baked,grainMap;varying vec2 yardPos;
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
 `)};desertScene.add(Pi);var to=W0($b,Pi,[Id,Pd,Ld,fl,ml,Rf(iS,fl),Rf(sS,fl,!0)],Es,bt),It=to.cars,lS=d0(oS,Xu,It),et="",zu=!1,Ji=Dt(),ui=Math.max(0,["nomad","titan","mare","brasa","vespa","verdict","laugh"].indexOf(new URLSearchParams(location.search).get("car"))),ne,un,ut=!1,Ht=!0,hi=!1,Ie=!1,Qt=0,Yr=0,er=0,Dd=0,Jr=["Nomad","Titan","Mar\xE9 Alta","Brasa","Vespa","Last Verdict","Last Laugh"],cS=Dt(),Gr=Dt(0,1,0),HE=new An;Xu.updateMatrixWorld();var no=[],qu=[];Sg(uS);function uS(i,e,t){let n=_l[i].clone();bt.add(n),n.position.set(e,Li(e,t)+(i=="Fence"?.94:.69),t),no.push({type:i,o:n,t:0})}for(let i=0;i<55;i++){let e=_l.Chip.clone();bt.add(e),e.visible=!1,qu.push({o:e,v:Dt(),life:0})}function hS(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.5,"#ffffff82"),t.addColorStop(1,"#ffffff00"),e.fillStyle=t,e.fillRect(0,0,64,64),new mt(i)}var la=hS(),aa=[],ci=()=>Math.random()-.5;for(let i of It){let e=new Pe(new lt(1,1),new Ge({map:la,color:2427909,transparent:!0,opacity:.93,depthWrite:!1}));e.rotation.x=-ji/2,e.scale.set(i.k?5.3:3.9,i.k?7.6:6,1),bt.add(e),i.shadow=e}for(let i=0;i<145;i++){let e=new Ti(new ei({map:la,transparent:!0,depthWrite:!1}));e.visible=!1,aa.push({o:e,v:Dt(),life:0})}var fS=v0(bt,It,la),ax=x0(bt,It,la,Li),Z0=ml.getObjectByName("Visor"),lx=U0(bt,aa,la),dS=0;function Hr(i,e,t,n,s,r=!1){let o=aa[dS++%aa.length],a=o.o;a.visible=!0,a.position.copy(i),o.v.copy(e),o.life=o.total=s,o.scale=n,a.scale.setScalar(n*.4),a.material.opacity=.8,a.material.color.set(t),a.material.blending=r?En:Qn,a.material.rotation=ci()*6}const gunFX=ordnance(bt,{Geometry:Mt,Attribute:gt,Mesh:Pe,Shader:qt,Vector:D,add:En,normal:Qn},Li)
var Ud=D0(bt),Nd=L0(bt,It),Zn=Ug(),Zr=!1,Kr=!1,cx=e0(Es,Li,Pi.getObjectByName("Jumps")),Jt=i0({scene:bt,cars:It,kit:sx,props:no,solid:Es,hit:dx,damage:Wd,sound:Qs,burst:Ml,particle:Hr,msg:Bn,floor:Li,player:()=>et==="home"||et==="room"||et==="rules"?null:ne,ground:Xu,yard:Pi}),Ct=Lg(Es,Jt.clear,pS),_d=Dg(bt),dl=0,ux="",Od=0;function pS(i){Bn(i),ux=i,Od=Qt+1.4}function Fd(){ut&&Ht&&!pe.winner&&ne.dead<=0&&Ct.request()}ge("follow").onclick=Fd;var hx=G0(bt,Wu,no,Jt.boxes,Li,la),fx=H0(bt,It);function Ml(i,e){gunFX.impact(i,e)}
function dx(i,e,t=!1){let n=e.o.position,s=e.type=="Barrel";if(e.o.visible=!1,e.t=14,Ml(n,s),Qs(s?1:.48),i===ne&&(ge("score").textContent=++er,Bn(s?"BARRIL EXPLOSIVO":e.type=="Fence"?"BARREIRA QUEBRADA":"CAIXA DESTRU\xCDDA")),s)for(let r of It)r.group.visible&&r.p.distanceTo(n)<5.1&&(r.force(Dt(0,14,0)),Wd(r,14,!1,"weapon",i));for(let r of qu.filter(o=>o.life<=0).slice(0,7))r.life=2.4,r.o.visible=!0,r.o.position.copy(n),r.o.scale.setScalar(.5+Math.random()*.6),r.v.copy(i.vel).multiplyScalar(t?0:.46).add(Dt(ci()*11,3+Math.random()*8,ci()*11))}function px(i){gunFX.update(i,Jt.rounds,Ie||X0>0);for(let e of qu)if(e.life>0){let t=e.o;e.v.y-=18*i,t.position.addScaledVector(e.v,i),t.rotation.x+=i*6,t.rotation.z+=e.v.x*i,t.position.y<.1&&e.v.y<0&&(e.v.y*=-.32,t.position.y=.1),(e.life-=i)<=0&&(t.visible=!1)}for(let e of aa)if(e.life>0){let t=e.life/e.total;e.o.material.opacity=t*(e.o.material.blending===En?.54:.83),e.o.scale.setScalar(e.scale*(1.38-t)),e.o.position.addScaledVector(e.v,i),(e.life-=i)<=0&&(e.o.visible=!1)}for(let e of It)if(e.group.visible){let t=e.group;if(e.shadow.position.copy(e.p),e.shadow.position.y=Li(e.p.x,e.p.z)+.025,e.shadow.rotation.z=Math.atan2(e.dir.x,e.dir.z),e.shadow.visible=e.group.visible&&e.ground>=2&&e.p.y-e.shadow.position.y<(e.k?1.88:1.24),!ut)continue;e.hp<e.maxHP*.3&&Hr(e.p.clone().addScaledVector(e.dir,1.48).add(Gr),Dt(ci(),2,ci()),3483687,1.4,.92);for(let n of[-1,1])if(e.dodgeTicks>0&&Hr(Dt(1.06*n,-.14,-.79).applyQuaternion(t.quaternion).add(e.p),e.vel.clone().multiplyScalar(.27),7596799,.27,.103,!0),(e.nitro||e.surge>0)&&Hr(Dt((e.k===4?.65:e.k===3?.539:e.k===1?.356:.33)*n,e.k===3?-.112:.02,e.k===6?-2.23:e.k===5?-2.7:e.k===4?-2.425:e.k===1?-2.766:e.k?-2.65:-2.18).applyQuaternion(t.quaternion).add(e.p),e.vel.clone().addScaledVector(e.dir,-10),e.k===4?8716287:Math.random()>.45?16749602:8974079,.83,.155,!0),e.ground&&e.vel.length()>3&&Math.random()<Math.min(1,i*42)){let s=e.wheels[n>0?2:3].getWorldPosition(Dt());s.y-=e.k===4?.31:e.k===3?.33:e.k?.57:.31,Hr(s,Dt(ci()*3,Math.random()*(e.wet?5:2),ci()*3),e.wet?13236735:13997402,e.wet?.78:1.42+Math.abs(e.angle)*.8,e.wet?.47:.92)}}lx(),!cityOn&&lS(Qt,ut),ut&&(Nd.draw(Qt),Ud.draw(i,It))}var At,Wr,mx,zn,Md,$r=2,ta,ea,ul=!1;try{let i=localStorage.getItem("cc-mix");["0","1","2","3"].includes(i)&&($r=Number(i))}catch{}function io(){let i=["OFF","1","2","3"][$r];for(let s of["music","track"])ge(s).textContent=(s==="track"?"M\xFAsica  ":"\u266B ")+i,ge(s).setAttribute("aria-label","Volume da m\xFAsica "+i);if(!ta)return;let e=ut&&!et,t=document.hidden?0:[0,.16,.31,.48][$r]*(e?1:.76);ta.gain.setTargetAtTime(t,At.currentTime,.09);let n=et==="home"||et==="room"||et==="rules"?"largada.mp3":e?"ferro-e-furia.mp3":"oficina.mp3";!t||n===ul||(ul=n,ea?.url!==n&&fetch(n).then(s=>{if(!s.ok)throw Error(s.status);return s.arrayBuffer()}).then(s=>At.decodeAudioData(s)).then(s=>{if(ul!==n)return;let r=At.createBufferSource(),o=At.createGain(),a=At.currentTime;r.buffer=s,r.loop=!0,o.gain.value=0,r.connect(o).connect(ta),ea&&(ea.g.gain.setTargetAtTime(0,a,.19),ea.o.stop(a+1.2)),ea={o:r,g:o,url:n},r.start(),o.gain.setTargetAtTime(1,a,.22)}).catch(s=>{ul===n&&(ul=!1),console.warn("Trilha indispon\xEDvel",s)}))}function Yu(){optionsCC.music=$r=($r+1)%4;try{localStorage.setItem("cc-mix",$r)}catch{}Zu(),io()}ge("music").onclick=ge("track").onclick=Yu;document.addEventListener("visibilitychange",io);function gx(){At?At.state==="suspended"&&At.resume():(Zu(),io())}window.addEventListener("pointerdown",gx);window.addEventListener("keydown",gx);let masterCC,effectsCC,engineCC
function mixCC(){
 if(!masterCC)return
 for(const [node,key] of [[masterCC,'master'],[engineCC,'engine'],[effectsCC,'effects']])
  node.gain.setTargetAtTime(optionsCC[key]/10,At.currentTime,.025)
}
function Zu(){if(At){At.resume();return}At=new AudioContext
 masterCC=At.createGain();engineCC=At.createGain();effectsCC=At.createGain()
 masterCC.connect(At.destination);engineCC.connect(masterCC);effectsCC.connect(masterCC)
 masterCC.gain.value=optionsCC.master/10
 engineCC.gain.value=optionsCC.engine/10
 effectsCC.gain.value=optionsCC.effects/10
 ta=At.createGain(),ta.gain.value=0,ta.connect(masterCC),Wr=At.createOscillator();let i=mx=At.createBiquadFilter();i.frequency.value=205,Wr.type="sawtooth",zn=At.createGain(),zn.gain.value=0,Wr.connect(i).connect(zn).connect(engineCC),Wr.start(),Md=At.createBuffer(1,At.sampleRate,At.sampleRate);let e=Md.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=ci()*2}function Qs(i){if(et||!At)return;let e=At.createBufferSource(),t=At.createGain(),n=At.createBiquadFilter();n.frequency.value=i>.7?540:1600,e.buffer=Md,e.connect(n).connect(t).connect(effectsCC),t.gain.setValueAtTime(i*.76,At.currentTime),t.gain.exponentialRampToValueAtTime(.001,At.currentTime+i*.75),e.start()}function Bn(i){Dd=[1.15,2.5,4][optionsCC.messages],ge("msg").textContent=i}var tr={},gl={},mS=["special","dleft","dright","fire","alt","gas","reverse","left","rightTurn","boost","brake"],ws=[],Qi=0,fi=0,Ri=!1,eo=!1,jr=0,Ci=null,Xr=!1,pe=u0(Li),bd=h0(bt),Sd=f0(Vt.root),Td=Qg(bt),Ku=Jg(bt),$i=[],xl=0,Ii=!1,K0=!1;for(let i of It)i.title=Jr[i.k];function xx(){let[i,e,t]=Br[ui];ge("payload").textContent=il[nl[xl]]+"  \u203A",ge("skill").textContent=i+"  /  "+e+" s",ge("hint").textContent=t,ge("mode").textContent=di?"MULTIPLAYER  /  ESCOLHA UM CARRO LIVRE":Ht?Ms[As.mode].toUpperCase()+"  /  CPU "+Lr[As.level].toUpperCase():"TREINO   /   ARENA LIVRE"}function $u(){xl=(xl+1)%nl.length,xx()}ge("payload").onclick=$u;ge("again").onclick=()=>{if(Ut.live)return Ut.again();kn(),na=Ie,nr(Ie)};ge("leave").onclick=()=>kn();var gS=s0(Vt.root),xS=Of();function Bd(){gS(ne,Ie,Zn);let i=pe,e=i.winner===ne||on(ne,i.winner);Ht&&(un=i.players.filter(p=>p!==ne&&!on(p,ne)).reduce((p,v)=>p.possession>=v.possession?p:v));let t=Math.floor(ne.possession)+"  \xD7  "+Math.floor(un.possession),n=i.holder===ne?"SUA COROA":i.holder?i.holder.title.toUpperCase():"LIVRE";Ie||xS(ne,un,Ht,Jr[ui],Br[ne.k][0],Math.ceil(ne.specialCD)),Ie||(ge("crown").hidden=!Ht);let s=i.mode===2,r=i.mode===1,o=r?Math.max(...i.players.filter(p=>p!==ne).map(p=>p.kills)):0,a=s?i.totals[0]:r?ne.kills:Math.floor(ne.possession),c=s?i.totals[1]:r?o:Math.floor(un.possession),l=Math.max(0,Math.ceil(i.minutes*60-i.clock)),u=i.sudden?"MORTE S\xDABITA":Math.floor(l/60)+":"+String(l%60).padStart(2,"0"),h=s?ne.team?"VERMELHO":"AZUL":"SOLO",f=ne.out?"ELIMINADO":ne.dead>0?"RETORNO "+Math.ceil(ne.dead)+" s":ne.guard>0?"PROTE\xC7\xC3O "+Math.ceil(ne.guard)+" s":i.leader===ne?"PROCURADO":ne.streak>=2?"S\xC9RIE \xD7"+ne.streak:"META "+i.limit;if(Ht&&!Ie){let p=ge("crown");p.querySelector(".team span").textContent=s?"AZUL":"VOC\xCA",p.querySelector(".foe span").textContent=s?"VERMELHO":"MELHOR RIVAL",p.querySelector(".medal strong").textContent=i.mode?u:"90 s",p.querySelector(".medal").firstElementChild.style.display=i.mode?"none":"",ge("points").textContent=String(a).padStart(2,"0"),ge("rivalTime").textContent=String(c).padStart(2,"0"),p.classList.toggle("theirs",s?ne.team===1:!i.mode&&!!i.holder&&i.holder!==ne),ge("owner").textContent=i.mode?h+"  \u2022  "+f:n+"   "+i.bearing(ne),p.classList.toggle("ours",s?ne.team===0:i.holder===ne),ge("progress").style.width=Math.max(0,a)/(i.mode?i.limit:sl)*100+"%",ge("enemyTime").style.width=Math.max(0,c)/(i.mode?i.limit:sl)*100+"%"}let d=Ct.target?(Ct.aligned?"NA MIRA":"SEGUINDO")+"  "+Math.round(Ct.distance)+" m":"";if(!Ie){let p=ge("follow");p.hidden=!Ht,p.classList.toggle("active",!!Ct.target),p.classList.toggle("aligned",!!Ct.target&&Ct.aligned),p.textContent=d||"\u25CE  SEGUIR"}let g=e?"VIT\xD3RIA":"DERROTA";i.winner&&(ge("outcome").textContent=g,ge("finalScore").textContent=t+" s",ge("result").hidden=Ie,ge("hud").hidden=!0);let x=Ut.live?yl<0?"LARGADA \u2022 "+Math.ceil(-yl/60):Qr.fresh(performance.now()/1e3)?"":"RECONECTANDO\u2026":"";x&&!Ie&&(ge("msg").textContent=x);let m=x||(Qt<Od?ux:d);if(i.mode){Sd(Ie&&!i.winner,(s?"AZUL ":"EU ")+a+" \xD7 "+c+(s?" VERM.":"")+"   \u2022   "+u,x||h+"   /   "+(d||f));return}Sd(Ie&&!i.winner&&!!(Ht||m),Ht?Math.floor(ne.possession)+" / 90   \u2022   "+n:"SEGUIR",m||(Ht?i.bearing(ne):""))}var yx=pg(bt,It),kd=Cg(It,bt);fg(It);var ju=Kg(xt,eS,Jr,i=>{ui=i,kn()}),es=qg(xt,ju,{change:bl,weapon:$u,mode:Qu,play:MS,home:Cs,calibrate:Xd}),vx=0,na=!1,As=Ko();try{Object.assign(As,Ko(JSON.parse(localStorage.ccRules)))}catch{}
const requestedArena=new URLSearchParams(location.search).get("arena")
if(requestedArena==="3"||requestedArena==="2"||requestedArena==="1")As.arena=Number(requestedArena)-1
function _x(i){di=i,et="rules",Rs.show(et,Ie)}var di=!1,qr=!1,Bu=0,wd=0,pl=!1,yl=-90,Qr=Mg(),Ut=_g(Jr,()=>({k:ui,gear:xl,opts:As}),yS,vS,i=>{Cs(),console.warn(i)});function Mx(){Ut.leave(),es.close(),kn(),et="room",nr(Ie),ge("hud").hidden=!0,Rs.show(et,Ie)}function yS(i){qr=!0,kn(),nr(Ie),qr=!1;for(let e of Ju)e.ready=!1;Qr.reset(),Bu=wd=0,pl=!1,yl=-90,na=Ie}function vS(i){let e=pe.players,t=Ut.info.i;if(!Qr.receive(i,t,ne,performance.now()/1e3))return;yl=i.frame,Yr=Math.max(0,i.frame/60),i.rules&&yg(pe,i.rules);let n=pe.holder;pe.holder=e[i.holder]||null,pe.spot.fromArray(i.spot),n!==pe.holder&&(Qs(.35),Bn(pe.holder===ne?"COROA CAPTURADA":"COROA EM DISPUTA")),e.forEach((r,o)=>{Ka(r,i.dents?.[o]??Gs);let a=i.state[o],c=a[17]>0;c&&!r.dead&&(r.park(),r===ne&&(Ct.reset(),Bn(pe.sudden?"ELIMINADO":pe.mode?"RETORNO EM 4 S":"RETORNO EM 2 S"))),r.dead&&!c&&(r.reset(a[0],a[2],0,a[1]-1.14),r.sync(Dt().fromArray(a),new dt().fromArray(a,3).normalize(),Dt().fromArray(a,7),!0)),r.group.visible=!c,[r.hp,r.shield,r.boost,r.ammo,r.kind,r.specialCD,r.dead,r.possession]=a.slice(11,19),r!==ne&&(r.angle=a[10],r.nitro=!!a[21],r.brakeLight=!!a[22]),[r.heat,r.hot,r.recharge,r.wallDistance,,r.charge,r.surge,r.rest,r.repair,r.coolRepair,r.dodgeTicks]=a.slice(24)}),er=i.state[t][23],ge("score").textContent=er;for(let[r,o,a,c,l]of i.events)r>wd&&(wd=r,Ml(Dt(o,a,c),l),l&&Qs(.7));let s=Jt.rounds.map(r=>r.o.visible);for(let r of Jt.rounds)r.o.visible=!1,r.life=0;for(let[r,o,a,c,l,u,h,f,d]of i.shots){let g=Jt.rounds[r];g.o.visible=!0,g.life=.25,g.o.position.set(o,a,c),g.v.set(l,u,h),g.o.scale.setScalar(f),g.type!=="Mine"&&g.o.quaternion.setFromUnitVectors(Dt(0,0,1),g.v.clone().normalize()),!s[r]&&(gunFX.launch(g),t===d&&Qs(.25))}no.forEach((r,o)=>r.o.visible=!i.props.includes(o)),Jt.boxes.forEach((r,o)=>{let a=i.boxes.includes(o);a&&r.o.visible&&Jt.debris.crack(r,e.reduce((c,l)=>l.p.distanceToSquared(r.o.position)<c.p.distanceToSquared(r.o.position)?l:c)),r.o.visible=!a,r.wait=+a}),i.win>=0&&(pe.winner=e[i.win],wx())}function _S(){let i=pe.players,e=performance.now()/1e3;if(yl<0||!Qr.fresh(e))return;let t=js||!ge("help").hidden||ne.dead>0;ne.enemy=Ct.target||el(ne,pe)||un;let n=t?0:fi,s=t?0:Ct.update(ne,Qi,fi,Ri,Yt),r=Zn.consume(),o=ne.dodgeRequest;if(ne.dead||(Ct.target&&hi&&!Vt.wheel.hands.some(a=>a.held)&&(Vt.wheel.angle=-s*1.36),ne.input(n,s,t||Ri,!t&&eo,!t&&Vt.wheel.manete.stop),cx(ne,Yt,n,Ri)),(++Bu%2===0||Ii||pl||o||r!==void 0)&&Ut.send({seq:Bu,gas:n,stop:!t&&Vt.wheel.manete.stop,turn:s,brake:t||Ri,boost:!t&&eo,fire:!t&&Zr,alt:!t&&(Kr||r!==void 0),target:i.indexOf(r||Ct.target),special:!t&&Ii,reset:pl,dodge:t?0:o})&&(Qr.record(Bu,ne),Ii=pl=!1),!!Qr.step(Yt,ne,i,e)){to.step();for(let a of Jt.rounds)a.life>0&&(a.life-=Yt,a.type!=="Mine"&&a.o.position.addScaledVector(a.v,Yt));Jt.debris.update(Yt);for(let a of Jt.boxes)a.o.visible&&(a.icon.position.y=1.42+.14*Math.sin(Qt*3.4+a.phase),a.icon.rotation.y=Qt*1.65);pe.holder&&pe.spot.copy(pe.holder.p)}}optionsCC.music=$r
optionsCC.radar=+ra.enabled
function applyCC(key){
 if(key==='music'){
  $r=optionsCC.music
  try{localStorage.setItem('cc-mix',$r)}catch{}
  io()
 }
 if(key==='radar'&&ra.enabled!==!!optionsCC.radar)ra.toggle()
 if(key==='contrast')document.body.classList.toggle('cc-contrast',!!optionsCC.contrast)
 if(['master','engine','effects'].includes(key))mixCC()
}
applyCC('contrast')
const panelCC=settingsPanel(userPrefs,applyCC)
var Rs=Rg(xt,sa,Lt,{level:()=>["OFF","1","2","3"][$r],music:Yu,car:()=>Jr[ui],offset:()=>Ji,net:Ut,opts:As,configure:_x,home:Cs,online:()=>di,xr:()=>ge("xr").click(),back:()=>{Ut.leave(),Ad(Ht)},garage:(i,e=!1)=>{di=e,Ad(i)},adjust:(i,e)=>{i?Ji[i]=ex(Math.round(Ji[i]*100+e),-14,i==="y"&&ui>=5?10:14)/100:Ji.set(0,0,0);try{localStorage.setItem("cc-seat-"+ui,JSON.stringify(Ji.toArray()))}catch{}},drive:()=>{if(di)return Mx();et="",Rs.show("",Ie),na=!0,Vt.wheel.reset(),Sl(),io(),li=0}});function MS(){et="seat",Ji.set(0,0,0);try{let i=JSON.parse(localStorage.getItem("cc-seat-"+ui));Array.isArray(i)&&i.length===3&&i.every(e=>Number.isFinite(e)&&Math.abs(e)<=.14)&&Ji.fromArray(i)}catch{}nr(!0),Rs.show(et,!0)}function Ad(i){try{localStorage.ccRules=JSON.stringify(As)}catch{}Ht=i,ge("go").textContent=di?"SALAS  \u203A":"PILOTAR  \u203A",ge("bot").textContent=di?"Multiplayer":Ht?Ms[As.mode]+" \u2022 "+Lr[As.level]:"Modo \u2022 Treino",kn(),Ie&&es.reset(pi,mi)}function Cs(){di=!1,Ut.leave(),es.close(),kn(),Ht=!0,et="home",nr(Ie),ge("hud").hidden=!0,Rs.show(et,Ie)}ge("home").onclick=Cs;function kn(){ttGlass.reset();ttRear(false,0,false);for(let i of It)Ka(i,Gs);yx(pe,ne,!1),Ut.live&&!qr&&Ut.leave(),ra.draw(ne,pe,Qt,!1),et="",Rs.show("",Ie),Sl(),Ci=null,Xr=!1,ws=[!0],er=Yr=0,Qi=fi=0,Ri=eo=Zr=Kr=!1,Ie||(Lt.position.set(0,0,0),Lt.quaternion.identity()),kd(ne,!1,!0),Zn.reset(),ge("toolList").hidden=!0,ge("moreHUD").setAttribute("aria-expanded","false"),Ct.reset(),dl=Od=0,_d(Ct,!1),ge("result").hidden=!0,Sd(!1),Ku.leave(at,oa),Js.reset(),Td(pe,ne,Lt,null),Ii=!1,li=0,xx(),Vt.wheel.reset(),Vt.root.visible=!1;for(let i of It)i.group.getObjectByName("Steer").visible=!0;ox.reset(),Nd.reset(),Jt.reset(),Ud.draw(2,[]),ut=!1,io(),ne=It[ui],un=It[ui===0?1:0];for(let i of It)i.group.visible=i.shadow.visible=!1,i.dead=0,i!==ne&&i.park();pe.reset(ne,un,Ht),ne.enemy=un,un.enemy=ne,ne.group.visible=!0,un.group.visible=!1,un.shadow.visible=!1,ne.reset(0,-12);for(let i=0;i<63;i++)to.step();ne.display(),ge("menu").hidden=!1,ge("hud").hidden=!0,ge("help").hidden=!0,ju.display(ne),at.fov=36,at.updateProjectionMatrix(),nx(8),zn&&(zn.gain.value=0)}function Qu(){let i=di;es.close(),Cs(),_x(i)}function bl(i=1){ui=(ui+i+Jr.length)%Jr.length,kn()}async function bx(){try{document.fullscreenElement||await document.documentElement.requestFullscreen(),await Of.orientation.lock("landscape")}catch{}}function nr(i=!1){if(di&&!qr&&!et&&!ut)return Mx();if(ut||Ie&&!i)return;switchDistrict((qr?Ut.info.opts:As).arena||0);menuShot=null;let e=It.filter(n=>n!==ne&&n!==un);e.length>4&&e.splice(Math.floor(Math.random()*e.length),1);let t=qr?Ut.info.field.map(n=>It[n.k]):Ht?[ne,un,...e]:[ne];for(let n of It)t.includes(n)||(n.park(),n.group.visible=n.shadow.visible=!1);qr&&(un=t.find((n,s)=>n!==ne&&(Ut.info.opts.mode!==2||s%2!==Ut.info.i%2))),pe.reset(ne,un,Ht,t,qr?Ut.info.opts:Ht&&(!et||et==="seat"&&!di)?As:{}),Ii=!1,t.forEach((n,s)=>{Ka(n,Gs),If(n,s,et==="home"||et==="room"||et==="rules"),n.enemy=s?ne:un});for(let n=0;n<45;n++)to.step();Jt.reset(pe.mode),Jt.equip(ne,nl[xl]),t.slice(1).forEach((n,s)=>Jt.equip(n,nl[s%3])),Jt.boxes[0].o.position.set(23,Li(23,-9)+.98,-9),Zu(),ge("evasion").hidden=ne.k!==4,Wr&&(Wr.type=ne.k===4?"sine":"sawtooth",mx.frequency.value=ne.k===4?680:205),ia&&!i&&bx(),ut=!0,io(),hi=i,Yr=0,er=0,Dd=0;for(let n of It)n.brakeLight=!1,n.boost=100,n.dead=0,Uf(n),n.recharge=n.surge=n.charge=n.rest=n.repair=n.coolRepair=0,n.wallDistance=240;for(let n of no)n.o.visible=!0,n.t=0;for(let n of[...aa,...qu])n.life=0,n.o.visible=!1;for(let n of t)n.display();ge("menu").hidden=ge("help").hidden=!0,ge("hud").hidden=i,ge("score").textContent="0",ge("touch").hidden=!ia||!!vl(),Bd(),nx(22),at.fov=65,at.updateProjectionMatrix(),Bn(pe.mode?Ms[pe.mode].toUpperCase():Ht?"CAPTURE A COROA  \u2022  90 s":ne.k===4?"DESVIO \u2022 Z / X OU DIRECIONAL":"CAIXAS AZUIS \u2022 ARMAS"),jr=0}function Vu(){if(!pe.sudden){Vt.wheel.manete.reset(true);if(Ut.live){pl=!0;return}ne.dead>0||pe.winner||(Ct.reset(),pe.drop(ne),Pf(ne,pe.players,!0),Bn("NA PISTA"))}}function zd(){dl=0,Ie||(hi=!hi)}ge("prev").onclick=()=>bl(-1);ge("next").onclick=()=>bl();ge("bot").onclick=Qu;ge("go").onclick=()=>nr();ge("fs").onclick=bx;ge("guide").onclick=ge("helpGame").onclick=Gd;var Vd=a0(ge("help"),Hd);function Gd(){Ie||pe.winner||!ge("load").hidden||(ge("toolList").hidden=!0,ge("moreHUD").setAttribute("aria-expanded","false"),Ci=null,Ii=!1,Sl(),ge("menu").inert=ge("hud").inert=!0,ge("switchHint").textContent=vl()?"LB / RB  \u2022  B volta":"\u2190  \u2192   /   ESC",Vd.open(vl()?1:0),zn&&(zn.gain.value=0))}function Hd(){ge("help").hidden=!0,Sl(),ge("menu").inert=ge("hud").inert=!1,document.activeElement?.blur()}ge("back").onclick=kn;ge("view").onclick=zd;ge("recover").onclick=Vu;for(let i of mS){let e=ge(i);e.onpointerdown=t=>{e.setPointerCapture(t.pointerId),gl[i]=1,e.classList.add("on")},e.onlostpointercapture=()=>{gl[i]=0,e.classList.remove("on")}}onkeydown=i=>{if(et){!Ie&&!i.repeat&&(i.preventDefault(),Rs.keyboard(i.code));return}if(!(Ie&&!ut)){if(!ge("help").hidden){if(i.code==="Tab")return;["ArrowLeft","ArrowRight","Escape","KeyH"].includes(i.code)&&(i.preventDefault(),i.repeat||(i.code.startsWith("Arrow")?Vd.move(i.code==="ArrowRight"?1:-1):Hd()));return}if(i.code==="KeyH"&&!i.repeat){Gd();return}if(tr[i.code]=!0,!i.repeat){if(i.code==="KeyG"&&ut&&!Ie){ge("record").click();return}if(i.code==="KeyM"){Yu();return}if(pe.winner&&i.code==="Enter"){i.preventDefault(),ge("again").click();return}if(!ut){if(i.code==="Escape"){Cs();return}i.code==="KeyE"&&$u(),i.code==="KeyT"&&Qu(),["ArrowLeft","ArrowRight","KeyA","KeyD"].includes(i.code)&&bl(["KeyA","ArrowLeft"].includes(i.code)?-1:1),i.code=="Enter"&&(i.preventDefault(),nr());return}i.code==="KeyT"&&Fd(),i.code=="Escape"&&!Ie&&kn(),i.code=="KeyR"&&Vu(),i.code=="KeyC"&&zd()}}};onkeyup=i=>tr[i.code]=!1;oncontextmenu=i=>i.preventDefault();addEventListener("pointerdown",i=>{ge("help").hidden&&ut&&i.pointerType==="mouse"&&!i.target.closest("button,a")&&(tr["Mouse"+i.button]=!0)});addEventListener("pointerup",i=>tr["Mouse"+i.button]=!1);onblur=()=>{Ct.reset(),Sl()};function Sl(){Zn.reset();for(let i in tr)tr[i]=!1;for(let i in gl)gl[i]=0,ge(i)?.classList.remove("on")}onpointerdown=i=>{!et&&ge("help").hidden&&!i.target.closest("button")&&(Ci=i.clientX)};onpointermove=i=>{Ci!==null&&(ut?jr+=(i.clientX-Ci)*.009:ju.rotate((i.clientX-Ci)*.009),Ci=i.clientX)};onpointerup=onpointercancel=()=>Ci=null;function vl(){return readCCPad(navigator.getGamepads?.())}var Ed=!1;function Sx(i){let e=[null,null];if(!Ie||!i||Tl)return e;let t=xt.xr.getReferenceSpace(),n=new dt().setFromAxisAngle(Gr,-mi);for(let s of xt.xr.getSession().inputSources){if(s.hand&&e[s.handedness==="left"?0:1]||!s.gripSpace||!s.gamepad||s.handedness==="none")continue;let r=i.getPose(s.gripSpace,t);if(!r)continue;let o=s.gamepad,a=s.targetRaySpace&&i.getPose(s.targetRaySpace,t);e[s.handedness==="left"?0:1]={pos:Dt().copy(r.transform.position).sub(pi).applyQuaternion(n).add(Ji).add(seatBase),q:Gg(new dt,r.transform.orientation,a?.transform.orientation).premultiply(n),touch:o.buttons[3]?.touched||o.buttons[4]?.touched||o.buttons[5]?.touched||o.buttons[6]?.touched,grip:o.buttons[1]?.value||0,trigger:o.buttons[0]?.value||0,pulse:()=>optionsCC.haptic&&o.hapticActuators?.[0]?.pulse?.(.32,44)?.catch(()=>{})}}return e}const comfortCC=comfortState(),overlayCC=comfortOverlay(bt,Pe,lt,qt)
let comfortFrame=null
function ttPollRear(now,dtFrame){
 const right=Ie&&Array.from(xt.xr.getSession()?.inputSources||[]).find(src=>src.handedness==="right"&&src.gamepad)?.gamepad
 const active=ut&&!et&&!js&&!pe.winner&&ne.dead<=0&&!Tl&&ge("help").hidden&&(!Ie||xt.xr.getSession()?.visibilityState==="visible")
 const gesture=ttRear(!!right?.buttons?.[3]?.pressed,now,active,!!right)
 if(gesture===1&&Ht)ra.toggle()
 const requested=active&&(gesture===2||!!vl()?.buttons[11]?.pressed||!!tr.KeyQ)
 if(active&&Ie&&hi&&(optionsCC.vignette||optionsCC.roll||optionsCC.rear)){
  comfortFrame=comfortCC.step(ne,optionsCC,requested,dtFrame)
  Xr=comfortFrame.rear
 }else{
  comfortCC.reset();comfortFrame=null;Xr=requested
 }
}
function bS(i,e){
 const lever=Vt.wheel.manete
 const driving=()=>Ie&&ut&&hi&&!et&&!js&&!Tl&&!pe.winner&&ne.dead<=0&&ge("help").hidden&&xt.xr.getSession()?.visibilityState==="visible"
 if(!driving()&&lever.active){lever.reset(true);fi=0}
 let t=vl(),[padDX,padDY]=cross(t),n=p=>p===12?+(padDY<0):p===13?+(padDY>0):p===14?+(padDX<0):p===15?+(padDX>0):t?.buttons[p]?.value||0,s=p=>Math.abs(p||0)<.12?0:p,r,o;if(Ie)for(let p of xt.xr.getSession().inputSources)p.handedness=="left"?r=p.gamepad:p.handedness=="right"&&(o=p.gamepad);let a=ut?(steerAxis(t?.axes[0],optionsCC)||steerAxis(r?.axes[2],optionsCC)):s(t?.axes[0])||s(r?.axes[2]),c=[n(0)||o?.buttons[4]?.pressed,n(2)||r?.buttons[4]?.pressed,n(3)||r?.buttons[5]?.pressed,n(9),n(10),n(14)||n(15)||Math.abs(a)>.66,n(12),n(3),n(2)||o?.axes[3]>.75,n(13)||o?.axes[3]<-.72,n(8),n(4)||n(14),n(5)||n(15),n(1),o?.buttons[3]?.pressed],l=p=>c[p]&&!ws[p];if(Ie&&pe.winner){js=!1,ws=c;let p=Js.resultInput(e,xt.xr.getReferenceSpace(),r,o,$i,t);p===0&&ge("again").click(),p===1&&(kn(),es.reset(pi,mi));return}if(js=Ie&&Js.step(e,xt.xr.getReferenceSpace(),r,o,l(10),{recover:Vu,garage:()=>{kn(),es.reset(pi,mi)},exit:()=>xt.xr.getSession()?.end().catch(()=>{}),winner:!!pe.winner}),js){lever.reset(true);fi=0;Zn.reset(),Zr=Kr=!1,ws=c,Ii=!1,zn&&(zn.gain.value=0);return}if(pe.winner){l(0)?ge("again").click():(l(3)||l(13))&&!Ie&&kn(),ws=c;return}if(!ge("help").hidden){l(10)||l(13)||l(0)?Hd():(l(11)||l(12))&&Vd.move(l(11)?-1:1),ws=c;return}if(!Ie&&l(10)){Gd(),ws=c;return}
 if(!Ie&&!ut){
  const hint=document.querySelector("#dockHead span")
  const label=t?"← → Carro   Y Arma   X Modo   A OK   B Voltar":"ARRASTE PARA GIRAR"
  if(hint&&hint.textContent!==label)hint.textContent=label
 }if(l(6)&&Yu(),ut)ge("touch").hidden=!!t||!ia||Ie,l(3)&&!Ie&&kn(),(l(4)||l(7)&&Ie)&&Vu(),l(2)&&!Ie&&zd();else if(vx=s(t?.axes[2]),l(3)||l(13)){Cs();return}else l(5)?bl(n(14)||a<-.66?-1:1):l(1)?Qu():l(7)?$u():l(0)&&nr();if(Ie&&na&&(na=!!(n(0)||n(9)||o?.buttons[4]?.pressed||o?.buttons[5]?.pressed||o?.buttons[0]?.value>.1||r?.buttons[0]?.value>.1),na)){Qi=fi=0,Ri=eo=Zr=Kr=!1,ws=c;return}l(9)&&Fd();let u=l(8);ws=c;let h=(...p)=>+p.some(v=>tr[v]||gl[v]);Qi=a||h("KeyD","ArrowRight","rightTurn")-h("KeyA","ArrowLeft","left"),Ed=!!t&&(!!steerAxis(t.axes[0],optionsCC)||n(7)>.04||n(6)>.04||!Ie||!r&&!o);let f=!!h("special","KeyV","Mouse1");if(ut&&ne.dead<=0&&(u||f&&!K0)&&(Ii=!0),K0=f,ut&&hi){let p=Qi;Qi=Vt.wheel.step(Sx(e),Qi,i,Ed),Ct.target&&Math.abs(p)>.24&&(Qi=p)}let d=o?.buttons[4]?.pressed,g=o?.buttons[5]?.pressed;fi=g?-1:Math.max(n(7),h("KeyW","ArrowUp","gas"),d?1:0)-Math.max(n(6),h("KeyS","ArrowDown","reverse"));
 if(!driving()||d||g||fi||Ed){if(lever.active)lever.reset(true)}
 else if(lever.active)fi=lever.value
 if(Ri=!!(Ie&&Vt.wheel.brake||n(1)||h("Space","brake")||r?.buttons[3]?.pressed),eo=!g&&(!lever.active||fi>0)&&!!(n(0)||r?.buttons[4]?.pressed||h("ShiftLeft","ShiftRight","boost")),Zr=!!(n(5)||((optionsCC.triggers?r:o)?.buttons[0]?.value||0)>.15||h("fire","KeyF","Mouse0")),Kr=!!(n(4)||h("alt","KeyE","Mouse2")),Ie&&ut&&ne.dead<=0){let p=(optionsCC.triggers?o:r)?.buttons[0]?.value||0;p>.1&&Ht&&(ne.enemy=el(ne,pe,ne.kind==="Missile"?.45:.925,Jt.clear,Zn.target)||ne.enemy),Zn.read(p,ne,Jt.clear)}else Zn.reset();let x=o?.axes[2]||0,m=+(n(15)>.5||x>.7||h("KeyX","dright"))-+(n(14)>.5||x<-.7||h("KeyZ","dleft"));ut&&ne.k===4&&ne.dead<=0&&m&&m!==$0&&(ne.dodgeRequest=m),$0=m,Ci===null&&(jr=He.damp(jr,-s(t?.axes[2])*2.8,8,i))}var $0=0,Yt=1/60;function Wd(i,e,t=!1,n="weapon",s=null){if(i.dead>0||!Dr(i,s))return;let r=i.hp+i.shield;i.repair=0,Yg(i,e,t?"wall":n),gg(pe,i,s,r),!(i.hp>0)&&((i===ne||i===Ct.target)&&Ct.reset(),pe.drop(i,t),Ml(i.p,!0),Qs(1),i===ne?Bn(t?"DOMO \u2022 REBOTE":pe.sudden?"ELIMINADO":pe.mode?"RETORNO EM 4 S":"DESTRU\xCDDO  /  RETORNO EM 2 S"):!t&&s===ne&&i!==ne&&(er+=5,ge("score").textContent=er,Bn(pe.mode?"ELIMINA\xC7\xC3O \u2022 "+ne.kills:"RIVAL DESTRU\xCDDO   +5")),i.dead=i.out?999:pe.mode?4:2,i.group.visible=!1,i.shadow.visible=!1,i.park(),Uf(i))}function Tx(){if(Ut.live)return _S();Yr+=Yt;for(let t of pe.players)t.dead>0&&!t.out&&(t.dead-=Yt,t.dead<=0&&Pf(t,pe.players));if(!et&&ne.dead<=0){Ht&&(ne.enemy=Ct.target||el(ne,pe)||un);let t=Ct.update(ne,Qi,fi,Ri,Yt);ne.input(fi,t,Ri,eo,Vt.wheel.manete.stop),Ct.target&&hi&&!Vt.wheel.hands.some(n=>n.held)&&(Vt.wheel.angle=-t*1.36)}for(let t of pe.players)(et||t!==ne)&&t.dead<=0&&(t.enemy=el(t,pe)||pe.players.find(n=>n!==t&&!on(t,n))||un,Ig(t,pe,Es,Yt));!et&&cx(ne,Yt,fi,Ri)&&Bn("V\xC1CUO \u2022 IMPULSO");for(let t of pe.players)t.before.copy(t.vel);if(to.step(!et),!et)for(let t of pe.players)Ka(t);for(let t of It)if(t.group.visible&&t.dead<=0){if(t.wallDistance=Ur(t),t.wallDistance<=0){t.rebound(t.wallDistance),t.wallDistance=0,t===ne&&Bn("DOMO \u2022 REBOTE");continue}t===ne&&t.wallDistance<20&&t.p.dot(t.vel)>0&&Bn("DOMO  \u2022  "+Math.ceil(t.wallDistance)+" M  /  RETORNE")}let i=Zn.consume();Jt.step(Yt,Yr,Zr,Kr||i!==void 0,Ii,Ct.target,i),Ii=!1,!et&&_0(ne,Yt)&&Bn("OFICINA \u2022 REPARO CONCLU\xCDDO"),Ht&&Pg(pe.players,Yr,Wd,Ml,Qs);for(let t of no){if(t.t>0){t.t-=Yt,t.t<=0&&(t.o.visible=!0);continue}for(let n of It)if(n.group.visible&&n.vel.length()>1.7&&t.o.position.distanceToSquared(n.p)<24){let s=t.o.position.clone().sub(n.p).applyQuaternion(n.group.quaternion.clone().invert());if(Math.abs(s.x)<(t.type=="Fence"?2.75:n.k?1.96:1.58)&&Math.abs(s.z)<(n.k?2.92:2.43)&&Math.abs(s.y)<(n.k?1.78:1.24)){dx(n,t);break}}}let e=pe.holder;if(pe.step(Yt),e!==pe.holder&&(Qs(.35),Bn(pe.holder===ne?"COROA CAPTURADA":"RIVAL COM A COROA")),et&&pe.winner){for(let t of pe.players)t.possession=0;pe.winner=null;return}pe.winner&&wx()}function wx(){{if(Ct.reset(),Zn.reset(),Bd(),zn&&(zn.gain.value=0),$i=pe.players.map(i=>({name:i.title,human:Ut.live&&i.ai.slot<Ut.info.roster.length,slot:i.ai.slot,me:i===ne,seconds:i.possession})).sort((i,e)=>e.seconds-i.seconds),$i.mode=pe.mode,$i.won=pe.winner===ne||on(ne,pe.winner),pe.mode){let i=[...pe.players].sort(Zo),e=new Map;for(let[t,n]of[["dealt","Demolidor"],["taken","Tanque"],["best","Predador"],["assists","Parceiro"]]){let s=i.reduce((r,o)=>r[t]>=o[t]?r:o);s[t]>0&&!e.has(s)&&e.set(s,n)}e.set(i.find(t=>t===pe.winner||on(t,pe.winner)),"MVP"),$i=Object.assign(i.map(t=>({me:t===ne,name:t.title,team:t.team,stats:[t.kills,t.deaths,t.assists,Math.round(t.dealt)],badge:e.get(t)||""})),{mode:pe.mode,won:$i.won})}ge("result").querySelector(".label").textContent=Ms[pe.mode].toUpperCase()+"   /   C\xC2NION DA FERRUGEM",ge("result").querySelector("p").textContent=pe.mode?"Pontos  /  Mortes  /  Assist\xEAncias  /  Dano":"Classifica\xE7\xE3o por tempo de posse",$i.waitHost=Ut.live&&!Ut.info.host,ge("again").textContent=$i.waitHost?"Aguardando anfitri\xE3o":"Revanche  \u203A",Ie?Js.finish($i):(ge("finalScore").style.cssText="font: bold 1.05em Bar;text-align:left;white-space:pre-line",ge("finalScore").textContent=$i.map((i,e)=>i.stats?(i.team>=0?i.team?"VM ":"AZ ":"")+(i.me?"VOC\xCA":i.name)+"   "+i.stats.join(" / ")+"  "+i.badge:e+1+"\xBA   "+(i.me?"VOC\xCA":i.human?"P"+(i.slot+1):"CPU "+i.slot)+"   "+i.name+"   "+i.seconds.toFixed(2)+" s").join(`
`)),Ku.enter(at,pe.players),Jt.reset(),Ii=Zr=Kr=eo=Ri=!1,Qi=fi=0}}function SS(){Bd(),!Ie&&(ge("dash").hidden=hi,ge("speed").textContent=Math.round(ne.vel.length()*3.6),ge("fill").style.width=ne.boost+"%")}var pi=Dt(),mi=0,Tl=!1;function Xd(i){pi.copy(i.position),mi=new _n().setFromQuaternion(new dt().copy(i.orientation),"YXZ").y,sa.position.copy(pi),sa.rotation.set(0,mi,0),Tl=!1}function TS(){et?zu=!0:ut?Tl=!0:es.reset()}await navigator.xr?.isSessionSupported("immersive-vr").catch(()=>!1)&&(ge("xr").hidden=!1);ge("xr").onclick=async()=>{try{Js.prepare(),Zu(),io();let i=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});await xt.xr.setSession(i),Ie=!0,xt.xr.getReferenceSpace().addEventListener("reset",TS),et?(zu=!0,Rs.show(et,!0)):es.reset()}catch(i){alert("N\xE3o foi poss\xEDvel abrir o VR. "+i.message)}};xt.xr.addEventListener("sessionend",()=>{Tl=!1,es.close(),Js.reset(),js=Ie=!1,Lt.position.set(0,0,0),Lt.quaternion.identity(),at.scale.setScalar(1),Gu(),Cs()});var j0=new dt,wS=new dt().setFromAxisAngle(Gr,ji),Q0=new dt;// Seat fitting and pause must also hide the exterior model's seat.
function ttRenderView(frame){
 if(comfortFrame&&Ie&&ut&&!et&&!js&&!pe.winner&&ne.dead<=0)
  return overlayCC(comfortFrame,()=>renderGameCC(frame))
 renderGameCC(frame)
}
function renderGameCC(frame){
 if(cityOn)vapors[cityOn](Qt,Ie?Lt.position:at.position,!!optionsCC.smoke)
 if(!Vt.root.visible||!hi||pe.winner||ne.dead>0){xt.render(bt,at);return}
 if(et==="seat"||js||!Xr){cabinView(ne.group,Vt.root,()=>xt.render(bt,at));return}
 const visible=ne.group.visible
 const saved=Lt.position.clone(),yaw=Lt.rotation.y
 try{
   if(Ie)reverseSeat(Lt,frame?.getViewerPose(xt.xr.getReferenceSpace())?.transform.position||pi)
   ne.group.visible=false
   xt.render(bt,at)
 }finally{
   ne.group.visible=visible
   if(Ie){Lt.position.copy(saved);Lt.rotation.y=yaw}
 }
}
function Ax(i,e){let{p:t,k:n,dir:s,group:r}=ne,o=Math.atan2(s.x,s.z);if(pe.winner){Vt.root.visible=!1,r.getObjectByName("Steer").visible=!0,Ku.draw(at,Lt,pi,mi,Ie,oa,pe.players);return}if(Vt.root.visible=ut&&hi&&ne.dead<=0,ne.group.getObjectByName("Steer").visible=!Vt.root.visible,Vt.root.visible&&(j0.copy(r.quaternion).multiply(wS).invert().multiply(Q0.setFromAxisAngle(Gr,o+ji)),driverFrame.update(seatBase,Ji,Ie&&e?.getViewerPose(xt.xr.getReferenceSpace())?.transform.position,pi,mi,Gr,Ie?j0:null),Vt.update(ne,i,Qt,Ie,Ed,Jt.label(ne),j0)),ut&&ne.dead>0){if(ne.out){let a=pe.players.find(c=>c.group.visible&&on(c,ne))||pe.players.find(c=>c.group.visible);a&&(Ie?(Lt.rotation.set(0,ji-mi,0),Lt.position.copy(a.p).add(Dt(0,8,-14)).sub(pi.clone().applyQuaternion(Lt.quaternion))):(at.position.copy(a.p).add(Dt(0,10,-16)),at.lookAt(a.p)))}return}if(hi){let a=Vt.root.position.clone().applyQuaternion(r.quaternion).add(t);Ie?(Lt.rotation.set(0,o+ji-mi,0),Lt.position.copy(a).add(Ji.clone().add(seatBase).applyQuaternion(Q0.setFromAxisAngle(Gr,o+ji))).sub(pi.clone().applyQuaternion(Lt.quaternion))):(at.position.copy(a).add(Dt(0,seatBase.y,-seatBase.z).applyQuaternion(r.quaternion)),at.quaternion.copy(r.quaternion).multiply(new dt().setFromAxisAngle(Gr,ji+jr+(Xr?ji:0))),at.rotateX(Xr?-.095:-.268))}else{dl=He.damp(dl,Ct.target&&!Xr&&Ci===null&&Math.abs(jr)<.1?-ex(Ct.angle*.65,-.61,.61):0,7,i);let a=o+jr+(Xr?0:dl)+(Xr?ji:0),c=n?7.75:6.5;at.position.set(t.x-Math.sin(a)*c,t.y+(n===2?3.64:n?2.9:2.53),t.z-Math.cos(a)*c),Vr.origin.copy(t).addScaledVector(Gr,n?1.38:1.26),Vr.direction.subVectors(at.position,Vr.origin).normalize();let l=Vr.origin.distanceTo(at.position);if(Y0(Vr,l)){let u=0,h=l;for(let f=0;f<6;f++){let d=(u+h)/2;Y0(Vr,d)?h=d:u=d}Vr.at(Math.max(.1,u-.28),at.position),at.position.y+=1.45*(1-u/l)}at.position.y=Math.max(at.position.y,Li(at.position.x,at.position.z)+.84),at.lookAt(cS.copy(t).add(Dt(Math.sin(a)*2,.02,Math.cos(a)*2)))}ut&&!Ie&&(at.fov=He.damp(at.fov,hi?79:ne.nitro?75:63,5,i),at.updateProjectionMatrix()),gi.target.position.copy(t),gi.position.copy(t).add(Dt(-44,26,19)),oa.position.copy(t)}var Ju=It.map(i=>({c:i,p:Dt(),q:new dt,next:Dt(),rot:new dt,ready:!1}));function AS(){for(let i of Ju)i.ready=i.c.group.visible,i.p.copy(i.c.p),i.q.copy(i.c.group.quaternion)}function ES(i){for(let e of Ju){let t=e.c;!t.group.visible||!e.ready||t.p.distanceToSquared(e.p)>25||(e.next.copy(t.p),e.rot.copy(t.group.quaternion),e.active=!0,t.p.lerp(e.p,1-i),t.group.quaternion.slerp(e.q,1-i),t.dir.set(0,0,1).applyQuaternion(t.group.quaternion))}}function RS(){for(let i of Ju)i.active&&(i.active=!1,i.c.p.copy(i.next),i.c.group.quaternion.copy(i.rot),i.c.dir.set(0,0,1).applyQuaternion(i.rot))}var J0=0,li=0,Rd=0,menuShot;function CS(i,e,t){if(Ie&&zu){let s=e.getViewerPose(xt.xr.getReferenceSpace());if(!s)return;Xd(s.transform),zu=!1}if(Rs.step(e,vl()),!et)return;if(Qt+=i,et==="home"||et==="room"||et==="rules"){for(li+=i;li>=Yt;)li-=Yt,Tx();for(let r of It)r.group.visible&&r.display();Vt.root.visible=!1,px(i);let s=pe.holder?.p||pe.spot;if(Ie)Lt.rotation.set(0,ji-mi,0),Lt.position.set(0,13,-23).sub(pi.clone().applyQuaternion(Lt.quaternion));else{
 menuShot??=menuDirector(D,cityOn?district.camera:Es,Li)
 menuShot(at,s,pe.holder?.vel,i,Qt)
}gi.target.position.copy(s),gi.position.copy(s).add(Dt(-44,26,19)),oa.position.copy(Ie?Lt.position:at.position),bd(pe,Qt,!0,!1)}else bd(pe,Qt,!0,!1),lx(),Nd.draw(Qt),Vt.wheel.step(Sx(e),0,i,!1),Ax(i,e);let n=ku.begin(t,Ie,!0);kd(ne,!1),fx(),ax(),rx(ne.p,Ie||n>0),hx(ne.p,Ie||n>0),ttRenderView(e),ku.end()}Cs();Ut.invited&&(di=!0,Ad(!0));ge("load").hidden=!0;window.lab={net:Ut,mapVR:ra,touchAim:Zn,manualXR:Js,follow:Ct,contest:pe,cab:Vt,cam:at,arsenal:Jt,props:no,cars:It,sim:to,renderer:xt,get player(){return ne},get state(){return{front:et,track:ea?.url,offset:Ji.toArray(),playing:ut&&!et,score:er,cockpit:hi,bot:Ht,elapsed:Yr,frames:Rd}}};xt.setAnimationLoop((i,e)=>{let t=Math.max(0,Math.min(.09,(i-J0)*.001));if(J0=i,Rd++,(!ut||et)&&q0.length&&xt.initTexture(q0.pop()),et){CS(t,e,i);return}if(Ie&&!ut){es.draw(e,t);return}if(Ie&&Tl&&e){let r=e.getViewerPose(xt.xr.getReferenceSpace());if(r){let o=pi.clone().applyQuaternion(Lt.quaternion).add(Lt.position),a=mi;Xd(r.transform),Lt.rotation.y+=a-mi,Lt.position.copy(o).sub(pi.clone().applyQuaternion(Lt.quaternion)),Vt.wheel.reset()}}if(bS(t,e),ttPollRear(i,t),!ge("help").hidden&&!Ut.live||Ie&&!ut)return;if(js&&Js.visible&&!Ut.live){ra.draw(ne,pe,Qt,!1);for(let r of Vt.wheel.hands)r.arm.visible=r.glove.visible=!1;ttRenderView(e);return}if(Qt+=t,!ut&&!Ie){ju.draw(t,at.aspect,Ci,vx);return}if(ut&&!pe.winner&&(!js||Ut.live)){for(li+=t;li>=Yt&&!pe.winner;)li-=Yt,Ut.live&&AS(),Tx();Ut.live&&Qr.fresh(i/1e3)&&ES(li/Yt);for(let r of It)r.group.visible&&r.display();(Dd-=t)<=0&&(ge("msg").textContent=""),Rd%3==0&&SS(),At&&(Wr.frequency.setTargetAtTime(ne.k===4?78+Math.abs(ne.speed)*8+Math.abs(fi)*26:34+Math.abs(ne.speed)*1.8+Math.abs(fi)*13+Math.abs(ne.speed*3)%24,At.currentTime,.077),zn.gain.setTargetAtTime(.038+Math.abs(fi)*.048,At.currentTime,.07))}if(ut&&pe.winner){for(li+=t;li>=Yt;)li-=Yt,Ku.step(pe.players,Yt),to.step();for(let r of pe.players)r.display();pe.spot.copy(pe.winner.p),zn&&(zn.gain.value=0)}yx(pe,ne,ut),px(t),Ax(t,e);let n=Ie&&ut&&!Xr&&!pe.winner&&Ht&&ne.dead<=0&&e?.getViewerPose(xt.xr.getReferenceSpace())?.transform;bd(pe,Qt,ut,!pe.winner&&hi&&pe.holder===ne);let s=ku.begin(i,Ie,ut);if(kd(ne,!!pe.winner),Yb(Qt,ne),rx(ne.p,Ie||s>0),fx(),fS(Qt),ax(),hx(ne.p,Ie||s>0),ut&&!pe.winner){let r=Vt.root.visible;Vt.root.visible=!1,Td(pe,ne,Lt,null),ox.update(Qt,ne,Ie,at,s),Vt.root.visible=r;if(r&&!Xr)ttGlass.refresh(ne,Qt,Ie,optionsCC.mirrors?optionsCC.mirrors-1:s)}Z0.visible=!(ne.k===4&&Vt.root.visible),ra.draw(ne,pe,Qt,Ie&&ut&&!js&&!Xr),Td(pe,ne,Lt,n),_d(Zn.target?Zn:Ct,ut&&!Xr),ttRenderView(e),_d(Ct,!1),Z0.visible=!0,RS(),ku.end()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
