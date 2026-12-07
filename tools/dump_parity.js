// Dumps the mockup's renders of every factory preset (plus the full parameter set) for the C++ parity test.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
await pg.goto('file://'+process.cwd()+'/docs/mockup/index.html');await pg.waitForTimeout(900);
const o=await pg.evaluate(()=>{const k=window.__kk;const out=[];
 k.FACTORY.forEach(f=>{k.load(f);const p={...k.P};const r=Array.from(k.renderKick(p,k.sr));
  out.push({name:f.name,p,r});});
 k.load(k.FACTORY[0]);const base={...k.P};
 const V=[['v2 stages',{d1on:1,d2on:1,d2type:3,d2amt:80,d3on:1,d3type:5,d3amt:60,d1eqG:12,d3tone:8000,d3mix:60}],
  ['v2 clean tok',{d1on:1,d1amt:100,d1mT:1,tokClean:1,d1type:3}],['v2 dirty tok',{d1on:1,d1amt:100,d1mT:1,tokClean:0,d1type:2}],
  ['v2 reverse tail',{rvOn:1,rvStart:200,rvLen:400,rvHp:80}],['v2 sweep 0',{sweep:0}],['v2 sweep 1400',{sweep:1400}],
  ['v2 pan width',{mTPan:60,mBWid:160,mL1Wid:180,monoBelow:200}],['v2 mute solo nudge',{mBMute:1,mTNud:3,mL1Pol:1,mSHp:60,mL2Lp:6000}],
  ['bis d1',{d1on:1,d1amt:65,d1eqG:10}],['bis d2',{d2on:1,d2type:3,d2amt:70}],['bis d3',{d3on:1,d3type:5,d3amt:35}],['bis d12',{d1on:1,d1amt:65,d1eqG:10,d2on:1,d2type:3,d2amt:70}],['bis d23',{d2on:1,d2type:3,d2amt:70,d3on:1,d3type:5,d3amt:35}],['bis d13',{d1on:1,d1amt:65,d1eqG:10,d3on:1,d3type:5,d3amt:35}],['bis all',{d1on:1,d1amt:65,d1eqG:10,d2on:1,d2type:3,d2amt:70,d3on:1,d3type:5,d3amt:35}],['v2 solo click',{mTSolo:1}],['v2 type0',{d1on:1,d1type:0,d1amt:60}],['v2 type1',{d1on:1,d1type:1,d1amt:60}],['v2 type2',{d1on:1,d1type:2,d1amt:60}],['v2 type3',{d1on:1,d1type:3,d1amt:60}],['v2 type4',{d1on:1,d1type:4,d1amt:60}],['v2 type5',{d1on:1,d1type:5,d1amt:60}],['v2 style raw',{d1on:1,d1amt:65,d1eqG:10,d2on:1,d2type:3,d2amt:70,d3on:1,d3type:5,d3amt:35,tokClean:1,rvOn:1,decay:420,sweep:220}]];
 V.forEach(([name,o])=>{const p={...base,env:null,...o};const R=k.renderKickStereo(p,k.sr);out.push({name,p,r:Array.from(k.renderKick(p,k.sr)),L:Array.from(R[0]),R:Array.from(R[1])});});
 return {sr:k.sr,items:out};});
const keys=new Set();o.items.forEach(i=>Object.keys(i.p).forEach(k=>keys.add(k)));
fs.writeFileSync('tests/parity/keys.txt',[...keys].join('\n')+'\n');
let idx=[];
o.items.forEach((it,n)=>{
  const lines=[];for(const [k,v] of Object.entries(it.p)){if(k==='env'){lines.push('env '+(v?v.map(a=>a.join(',')).join(';'):'-'));}else if(typeof v==='number')lines.push(k+' '+v);}
  fs.writeFileSync(`tests/parity/p${n}.txt`,lines.join('\n')+'\n');
  fs.writeFileSync(`tests/parity/r${n}.f32`,Buffer.from(new Float32Array(it.r).buffer));if(it.L){fs.writeFileSync(`tests/parity/L${n}.f32`,Buffer.from(new Float32Array(it.L).buffer));fs.writeFileSync(`tests/parity/R${n}.f32`,Buffer.from(new Float32Array(it.R).buffer));}
  idx.push(n+' '+it.name);});
fs.writeFileSync('tests/parity/index.txt',o.sr+'\n'+idx.join('\n')+'\n');
console.log(o.items.length,'presets, sr',o.sr,'keys',[...keys].join(' '));await b.close();})();
