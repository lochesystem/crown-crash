import {gunzipSync} from 'node:zlib'
import {streets,cityCircuit,placeItems,groundBlocks} from './district.js'
// rules.js
var profiles = [
  { reaction: 0.65, lead: 0.44, range: 35, delay: 0.72, alt: 5, cruise: 32, steer: 1.45, gas: 0.67, boost: 23 },
  { reaction: 0.24, lead: 1, range: 48, delay: 0.49, alt: 3.5, cruise: 42, steer: 1.7, gas: 0.83, boost: 35 },
  { reaction: 0.09, lead: 1, range: 67, delay: 0.24, alt: 1.8, cruise: 55, steer: 2, gas: 1, boost: 46 }
];
function settings(o = {}) {
  const mode = [1, 2].includes(o.mode) ? o.mode : 0;
  return { mode, level: [0, 2].includes(o.level) ? o.level : 1, limit: [5, 10, 15, 25, 35].includes(o.limit) ? o.limit : mode === 2 ? 25 : 10, minutes: [3, 5, 7, 10].includes(o.minutes) ? o.minutes : mode === 2 ? 7 : 5, ff: mode === 2 && o.ff === true };
}
var ally = (a, b) => a && b && a !== b && a.team >= 0 && a.team === b.team;
function resetGame(g, opts) {
  Object.assign(g, settings(opts), { clock: 0, sudden: false, leader: null, totals: [0, 0] });
  g.players.forEach((c, i) => Object.assign(c, { team: g.mode === 2 ? i % 2 : -1, level: g.level, ff: g.ff, mode: g.mode, kills: 0, deaths: 0, assists: 0, dealt: 0, taken: 0, streak: 0, best: 0, guard: 0, quiet: 0, hits: /* @__PURE__ */ new Map(), out: false, focusTime: 0, focusEnemy: null, notice: "" }));
}
function allow(c, src) {
  return !(c.guard > 0 || c.out || ally(c, src) && !c.ff);
}
function credit(g, c, src, before) {
  if (!g.mode) return;
  const loss = Math.max(0, before - c.hp - c.shield);
  c.quiet = 0;
  c.taken += loss;
  if (src && src !== c && !ally(c, src)) {
    src.dealt += loss;
    let list = c.hits.get(src) || [];
    list.push([g.clock, loss]);
    c.hits.set(src, list.filter(([t]) => t >= g.clock - 10));
  }
  if (c.hp > 0) return;
  c.deaths++;
  c.streak = 0;
  c.kind = null;
  c.ammo = 0;
  c.burstLeft = 0;
  const killer = src || c;
  if (killer === c || ally(c, killer)) killer.kills--;
  else {
    killer.kills++;
    killer.best = Math.max(killer.best, ++killer.streak);
    for (const [p, list] of c.hits) if (p !== killer && list.reduce((n, [t, d2]) => n + (t >= g.clock - 10 ? d2 : 0), 0) >= 100) p.assists++;
  }
  c.hits.clear();
  if (g.sudden) c.out = true;
}
var rank = (a, b) => b.kills - a.kills || a.deaths - b.deaths || b.dealt - a.dealt;
function advance(g, dt2) {
  g.clock += dt2;
  const p = g.players, sorted = [...p].sort(rank), first = sorted[0];
  g.leader = g.mode === 1 && first.kills > 0 && first.kills > sorted[1].kills ? first : null;
  const sums = g.totals = [0, 0];
  for (const c of p) {
    if (c.team >= 0) sums[c.team] += c.kills;
    if (c.dead > 0) continue;
    c.guard = Math.max(0, c.guard - dt2);
    c.quiet += dt2;
    if (!g.sudden && c.quiet >= 5) c.shield = Math.min(100, c.shield + dt2 * 10);
  }
  if (g.sudden) {
    const alive = p.filter((c) => !c.out);
    if (alive.length === 0) {
      g.winner = first;
      return;
    }
    if (g.mode === 2 ? alive.every((c) => c.team === alive[0].team) : alive.length === 1) g.winner = alive.sort(rank)[0];
    return;
  }
  if (g.clock < g.minutes * 60 && (g.mode === 2 ? Math.max(...sums) : first.kills) < g.limit) return;
  if (g.mode === 2 && sums[0] !== sums[1]) g.winner = sorted.find((c) => c.team === +(sums[1] > sums[0]));
  else if (g.mode === 1 && rank(first, sorted[1]) !== 0) g.winner = first;
  else {
    g.sudden = true;
    for (const c of p) {
      if (g.mode === 1 && rank(first, c) !== 0) {
        c.out = true;
        c.dead = 999;
        c.group.visible = false;
        c.park();
      } else if (c.dead > 0) c.dead = 1e-3;
    }
  }
}
function pack(g) {
  return [g.clock, g.sudden, g.players.indexOf(g.leader), g.totals, g.players.map((c) => [c.kills, c.deaths, c.assists, Math.round(c.dealt), Math.round(c.taken), c.best, c.streak, c.guard, c.out])];
}

// race.mjs
import { workerData, parentPort } from "node:worker_threads";
import fs from "node:fs";
import Jolt from "jolt-physics";
import * as T11 from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

// wheels.json
var wheels_default = [[[1.0199999809265137, -0.36000001430511475, 1.2699999809265137], [-1.0199999809265137, -0.36000001430511475, 1.2699999809265137], [1.0199999809265137, -0.36000001430511475, -1.2699999809265137], [-1.0199999809265137, -0.36000001430511475, -1.2699999809265137]], [[1.340000033378601, -0.6000000238418579, 1.559999942779541], [-1.340000033378601, -0.6000000238418579, 1.559999942779541], [1.340000033378601, -0.6000000238418579, -1.559999942779541], [-1.340000033378601, -0.6000000238418579, -1.559999942779541]], [[1.0149999856948853, -0.46000000834465027, 1.4900000095367432], [-1.0149999856948853, -0.46000000834465027, 1.4900000095367432], [1.0149999856948853, -0.46000000834465027, -1.4900000095367432], [-1.0149999856948853, -0.46000000834465027, -1.4900000095367432]], [[0.996999979019165, -0.36000001430511475, 1.475000023841858], [-0.996999979019165, -0.36000001430511475, 1.475000023841858], [0.996999979019165, -0.36000001430511475, -1.475000023841858], [-0.996999979019165, -0.36000001430511475, -1.475000023841858]], [[1.0049999952316284, -0.33799999952316284, 1.406999945640564], [-1.0049999952316284, -0.33799999952316284, 1.406999945640564], [1.0049999952316284, -0.33799999952316284, -1.406999945640564], [-1.0049999952316284, -0.33799999952316284, -1.406999945640564]], [[0.866, -0.378, 1.65], [-0.866, -0.378, 1.65], [0.831, -0.378, -1.604], [-0.831, -0.378, -1.604]], [[1.008, -0.378, 1.36], [-1.008, -0.378, 1.36], [1.008, -0.378, -1.36], [-1.008, -0.378, -1.36]]];

// dents.js
import { Vector3 } from "three";
var alphabet = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";
var clean = "00000000000000";
var length = [2.1, 2.65, 2.57, 2.5, 2.37, 2.84, 2.33];
function register(c, local2, n, speed, frame2) {
  if (speed < 4.5 || !Number.isFinite(speed) || c.dead > 0 || c.p.y > 180) return;
  const roof = n.y > 0.68;
  if (n.y < -0.52) return;
  const end = Math.abs(n.z) >= Math.abs(n.x);
  const side = roof ? 4 : end ? n.z > 0 ? 0 : 1 : n.x > 0 ? 2 : 3;
  const f = end ? local2.x : local2.z / length[c.k];
  const zone = roof ? 12 + Number(local2.x > 0) : side * 3 + (f < -0.31 ? 0 : f > 0.31 ? 2 : 1);
  if (frame2 - (c.lastDent[zone] ?? -100) < 18) return;
  c.lastDent[zone] = frame2;
  const level = Math.min(63, alphabet.indexOf(c.dents[zone]) + Math.round(Math.min(50, (speed - 3) * [1.95, 1.12, 1.46, 1.84, 2.05, 1.43, 1.65][c.k])));
  c.dents = c.dents.slice(0, zone) + alphabet[level] + c.dents.slice(zone + 1);
}
function contacts(J, sys, cars2) {
  const lookup = new Map(cars2.map((c) => [J.getPointer(c.b), c]));
  const handler = new J.ContactListenerJS();
  let frame2 = 0, active = false;
  handler.OnContactValidate = () => J.ValidateResult_AcceptAllContactsForThisBodyPair;
  handler.OnContactRemoved = handler.OnContactPersisted = () => {
  };
  handler.OnContactAdded = (a, b, ptr) => {
    if (!active) return;
    const first = lookup.get(a), second = lookup.get(b);
    if (!first && !second) return;
    const m = J.wrapPointer(ptr, J.ContactManifold), w = m.mWorldSpaceNormal;
    const normal = new Vector3(w.GetX(), w.GetY(), w.GetZ());
    const speed = (first?.vel.dot(normal) || 0) - (second?.vel.dot(normal) || 0);
    if (speed < 4.5) return;
    const points = m.mRelativeContactPointsOn1, count = points.size();
    if (!count) return;
    const p = new Vector3(), base = m.mBaseOffset;
    for (let i = 0; i < count; i++) {
      const q = points.at(i);
      p.x += q.GetX();
      p.y += q.GetY();
      p.z += q.GetZ();
    }
    p.multiplyScalar(1 / count).add(new Vector3(base.GetX(), base.GetY(), base.GetZ()));
    for (const car of [first, second]) if (car) {
      const inv = car.group.quaternion.clone().invert();
      register(car, p.clone().sub(car.p).applyQuaternion(inv), normal.clone().multiplyScalar(car === first ? 1 : -1).applyQuaternion(inv), speed, frame2);
    }
  };
  sys.SetContactListener(handler);
  return (enabled) => {
    active = enabled;
    frame2++;
  };
}

