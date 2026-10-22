import {LANES} from './core/constants.js';

// jumpHeight measures truck wheels above its .05m root offset; traffic bases sit .03m.
export function trafficRoofHeight(obstacle){
 return obstacle.size.y+(obstacle.mesh?.position.y??.03)-.05;
}

/** Call AFTER vertical integration + obstacle movement, BEFORE collision handling.
 * Returns {obstacle,height} or null. Does not mutate physics or accept side impacts.
 * previousHeight is the player's jumpHeight before this simulation substep.
 */
export function detectTrafficSupport(obstacles,state,previousHeight=state.jumpHeight){
 if(state.jumpVelocity>0)return null;
 let best=null;
 for(const o of obstacles){
  if(o.kind!=='traffic'||!o.size||o.mesh?.visible===false)continue;
  const centerX=o.mesh?.position.x??LANES[o.lane+1];
  // A descending wheel can land before the truck centre reaches the roof.
  // Use wheel contacts (not the larger body collision envelope).
  if(Math.abs(state.x-centerX)>o.size.x/2+.35)continue;
  // Match the longitudinal collision footprint: a shorter support window
  // creates a false rear/front hit while the wheels are entering or leaving.
  if(Math.abs(o.z)>o.size.z/2+1.6)continue;
  const height=trafficRoofHeight(o);
  // Descending sweep crosses the roof plane. Ground-level side contact cannot snap up.
  // Small tyre/contact slop tolerates discrete steps; never lift ground-level
  // side entry onto a roof. The descending sweep must still reach its plane.
  if(previousHeight<height-.12||state.jumpHeight>height+.025)continue;
  if(!best||height>best.height)best={obstacle:o,height};
 }
 return best;
}

/** Bind returned positions to obstacle motion each frame; never move as road coins. */
export function trafficRoofRewardPositions(obstacle,count=2){
 if(obstacle.kind!=='traffic'||!obstacle.size)return [];
 const n=Math.max(0,Math.min(3,Math.floor(count))),span=Math.max(0,obstacle.size.z/2-.7);
 return Array.from({length:n},(_,i)=>({
  lane:obstacle.lane,x:obstacle.mesh?.position.x??LANES[obstacle.lane+1],
  localZ:n===1?0:(i/(n-1)*2-1)*Math.min(span,1.2),
  y:trafficRoofHeight(obstacle)+1.25,carrierId:obstacle.id,
 }));
}
