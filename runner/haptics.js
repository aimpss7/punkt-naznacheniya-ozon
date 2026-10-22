export function impactVibration(kind,fatal=false){
 if(document.hidden||typeof navigator.vibrate!=='function')return false;
 return navigator.vibrate(fatal?[80,40,140]:kind==='pothole'?18:kind==='traffic'?[35,20,60]:[22,18,30]);
}
