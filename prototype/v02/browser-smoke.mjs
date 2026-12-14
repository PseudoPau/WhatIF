// Optional real-browser smoke test. Install Playwright separately in a disposable dev environment.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try{
const page=await browser.newPage({viewport:{width:1440,height:900}});
const errors=[];page.on('pageerror',e=>errors.push(String(e)));
await page.goto(process.env.WHATIF_URL||'http://127.0.0.1:4317/');
await page.getByRole('button',{name:'让它诞生',exact:true}).click();await page.getByRole('button',{name:'暂停',exact:true}).click();
for(let i=0;i<24;i++)await page.getByRole('button',{name:'单步',exact:true}).click();
const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('whatif-v02')));
let s=await state();assert.equal(s.journey,3);assert.equal(s.artifacts.length,3);
await page.getByRole('button',{name:/继续探索 ·/}).first().click();s=await state();assert.equal(s.focus.targetJourney,4);
await page.reload();assert.equal((await state()).artifacts.length,3);
assert.equal(errors.length,0,errors.join('\n'));
await page.screenshot({path:'whatif-desktop.png',fullPage:true});
await page.setViewportSize({width:390,height:844});await page.screenshot({path:'whatif-mobile.png',fullPage:true});
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
console.log('browser smoke passed');
}finally{await browser.close()}