// specs.js
var tuning = [
  { grip: 1.16, armor: 7, impact: 10 },
  { grip: 0.98, armor: 13, impact: 25 },
  { grip: 1.04, armor: 16, impact: 17 },
  { grip: 0.94, armor: 9, impact: 12 },
  { grip: 1.09, armor: 4, impact: 5 },
  { grip: 1.06, armor: 12, impact: 20 },
  { grip: 1.12, armor: 8, impact: 14 }
];
function damageTaken(k, value, type = "weapon") {
  return value * (1 - (type === "weapon" ? tuning[k].armor : type === "impact" ? tuning[k].impact : 0) / 100);
}
function restoreHull(c) {
  c.hp = c.maxHP = 500;
  c.shield = c.maxShield = 100;
}
function absorb(c, value, type) {
  if (type === "wall") return;
  const hit2 = damageTaken(c.k, value, type), spent = Math.min(c.shield, hit2);
  c.shield -= spent;
  c.hp = Math.max(0, c.hp - (hit2 - spent));
}

// sim.js
import * as T from "three";
var V = (...a) => new T.Vector3(...a);
var up = V(0, 1, 0);
function simulation(J, yard2, models2, solid2, scene2) {
  const S = new J.JoltSettings(), filter = new J.ObjectLayerPairFilterTable(2);
  filter.EnableCollision(0, 1);
  filter.EnableCollision(1, 1);
  const broad = new J.BroadPhaseLayerInterfaceTable(2, 2);
  for (let i of [0, 1]) broad.MapObjectToBroadPhaseLayer(i, new J.BroadPhaseLayer(i));
  S.mObjectLayerPairFilter = filter;
  S.mBroadPhaseLayerInterface = broad;
  S.mObjectVsBroadPhaseLayerFilter = new J.ObjectVsBroadPhaseLayerFilterTable(broad, 2, filter, 2);
  const world = new J.JoltInterface(S), sys = world.GetPhysicsSystem(), bi = sys.GetBodyInterface();
  J.destroy(S);
  const vec = (...a) => new J.Vec3(...a), conv = (q, v2 = V()) => v2.set(q.GetX(), q.GetY(), q.GetZ());
  function body(shape, x, y, z, m = 0, yaw = 0) {
    const pos2 = new J.RVec3(x, y, z), q = new J.Quat(0, Math.sin(yaw / 2), 0, Math.cos(yaw / 2)), s = new J.BodyCreationSettings(shape, pos2, q, m ? J.EMotionType_Dynamic : J.EMotionType_Static, +!!m);
    s.mFriction = m ? 0.39 : 1.45;
    if (m) {
      s.mOverrideMassProperties = J.EOverrideMassProperties_CalculateInertia;
      s.mMassPropertiesOverride.mMass = m;
      s.mMotionQuality = J.EMotionQuality_LinearCast;
      s.mInertiaMultiplier = 1.55;
      s.mAngularDamping = 0.56;
      s.mLinearDamping = 0.085;
    }
    let b = bi.CreateBody(s);
    bi.AddBody(b.GetID(), m ? J.EActivation_Activate : J.EActivation_DontActivate);
    J.destroy(s);
    J.destroy(pos2);
    J.destroy(q);
    return b;
  }
  for (let name of ["Ground", "Jumps"]) {
    let obj = yard2.getObjectByName(name);
    for (let { geometry: geo } of obj.geometry ? [obj] : obj.children) {
      const p = geo.attributes.position, idx = geo.index.array, list = new J.TriangleList();
      list.resize(idx.length / 3);
      for (let i = 0; i < idx.length; i++) {
        let a = list.at(Math.floor(i / 3)).get_mV(i % 3), j = idx[i];
        a.x = p.getX(j);
        a.y = p.getY(j);
        a.z = p.getZ(j);
      }
      const materials = new J.PhysicsMaterialList(), mesh = new J.MeshShapeSettings(list, materials);
      body(mesh.Create().Get(), 0, 0, 0);
      J.destroy(list);
      J.destroy(materials);
    }
  }
  for (let [x, y, z, w, h, d2, yaw] of solid2) body(new J.BoxShape(vec(w / 2, h / 2, d2 / 2)), x, y, z, 0, yaw);
  const zero = vec(0, 0, 0), tmp = vec(0, 0, 0), pos = new J.RVec3(), rot = new J.Quat();
  function car(group, slot) {
    const index = group.userData.modelIndex ?? slot;
    const laugh = index === 6, patrol = index === 5, ev = index === 4, coupe = index === 3 || patrol || laugh, k = coupe || ev ? 0 : index;
    const part = (n) => group.getObjectByName(n), van = k === 2, mass = laugh ? 1780 : patrol ? 2110 : ev ? 1530 : coupe ? 1680 : van ? 2240 : k ? 3200 : 1390, offset = patrol ? 0.345 : ev ? 0.459 : coupe ? 0.469 : van ? 0.69 : k ? 0.91 : 0.395;
    const box = new J.BoxShapeSettings(vec(laugh ? 1.13 : patrol ? 1.015 : ev ? 1.062 : coupe ? 1.028 : van ? 1.02 : k ? 1.08 : 0.875, patrol ? 0.402 : ev ? 0.394 : coupe ? 0.437 : van ? 0.87 : k ? 0.7 : 0.365, laugh ? 2.29 : patrol ? 2.795 : ev ? 2.362 : coupe ? 2.449 : k ? 2.48 : 1.94));
    const hull = k ? new J.RotatedTranslatedShapeSettings(vec(0, van ? 0.66 : -0.25, 0), new J.Quat(0, 0, 0, 1), box) : box;
    const shape = new J.OffsetCenterOfMassShapeSettings(vec(0, -offset + (van ? -0.66 : k ? 0.25 : 0), 0), hull).Create().Get();
    const b = body(shape, k ? 8 : 0, 2, -11, mass), vs = new J.VehicleConstraintSettings(), cs = new J.WheeledVehicleControllerSettings();
    vs.mMaxPitchRollAngle = 0.43;
    vs.mWheels.clear();
    const wheels = group.children.filter((o) => o.name.startsWith("Wheel")), links = [];
    for (const [i, w] of wheels.entries()) {
      let opt = new J.WheelSettingsWV();
      opt.mPosition = vec(w.position.x, van ? -0.045 : k ? -0.12 : 0, w.position.z);
      opt.mSuspensionMinLength = k ? 0.17 : 0.105;
      opt.mSuspensionMaxLength = van ? 0.61 : k ? 0.73 : 0.54;
      opt.mSuspensionSpring.mFrequency = k ? 2.03 : 2.24;
      opt.mSuspensionSpring.mDamping = 1.08;
      opt.mRadius = laugh ? 0.455 : patrol ? 0.382 : ev ? 0.449 : coupe ? 0.477 : van ? 0.565 : k ? 0.78 : 0.46;
      opt.mWidth = patrol ? 0.25 : van ? 0.44 : k ? 0.64 : 0.36;
      opt.mMaxSteerAngle = i < 2 ? patrol ? 0.54 : k ? 0.78 : 0.735 : 0;
      opt.mMaxHandBrakeTorque = i < 2 ? 0 : 9e3;
      opt.mMaxBrakeTorque = ev ? 5080 : coupe ? 4930 : k ? 8900 : 3780;
      opt.mMaxBrakeTorque *= 1.5;
      opt.mInertia = van ? 6 : k ? 14 : 2;
      vs.mWheels.push_back(opt);
      const shock = part("Shock").clone(), arm = part("Link").clone(), arm2 = arm.clone();
      group.add(shock, arm, arm2);
      links.push([shock, arm, arm2]);
    }
    part("Shock").visible = part("Link").visible = false;
    cs.mEngine.mMaxTorque = laugh ? 1220 : patrol ? 1190 : ev ? 1250 : coupe ? 1150 : van ? 1620 : k ? 2670 : 795;
    cs.mEngine.mMaxTorque *= 1.22 * 1.85;
    cs.mTransmission.mClutchStrength = ev ? 27 : coupe ? 24 : k ? 50 : 15;
    cs.mDifferentials.clear();
    for (let i of [0, 2]) {
      let diff = new J.VehicleDifferentialSettings();
      diff.mLeftWheel = i;
      diff.mRightWheel = i + 1;
      diff.mEngineTorqueRatio = 0.5;
      diff.mDifferentialRatio = laugh ? 3.24 : patrol ? 2.92 : ev ? 3.16 : coupe ? 3.31 : van ? 4.37 : k ? 5.8 : 3.58;
      diff.mDifferentialRatio *= 0.9 / 1.75;
      cs.mDifferentials.push_back(diff);
      let bar = new J.VehicleAntiRollBar();
      bar.mLeftWheel = i;
      bar.mRightWheel = i + 1;
      bar.mStiffness = ev ? 16600 : coupe ? 17800 : van ? 21300 : k ? 28400 : 11300;
      vs.mAntiRollBars.push_back(bar);
    }
    vs.mController = cs;
    const vc = new J.VehicleConstraint(b, vs);
    vc.SetVehicleCollisionTester(new J.VehicleCollisionTesterCastSphere(1, k ? 0.23 : 0.15));
    sys.AddConstraint(vc);
    sys.AddStepListener(new J.VehicleConstraintStepListener(vc));
    const drive = J.castObject(vc.GetController(), J.WheeledVehicleController), steer = part("Steer");
    const c = { slot, k: index, b, group, drive, vc, wheels, mass, vel: V(), dir: V(), p: group.position, ground: 0, boost: 100, nitro: false, angle: 0, air: 0 };
    const rear = [2, 3].map((i) => J.castObject(vc.GetWheel(i), J.WheelWV).GetSettings().mLateralFriction);
    const tire = [0, 3, 6, 10, 15, 20, 30, 45, 90].map((x) => [x, rear[0].GetValue(x)]);
    for (const i of [0, 1, 2, 3]) {
      const curve = J.castObject(vc.GetWheel(i), J.WheelWV).GetSettings().mLateralFriction;
      curve.Clear();
      for (const [x, y] of tire) curve.AddPoint(x, y * tuning[index].grip);
    }
    let stage = 0;
    function traction(next) {
      if (next === stage) return;
      stage = next;
      for (const curve of rear) {
        curve.Clear();
        for (const [x, y] of tire) curve.AddPoint(x, y * tuning[index].grip * (1 - 0.78 * stage / 10));
      }
    }
    c.park = () => {
      c.reset(13 * slot, 0, 0, 220);
      bi.SetGravityFactor(b.GetID(), 0);
      drive.SetDriverInput(0, 0, 1, 0);
    };
    c.reset = (x, z, a = 0, h = 0) => {
      c.dents = clean;
      c.lastDent = [];
      bi.SetGravityFactor(b.GetID(), 1);
      drive.SetDriverInput(0, 0, 1, 0);
      pos.Set(x, (van ? 1.32 : k ? 1.74 : 1.14) + h, z);
      rot.Set(0, Math.sin(a / 2), 0, Math.cos(a / 2));
      bi.SetPositionAndRotation(b.GetID(), pos, rot, J.EActivation_Activate);
      b.SetLinearVelocity(zero);
      b.SetAngularVelocity(zero);
      for (let i = 0; i < 4; i++) vc.GetWheel(i).SetAngularVelocity(0);
      c.handbrake = false;
      traction(0);
      c.drift = c.dodgeTicks = c.dodgeRequest = c.angle = 0;
      c.read();
    };
    c.sync = (p, q, v2, hard = false) => {
      pos.Set(p.x, p.y, p.z);
      rot.Set(q.x, q.y, q.z, q.w);
      bi.SetPositionAndRotation(b.GetID(), pos, rot, J.EActivation_Activate);
      tmp.Set(v2.x, v2.y, v2.z);
      b.SetLinearVelocity(tmp);
      if (hard) b.SetAngularVelocity(zero);
      c.read();
    };
    c.read = () => {
      conv(b.GetPosition(), c.p);
      let q = b.GetRotation();
      group.quaternion.set(q.GetX(), q.GetY(), q.GetZ(), q.GetW());
      conv(b.GetLinearVelocity(), c.vel);
      c.dir.set(0, 0, 1).applyQuaternion(group.quaternion);
      c.speed = c.vel.dot(c.dir);
      c.ground = 0;
      for (let i = 0; i < 4; i++) c.ground += +vc.GetWheel(i).HasContact();
      c.wet = !city && Math.hypot(c.p.x - 27, c.p.z - 4) < 18.4 + Math.sin(c.p.x * 0.51) * 1.6 + Math.sin(c.p.z * 0.39) * 1.4 && c.p.y < (k ? 1.65 : 1.1);
    };
    c.stabilize = () => {
      if (c.p.y > 140) return;
      const v2 = b.GetLinearVelocity(), w = b.GetAngularVelocity();
      const speed = Math.hypot(v2.GetX(), v2.GetZ());
      const lift = Math.min(0.88 + 0.305 * Math.max(0, speed - 3), Math.max(0, c.vel.y) + 0.64 + speed * 0.042);
      if (v2.GetY() > lift) {
        tmp.Set(v2.GetX(), lift, v2.GetZ());
        b.SetLinearVelocity(tmp);
      }
      const rate = Math.hypot(w.GetX(), w.GetZ());
      const scale = Math.min(c.ground < 2 ? 0.957 : 0.99, (0.55 + 0.043 * Math.min(speed, 18)) / Math.max(rate, 1e-3));
      const yaw = T.MathUtils.clamp(w.GetY(), -1.98, 1.98);
      if (scale < 1 || yaw !== w.GetY()) {
        tmp.Set(w.GetX() * scale, yaw, w.GetZ() * scale);
        b.SetAngularVelocity(tmp);
      }
    };
    c.display = () => {
      for (let [i, w] of wheels.entries()) {
        const wheel = vc.GetWheel(i), p = w.position, s = Math.sign(p.x);
        p.y = (van ? -0.045 : k ? -0.12 : 0) - wheel.GetSuspensionLength();
        w.rotation.set(wheel.GetRotationAngle(), wheel.GetSteerAngle(), 0, "YXZ");
        links[i].forEach((a, j) => {
          a.position.set(s * (j ? 0.31 : k ? 0.86 : 0.615), j ? -0.18 : k ? 0.335 : 0.32, p.z + (j === 1 ? 0.22 : j === 2 ? -0.22 : 0));
          const v2 = V(p.x - s * (van ? 0.16 : k ? 0.28 : 0.13), p.y, p.z).sub(a.position);
          a.scale.y = v2.length() / (j ? 1 : 0.64);
          a.quaternion.setFromUnitVectors(up, v2.normalize());
        });
      }
      steer.rotation.z = c.angle * 2.3;
    };
    c.rebound = (gap2) => {
      const n = c.p.clone().normalize(), v2 = c.vel.clone(), out = v2.dot(n);
      const correction = 0.12 - gap2;
      pos.Set(c.p.x - n.x * correction, c.p.y - n.y * correction, c.p.z - n.z * correction);
      bi.SetPosition(b.GetID(), pos, J.EActivation_Activate);
      if (out > 0) v2.addScaledVector(n, -out - Math.min(19, 3 + 0.32 * out));
      tmp.Set(v2.x, v2.y, v2.z);
      b.SetLinearVelocity(tmp);
      c.read();
    };
    c.force = (v2) => {
      tmp.Set(v2.x * mass, v2.y * mass, v2.z * mass);
      b.AddForce(tmp);
    };
    const lateral = V();
    c.input = (throttle, right, brake, boost, stop=false) => {
      if(stop){ throttle=0; boost=false }
      if (ev) {
        c.recharge = Math.max(0, (c.recharge || 0) - 1 / 60);
        if (c.dodgeRequest && !c.recharge && c.ground >= 3) {
          lateral.set(-c.dir.z, 0, c.dir.x).normalize().multiplyScalar(c.dodgeRequest);
          c.dodgeTicks = 21;
          c.recharge = 13;
        }
        c.dodgeRequest = 0;
        if (c.dodgeTicks) {
          const v2 = c.vel.dot(lateral);
          if (c.ground < 2 || c.dodgeTicks < 17 && v2 < 1.5) c.dodgeTicks = 0;
          else {
            const target = c.dodgeTicks > 6 ? 10 : 1.5 * c.dodgeTicks;
            c.force(lateral.clone().multiplyScalar(T.MathUtils.clamp((target - v2) * 26, -50, 96)));
            c.dodgeTicks--;
          }
        }
      }
      bi.ActivateBody(b.GetID());
      let rev = stop || throttle * c.speed < -0.45;
      c.handbrake = brake;
      c.brakeLight = brake || rev;
      const speed = Math.abs(c.speed), turn = Math.abs(right);
      const slide = brake && c.speed > 0 && c.ground >= 2 ? T.MathUtils.smoothstep(speed, 6, 14) * T.MathUtils.smoothstep(turn, 0.08, 0.55) : 0;
      c.drift = T.MathUtils.damp(c.drift, slide, slide > c.drift ? 13 : 6, 1 / 60);
      const sideways = Math.abs(c.vel.x * c.dir.z - c.vel.z * c.dir.x);
      const catchSlide = T.MathUtils.smoothstep(sideways / Math.max(speed, 7), 0.22, 0.57);
      traction(Math.round(c.drift * 10 * (1 - catchSlide)));
      if (!rev && !brake && throttle > 0 && c.speed > 0 && c.ground >= 2) {
        const push2 = (ev ? 3.9 : coupe ? 3.65 : van ? 2.55 : k ? 2.85 : 3.2) * [2.45, 2.65, 5.25, 3.25, 5.15, 2.75, 3.48][index] * throttle * (1 - 0.88 * turn) * (1 - T.MathUtils.smoothstep(speed, 80, 101));
        c.force(V(c.dir.x, 0, c.dir.z).multiplyScalar(push2 * c.ground * 0.25));
      }
      const steerScale = 1 / (1 + 0.013 * speed + 125e-5 * speed * speed);
      c.angle = T.MathUtils.damp(c.angle, right * steerScale, 17, 1 / 60);
      if (c.ground >= 2) {
        const fwd = V(c.dir.x, 0, c.dir.z).normalize(), side = V(fwd.z, 0, -fwd.x);
        const load = c.ground * 0.25;
        const slip = c.vel.dot(side);
        const curve = T.MathUtils.smoothstep(turn, 0.16, 0.98);
        const input = c.angle / steerScale;
        const yawTarget = -(1 + c.drift * (0.34 - 0.92 * catchSlide)) * input * Math.sign(c.speed) * Math.min(speed * (k ? 0.225 : 0.265), (k ? 1.85 : 2.12) / (1 + 0.017 * speed));
        const yaw = b.GetAngularVelocity().GetY();
        const torque = T.MathUtils.clamp((yawTarget - yaw) * 8, -8, 8);
        tmp.Set(0, mass * (k ? 3.45 : 2.24) * torque * load * (brake ? 0.48 + 0.46 * c.drift : 1), 0);
        b.AddTorque(tmp);
        const assist = c.dodgeTicks ? 0 : brake ? 0.16 + 0.8 * catchSlide : 1 - 0.8 * c.drift;
        const grip = T.MathUtils.clamp(-slip * 4.8 + yawTarget * c.speed * 0.36, -19, 19);
        c.force(side.multiplyScalar(grip * load * assist));
        if (!boost && !brake && curve > 0 && speed > 9) {
          throttle *= 1 - 0.78 * curve * T.MathUtils.smoothstep(speed, 9, 20);
          c.force(fwd.multiplyScalar(-Math.sign(c.speed) * Math.min(10, (speed - 9) * 0.63) * curve * load));
        }
      }
      drive.SetDriverInput(rev ? 0 : brake ? throttle * 0.68 * slide : throttle, c.angle, rev ? 1 : 0, brake ? 1 - 0.78 * slide : 0);
      c.nitro = boost && c.boost > 1 && c.ground >= 2 && c.speed < 108.5;
      c.boost = T.MathUtils.clamp(c.boost + (c.nitro ? -28 : boost ? 0 : 6) / 60, 0, 100);
      if (c.nitro) c.force(V(c.dir.x, 0, c.dir.z).multiplyScalar(k ? 21 : 26));
      if (c.ground >= 2) {
        const load = Math.min(5.25, 8e-3 * c.speed * c.speed) * c.ground * 0.25;
        c.force(V(0, -load, 0));
        const bank = V(1, 0, 0).applyQuaternion(group.quaternion).y;
        const roll = conv(b.GetAngularVelocity()).dot(c.dir);
        const restoring = -(k ? 1.8 : 1) * mass * (Math.sign(bank) * Math.max(0, Math.abs(bank) - 0.09) * 34 + roll * 3.7);
        tmp.Set(c.dir.x * restoring, c.dir.y * restoring, c.dir.z * restoring);
        b.AddTorque(tmp);
      }
      if (c.ground < 2) {
        const normal = up.clone().applyQuaternion(group.quaternion);
        const align = normal.cross(up).multiplyScalar(mass * (k ? 19 : 12));
        tmp.Set(align.x, 0, align.z);
        b.AddTorque(tmp);
        c.force(V(0, -4.2, 0));
      }
      if (c.wet) c.force(c.vel.clone().multiplyScalar(-0.57));
      if (c.vel.length() > 96.25) c.force(c.vel.clone().multiplyScalar(-0.17));
      if (c.p.y < -8) c.reset(0, -10);
    };
    scene2.add(group);
    c.reset(k ? 7 : 0, slot ? 53 + slot * 7 : -12, k ? Math.PI : 0, 1);
    return c;
  }
  const cars2 = models2.map(car);
  const collect = contacts(J, sys, cars2);
  function step(record = false) {
    collect(record);
    world.Step(1 / 60, 2);
    for (let c of cars2) {
      c.stabilize();
      c.read();
    }
  }
  for (let i = 0; i < 90; i++) step();
  return { cars: cars2, step };
}

