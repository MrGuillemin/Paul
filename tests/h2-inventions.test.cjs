const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'Histoire/Lecon-2/Inventions-majeures');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),b=read(path.join(dir,'questions.json')),knowledge=read(path.join(dir,'inventions.json')).inventions;
const c={document:{body:{dataset:{}},querySelector:()=>({addEventListener(){}}),addEventListener(){}},fetch:()=>new Promise(()=>{}),console};c.window=c;vm.createContext(c);for(const p of ['app.js','revision/engine.js','Histoire/Lecon-2/Inventions-majeures/inventions.js'])vm.runInContext(fs.readFileSync(path.join(root,p),'utf8'),c);const api=c.RevisionEngine;
const expected={pascaline:1642,pile:1799,telegraphe:1832,photo:1839,morse:1840,dynamo:1870,telephone:1876,phonographe:1877,vaccin:1885,cinema:1895,television:1931};
function answer(q){return q.type==='h4timeline'?q.answer:q.type==='h4picture'?[q.answer,q.year,q.use]:q.answer;}
test('11 repères exacts du cahier, aucune fusion télégraphe/morse, siècles corrects',()=>{
 assert.equal(knowledge.length,11);assert.deepEqual(Object.fromEntries(knowledge.map(x=>[x.id,x.year])),expected);for(const x of knowledge)assert.equal(x.century,Math.ceil(x.year/100));assert.equal(new Set(knowledge.map(x=>x.year)).size,11);
 for(const e of [b.exercises[0],b.exercises[1],b.exercises[2],b.exercises[6]])assert.deepEqual(new Set(e.questions.map(q=>q.invention)),new Set(Object.keys(expected)));
 const tele=b.exercises[1].questions.find(q=>q.invention==='telegraphe'),morse=b.exercises[1].questions.find(q=>q.invention==='morse');assert.equal(api.isCorrect(tele,'telegraphe en morse'),false);assert.equal(api.isCorrect(morse,'telegraphe'),false);
});
test('Toutes les corrections, variantes sans accents et majuscules ; refus des réponses fausses',()=>{
 const ids=[];assert.equal(b.expectedExercises,9);assert.deepEqual(b.exercises.map(e=>e.questions.length),[11,11,11,30,22,30,11,9,94]);
 for(const e of b.exercises){const prompts=new Set();for(const q of e.questions){ids.push(q.id);const fingerprint=JSON.stringify([q.prompt,q.context,q.items,q.image]);assert.ok(!prompts.has(fingerprint),q.id);prompts.add(fingerprint);assert.ok(q.hint&&q.explanation);assert.equal(api.isCorrect(q,answer(q)),true,q.id);for(const a of q.aliases||[]){if(q.type==='h4picture')assert.equal(api.isCorrect(q,[a,q.year,q.use]),true,q.id);else assert.equal(api.isCorrect(q,a),true,q.id);}
 if(q.type==='text')assert.equal(api.isCorrect(q,q.answer.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase()),true,q.id);
 assert.equal(api.isCorrect(q,q.type==='h4timeline'?[...q.answer].reverse():q.type==='h4picture'?['erreur',q.year,q.use]:'erreur'),false,q.id);
 if(q.type==='h4picture'){assert.equal(api.isCorrect(q,[q.answer,'2000',q.use]),false);assert.equal(api.isCorrect(q,[q.answer,q.year,'Parler à distance'===q.use?'Effectuer des calculs':'Parler à distance']),false);}
 }}assert.equal(new Set(ids).size,ids.length);
});
test('30 affirmations distinctes et équilibrées, 22 usages dans les deux sens',()=>{
 const tf=b.exercises[5].questions;assert.equal(tf.filter(q=>q.answer==='Vrai').length,15);assert.equal(tf.filter(q=>q.answer==='Faux').length,15);assert.equal(new Set(tf.map(q=>q.prompt)).size,30);assert.equal(b.exercises[4].questions.length,22);
 for(const x of knowledge){const qs=b.exercises[4].questions.filter(q=>q.invention===x.id);assert.equal(qs.length,2);assert.equal(qs[0].answer,x.use);assert.equal(qs[1].answer,x.name);}
});
test('Frises : 30 groupes uniques, cinq repères ordonnés et mélange de départ',()=>{
 const groups=new Set();for(const q of b.exercises[3].questions){assert.equal(q.items.length,5);assert.equal(new Set(q.items.map(x=>x.id)).size,5);assert.deepEqual(q.items.map(x=>x.year),q.items.map(x=>x.year).sort((a,b)=>a-b));groups.add(q.answer.join(','));for(let n=0;n<20;n++){const [item]=api.draw([q],[],1);assert.equal(new Set(item.answer).size,5);assert.notDeepEqual(Array.from(item.answer),q.answer);assert.equal(api.isCorrect(q,item.answer),false);}}assert.equal(groups.size,30);
});
test('Tirages : tailles réelles, renouvellement, six compétences au bilan, majorité de saisies',()=>{
 for(const e of b.exercises){let old=[];for(let n=0;n<100;n++){const d=api.draw(e.questions,old,e.sessionSize,e);assert.equal(d.length,e.sessionSize);assert.equal(new Set(d.map(x=>x.q.id)).size,d.length);if(old.length&&e.questions.length>e.sessionSize)assert.ok(d.some(x=>!old.some(o=>o.q.id===x.q.id)));if(e.blueprint){for(const [skill,size] of Object.entries(e.blueprint))assert.equal(d.filter(x=>x.q.skill===skill).length,size);assert.ok(d.filter(x=>x.q.type==='text').length>10);}old=d;}}
});
test('Bilan général existant : 20 questions, cinq par partie, anciennes activités et IDs conservés',()=>{
 const bank=read(path.join(root,'Histoire/Lecon-2/Revolution-industrie/questions.json'));assert.equal(bank.exercises.length,6);assert.deepEqual(bank.exercises.slice(0,5).map(e=>e.questions.length),[30,30,30,18,20]);const ex=bank.exercises[5];assert.equal(ex.sessionSize,20);assert.equal(ex.questions.length,160);for(let n=1;n<=30;n++)assert.ok(ex.questions.some(q=>q.id==='h2-industrie-6-'+String(n).padStart(2,'0')));let old=[];for(let n=0;n<100;n++){const d=api.draw(ex.questions,old,20,ex);for(const skill of ['vapeur','transports','industrie','inventions'])assert.equal(d.filter(x=>x.q.skill===skill).length,5);assert.equal(new Set(d.map(x=>x.q.id)).size,20);old=d;}
 assert.ok(ex.questions.some(q=>q.answer==='1769'));assert.ok(ex.questions.some(q=>q.answer==='L’automobile'));
});
test('Neuf images locales, sources et licences explicites, fichiers intègres',()=>{
 const credits=read(path.join(dir,'images/sources.json'));assert.equal(credits.images.length,9);assert.equal(b.exercises[7].questions.length,9);for(const s of credits.images){const bytes=fs.readFileSync(path.join(dir,s.file));assert.ok(bytes.length>1000);assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),s.sha256);assert.equal(bytes.length,s.bytes);assert.match(s.source,/^https:\/\/commons.wikimedia.org\/wiki\/File:/);assert.ok(s.author&&s.license&&s.licenseUrl);assert.ok(b.exercises[7].questions.some(q=>q.image===s.file));}
});
