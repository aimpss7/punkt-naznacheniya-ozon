// Screen-space feedback follows the actual collected world position.
// It never participates in scoring or intercepts steering.
export function createPickupFX(frame, counter, comboLabel) {
  const layer = document.createElement('div');
  layer.className = 'pickup-effects';
  layer.setAttribute('aria-hidden', 'true');
  frame.append(layer);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const active = new Set();
  function play(node, frames, duration, remove = false) {
    const animation = node.animate(frames, {duration, easing:'ease-out'});
    active.add(animation);
    const clean = () => {active.delete(animation); if(remove) node.remove();};
    animation.onfinish = clean;
    animation.oncancel = clean;
    return animation;
  }
  function pulse(node, big = false) {
    node.getAnimations().forEach(a => a.cancel());
    play(node, [
      {scale:'1', filter:'brightness(1)'},
      {scale:big?'1.12':'1.08', filter:'brightness(1.1)', offset:.25},
      {scale:'1', filter:'brightness(1)'}
    ], reduced.matches?100:160);
  }
  function collect(ndc, streak) {
    pulse(counter);
    if(streak > 0 && streak % 5 === 0) pulse(comboLabel, true);
    if(reduced.matches) return;
    // Cap simultaneous flights during a dense chain or a simulated fast-forward.
    if(layer.childElementCount >= 12) return;
    const w=frame.clientWidth,h=frame.clientHeight;
    const x=(ndc.x*.5+.5)*w,y=(-ndc.y*.5+.5)*h;
    if(!Number.isFinite(x+y)||ndc.z>1||ndc.z< -1) return;
    const label=document.createElement('span');
    label.className='pickup-label';label.textContent='+1';
    label.style.left=x+'px';label.style.top=y+'px';layer.append(label);
    play(label,[
      {transform:'translate(-50%,-50%)',opacity:1},
      {transform:'translate(-50%,calc(-50% - 18px))',opacity:0}
    ],320,true);
  }
  function clear(){for(const a of [...active]) a.cancel();layer.replaceChildren();}
  function pause(value){for(const a of active) value?a.pause():a.play();}
  return {collect, clear, pause};
}
