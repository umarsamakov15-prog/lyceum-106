// Isometric illustration of a modern educational building.
const fs = require('node:fs');
const P = (x,y,z) => [220 + (x-y)*.83, 285 + (x+y)*.36-z];
const points = a => a.map(v=>P(...v).map(n=>n.toFixed(1)).join(',')).join(' ');
const poly = (a,fill,stroke='#526d40',w=1) => `<polygon points="${points(a)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const line = (a,b,c='#71934e',w=1) => {let [x,y]=P(...a),[u,v]=P(...b);return `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" fill="none"/>`};
let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 460"><defs>
<linearGradient id="roof" x2="1" y2="1"><stop stop-color="#526b3b"/><stop offset="1" stop-color="#263623"/></linearGradient>
<linearGradient id="front" x2="0" y2="1"><stop stop-color="#364c2c"/><stop offset="1" stop-color="#1c2b20"/></linearGradient>
<linearGradient id="glass" x2="1" y2="1"><stop stop-color="#b9f76d"/><stop offset=".48" stop-color="#618f40"/><stop offset="1" stop-color="#314b2a"/></linearGradient>
<pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#a9e563" opacity=".3"/></pattern>
</defs><rect width="600" height="400" fill="url(#dots)"/>
<g opacity=".5"><circle cx="305" cy="225" r="172" stroke="#6b8947" fill="none"/><circle cx="305" cy="225" r="147" stroke="#6b8947" stroke-dasharray="4 7" fill="none"/></g>`;
// Shift projection into the illustration canvas.
s += '<g transform="translate(38 -10)">';
s += poly([[-18,-12,0],[294,-12,0],[294,164,0],[-18,164,0]],'#263222','#608141');
for(let x=0;x<295;x+=20) s+=line([x,-12,0],[x,164,0],'#435b33',.7);
for(let y=0;y<165;y+=20) s+=line([-18,y,0],[294,y,0],'#435b33',.7);
function building(x,y,w,d,h,levels) {
  let a=x+w,b=y+d;
  let out=poly([[x,b,0],[a,b,0],[a,b,h],[x,b,h]],'url(#front)');
  out+=poly([[a,y,0],[a,b,0],[a,b,h],[a,y,h]],'#273a26');
  out+=poly([[x,y,h],[a,y,h],[a,b,h],[x,b,h]],'url(#roof)','#a2d65a',1.5);
  out+=poly([[x+5,y+5,h+1],[a-5,y+5,h+1],[a-5,b-5,h+1],[x+5,b-5,h+1]],'none','#819f51');
  for(let j=0;j<levels;j++){
    let z=9+j*(h-10)/levels, top=z+(h-10)/levels-8;
    for(let i=0;i<Math.floor(w/15);i++){
      let l=x+5+i*15;
      out+=poly([[l,b,z],[l+10,b,z],[l+10,b,top],[l,b,top]],'url(#glass)','#8bb54f',.7);
      out+=line([l+2,b,z+2],[l+8,b,top-2],'#a6cf69',.5);
    }
    for(let i=0;i<Math.floor(d/14);i++){
      let l=y+4+i*14;
      out+=poly([[a,l,z],[a,l+9,z],[a,l+9,top],[a,l,top]],'#52773b','#75984a',.7);
    }
    out+=line([x,b,top+3],[a,b,top+3],'#9cbd62',1.4);
  }
  return out;
}
s+=building(20,10,205,67,116,4);
s+=building(21,77,72,50,76,3);
s+=building(116,77,112,39,57,2);
s+=poly([[146,115,0],[177,115,0],[177,115,28],[146,115,28]],'#19251b','#a6db60',1.5);
s+=line([162,115,0],[162,115,28],'#a6db60');
// Roof equipment and landscaping.
for(let x=42;x<210;x+=38) {
  s+=poly([[x,24,117],[x+20,24,117],[x+20,43,117],[x,43,117]],'#34482b','#89ad50');
  for(let k=3;k<19;k+=4)s+=line([x+k,25,118],[x+k,42,118],'#789747',.7);
}
for(let [x,y] of [[-6,50],[-6,85],[5,132],[40,145],[75,145],[245,105],[260,72],[270,35]]) {
  s+=line([x,y,0],[x,y,19],'#92b85b',2);
  let [u,v]=P(x,y,23);
  s+=`<path d="M${u} ${v-13}l-9 14 9 6 9-6z" fill="#456831" stroke="#8eb950"/><path d="M${u} ${v-13}v20" stroke="#83ac49"/>`;
}
s+='</g><g fill="#b0e56b" font-family="Arial,sans-serif" font-size="9" letter-spacing="2" opacity=".8"><text x="24" y="27">PL / 106</text><text x="455" y="438">CAMPUS  •  01</text></g></svg>';
fs.writeFileSync('campus.svg',s);