// dome.js
import * as T2 from "three";
var radius = 240;
var jumps = [[0, 20, 1], [-44, -132, 1], [56, 136, -1], [-112, 68, -1], [120, -76, 1], [16, -92, 1]];
var local = new T2.Vector3();
function clearance(c) {
  const d2 = c.p.length();
  if (d2 < radius - 65) return radius - d2;
  local.copy(c.p).applyQuaternion(c.group.quaternion.clone().invert());
  const x = Math.abs(local.x) + (c.k === 4 ? 1.29 : c.k === 3 ? 1.275 : c.k === 2 ? 1.36 : c.k ? 1.66 : 1.2), z = Math.abs(local.z) + (c.k === 5 ? 3.02 : c.k === 4 ? 2.43 : c.k ? 2.63 : 2.08);
  const y = Math.max(local.y + (c.k === 2 ? 2.26 : c.k ? 1.36 : 1.29), -local.y + (c.k === 4 ? 0.98 : c.k === 3 ? 1.04 : c.k === 2 ? 1.14 : c.k ? 1.57 : 0.94));
  return radius - Math.sqrt(x * x + y * y + z * z);
}

// locations.js
function locations(addProp) {
  for (let [type, x, z] of [["Crate", 0, -3], ["Fence", -5, 5], ["Barrel", -3, 14], ["Crate", 4, 14], ["Barrel", 6, 17], ["Fence", -27, 5], ["Crate", 25.5, 26], ["Crate", 27, 26], ["Barrel", 29, 26], ["Fence", 17, -9], ["Barrel", -11, -14], ["Crate", -12.34, -14]]) {
    addProp(type, x, z);
  }
  for (const [x, z] of [[-86, -104], [84, -93], [140, 23], [-96, 104], [105, 126], [-144, 5], [-5, 148], [6, -153], [-78, 56], [62, -42], [82, 38], [-70, -38], [66, 64], [-38, -67]]) {
    const s = z < 0 ? 1 : -1;
    addProp("Fence", x, z + s * 8);
    addProp("Barrel", x - 3.7, z + s * 6);
    addProp("Crate", x + 3.7, z + s * 6);
    addProp("Crate", x + 5.2, z + s * 6);
  }
  for (const [x, z, s] of jumps) {
    for (const side of [-1, 1]) addProp("Fence", x + side * 7.5, z - s * 2);
  }
}

