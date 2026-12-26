const fs = require('node:fs');
const path = require('node:path');
const dest = path.join(__dirname, '..', 'public', 'art');
fs.mkdirSync(dest, { recursive: true });
let seed = 47;
function rand() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
const palettes = [
  ['wild','101329','414578','b99aff','8b69ea','304d68','192b49','79e5d5'],
  ['verdant','10282c','28605b','a7e4b1','60b991','326c59','183e37','91f3b1'],
  ['ember','291727','70333d','ffab6c','eb7049','64323a','321d2a','ffd292'],
  ['frost','13283e','426784','b1eaff','7cbde9','406583','213c58','d0f5ff'],
  ['dusk','1e2034','454063','b8a0db','8772b0','41425e','28293f','c7e3a6'],
  ['celestia','201a40','554985','e5bcff','ad83e8','554c86','302a58','ffd7a7']
];
for (const [name,sky,horizon,moon,glow,mid,dark,light] of palettes) {
  const c = x => '#' + x;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 670" preserveAspectRatio="xMidYMid slice">
  <defs>
  <linearGradient id="sky" x2=".2" y2="1"><stop stop-color="${c(sky)}"/><stop offset=".55" stop-color="${c(horizon)}"/><stop offset="1" stop-color="${c(dark)}"/></linearGradient>
  <radialGradient id="halo"><stop stop-color="${c(moon)}" stop-opacity=".65"/><stop offset=".45" stop-color="${c(glow)}" stop-opacity=".23"/><stop offset="1" stop-color="${c(glow)}" stop-opacity="0"/></radialGradient>
  <linearGradient id="stone" x2=".35" y2="1"><stop stop-color="${c(mid)}"/><stop offset="1" stop-color="#11192c"/></linearGradient>
  <linearGradient id="beam" x2="0" y2="1"><stop stop-color="${c(light)}" stop-opacity=".65"/><stop offset="1" stop-color="${c(light)}" stop-opacity="0"/></linearGradient>
  <filter id="blur"><feGaussianBlur stdDeviation="12"/></filter>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".68" numOctaves="3" stitchTiles="stitch"/></filter>
  </defs><path fill="url(#sky)" d="M0 0H1000V670H0Z"/>
  <circle cx="695" cy="190" r="250" fill="url(#halo)"/>
  <circle cx="695" cy="190" r="83" fill="${c(moon)}" opacity=".9"/>
  <circle cx="695" cy="190" r="94" fill="none" stroke="${c(moon)}" opacity=".25"/> `;
  for(let i=0;i<230;i++){let x=rand()*1000,y=rand()*380,r=rand()*1.5+.25;s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#eee3ff" opacity="${rand()*.65+.15}"/>`;}
  for(let k=0;k<4;k++){
    let base=320+k*49, pts=[[-30,670],[-30,base]];
    for(let x=-20;x<=1040;x+=24) pts.push([x,base-rand()*(75-k*9)+Math.sin(x/85+k)*25]);
    pts.push([1040,670]);s+=`<path d="M${pts.map(p=>p.join(',')).join(' L')}Z" fill="${c(k<2?mid:dark)}" opacity="${.36+k*.17}"/>`;
  }
  function island(x,y,w,h) {
    let p=[[x-w*.5,y],[x-w*.39,y-9],[x-w*.12,y-14],[x+w*.15,y-9],[x+w*.42,y-5],[x+w*.5,y+4],[x+w*.3,y+h*.38],[x+w*.17,y+h*.54],[x+w*.06,y+h],[x-w*.1,y+h*.78],[x-w*.23,y+h*.49],[x-w*.38,y+h*.32]];
    let q=`M${p.map(a=>a.join(',')).join(' L')}Z`;
    s+=`<path d="${q}" fill="url(#stone)" stroke="${c(mid)}" stroke-width="1.5"/><path d="M${x-w*.5},${y} Q${x},${y-29} ${x+w*.5},${y+4} Q${x},${y+14} ${x-w*.5},${y}Z" fill="${c(mid)}"/>`;
    for(let i=0;i<12;i++){let xx=x+(rand()-.5)*w*.75;s+=`<path d="M${xx},${y+7} l${(x-xx)*.3},${h*(.2+rand()*.4)} l-8,-18Z" fill="#101729" opacity=".35"/>`;}
  }
  island(190,316,140,64); island(900,275,105,55); island(550,287,83,37);
  island(590,464,630,190);
  function pine(x,y,h,col){s+=`<path d="M${x},${y-h} l${h*.22},${h*.39} h-${h*.12} l${h*.22},${h*.29} h-${h*.15} l${h*.19},${h*.25} h-${h*.32} v${h*.12} h-${h*.08} v-${h*.12} h-${h*.3} l${h*.19},-${h*.25} h-${h*.14} l${h*.2},-${h*.29} h-${h*.12}Z" fill="${col}"/>`;}
  for(let i=0;i<55;i++){let x=300+rand()*570,y=455+rand()*14,h=18+rand()*63;pine(x,y,h,rand()>.5?c(dark):c(mid));}
  s+=`<path d="M535 449 L535 350 Q541 297 586 291 Q631 302 638 350 L638 449" fill="none" stroke="#18253a" stroke-width="24"/>
  <path d="M537 444 L537 352 Q544 307 586 300 Q626 309 634 352 L634 444" fill="none" stroke="${c(mid)}" stroke-width="12"/>
  <path d="M549 440 L549 353 Q555 319 586 312 Q615 321 622 353 L622 440" fill="none" stroke="${c(light)}" stroke-width="3" opacity=".9"/>
  <path d="M552 440 V353 Q557 323 586 316 Q616 329 619 353 V440Z" fill="url(#beam)" opacity=".7"/>
  <ellipse cx="587" cy="449" rx="63" ry="9" fill="${c(light)}" opacity=".5" filter="url(#blur)"/>
  <path d="M571 443 Q607 458 630 470 Q656 489 630 535 L618 590" fill="none" stroke="${c(light)}" stroke-width="5" opacity=".68"/>
  <path d="M571 443 Q607 458 630 470 Q656 489 630 535 L618 590" fill="none" stroke="${c(light)}" stroke-width="15" opacity=".3" filter="url(#blur)"/>`;
  if(name==='ember'){
    s+=`<path d="M45 370 180 125 270 250 335 370Z" fill="#392338" stroke="#a64b43" stroke-width="3"/><path d="m150 179 30-54 34 49-31-13-12 23-8-17Z" fill="#ffb479"/><path d="m181 143-9 43 27 47-11 27 44 66" fill="none" stroke="#fb8851" stroke-width="5"/>`;
  }
  if(name==='frost'){
    s+=`<path d="M20 335 160 123 249 258 312 337Z" fill="#567c9c"/><path d="m111 197 49-74 57 88-36-21-20 15-20-24Z" fill="#d5f1ff"/><path d="M315 462 Q530 449 850 463" fill="none" stroke="#c6edff" stroke-width="5"/>`;
  }
  if(name==='dusk'){
    s+=`<g fill="#34344c" stroke="#807a9c" stroke-width="2"><path d="M100 313v-88l18-14 18 14v88Z"/><path d="M142 313v-70h21v70Z"/><path d="M94 226h49v11H94Z"/></g><path d="M0 382 Q190 347 340 389 T690 390 T1000 370" stroke="#b7a6da" stroke-width="10" opacity=".18" fill="none"/>`;
  }
  if(name==='verdant'){
    s+=`<g fill="#183e37"><path d="M45 387 64 208 48 150 70 160 83 215 104 167 119 164 92 236 97 387Z"/><ellipse cx="76" cy="153" rx="82" ry="34"/><ellipse cx="15" cy="177" rx="65" ry="32"/><ellipse cx="120" cy="172" rx="61" ry="27"/></g>`;
  }
  if(name==='wild'||name==='celestia'){
    s+=`<g transform="translate(470 437)"><ellipse cx="0" cy="16" rx="28" ry="5" fill="#101729" opacity=".65"/><path d="M-17 2 Q-31-5-29-23 L-15-15 Q0-25 15-15 L29-24 Q29-4 18 3 Q20 19 0 19 Q-20 18-17 2Z" fill="#a994e6" stroke="#e1caff" stroke-width="1.4"/><path d="M-17-10 -25-18 -21-5M17-10 25-18 21-5" fill="#72d8d1"/><ellipse cx="-8" cy="0" rx="3" ry="4" fill="#21213c"/><ellipse cx="8" cy="0" rx="3" ry="4" fill="#21213c"/><path d="M-3 8 Q0 11 3 8" stroke="#4f3e76" fill="none" stroke-width="1.5"/></g>`;
  }
  for(let i=0;i<85;i++){let x=330+rand()*540,y=388+rand()*83;s+=`<circle cx="${x}" cy="${y}" r="${.6+rand()*1.7}" fill="${c(light)}" opacity="${.3+rand()*.6}"/>`;}
  s+=`<path d="M0 590 Q140 550 280 600 T560 605 T840 580 T1040 565 V670 H0Z" fill="${c(dark)}" opacity=".5"/>
  <path d="M0 0H1000V670H0Z" filter="url(#grain)" opacity=".085" style="mix-blend-mode:soft-light"/>
  </svg>`;
  fs.writeFileSync(path.join(dest,name+'.svg'),s);
}
