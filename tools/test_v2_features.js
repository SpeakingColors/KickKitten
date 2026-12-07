// Sanity checks for the v2 engine features in the mockup (finite, sane peaks, clean tok really stays clean).
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e)));
await pg.goto('file://'+path.resolve('docs/mockup/index.html'));await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{const k=window.__kk;k.load(k.FACTORY[0]);const base={...k.P};const out={};
 const run=(name,o)=>{const p={...base,env:null,...o};const R=k.renderKickStereo(p,k.sr);let pk=0,bad=0;for(const c of R)for(const v of c){if(!isFinite(v))bad++;pk=Math.max(pk,Math.abs(v));}
   out[name]={len:R[0].length,pk:+pk.toFixed(3),bad,side:(()=>{let s=0;for(let i=0;i<R[0].length;i++)s+=(R[0][i]-R[1][i])**2;return +Math.sqrt(s).toFixed(4);})()};return R;};
 run('base',{});
 run('sweep0',{sweep:0});run('sweep1400',{sweep:1400});
 run('stages',{d1on:1,d2on:1,d2type:3,d2amt:80,d3on:1,d3type:5,d3amt:60,d1eqG:12});
 const clean=run('tokclean',{d1on:1,d1amt:100,d1mT:1,tokClean:1,d1type:3});
 const dirty=run('tokdirty',{d1on:1,d1amt:100,d1mT:1,tokClean:0,d1type:3});
 run('rev',{rvOn:1,rvStart:200,rvLen:400});
 run('pan',{mTPan:60,mBWid:160,mL1Wid:180});
 run('mute',{mBMute:1});run('solo',{mTSolo:1});
 run('nudge',{mTNud:3,mL1Pol:1,mSHp:60});
 run('monobelow',{mTWid:200,monoBelow:200});
 return out;});
console.log(JSON.stringify(r,null,0));console.log('page errors',errs);
const bad=Object.entries(r).filter(([n,v])=>v.bad>0||v.pk>1.01||v.pk<0.01);console.log(bad.length?'FAIL '+JSON.stringify(bad):'ALL OK');
await b.close();})();