// decks.js
import * as T4 from "three";

// boards.js
import * as T3 from "three";
function terrainHeight(ground2) {
  const heights = new Float32Array(129 * 129), grid = ground2.geometry.attributes.position;
  for (let i = 0; i < grid.count; i++) heights[Math.round(grid.getX(i) / 4) + 64 + 129 * (64 + Math.round(grid.getZ(i) / 4))] = grid.getY(i);
  return function floor2(x, z) {
    const u = T3.MathUtils.clamp(x / 4 + 64, 0, 127.999), v2 = T3.MathUtils.clamp(z / 4 + 64, 0, 127.999), j = Math.floor(u) + Math.floor(v2) * 129, a = u % 1, b = v2 % 1;
    return a + b <= 1 ? heights[j] * (1 - a - b) + a * heights[j + 1] + b * heights[j + 129] : heights[j + 130] * (a + b - 1) + (1 - a) * heights[j + 129] + (1 - b) * heights[j + 1];
  };
}
function billboards(solid2, floor2) {
  const placements = [];
  for (let i = 0; i < 36; i++) {
    const a = 2 * Math.PI * (i + 0.5) / 36, x = 226 * Math.sin(a), z = 226 * Math.cos(a), yaw = Math.PI + a;
    const cx = Math.cos(yaw), cz = -Math.sin(yaw);
    let base = Infinity;
    for (let j = -6; j <= 6; j++) base = Math.min(base, floor2(x + cx * j, z + cz * j));
    const y = base + 2.03;
    placements.push([x, y, z, yaw]);
    solid2.push([x, y, z, 12.4, 3.32, 0.24, yaw]);
    for (let s of [-4.4, 4.4]) solid2.push([x + s * cx, y - 1.7, z + s * cz, 0.23, 6.6, 0.23, yaw]);
  }
  return placements;
}
function obstacleTest(solid2) {
  const colliders = solid2.map(([x, y, z, w, h, d2, yaw = 0]) => {
    const center = new T3.Vector3(x, y, z), size = new T3.Vector3(w, h, d2);
    const box = new T3.Box3().setFromCenterAndSize(new T3.Vector3(), size);
    const inverse = new T3.Matrix4().makeRotationY(yaw).setPosition(center).invert();
    return { center, box, inverse, radius: size.length() * 0.5 };
  });
  const local2 = new T3.Ray(), hit2 = new T3.Vector3();
  return (ray2, range) => {
    for (const b of colliders) {
      if (ray2.origin.distanceToSquared(b.center) > (range + b.radius) ** 2) continue;
      local2.copy(ray2).applyMatrix4(b.inverse);
      if (local2.intersectBox(b.box, hit2) && local2.origin.distanceToSquared(hit2) <= range * range) return true;
    }
    return false;
  };
}

// decks.js
var decks = [174, 232, 292, 349, 74, 134].map((deg) => {
  const a = deg * Math.PI / 180;
  return { x: 206 * Math.sin(a), z: 16 + 206 * Math.cos(a), yaw: a + Math.PI, y: 0 };
});
function foundations(ground2) {
  const sample = terrainHeight(ground2), g = ground2.geometry, p = g.attributes.position;
  for (const pad of decks) {
    const { x, z } = pad;
    pad.y = z > 200 ? (sample(x, z) + sample(x + Math.sin(pad.yaw) * 23, z + Math.cos(pad.yaw) * 23)) * 0.5 : sample(x, z);
    for (let i = 0; i < p.count; i++) {
      const d2 = Math.hypot(p.getX(i) - x, p.getZ(i) - z);
      if (d2 < 33) p.setY(i, T4.MathUtils.lerp(pad.y, p.getY(i), T4.MathUtils.smoothstep(d2, 15, 33)));
    }
  }
  p.needsUpdate = true;
  g.computeVertexNormals();
  g.computeBoundingSphere();
}

