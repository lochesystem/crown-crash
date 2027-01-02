// Capture once. The physical controller can drift away from the wheel while
// the rendered hand remains at the original grip point on the rotating rim.
const radius=.181, cosTilt=Math.cos(.29)
const ranges=[66,46,32].map(deg=>deg*Math.PI/180)

export function grabAngle(hand,polar,wheel){
 hand.startX=hand.pos.x
 hand.startY=hand.pos.y
 hand.cos=Math.cos(polar)
 hand.sin=Math.sin(polar)
 hand.initial=wheel
 hand.travel=hand.peak=0
 hand.slide=false
 hand.intent=0
 hand.lead=wheel
 hand.target=wheel
}

export function steeringTarget(hand,limit,setting,dt){
 // Measure horizontal and vertical displacement in seated space. Projecting
 // controller depth onto the tilted rim would turn a pull into a steering input.
 const x=hand.pos.x-hand.startX,y=(hand.pos.y-hand.startY)/cosTilt
 const along=(y*hand.cos-x*hand.sin)/radius
 const radial=1+(x*hand.cos+y*hand.sin)/radius
 // A straight reach through the hub has no defined polar angle. Keep a
 // virtual lever arm until the hand moves back out, even across the centre.
 if(radial>.81)hand.slide=false
 if(radial<.56&&Math.abs(along)<.57&&Math.abs(hand.travel)<1.1)hand.slide=true
 const arm=hand.slide?Math.max(.72,radial):Math.min(1,radial)
 const angle=Math.atan2(along,arm)
 const step=angle-hand.travel
 const delta=Math.atan2(Math.sin(step),Math.cos(step))
 hand.travel+=delta
 const range=ranges[setting]??ranges[1]
 // Straight strokes need less travel. Preserve polar motion on large arcs.
 const gain=1+.54*Math.max(0,Math.min(.7,Math.hypot(arm,along)-1))
 const request=hand.initial+hand.travel*gain*limit/range
 // With no physical stop, track the furthest point on each side. The first
 // movement back reduces steering, and the original grip still centres it.
 if(request*hand.peak<=0)hand.peak=0
 if(Math.abs(request)>Math.max(limit,Math.abs(hand.peak)))hand.peak=request
 const target=hand.peak?request*limit/Math.abs(hand.peak):request
 // Measure intentional travel, not frame-to-frame controller jitter.
 const movement=Math.abs(target-hand.lead)
 if(movement>.025){
  hand.intent=Math.max(hand.intent,movement)
  hand.lead=target
 }
 hand.intent*=Math.exp(-dt*6)
 hand.target=target
 return target
}

// Let the moving hand drive while a resting second hand stays on the rim.
// Keep the lead at rest to avoid drifting back toward an idle controller.
export function handWeight(hand){
 return hand.intent*hand.intent
}
