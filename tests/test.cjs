const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const path=require('node:path');const root=fs.existsSync(path.join(__dirname,'../dist'))?path.join(__dirname,'../dist'):path.join(__dirname,'..');
const E=require(path.join(root,'engine.js')),S=require(path.join(root,'scanner.js'));const ctx={window:{}};vm.createContext(ctx);
for(const f of ['questions.js','archive.js','i18n.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
const {DROP_QUESTIONS:q,DROP_ARCHIVE:a,DropText:text}=ctx.window;
assert.equal(q.length,318);assert.equal(a.length,1105);assert.equal(new Set(a.map(x=>x.id)).size,1105);
for(const lang of ['en','it','es','pt']){const p=E.pool(q,lang);assert(p.length>=10);assert.equal(E.round(p,'all').length,p.length);assert.equal(new Set(E.round(p,10).map(x=>x.id)).size,10);for(const k of Object.keys(text.en))assert.equal(typeof text[lang][k],'string')}
for(const item of q){assert(a.some(o=>o.id===item.id));assert.equal(item.wrong.length,3);assert.equal(new Set([item.correct,...item.wrong].map(x=>x.trim().toLowerCase())).size,4,`duplicate options ${item.id}`);const c=E.choices(item);assert.equal(c.filter(x=>x.correct).length,1);assert.equal(c.find(x=>x.correct).text,item.correct);for(const s of item.sources)assert(E.safeURL(s));}
assert.deepEqual(E.score([{correct:true},{correct:false},{correct:true}]),{correct:2,total:3,points:20,accuracy:67});
assert(E.validCard('https://example.test/Monster0005'));assert(E.validCard('Monster01'));assert(!E.validCard('Monster006'));assert(!E.validCard('https://example.test/'));assert(!E.safeURL('javascript:alert(1)'));
let stopped=0,detected=0,error='',permissionResolve;
const video={pause(){},play:async()=>{},readyState:2,videoWidth:100,videoHeight:100};
const canvas={getContext:()=>({drawImage(){},getImageData(){return {data:[],width:100,height:100}}})};
const media={getUserMedia:()=>new Promise(r=>permissionResolve=r)};
const stream={getTracks:()=>[{stop(){stopped++}}],getVideoTracks:()=>[]};
let payload='Monster001';
const scanner=S.create({video,canvas,decode:()=>({data:payload}),mediaDevices:media,onDetected:()=>detected++,onStatus(){},onError:e=>error=e,validate:E.validCard,loadImage:async()=>({width:100,height:100})});
(async()=>{const p=scanner.start();scanner.stop();permissionResolve(stream);await p;assert.equal(stopped,1);assert.equal(detected,0);await scanner.read({type:'image/png',size:100});assert.equal(detected,1);payload='https://invalid.test';await scanner.read({type:'image/png',size:100});assert.equal(error,'InvalidCard');assert.equal(detected,1);await scanner.read({type:'image/png',size:21*1024*1024});assert.equal(error,'ImageTooLarge');
const decoded=require(path.join(root,'vendor/jsQR-1.4.0.js'))(new Uint8ClampedArray(fs.readFileSync(path.join(__dirname,'card.rgba'))),290,290);assert.equal(decoded.data,'Monster001');
console.log('PASS: complete bank integrity, language coverage, shuffled answers, round uniqueness, scoring, QR validation, cancellation cleanup, image guards, and real QR decoding.');})().catch(e=>{console.error(e);process.exit(1)});