// field.js
import * as T5 from "three";
var spawns = [[0, -12], [-14, 46], [29, 22], [-28, 12], [21, -5], [-27, 35]];
function startCar(c, slot, demo = false) {
  const { x, y, z, yaw } = decks[slot];
  if (demo) {
    const [u, v2] = spawns[slot];
    c.reset(u, v2, Math.atan2(-u, 16 - v2), 0.5);
  } else c.reset(x, z, yaw, y + 0.15);
  c.demo = demo;
  c.dead = 0;
  c.group.visible = true;
  c.boost = 100;
  c.ai = { slot, route: slot % 5, stuck: 0, reverse: 0 };
  c.before = new T5.Vector3();
  c.nextImpact = 0;
}
function respawn(c, field2, manual = false) {
  const slot = c.ai.slot;
  let pick = slot;
  if (c.mode && field2 && !manual) {
    let best = -Infinity;
    decks.forEach((deck, i) => {
      let danger = 500, friend = 300;
      for (const other of field2) if (other !== c && other.group.visible) {
        const d2 = Math.hypot(deck.x - other.p.x, deck.z - other.p.z);
        if (ally(c, other)) friend = Math.min(friend, d2);
        else danger = Math.min(danger, d2);
      }
      const score = danger - friend * 0.22 - (friend < 12 ? 500 : 0);
      if (score > best) {
        pick = i;
        best = score;
      }
    });
    c.guard = 3;
    c.quiet = 0;
  }
  startCar(c, pick, c.demo);
  c.ai.slot = slot;
}
var v = new T5.Vector3();
function targetFor(c, game, cone = -2, visible = null, previous = null) {
  let best = -Infinity, chosen = null;
  for (const e of game.players) {
    if (c === e || ally(c, e) || !e.group.visible || e.dead > 0) continue;
    v.subVectors(e.p, c.p);
    const d2 = v.length(), dot = v.dot(c.dir) / Math.max(1e-3, d2);
    if (dot < cone || visible && (d2 < 3 || d2 > 135)) continue;
    const score = dot * 80 - Math.min(d2, 200) * 0.35 + (e === game.holder ? 58 : 0) + (previous === e ? 125 : 0);
    if (score > best && (!visible || visible(c, e))) {
      best = score;
      chosen = e;
    }
  }
  return chosen;
}
var circuit = [[50, 30], [48, -40], [-39, -48], [-52, 27], [0, 62]];
var d = new T5.Vector3();
function pilot(c, game, solid2, dt2) {
  const ai = c.ai, profile = profiles[c.level ?? 1], leader = game.mode && c.enemy?.group.visible && !ally(c, c.enemy) ? c.enemy : game.holder;
  if (!leader) d.subVectors(game.spot, c.p);
  else if (leader === c) {
    const [x, z] = (city?cityCircuit:circuit)[ai.route];
    d.set(x - c.p.x, 0, z - c.p.z);
    if (d.lengthSq() < 196) ai.route = (ai.route + 1) % circuit.length;
  } else {
    d.subVectors(leader.p, c.p);
    const gap2 = d.length();
    d.addScaledVector(leader.vel, Math.min(gap2 / 42, 0.18 + ai.slot * 0.13) * (c.level === 2 ? 1.28 : profile.lead));
    const lane = (ai.slot - 3) * Math.min(3, Math.max(0, gap2 - 10) * 0.13);
    d.x += leader.dir.z * lane;
    d.z -= leader.dir.x * lane;
  }
  if(city)plan(c,d,dt2);else for (const [x, , z, w] of solid2) {
    const dx = x - c.p.x, dz = z - c.p.z, r = dx * dx + dz * dz;
    if (r > 256 || r > d.lengthSq() || dx * c.dir.x + dz * c.dir.z < 0) continue;
    const side = dx * c.dir.z - dz * c.dir.x;
    if (Math.abs(side) > w / 2 + 2) continue;
    const s = side > 0 ? 1.25 : -1.25;
    d.normalize();
    d.x -= c.dir.z * s;
    d.z += c.dir.x * s;
    break;
  }
  if (clearance(c) < 18 && c.p.dot(c.dir) > 0) d.copy(c.p).multiplyScalar(-1);
  const diff = Math.atan2(c.dir.x * d.z - c.dir.z * d.x, c.dir.x * d.x + c.dir.z * d.z);
  ai.stuck = Math.abs(c.speed) < 1.6 ? ai.stuck + dt2 : 0;
  if (ai.stuck > 1.45) {
    ai.route = (ai.route + 1) % circuit.length;
    ai.reverse = 1.05;
    ai.stuck = 0;
  }
  ai.reverse -= dt2;
  const back = ai.reverse > 0;
  c.input(back ? -1 : c.speed > Math.max(10, profile.cruise - Math.abs(diff) * 19) ? 0.03 : profile.gas, T5.MathUtils.clamp(diff * profile.steer, -1, 1) * (back ? -1 : 1), false, !back && Math.abs(diff) < 0.12 && d.lengthSq() > 1764 && c.speed < profile.boost);
}
function impacts(field2, t, damage2, burst2, sound2) {
  for (let i = 0; i < field2.length; i++) {
    const a = field2[i];
    for (let j = i + 1; j < field2.length; j++) {
      const b = field2[j];
      if (ally(a, b) || a.guard > 0 || b.guard > 0 || a.dead > 0 || b.dead > 0 || a.nextImpact > t || b.nextImpact > t || a.p.distanceToSquared(b.p) > 29.16) continue;
      const force = Math.max(a.before.distanceTo(a.vel), b.before.distanceTo(b.vel));
      if (force < 2.2) continue;
      a.nextImpact = b.nextImpact = t + 0.65;
      v.subVectors(b.p, a.p).normalize();
      const hitA = Math.min(72, force * (b.dir.dot(v) < -0.5 ? 3.2 : 1.9) * b.mass / 1650);
      const hitB = Math.min(72, force * (a.dir.dot(v) > 0.5 ? 3.2 : 1.9) * a.mass / 1650);
      burst2(v.lerpVectors(a.p, b.p, 0.5), false);
      sound2(0.68);
      damage2(a, hitA, false, "impact", b);
      damage2(b, hitB, false, "impact", a);
    }
  }
}

// crown.js
import * as T6 from "three";
var goal = 90;
function match(floor2) {
  const spot = new T6.Vector3(), safe = new T6.Vector3();
  const game = {
    spot,
    holder: null,
    winner: null,
    enabled: false,
    reset(a, b, enabled, field2 = [a, b], opts = {}) {
      this.enabled = enabled;
      this.winner = this.holder = null;
      this.players = field2;
      resetGame(this, opts);
      for (const c of field2) c.possession = 0;
      this.home();
    },
    home() {
      spot.set(0, floor2(0, 16) + 1, 16);
      safe.copy(spot);
    },
    drop(c, wall = false) {
      if (this.holder !== c) return;
      this.holder = null;
      if (wall || Math.hypot(c.p.x, c.p.z) > 200) this.home();
      else spot.copy(safe);
      spot.y = floor2(spot.x, spot.z) + 1;
    },
    step(dt2) {
      if (!this.enabled || this.winner) return;
      if (this.mode) return advance(this, dt2);
      if (!this.holder) {
        let nearest = 16;
        for (const c2 of this.players) {
          const d2 = c2.p.distanceToSquared(spot);
          if (c2.group.visible && c2.dead <= 0 && d2 < nearest) {
            nearest = d2;
            this.holder = c2;
            safe.copy(spot);
          }
        }
      }
      const c = this.holder;
      if (!c) return;
      spot.copy(c.p);
      if (c.ground >= 2 && c.p.y - floor2(c.p.x, c.p.z) < 2.6) safe.copy(c.p);
      c.possession += dt2;
      if (c.possession >= goal - 1e-6) {
        c.possession = goal;
        this.winner = c;
      }
    },
    bearing(c) {
      const p = this.holder === c ? c.enemy.p : spot;
      if (this.holder === c && !c.enemy.group.visible) return "PROTEJA";
      const x = p.x - c.p.x, z = p.z - c.p.z;
      const angle = Math.atan2(c.dir.x * z - c.dir.z * x, c.dir.x * x + c.dir.z * z);
      return ["\u2191", "\u2197", "\u2192", "\u2198", "\u2193", "\u2199", "\u2190", "\u2196"][(8 + Math.round(angle * 4 / Math.PI)) % 8] + " " + Math.round(Math.hypot(x, z)) + " m";
    }
  };
  return game;
}

// debris.js
import * as T7 from "three";
function fragments(scene2, floor2, particle, sound2) {
  const mesh = new T7.InstancedMesh(new T7.BoxGeometry(), new T7.MeshStandardMaterial({ metalness: 0.55, roughness: 0.38 }), 40);
  mesh.count = 0;
  mesh.visible = false;
  mesh.frustumCulled = false;
  mesh.name = "AmmoDebris";
  scene2.add(mesh);
  const shards = Array.from({ length: 40 }, () => ({ o: new T7.Object3D(), v: new T7.Vector3(), color: new T7.Color(), life: 0 }));
  let next = 0;
  const tint = { Mine: 16756285, Missile: 3337727, Cannon: 11897599 };
  function crack(a, c) {
    const p = a.o.position;
    sound2(0.32);
    for (let i = 0; i < 8; i++) {
      const s = shards[next++ % shards.length], side = i % 4, top = i >= 4;
      const ang = side * Math.PI / 2 + a.o.rotation.y;
      const x = Math.sin(ang), z = Math.cos(ang);
      s.life = 0.82 + Math.random() * 0.42;
      s.o.position.copy(p);
      s.o.position.x += x * 0.57;
      s.o.position.z += z * 0.57;
      s.o.position.y += top ? 0.36 : -0.31;
      s.o.rotation.set(0, ang, 0);
      s.color.set(top ? tint[a.kind] : 1593742);
      s.v.copy(c.vel).multiplyScalar(0.32).add(new T7.Vector3(x * (4 + Math.random() * 4), top ? 5 + Math.random() * 3 : 2, z * (4 + Math.random() * 4)));
      particle(s.o.position.clone(), s.v.clone(), tint[a.kind], 0.68, 0.32, true);
    }
  }
  function update(dt2) {
    mesh.count = 0;
    for (const s of shards) {
      if ((s.life -= dt2) <= 0) continue;
      const o = s.o, p = o.position;
      s.v.y -= 19 * dt2;
      p.addScaledVector(s.v, dt2);
      const ground2 = floor2(p.x, p.z) + 0.13;
      if (p.y < ground2 && s.v.y < 0) {
        p.y = ground2;
        s.v.multiplyScalar(0.56);
        s.v.y *= -0.6;
      }
      o.rotation.x += dt2 * s.v.z;
      o.rotation.z += dt2 * s.v.x;
      o.scale.set(0.94, 0.43, 0.09).multiplyScalar(Math.min(1, s.life * 4));
      o.updateMatrix();
      mesh.setMatrixAt(mesh.count, o.matrix);
      mesh.setColorAt(mesh.count++, s.color);
    }
    mesh.visible = mesh.count > 0;
    if (mesh.visible) {
      mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
    }
  }
  return { crack, update, reset() {
    for (const s of shards) s.life = 0;
    mesh.visible = false;
  } };
}

// pursuit.js
import * as T8 from "three";
var clamp = T8.MathUtils.clamp;
function intercept(delta, velocity, speed) {
  const a = speed * speed - velocity.lengthSq(), b = delta.dot(velocity);
  if (a <= 0) return 0;
  return (b + Math.sqrt(b * b + a * delta.lengthSq())) / a;
}

