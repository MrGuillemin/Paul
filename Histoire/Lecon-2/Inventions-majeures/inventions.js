'use strict';
(() => {
const engine=window.RevisionEngine;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let level=1,dragged=null;
const matches=(q,value)=>[q.answer,...q.aliases||[]].some(a=>engine.norm(a)===engine.norm(value));
const timelineCorrection=(q,item)=>item.result===true||item.errors>=2?`<p class="small">Frise corrigée · Repères de la fiche</p><ol class="h4-frieze">${q.items.map(x=>`<li><strong>${x.year}</strong><span>${esc(x.name)}</span></li>`).join('')}</ol>`:'';
engine.registerType('h4timeline',{
 fresh(q){const ids=engine.shuffle(q.items.map(x=>x.id));if(ids.every((id,i)=>id===q.answer[i]))ids.reverse();return ids;},
 empty(q,a){return a.length!==q.items.length;},
 correct(q,a){return a.length===q.answer.length&&a.every((id,i)=>id===q.answer[i]);},
 hint:q=>q.hint,
 render(q,item,i){return `<ol class="h4-order" aria-label="Inventions à classer">${item.answer.map((id,pos)=>{const x=q.items.find(x=>x.id===id);return `<li draggable="true" data-h4-row="${i}" data-position="${pos}"><span>${esc(x.name)}${level===1?` <strong>(${x.year})</strong>`:''}</span><span class="h4-moves"><button class="secondary" data-h4-move="${i}" data-position="${pos}" data-direction="-1" aria-label="Monter : ${esc(x.name)}" ${pos===0?'disabled':''}>↑ Monter</button><button class="secondary" data-h4-move="${i}" data-position="${pos}" data-direction="1" aria-label="Descendre : ${esc(x.name)}" ${pos===item.answer.length-1?'disabled':''}>↓ Descendre</button></span></li>`;}).join('')}</ol><div class="h4-correction" id="h4-correction-${i}" aria-live="polite">${timelineCorrection(q,item)}</div>`;}
});
engine.registerType('h4picture',{
 fresh:()=>['','',''],
 empty:(q,a)=>a.length!==3||a.some(x=>!String(x).trim()),
 correct:(q,a)=>a.length===3&&matches(q,a[0])&&engine.norm(a[1]).replace(/ /g,'')===q.year&&engine.norm(a[2])===engine.norm(q.use),
 hint:()=> 'Observe les pièces de l’appareil. Distingue les appareils pour calculer, communiquer, produire de l’électricité, enregistrer des sons ou montrer des images.',
 render(q,item,i){return `<figure class="h4-picture"><img src="${esc(q.image)}" alt="Document historique : observe la forme et les pièces de cet appareil." loading="lazy" decoding="async"><figcaption>Appareil historique · Le repère demandé est celui du cahier. Sources et licences au bas de la page.</figcaption></figure><div class="h4-fields"><label for="picture-${i}-0">Quelle est cette invention ?<input type="text" id="picture-${i}-0" data-answer="${i}" data-sub="0" value="${esc(item.answer[0])}" autocomplete="off" spellcheck="false"></label><label for="picture-${i}-1">Quelle date est étudiée en classe ?<input type="text" inputmode="numeric" id="picture-${i}-1" data-answer="${i}" data-sub="1" value="${esc(item.answer[1])}" autocomplete="off"></label><label for="picture-${i}-2">À quoi sert-elle ?<select id="picture-${i}-2" data-answer="${i}" data-sub="2"><option value="">Choisir une utilisation…</option>${item.options.map(use=>`<option value="${esc(use)}" ${item.answer[2]===use?'selected':''}>${esc(use)}</option>`).join('')}</select></label></div><p class="small">Les trois réponses correctes rapportent un point.</p>`;}
});
// Each image question gets a shuffled set of use definitions without exposing its name or date.
// The shared engine draws q.options; the bank supplies all eleven uses for this custom type.
const api=engine.mount({root:document,bankURL:'questions.json'});
Object.assign(engine,api);
function current(){const s=api.getState();return s.bank?s:null;}
function prepare(){
 const s=current();if(!s)return;
 const items=s.sessions[s.current];
 document.querySelector('#timeline-tools').hidden=!items.some(it=>it.q.type==='h4timeline');
 if(s.current===2){
  const choices=engine.shuffle(items.map(it=>it.q.answer));
  items.forEach((item,i)=>{item.options=choices;const sel=document.querySelector(`#answer-${i}`);if(sel){sel.innerHTML='<option value="">Choisir…</option>'+choices.map(v=>`<option value="${esc(v)}" ${item.answer===v?'selected':''}>${esc(v)}</option>`).join('');}});
 }
 syncCorrections();
}
function syncCorrections(){const s=current();if(!s)return;s.sessions[s.current].forEach((item,i)=>{const target=document.querySelector(`#h4-correction-${i}`);if(target)target.innerHTML=timelineCorrection(item.q,item);});}
function move(i,from,to){
 const s=current();if(!s)return;const item=s.sessions[s.current][i];if(item.q.type!=='h4timeline'||to<0||to>=item.answer.length)return;
 const answer=[...item.answer];const [id]=answer.splice(from,1);answer.splice(to,0,id);api.setAnswer(i,answer);const y=scrollY;api.refresh();scrollTo(0,y);
 document.querySelector(`[data-h4-move="${i}"][data-position="${to}"]:not(:disabled)`)?.focus({preventScroll:true});
}
document.addEventListener('revision:render',prepare);
document.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b)return;
 if(b.dataset.h4Level){level=Number(b.dataset.h4Level);document.querySelectorAll('[data-h4-level]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.h4Level)===level)));api.refresh();b.focus();}
 if(b.dataset.h4Move!==undefined)move(Number(b.dataset.h4Move),Number(b.dataset.position),Number(b.dataset.position)+Number(b.dataset.direction));
 if(b.dataset.retry!==undefined){const s=current();if(s)s.sessions[s.current][Number(b.dataset.retry)].errors=0;}
 syncCorrections();
});
document.addEventListener('keydown',event=>{if(event.key==='Enter')queueMicrotask(syncCorrections);});
document.addEventListener('input',syncCorrections);
document.addEventListener('dragstart',event=>{const row=event.target.closest('[data-h4-row]');if(!row)return;dragged={i:Number(row.dataset.h4Row),pos:Number(row.dataset.position)};event.dataTransfer.effectAllowed='move';event.dataTransfer.setData('text/plain',JSON.stringify(dragged));});
document.addEventListener('dragover',event=>{const row=event.target.closest('[data-h4-row]');if(dragged&&row&&Number(row.dataset.h4Row)===dragged.i){event.preventDefault();event.dataTransfer.dropEffect='move';}});
document.addEventListener('drop',event=>{const row=event.target.closest('[data-h4-row]');if(!dragged||!row||Number(row.dataset.h4Row)!==dragged.i)return;event.preventDefault();move(dragged.i,dragged.pos,Number(row.dataset.position));dragged=null;});
document.addEventListener('dragend',()=>{dragged=null;});
api.ready.then(prepare);
})();
