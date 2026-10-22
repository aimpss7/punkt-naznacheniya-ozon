// Authored action/reward phrases. Each row has a genuine dodge route;
// jumping/ramming offers the denser reward chain, not an unavoidable surprise.
const phrases=[
 {name:'pothole-jump',gap:32,reward:0,action:'jump',row:[{lane:0,kind:'pothole'},{lane:1,kind:'traffic'}]},
 {name:'jump-reward',gap:30,reward:0,action:'jump',row:[{lane:0,kind:'jump'},{lane:1,kind:'traffic'}]},
 {name:'weave-left',gap:24,reward:-1,row:[{lane:0,kind:'traffic'},{lane:1,kind:'traffic'}]},
 {name:'roof-hop',gap:42,reward:0,row:[{lane:0,kind:'traffic'},{lane:0,kind:'traffic',zOffset:-8}]},
 {name:'ram-reward',gap:34,reward:0,action:'ram',row:[{lane:0,kind:'ram'},{lane:-1,kind:'traffic'}]},
 {name:'overtake',gap:42,reward:0,row:[{lane:1,kind:'traffic',velocity:-5}]},
 {name:'weave-right',gap:26,reward:1,row:[{lane:0,kind:'traffic'},{lane:-1,kind:'traffic'}]},
 {name:'jump-reward',gap:30,reward:1,action:'jump',row:[{lane:1,kind:'jump'},{lane:0,kind:'traffic'}]},
 {name:'ram-reward',gap:34,reward:0,action:'ram',row:[{lane:0,kind:'ram'},{lane:1,kind:'traffic'}]},
 {name:'slow-truck',gap:42,reward:-1,row:[{lane:1,kind:'traffic',velocity:-5}]}
];
export function buildEncounters(length,route=1){
 const beats=[];let at=132,index=0;
 while(at<length-80){
   const phrase=phrases[index%phrases.length],mirror=route%2?1:-1;
   beats.push({...phrase,at,reward:phrase.reward*mirror,row:phrase.row.map(o=>({...o,lane:o.lane*mirror}))});
   at+=phrase.gap;index++;
 }
 // Keep a clear approach and exit around the optional elevated reward route.
 const roofAt=440;
 if(length>roofAt+120){
   const filtered=beats.filter(b=>Math.abs(b.at-roofAt)>45);
   filtered.push({name:'roof-route',at:roofAt,reward:0,action:'roof',row:[{lane:0,kind:'roof'}]});
   return filtered.sort((a,b)=>a.at-b.at);
 }
 return beats;
}