// weapons.js
import * as T9 from "three";
var V2 = (...a) => new T9.Vector3(...a);
var specials = [["ESTILHA\xC7O", 12, "Leque frontal de 9 disparos"], ["TERREMOTO", 17, "Onda de impacto em 16 m"], ["CAMPO MINADO", 15, "Tr\xEAs minas atr\xE1s da Kombi"], ["BARRAGEM", 18, "Salva de tr\xEAs m\xEDsseis"], ["REL\xC2MPAGO", 14, "Descarga autom\xE1tica em 42 m"], ["SENTEN\xC7A", 16, "Disparo duplo de canh\xE3o"], ["GARGALHADA", 17, "Tr\xEAs obuses em leque"]];
var loads = ["Missile", "Mine", "Cannon"];
var titles = { Missile: "M\xEDsseis", Mine: "Minas", Cannon: "Canh\xE3o" };
function weapons({ scene: scene2, cars: cars2, kit, props: props2, solid: solid2, hit: hit2, damage: damage2, sound: sound2, burst: burst2, particle, msg, floor: floor2, player, ground: ground2, yard: yard2 }) {
  const debris = fragments(scene2, floor2, particle, sound2);
  let followed = null;
  const rounds = [], boxes = [], forward = V2(0, 0, 1), blocked = obstacleTest(solid2);
  const ray2 = new T9.Raycaster(), walls = yard2.getObjectByName("Jumps");
  for (const c of cars2) {
    if (c.k >= 3 || c.k === 1) continue;
    const guns = kit("Guns");
    guns.position.set(0, c.k === 3 ? -0.045 : c.k === 2 ? 0.58 : c.k ? 0.585 : 0.56, c.k === 3 ? 1.75 : c.k === 2 ? 2.19 : c.k ? 1.61 : 1.01);
    c.group.add(guns);
  }
  for (let [type, count] of [["Round", 48], ["Missile", 14], ["Mine", 20]]) {
    for (let i = 0; i < count; i++) {
      const o = kit(type);
      scene2.add(o);
      o.visible = false;
      rounds.push({ o, type, life: 0, v: V2() });
    }
  }
  for (let [i, [x, z]] of [[0, -6], [-6, 10], [12, 15], [-17, -14], [-26, 33], [46, 10], [0, 52], [27, -23], [-60, -5], [55, -49], [-36, 61], [4, -65], [-44, -142], [-112, 78], [56, 146], [120, -86], [16, -102], [-133, -78], [92, 110], [0, 172], [-162, 24], [152, 46], [90, -158], [-8, -174], [-138, 123], [-82, -145], [182, -25], [-185, -28]].entries()) {
    const o = kit("Ammo"), kind = i > 1 && i % 3 === 2 ? "Cannon" : i % 2 ? "Mine" : "Missile";
    const icon = kit(kind === "Cannon" ? "Round" : kind);
    icon.scale.setScalar(kind === "Cannon" ? 2.7 : 0.88);
    icon.position.y = 1.35;
    icon.rotation.x = kind === "Mine" ? 0 : -0.75;
    o.add(icon);
    o.position.set(x, floor2(x, z) + 0.98, z);
    scene2.add(o);
    boxes.push({ o, kind, icon, phase: i * 2.4, wait: 0 });
  }
  const pulse = new T9.Mesh(new T9.RingGeometry(0.92, 1, 64), new T9.MeshBasicMaterial({ color: 16744483, side: T9.DoubleSide, transparent: true, depthWrite: false }));
  pulse.rotation.x = -Math.PI / 2;
  pulse.visible = false;
  scene2.add(pulse);
  const arc = new T9.Line(new T9.BufferGeometry().setAttribute("position", new T9.BufferAttribute(new Float32Array(45), 3)), new T9.LineBasicMaterial({ color: 6093823 }));
  arc.frustumCulled = false;
  arc.visible = false;
  scene2.add(arc);
  let shock = 0, zap = 0;
  function equip(c, kind) {
    c.kind = kind;
    c.ammo = { Mine: 4, Missile: 3, Cannon: 5 }[kind] || 0;
  }
  function clear(c, e) {
    const delta = e.p.clone().sub(c.p), d2 = delta.length();
    ray2.set(c.p, delta.normalize());
    ray2.far = d2;
    if (blocked(ray2.ray, d2) || ray2.intersectObject(walls, true).length) return false;
    for (let j = 1; j < d2; j += 1.5) {
      const p = ray2.ray.at(j, V2());
      if (p.y < floor2(p.x, p.z)) return false;
    }
    return true;
  }
  function special(c) {
    if (c.specialCD > 0 || !c.group.visible) return false;
    const e = c.enemy, k = c.k, d2 = c.p.distanceTo(e.p);
    if (k === 4 && (ally(c, e) || !allow(e, c) || !e.group.visible || d2 > 42 || !clear(c, e))) {
      if (c === player()) msg("SEM ALVO LIVRE \u2022 42 M");
      return false;
    }
    if (k === 6) {
      if (rounds.filter((r) => r.type === "Round" && r.life <= 0).length < 3) return false;
      for (const i of [-1, 0, 1]) shoot(c, "Cannon", i * 2, true);
    } else if (k === 5) {
      if (rounds.filter((r) => r.type === "Round" && r.life <= 0).length < 2) return false;
      shoot(c, "Cannon");
      shoot(c, "Cannon");
    } else if (k === 0 || k === 2 || k === 3) {
      const type = ["Round", null, "Mine", "Missile"][k], n = k === 0 ? 9 : 3;
      if (rounds.filter((r) => r.type === type && r.life <= 0).length < n) return false;
      for (let i = 0; i < n; i++) shoot(c, type, i - (n - 1) / 2, true);
    } else if (k === 1) {
      pulse.position.copy(c.p);
      shock = 0.48;
      sound2(0.89);
      for (let j = 0; j < 28; j++) particle(c.p, V2(Math.cos(j) * 25, 2, Math.sin(j) * 25), 16751154, 1.55, 0.46, true);
      for (const victim of cars2) if (victim !== c && allow(victim, c) && victim.group.visible && c.p.distanceToSquared(victim.p) <= 256 && clear(c, victim)) {
        burst2(victim.p, true);
        damage2(victim, 55, false, "weapon", c);
      }
    } else {
      zap = 0.32;
      sound2(0.7);
      const attr = arc.geometry.attributes.position;
      for (let j = 0; j < 15; j++) {
        const p = c.p.clone().lerp(e.p, j / 14);
        if (j && j !== 14) {
          p.y += Math.random() * 0.95;
          p.x += Math.random() - 0.5;
        }
        attr.setXYZ(j, p.x, p.y, p.z);
        particle(p, V2(0, 2, 0), 4717311, 0.84, 0.32, true);
      }
      attr.needsUpdate = true;
      burst2(e.p, false);
      damage2(e, 44, false, "weapon", c);
    }
    c.guard = 0;
    c.specialCD = specials[k][1];
    if (c === player()) msg(specials[k][0]);
    return true;
  }
  function reset(mode = 0) {
    debris.reset();
    shock = zap = 0;
    pulse.visible = arc.visible = false;
    for (let c of cars2) Object.assign(c, { specialCD: 0, heat: 0, hot: false, burstLeft: 0, cool: 0, delay: 0, ammo: 0, kind: null, side: 1 });
    for (let r of rounds) {
      r.life = 0;
      r.o.visible = false;
    }
    for (let [i, a] of boxes.entries()) {
      a.repair = !!mode && [6, 8, 9, 11].includes(i);
      a.icon.rotation.x = a.repair || a.kind === "Mine" ? 0 : -0.75;
      a.icon.scale.setScalar(!a.repair && a.kind === "Cannon" ? 2.7 : 0.88);
      a.wait = 0;
      a.o.visible = true;
    }
  }
  function shoot(c, kind, spread = 0, ultimate = false, lock = void 0) {
    const shell = kind === "Cannon";
    if (shell) kind = "Round";
    const r = rounds.find((a) => a.type === kind && a.life <= 0);
    if (!r) return false;
    c.guard = 0;
    r.power = shell && ultimate ? 25 : ultimate ? kind === "Round" ? 10 : kind === "Mine" ? 33 : 23 : shell ? 32 : kind === "Round" ? 4 : 42;
    r.o.scale.setScalar(shell ? 2.9 : ultimate && kind === "Round" ? 1.7 : 1);
    const enemy = lock || c.enemy, mine = kind === "Mine", rocket = kind === "Missile";
    r.owner = c;
    r.enemy = enemy;
    r.o.visible = true;
    r.life = mine ? 16 : rocket ? 3 : 1.2;
    r.o.position.copy(c.p).addScaledVector(c.dir, mine ? -3.3 : c.k === 5 ? 3.08 : c.k === 4 ? 2.37 : c.k === 3 ? 2.54 : c.k === 2 ? 2.96 : c.k ? 2.516 : 1.98);
    if (mine) {
      r.o.position.addScaledVector(V2(c.dir.z, 0, -c.dir.x), spread * 3.55);
      r.o.position.y = floor2(r.o.position.x, r.o.position.z) + 0.05;
      r.o.rotation.set(0, 0, 0);
      return true;
    }
    r.o.position.add(V2(c.side * (c.k === 6 ? 0.765 : c.k === 5 ? 0.774 : c.k === 4 ? 0.585 : c.k === 1 ? 0.573 : 0.48), c.k === 6 ? 0.495 : c.k === 5 ? 0.368 : c.k === 4 ? 0.161 : c.k === 3 ? -0.045 : c.k === 2 ? 0.58 : c.k ? 0.585 : 0.56, 0).applyQuaternion(c.group.quaternion));
    c.side *= -1;
    const dir = c.dir.clone();
    dir.y -= 0.026;
    const to = enemy.p.clone().sub(r.o.position);
    const speed = (rocket ? 54 : shell ? 139 : 108) + Math.max(0, c.speed);
    r.locked = !ally(c, enemy) && (lock !== void 0 ? lock === enemy && enemy.group.visible && clear(c, enemy) : enemy.group.visible && to.clone().normalize().dot(dir) > (rocket ? 0.45 : 0.925));
    if (r.locked) {
      const lead = (followed === enemy || lock === enemy || c.cpu && c.level === 2) && !rocket ? intercept(to, enemy.vel, speed) : to.length() / speed * (c.cpu ? profiles[c.level ?? 1].lead : 1);
      dir.copy(to.addScaledVector(enemy.vel, lead));
    } else {
      let best = 38;
      for (const a of props2) if (a.o.visible) {
        const delta = a.o.position.clone().sub(r.o.position), range = delta.length();
        const along = delta.dot(c.dir);
        if (along > 0.4 && range < best && Math.abs(delta.x * c.dir.z - delta.z * c.dir.x) < 0.9 + along * 0.055) {
          dir.copy(delta);
          best = range;
        }
      }
    }
    if (ultimate) dir.applyAxisAngle(V2(0, 1, 0), spread * (rocket ? 0.29 : 0.061));
    r.v.copy(dir).normalize().multiplyScalar(speed);
    r.o.quaternion.setFromUnitVectors(forward, r.v.clone().normalize());
    particle(r.o.position, c.vel.clone(), 16753452, rocket ? 2 : 1, 0.115, true);
    if (!spread) sound2(rocket || shell || ultimate ? 0.49 : 0.15);
    return true;
  }
  function detonate(r, car, object) {
    r.life = 0;
    r.o.visible = false;
    const heavy = r.power >= 20, p = r.o.position;
    if (object) hit2(r.owner, object, true);
    if (heavy) {
      burst2(p, true);
      sound2(0.84);
    } else if (!object) burst2(p, false);
    if (car && car.dead <= 0) {
      damage2(car, r.power, false, "weapon", r.owner);
      if (heavy && car.dead <= 0) car.force(V2(0, 12, 0));
      if (r.owner === player() && car.dead <= 0) msg("ACERTO  \u2212" + r.power);
    }
  }
  function step(dt2, t, fire, alt, use = false, target = null, lock = void 0) {
    debris.update(dt2);
    followed = target;
    shock -= dt2;
    zap -= dt2;
    arc.visible = zap > 0;
    pulse.visible = shock > 0;
    if (shock > 0) {
      pulse.scale.setScalar(16 * (1 - shock / 0.48));
      pulse.material.opacity = shock * 2;
    }
    for (const a of boxes) {
      if (a.wait > 0) {
        a.wait -= dt2;
        a.o.visible = a.wait <= 0;
        continue;
      }
      const wave = Math.sin(t * 3.4 + a.phase);
      a.o.rotation.y = t * 0.72 + a.phase;
      const p = a.o.position;
      if (a.x !== p.x || a.z !== p.z) {
        a.x = p.x;
        a.z = p.z;
        a.baseY = floor2(p.x, p.z) + 0.98;
      }
      p.y = a.baseY + 0.14 * wave;
      a.icon.position.y = 1.42 + 0.14 * wave;
      a.icon.rotation.y = t * 1.65;
      for (const c of cars2) if (c.group.visible && !(c.dead > 0) && a.o.position.distanceToSquared(c.p) < 5.6) {
        if (a.repair && c.hp >= 500) continue;
        debris.crack(a, c);
        if (a.repair) c.hp = Math.min(500, c.hp + 100);
        else equip(c, a.kind);
        a.wait = 12;
        a.o.visible = false;
        if (c === player()) msg(a.repair ? "Reparo \u2022 " + Math.ceil(c.hp) + " HP" : label(c));
        break;
      }
    }
    for (let c of cars2) if (c.group.visible) {
      const cmd = c.command, bot = !cmd && c !== player(), op = c.enemy, diff = op.p.clone().sub(c.p), d2 = diff.length(), f = diff.normalize().dot(c.dir);
      const ai = profiles[c.level ?? 1];
      c.cpu = bot;
      if (c.focusEnemy !== op) {
        c.focusEnemy = op;
        c.focusTime = 0;
      }
      c.focusTime = op.group.visible && !ally(c, op) && !op.guard ? (c.focusTime || 0) + dt2 : 0;
      const ready = c.focusTime >= ai.reaction;
      c.cool -= dt2;
      c.delay -= dt2;
      c.specialCD = Math.max(0, c.specialCD - dt2);
      if (bot ? ready && t > 6 && op.group.visible && (c.k === 1 ? d2 < 15 : c.k === 2 ? d2 < 26 && f < -0.4 : c.k === 4 ? d2 < 40 : f > 0.9 && d2 < 32) : cmd ? cmd.special : use) special(c);
      const trigger = bot ? ready && t > 4 && d2 < ai.range && f > 0.94 : cmd ? cmd.fire : fire;
      if (c.k === 4) {
        c.heat = Math.max(0, c.heat - dt2 * (c.hot || !trigger ? 0.54 : 0.08));
        if (c.hot && c.heat < 0.18) c.hot = false;
        if (trigger && !c.hot && c.cool <= 0) {
          shoot(c, "Round");
          c.cool = 0.066;
          c.heat = Math.min(1, c.heat + 0.083);
          if (c.heat >= 1) {
            c.hot = true;
            msg("ARMAS \u2022 RESFRIANDO");
          }
        }
      } else if (c.k === 3) {
        if (trigger && c.cool <= 0 && !c.burstLeft) c.burstLeft = 3;
        if (c.burstLeft && c.cool <= 0) {
          shoot(c, "Round");
          c.cool = --c.burstLeft ? 0.083 : 0.23;
        }
      } else if (c.cool <= 0 && (bot ? ready && t > 4 && d2 < ai.range && f > 0.94 : cmd ? cmd.fire : fire)) {
        shoot(c, "Round");
        c.cool = bot ? ai.delay : 0.117;
      }
      if (c.delay <= 0 && c.ammo && (bot ? ready && t > 2 && op.group.visible && d2 < ai.range * 0.75 && (c.kind === "Mine" ? f < -0.6 : f > 0.78) : cmd ? cmd.alt : alt)) {
        if (!shoot(c, c.kind, 0, false, bot ? void 0 : cmd ? cmd.lock : lock)) continue;
        c.ammo--;
        c.delay = bot ? ai.alt : 0.74;
      }
    }
    for (let r of rounds) if (r.life > 0) {
      r.life -= dt2;
      const p = r.o.position, e = r.enemy;
      if (r.life <= 0) {
        r.o.visible = false;
        continue;
      }
      if (r.type === "Mine") {
        for (const victim of cars2) if (victim !== r.owner && allow(victim, r.owner) && victim.group.visible && p.distanceToSquared(victim.p) < 10.24) {
          detonate(r, victim);
          break;
        }
        continue;
      }
      if (r.type === "Missile") {
        if (e.group.visible && r.locked) {
          let speed = r.v.length(), aim = e.p.clone().sub(p).normalize();
          r.v.lerp(aim.multiplyScalar(speed), dt2 * 5).normalize().multiplyScalar(speed);
          r.o.quaternion.setFromUnitVectors(forward, r.v.clone().normalize());
        }
        if (Math.random() < 0.5) particle(p, V2(0, 1, 0), 13677471, 0.86, 0.35);
      }
      const dir = r.v.clone().normalize(), length2 = r.v.length() * dt2;
      ray2.set(p, dir);
      ray2.far = length2;
      const wall = blocked(ray2.ray, length2);
      if (wall || ray2.intersectObject(walls, true).length) {
        detonate(r);
        continue;
      }
      const prev = p.clone();
      p.addScaledVector(r.v, dt2);
      if (p.y < floor2(p.x, p.z)) {
        detonate(r);
        continue;
      }
      const line = new T9.Line3(prev, p), near = (o) => line.closestPointToPoint(o, true, V2()).distanceTo(o);
      const obj = props2.find((a) => a.o.visible && a.o.position.distanceToSquared(p) < 17 && near(a.o.position) < (a.type === "Fence" ? 1.48 : 1.09));
      if (obj) {
        detonate(r, null, obj);
        continue;
      }
      let first = null, best = Infinity;
      for (const victim of cars2) {
        if (!allow(victim, r.owner) || victim === r.owner || !victim.group.visible || p.distanceToSquared(victim.p) > 49) continue;
        const dist = prev.distanceToSquared(victim.p);
        if (dist < best && near(victim.p) < (victim.k ? 2.02 : 1.57)) {
          best = dist;
          first = victim;
        }
      }
      if (first) detonate(r, first);
    }
  }
  const label = (c) => c.ammo ? titles[c.kind].toUpperCase() + " \xD7" + c.ammo : "SEM CARGA";
  return { debris, clear, step, reset, special, equip, label, rounds, boxes };
}

