// The hand can turn farther than the rim. Compress only the side where
// overtravel occurred, so reversing immediately moves the rim while the
// original neutral hand position still means straight ahead.
export function grabAngle(hand,polar,wheel){
 hand.reference=polar-wheel
 hand.travel=wheel
 hand.peak=0
}
export function steeringTarget(hand,polar,limit){
 const step=polar-hand.reference-hand.travel
 hand.travel+=Math.atan2(Math.sin(step),Math.cos(step))
 const raw=hand.travel
 if(raw*hand.peak<=0)hand.peak=0
 if(Math.abs(raw)>Math.max(limit,Math.abs(hand.peak)))hand.peak=raw
 return hand.peak?raw*limit/Math.abs(hand.peak):raw
}
