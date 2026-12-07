const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();
async function dump(file){const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e)));
 await pg.goto('file://'+path.resolve(file));await pg.waitForTimeout(1500);
 const o=await pg.evaluate(()=>{const k=window.__kk;const out=[];k.FACTORY.forEach(f=>{k.load(f);const r=Array.from(k.renderKick({...k.P},k.sr));out.push({n:f.name,r});});return out;});
 await pg.close();return {o,errs};}
const a=await dump('docs/mockups/versions/KickKitten-v1.1-before-v2.html'),c=await dump('docs/mockup/index.html');
console.log('errors v1',a.errs.length,'v2',c.errs.slice(0,3));
let worst=999;a.o.forEach((x,i)=>{const y=c.o[i];let n=x.r.length===y.r.length;let s=0,e=0;const L=Math.min(x.r.length,y.r.length);for(let j=0;j<L;j++){s+=x.r[j]**2;e+=(x.r[j]-y.r[j])**2;}
 const snr=10*Math.log10(s/(e+1e-30));worst=Math.min(worst,snr);if(!n||snr<100)console.log('PRESET',x.n,'lenmatch',n,'snr',snr.toFixed(1));});
console.log('presets',a.o.length,'worst SNR dB',worst.toFixed(1));await b.close();})();