// draft.js
import * as T10 from "three";
var gap = new T10.Vector3();
var push = new T10.Vector3();
var origin = new T10.Vector3();
var ray = new T10.Raycaster();
function chase(solid2, floor2, jumps2) {
  const blocked = obstacleTest(solid2);
  function follows(c, e) {
    if (!e?.group.visible || e.dead > 0 || c.ground < 2 || c.speed < 8 || e.speed < 5 || c.dir.dot(e.dir) < 0.82) return false;
    gap.subVectors(e.p, c.p);
    const d2 = gap.length();
    if (d2 < 5 || d2 > 30 || Math.abs(gap.x * e.dir.z - gap.z * e.dir.x) > 3.8 || gap.dot(c.dir) < 0.92 * d2) return false;
    origin.copy(c.p);
    origin.y += 0.32;
    ray.set(origin, gap.normalize());
    ray.far = d2;
    if (blocked(ray.ray, d2) || ray.intersectObject(jumps2, true).length) return false;
    for (let i = 1; i < d2; i += 1.5) if (floor2(origin.x + gap.x * i, origin.z + gap.z * i) > origin.y + gap.y * i) return false;
    return true;
  }
  return (c, dt2, gas, brake) => {
    if (c.k !== 3) return;
    c.rest = Math.max(0, c.rest - dt2);
    const driving = gas > 0.15 && !brake && c.dead <= 0 && c.wallDistance > 49;
    if (!driving) {
      c.charge = c.surge = 0;
      return;
    }
    if (c.surge > 0) {
      if (c.ground >= 2 && c.speed < 48 && !c.nitro) c.force(push.set(c.dir.x, 0, c.dir.z).multiplyScalar(12));
      c.surge = c.surge <= dt2 + 1e-6 ? 0 : c.surge - dt2;
    } else if (!c.rest) {
      c.charge = follows(c, c.enemy) ? c.charge + dt2 : 0;
      if (c.charge >= 1 - 1e-6) {
        c.charge = 0;
        c.surge = 1.5;
        c.rest = 16;
        return true;
      }
    }
  };
}

