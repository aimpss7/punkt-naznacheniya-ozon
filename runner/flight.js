export const FLIGHT_SECONDS=6;
export function flightHeight(remaining) {
  const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
  return 5*Math.min(smooth((FLIGHT_SECONDS-remaining)/.7),smooth(remaining/.9));
}
