(function(root){'use strict';
function shuffle(items,random=Math.random){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function pool(data,lang){return data.filter(q=>q.lang===lang)}
function round(data,size,random=Math.random){return shuffle(data,random).slice(0,size==='all'?data.length:Math.max(1,Number(size)||5))}
function choices(q,random=Math.random){return shuffle([{text:q.correct,correct:true},...q.wrong.map(text=>({text,correct:false}))],random)}
function score(h){const correct=h.filter(x=>x.correct).length;return {correct,total:h.length,points:correct*10,accuracy:h.length?Math.round(correct/h.length*100):0}}
function validCard(payload){return typeof payload==='string'&&/Monster0+[1-5]/.test(payload)}
function safeURL(u){try{const url=new URL(u);return /^https?:$/.test(url.protocol)?url.href:null}catch{return null}}
const api={shuffle,pool,round,choices,score,validCard,safeURL};root.DropEngine=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof window==='undefined'?globalThis:window);