// repair.js
function workshop(c, dt2) {
  if (c.k !== 2 || c.dead > 0) return false;
  c.coolRepair = Math.max(0, (c.coolRepair || 0) - dt2);
  if (c.coolRepair || c.hp >= (c.maxHP || 100) || c.ground < 3 || c.vel.lengthSq() > 6.25) {
    c.repair = 0;
    return false;
  }
  c.repair = (c.repair || 0) + dt2;
  if (c.repair + 1e-6 < 3) return false;
  c.hp = Math.min(c.maxHP || 100, c.hp + 22);
  c.coolRepair = 26;
  c.repair = 0;
  return true;
}

// race.mjs
global.self = global;
global.createImageBitmap = async () => ({});
var { field, humans } = workerData;
const city=workerData.opts?.arena||0, prefix=city===2?'usina':'distrito'
var bytes = city?gunzipSync(fs.readFileSync(prefix+'.bin')):fs.readFileSync("yard.glb");
var yard = (await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length), "")).scene;
var ground = yard.getObjectByName("Ground");
const layout=JSON.parse(fs.readFileSync(city?prefix+'.json':'solid.json'))
var solid=city===2?layout.blocks:layout;
const plan=city?streets(city===2?groundBlocks(solid):solid):null;if(!city)foundations(ground);
yard.updateMatrixWorld();
var floor = terrainHeight(ground);
var scene = new T11.Scene();
var props = [];
var V3 = (...p) => new T11.Vector3(...p);
if(!city){billboards(solid, floor);
for (const [x, z, yaw] of [[35, 41, Math.PI + 0.57], [-32, -57, 0.51]]) for (let sign of [-1, 1]) solid.push([x + 9.5 * sign * Math.cos(yaw), 4, z - 9.5 * sign * Math.sin(yaw), 2, 13, 2]);
}
locations((type, x, z) => {
  const o = new T11.Object3D();
  o.position.set(x, floor(x, z) + (type === "Fence" ? 0.94 : 0.69), z);
  props.push({ type, o, t: 0 });
});
var models = field.map(({ k }) => {
  const g = new T11.Group();
  g.userData.modelIndex = k;
  for (const name of ["Shock", "Link", "Steer", ...wheels_default[k].map((_, i) => "Wheel" + i)]) {
    const o = new T11.Group();
    o.name = name;
    if (name.startsWith("Wheel")) o.position.fromArray(wheels_default[k][+name.at(-1)]);
    g.add(o);
  }
  return g;
});
var sim = simulation(await Jolt(), yard, models, solid, scene);
var cars = sim.cars;
var contest = match(floor);
var draft = chase(solid, floor, yard.getObjectByName("Jumps"));
var noop = () => {
};
var dt = 1 / 60;
var frame = -90;
var events = [];
var serial = 0;
function burst(p, big) {
  events.push([++serial, ...p.toArray(), +big, frame]);
}
function damage(c, value, wall, type, source) {
  if (c.dead > 0 || !allow(c, source)) return;
  const before = c.hp + c.shield;
  c.repair = 0;
  absorb(c, value, wall ? "wall" : type);
  credit(contest, c, source, before);
  if (c.hp > 0) return;
  contest.drop(c);
  burst(c.p, true);
  c.dead = c.out ? 999 : contest.mode ? 4 : 2;
  c.group.visible = false;
  c.park();
  restoreHull(c);
  if (source && source !== c) source.score += 5;
}
function hit(c, a) {
  a.o.visible = false;
  a.t = 14;
  c.score++;
  const big = a.type === "Barrel";
  burst(a.o.position, big);
  if (big) {
    for (const t of cars) if (t.group.visible && t.p.distanceTo(a.o.position) < 5.1) {
      t.force(V3(0, 14, 0));
      damage(t, 14, false, "weapon", c);
    }
  }
}
var gun = weapons({ scene, cars, kit: () => new T11.Group(), props, solid, hit, damage, sound: noop, burst, particle: noop, msg: noop, floor, player: () => null, ground, yard });
contest.reset(cars[0], cars[1], true, cars, workerData.opts);
gun.reset(contest.mode);if(city){placeItems(props,floor,city,true);placeItems(gun.boxes,floor,city)}
gun.boxes[0].o.position.set(23, floor(23, -9) + 0.98, -9);
cars.forEach((c, i) => {
  startCar(c, i);
  restoreHull(c);
  gun.equip(c, loads[field[i].gear]);
  Object.assign(c, { score: 0, epoch: 0, ack: 0, charge: 0, rest: 0, surge: 0, wallDistance: 240, recharge: 0, repair: 0, coolRepair: 0, enemy: cars[(i + 1) % cars.length] });
  if (i < humans) c.command = {};
});
for (let i = 0; i < 45; i++) sim.step();
parentPort.on("message", ({ i, cmd, out }) => {
  const c = cars[i];
  if (out) {
    c.command = null;
    return;
  }
  const prev = c.command || {};
  c.command = { ...cmd, at: frame, special: cmd.special || prev.special, alt: cmd.alt || prev.alt, dodge: cmd.dodge || prev.dodge, reset: cmd.reset || prev.reset };
});
function tick() {
  if (++frame < 0) return;
  for (const c of cars) {
    if (c.out) continue;
    if (c.dead > 0) {
      c.dead -= dt;
      if (c.dead > 0) continue;
      respawn(c, cars);
      c.epoch++;
    }
    let a = c.command;
    if (a && frame - a.at > 48) a = c.command = {};
    const lock = a && cars[a.target];
    c.enemy = lock && lock !== c && !ally(c, lock) && lock.group.visible && gun.clear(c, lock) ? lock : targetFor(c, contest) || cars.find((e) => e !== c && !ally(c, e));
    if (a) {
      if (a.reset && !contest.sudden && frame >= (c.resetAt || 0)) {
        contest.drop(c);
        respawn(c, cars, true);
        c.epoch++;
        c.resetAt = frame + 180;
      }
      c.ack = a.seq ? Math.min(a.seq + frame - a.at - 1, a.seq + 14) : 0;
      c.dodgeRequest = a.dodge || 0;
      a.lock = void 0;
      if (a.target === c.enemy.slot) {
        const delta = c.enemy.p.clone().sub(c.p);
        if (delta.length() <= 135 && delta.normalize().dot(c.dir) > (c.kind === "Missile" ? 0.45 : 0.925) && gun.clear(c, c.enemy)) a.lock = c.enemy;
      }
      c.input(a.gas || 0, a.turn || 0, a.brake, a.boost, a.stop);
      draft(c, dt, a.gas, a.brake);
    } else pilot(c, contest, solid, dt);
    c.before.copy(c.vel);
  }
  sim.step(true);
  for (const c of cars) if (c.dead <= 0) {
    c.wallDistance = clearance(c);
    if (c.wallDistance <= 0) c.rebound(c.wallDistance);
    workshop(c, dt);
  }
  gun.step(dt, frame * dt);
  impacts(cars, frame * dt, damage, burst, sound);
  for (const c of cars) if (c.command) Object.assign(c.command, { special: false, alt: false, reset: false, dodge: 0 });
  for (const a of props) {
    if (a.t > 0) {
      a.t -= dt;
      if (a.t <= 0) a.o.visible = true;
      continue;
    }
    for (const c of cars) if (c.dead <= 0 && c.vel.length() > 1.7 && a.o.position.distanceToSquared(c.p) < 24) {
      const p = a.o.position.clone().sub(c.p).applyQuaternion(c.group.quaternion.clone().invert());
      if (Math.abs(p.x) < (a.type === "Fence" ? 2.75 : c.k ? 1.96 : 1.58) && Math.abs(p.z) < (c.k ? 2.92 : 2.43) && Math.abs(p.y) < (c.k ? 1.78 : 1.24)) {
        hit(c, a);
        break;
      }
    }
  }
  contest.step(dt);
}
function sound() {
}
function packet() {
  events = events.filter((e) => frame - e[5] < 24);
  const state = cars.map((c) => [...c.p.toArray(), ...c.group.quaternion.toArray(), ...c.vel.toArray(), c.angle, c.hp, c.shield, c.boost, c.ammo, c.kind, c.specialCD, c.dead, c.possession, c.epoch, c.ack, +c.nitro, +!!c.brakeLight, c.score, c.heat, +c.hot, c.recharge, c.wallDistance, c.ground, c.charge, c.surge, c.rest, c.repair, c.coolRepair, c.dodgeTicks]);
  const shots = [];
  gun.rounds.forEach((r, i) => {
    if (r.life > 0) shots.push([i, ...r.o.position.toArray(), ...r.v.toArray(), r.o.scale.x, r.owner.slot]);
  });
  const hidden = (list) => list.flatMap((a, i) => a.o.visible ? [] : [i]);
  const data = { dents: cars.map((c) => c.dents), rules: contest.mode ? pack(contest) : null, frame, state, shots, events, boxes: hidden(gun.boxes), props: hidden(props), holder: cars.indexOf(contest.holder), spot: contest.spot.toArray(), win: cars.indexOf(contest.winner) };
  parentPort.postMessage({ done: !!contest.winner, data: JSON.stringify(data, (_, v2) => typeof v2 === "number" ? Math.round(v2 * 1e4) / 1e4 : v2) });
}
var then = performance.now();
var timer = setInterval(() => {
  const now = performance.now();
  then = Math.max(then, now - 200);
  let pending = false;
  while (then < now && !contest.winner) {
    then += 1e3 / 60;
    tick();
    if (frame % 3 === 0) pending = true;
  }
  if (pending || contest.winner) packet();
  if (contest.winner) clearInterval(timer);
}, 8);
