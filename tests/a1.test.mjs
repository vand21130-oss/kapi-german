import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {app} from './fish-harness.mjs';
const require=createRequire(import.meta.url);
const assessment=require('../lib/a1-assessment.cjs');
const handler=require('../api/check.js');
const valid={verdict:'achieved',feedback:'Đủ ý.',corrected:'Ich heiße Linh.',nextStep:'Hỏi tên bạn.',issues:[]};
function setup(random){const a=app();if(random!==undefined)a.run(`Math.random=()=>${random}`);Object.assign(a.sandbox,{AbortController,FormData});for(const f of ['a1-data.js','a1-grammar.js','a1-chat.js','a1-cafe.js','a1-family.js','a1-market.js','a1-free-time.js','a1-home.js','a1.js'])a.run(readFileSync(new URL('../'+f,import.meta.url),'utf8'));a.run("chooseLevel('A1')");a.snapshot=a.run('JSON.stringify(vokabelGruppen)');return a;}
const click=(a,action,value)=>{let el=a.document.querySelector(`[data-a1="${action}"]${value?`[data-value="${value}"]`:''}`);if(!el&&action==='open'){const item=JSON.parse(a.run('JSON.stringify(KAPI_A1.activities)')).find(x=>x.id===value);a.document.querySelector(`[data-a1="skill"][data-value="${item.skill}"]`).click();el=a.document.querySelector(`[data-a1="open"][data-value="${value}"]`);}el.click();};
const finishIntro=a=>{while(a.document.querySelector('[data-intro-next]'))a.document.querySelector('[data-intro-next]').click();a.document.querySelector('[data-intro-start]')?.click();};
const body={mode:'a1_evaluate',level:'A1',taskId:'first-day-write',skill:'schreiben',answer:'Ich heiße Linh.'};
async function invoke(payload){let status=200,result;const res={status(n){status=n;return this;},json(x){result=x;return this;},setHeader(){}};await handler({method:'POST',body:payload},res);return{status,result};}
test('A1 validates task and skill on server, constrains feedback, uses A1 rubric',()=>{assert.throws(()=>assessment.prepare({...body,skill:'sprechen'}));assert.throws(()=>assessment.prepare({...body,answer:' '}));assert.throws(()=>assessment.prepare({...body,level:'B2'}));assert.match(assessment.prepare(body),/Không dùng thang thi B2/);assert.deepEqual(assessment.validate(valid),valid);assert.throws(()=>assessment.validate({verdict:'achieved'}));});
test('A1 server reuses Gemini, falls back to OpenRouter, and leaves B2 HTML response intact',async()=>{
 const before={fetch:global.fetch,g:process.env.GEMINI_API_KEY,o:process.env.OPENROUTER_API_KEY};process.env.GEMINI_API_KEY='test';process.env.OPENROUTER_API_KEY='test';let calls=[];
 try{
 global.fetch=async(url,opts)=>{calls.push({url,body:JSON.parse(opts.body)});return{ok:true,text:async()=>JSON.stringify({output_text:JSON.stringify(valid)})};};
 let r=await invoke(body);assert.equal(r.status,200);assert.deepEqual(r.result.assessment,valid);assert.match(calls[0].url,/generativelanguage/);assert.match(JSON.stringify(calls[0].body),/A1/);
 calls=[];global.fetch=async(url)=>{calls.push(url);return{ok:true,text:async()=>JSON.stringify(url.includes('googleapis')?{output_text:'invalid'}:{choices:[{message:{content:JSON.stringify(valid)}}]})};};
 r=await invoke(body);assert.equal(r.status,200);assert.equal(calls.length,2);assert.match(calls[1],/openrouter/);
 global.fetch=async()=>({ok:true,text:async()=>JSON.stringify({output_text:'<p>B2 feedback</p>'})});r=await invoke({mode:'schreiben',text:'Hallo',thema:'Test'});assert.equal(r.status,200);assert.match(r.result.result,/B2 feedback/);
 global.fetch=async()=>{throw new Error('Provider must not run');};r=await invoke({...body,taskId:'missing'});assert.equal(r.status,400);
 }finally{global.fetch=before.fetch;for(const [name,value]of [['GEMINI_API_KEY',before.g],['OPENROUTER_API_KEY',before.o]]){if(value===undefined)delete process.env[name];else process.env[name]=value;}}
});
test('A1 has 30 unique activities across six lessons, Hören empty, B2 remains accessible',()=>{const a=setup();assert.equal(a.run('KAPI_A1.activities.length'),30);assert.equal(a.run('new Set(KAPI_A1.activities.map(a=>a.id)).size'),30);click(a,'skill','Hören');assert.match(a.document.getElementById('message').textContent,/đang để trống/);assert.equal(a.document.querySelectorAll('.a1-panel audio').length,0);a.run("chooseLevel('B2')");assert.match(a.document.getElementById('buttons').innerHTML,/chooseLesson/);});
test('A1 client sends scoped request, escapes output, saves draft and progress separately',async()=>{const a=setup();let sent;a.sandbox.fetch=async(url,opts)=>{sent={url,body:JSON.parse(opts.body)};return{ok:true,json:async()=>({assessment:{...valid,feedback:'<img src=x onerror=alert(1)>'}})}};click(a,'open','first-day-read');finishIntro(a);click(a,'skill','Lesen');a.run('KapiA1.home()');click(a,'skill','Schreiben');click(a,'open','first-day-write');a.document.getElementById('a1-answer').value='Ich heiße Linh.';click(a,'evaluate');await a.flush();assert.equal(sent.url,'/api/check');assert.deepEqual(sent.body,body);assert.equal(a.document.querySelectorAll('#a1-result img').length,0);assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))['first-day-write'].done,true);assert.equal(a.run('JSON.stringify(vokabelGruppen)'),a.snapshot);});
test('A1 failed request preserves draft without completion; late response cannot finish another page',async()=>{const a=setup();click(a,'skill','Schreiben');click(a,'open','first-day-write');a.sandbox.fetch=async()=>({ok:false,status:401});a.document.getElementById('a1-answer').value='Hallo!';click(a,'evaluate');await a.flush();let saved=JSON.parse(a.data.get('kapi.a1.progress.v1'))['first-day-write'];assert.equal(saved.draft,'Hallo!');assert.equal(saved.done,undefined);assert.match(a.document.getElementById('a1-status').textContent,/đăng nhập/);let finish;a.sandbox.fetch=()=>new Promise(r=>finish=r);click(a,'evaluate');click(a,'skill','Schreiben');finish({ok:true,json:async()=>({assessment:valid})});await a.flush();assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))['first-day-write'].done,undefined);});
test('Sprechen uploads audio to existing transcribe endpoint and requires separate assessment',async()=>{const a=setup();click(a,'skill','Sprechen');click(a,'open','first-day-speak');let sent;a.sandbox.fetch=async(url,opts)=>{sent={url,body:opts.body};return{ok:true,json:async()=>({text:'Hallo! Ich heiße Linh.'})};};Object.defineProperty(a.document.getElementById('a1-audio'),'files',{value:[new File(['audio fixture'],'voice.webm',{type:'audio/webm'})]});click(a,'transcribe');await a.flush();assert.equal(sent.url,'/api/transcribe');assert.equal(sent.body.get('audio').name,'voice.webm');assert.equal(a.document.getElementById('a1-answer').value,'Hallo! Ich heiße Linh.');assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))['first-day-speak'].done,undefined);});
test('Reading keeps translations out of the exercise and reveals an optional translation after checking',()=>{
 const a=setup();click(a,'skill','Geschichten');click(a,'open','first-day-story');
 assert.equal(a.document.querySelector('.a1-translations'),null);
 assert.doesNotMatch(a.document.querySelector('.a1-panel').textContent,/Tớ đến từ Đức/);
 const form=a.document.getElementById('a1-quiz');form.reportValidity=()=>true;
 form.querySelector('input[name=q0][value="1"]').setAttribute('checked','');
 click(a,'quiz');const translation=a.document.querySelector('.a1-translations');assert.ok(translation);assert.equal(translation.hasAttribute('open'),false);assert.match(translation.textContent,/Tớ đến từ Đức/);
 click(a,'quiz');assert.equal(a.document.querySelectorAll('.a1-translations').length,1);
});
test('Chat reading saves errors and position, branches by preference, completes without API',()=>{
 for(const drink of [0,1]){
 const a=setup();a.sandbox.fetch=()=>{throw new Error('Chat must not call an API');};click(a,'open','first-day-read');finishIntro(a);
 const choose=i=>a.document.querySelector(`[data-chat-choice="${i}"]`).click();
 choose(1);assert.match(a.document.querySelector('.a1-chat-note').textContent,/hỏi tên/);assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,'name');
 choose(0);click(a,'skill','Lesen');click(a,'open','first-day-read');finishIntro(a);assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,'origin');
 for(const i of [1,0,2,drink])choose(i);
 assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,drink===0?'tea':'coffee');
 choose(drink===0?1:0);for(const i of [1,0,2,0])choose(i);
 assert.equal(a.document.querySelector('[data-chat-choice]'),null);assert.match(a.document.querySelector('.a1-phone').textContent,/10 lượt/);
 assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))['first-day-read'].done,true);
 assert.equal(JSON.parse(a.data.get('kapi.a1.chat.first-day.v1')).turns.length,10);
 assert.match(a.document.querySelector('.a1-phone').textContent,/hỏi tên/);
 a.document.querySelector('[data-chat-restart]').click();assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,'name');
 }
});
test('Malformed chat storage safely starts at the first valid turn',()=>{
 const a=setup();a.data.set('kapi.a1.chat.first-day.v1',JSON.stringify({turns:[null],errors:[null]}));click(a,'open','first-day-read');finishIntro(a);assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,'name');
});
test('Reading recap reveals meanings on demand, keeps review optional and saves answers without API',()=>{
 const a=setup();a.sandbox.fetch=()=>{throw new Error('No API for recap');};click(a,'open','first-day-read');finishIntro(a);
 assert.equal(a.document.querySelector('.a1-recap'),null);
 for(const i of [0,1,0,2,0,1,1,0,2,0])a.document.querySelector(`[data-chat-choice="${i}"]`).click();
 assert.equal(a.document.querySelectorAll('.a1-recap-word').length,5);
 assert.equal(a.document.querySelectorAll('.a1-recap-word[open]').length,0);
 assert.equal(a.document.querySelector('.a1-recap-mistakes'),null);
 const answer=(q,i)=>a.document.querySelector(`[data-recap-question="${q}"][data-recap-answer="${i}"]`).click();
 answer(0,0);assert.match(a.document.querySelector('.a1-recap').textContent,/Chưa đúng/);
 answer(0,1);assert.equal(a.document.querySelector('[data-recap-question="0"]').disabled,true);
 a.document.querySelector('[data-chat-done]').click();assert.equal(a.document.querySelector('.a1-phone'),null);
 click(a,'open','first-day-read');finishIntro(a);assert.equal(a.document.querySelector('[data-recap-question="0"]').disabled,true);
 answer(1,2);assert.equal(JSON.parse(a.data.get('kapi.a1.chat.first-day.v1')).recap[1],2);
 assert.equal(a.run('JSON.stringify(vokabelGruppen)'),a.snapshot);
 a.document.querySelector('[data-chat-restart]').click();assert.deepEqual(JSON.parse(a.data.get('kapi.a1.chat.first-day.v1')).recap,[]);
});
test('Introduction precedes new chat, resumes cards, and reference returns without changing progress',()=>{
 const a=setup();a.sandbox.fetch=()=>{throw new Error('No API for introduction');};click(a,'open','first-day-read');
 assert.ok(a.document.querySelector('.a1-intro'));assert.equal(a.document.querySelector('[data-chat-choice]'),null);
 assert.equal(a.document.querySelector('[data-intro-prev]').disabled,true);
 a.document.querySelector('[data-intro-next]').click();assert.match(a.document.querySelector('.a1-intro-card').textContent,/Woher/);
 click(a,'skill','Lesen');click(a,'open','first-day-read');assert.match(a.document.querySelector('.a1-intro-count').textContent,/2\/6/);
 a.document.querySelector('[data-intro-prev]').click();assert.match(a.document.querySelector('.a1-intro-count').textContent,/1\/6/);
 assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1')||'{}')['first-day-read']?.done,undefined);
 finishIntro(a);assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,'name');
 a.document.querySelector('[data-chat-choice="0"]').click();
 const saved=a.data.get('kapi.a1.chat.first-day.v1');
 a.document.querySelector('[data-intro-review]').click();a.document.querySelector('[data-intro-next]').click();
 a.document.querySelector('[data-intro-return]').click();assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,'origin');assert.equal(a.data.get('kapi.a1.chat.first-day.v1'),saved);
 const legacy=JSON.parse(saved);delete legacy.introDone;delete legacy.introStep;a.data.set('kapi.a1.chat.first-day.v1',JSON.stringify(legacy));
 click(a,'skill','Lesen');click(a,'open','first-day-read');assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,'origin');
});
test('Invalid introduction state is clamped and does not bypass preparation',()=>{
 const a=setup();a.data.set('kapi.a1.chat.first-day.v1',JSON.stringify({introStep:-9,introDone:'true'}));click(a,'open','first-day-read');
 assert.match(a.document.querySelector('.a1-intro-count').textContent,/1\/6/);assert.equal(a.document.querySelector('[data-chat-choice]'),null);
});
test('Lesson navigation reopens introduction and practice without erasing a completed lesson',()=>{
 const a=setup();click(a,'open','first-day-read');
 const stage=n=>a.document.querySelector(`[data-lesson-stage="${n}"]`).click();
 assert.equal(a.document.querySelector('[data-lesson-stage="0"]').disabled,false);
 stage(0);assert.ok(a.document.querySelector('.a1-intro'));
 assert.equal(a.document.querySelector('[data-lesson-stage="2"]').disabled,true);
 finishIntro(a);a.document.querySelector('[data-chat-choice="0"]').click();
 const saved=a.data.get('kapi.a1.chat.first-day.v1');stage(0);assert.ok(a.document.querySelector('.a1-intro'));stage(1);
 assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,'origin');assert.equal(a.data.get('kapi.a1.chat.first-day.v1'),saved);
 for(const i of [1,0,2,0,1,1,0,2,0])a.document.querySelector(`[data-chat-choice="${i}"]`).click();
 assert.ok(a.document.querySelector('.a1-recap'));stage(1);assert.equal(a.document.querySelector('.a1-recap'),null);assert.ok(a.document.querySelector('.a1-chat-log'));
 stage(0);stage(2);assert.ok(a.document.querySelector('.a1-recap'));assert.equal(JSON.parse(a.data.get('kapi.a1.chat.first-day.v1')).turns.length,10);
});
test('Cafe chat supports both drink branches, own storage, menu and correct recap without API',()=>{
 for(const drink of [0,1]){
 const a=setup();a.sandbox.fetch=()=>{throw new Error('No API in cafe reading');};
 click(a,'open','first-day-read');finishIntro(a);a.document.querySelector('[data-chat-choice="0"]').click();
 const first=a.data.get('kapi.a1.chat.first-day.v1');click(a,'skill','Lesen');
 assert.equal(a.document.querySelectorAll('.a1-lesson-group').length,6);click(a,'open','cafe-read');
 assert.match(a.document.querySelector('.a1-intro').textContent,/Lektion 2/);finishIntro(a);
 assert.match(a.document.querySelector('.a1-cafe-menu').textContent,/Nur Barzahlung/);
 const choose=i=>a.document.querySelector(`[data-chat-choice="${i}"]`).click();
 choose(0);assert.match(a.document.querySelector('.a1-chat-note').textContent,/bài trước/);choose(1);choose(0);choose(drink);
 click(a,'skill','Lesen');click(a,'open','cafe-read');assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,drink===0?'priceTea':'priceCoffee');
 choose(drink===0?1:0);for(const i of [2,0,1,2,0,1])choose(i);
 assert.equal(JSON.parse(a.data.get('kapi.a1.chat.cafe.v1')).turns.length,10);
 assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))['cafe-read'].done,true);
 assert.equal(a.data.get('kapi.a1.chat.first-day.v1'),first);
 assert.match(a.document.querySelector('.a1-recap').textContent,/Was kostet/);
 a.document.querySelector('[data-chat-restart]').click();assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,'place');
 assert.equal(a.run('JSON.stringify(vokabelGruppen)'),a.snapshot);
 }
});
test('Cafe speaking and writing are scoped to shared A1 assessment and separate drafts',async()=>{
 for(const [id,skill] of [['cafe-write','schreiben'],['cafe-speak','sprechen']]){
 const a=setup();click(a,'skill',skill==='schreiben'?'Schreiben':'Sprechen');click(a,'open',id);
 let sent;a.sandbox.fetch=async(url,opts)=>{sent={url,body:JSON.parse(opts.body)};return{ok:true,json:async()=>({assessment:valid})};};
 a.document.getElementById('a1-answer').value='Ich möchte einen Tee, bitte.';click(a,'evaluate');await a.flush();
 assert.equal(sent.url,'/api/check');assert.equal(sent.body.taskId,id);assert.equal(sent.body.skill,skill);
 assert.match(assessment.prepare(sent.body),/quán/);assert.throws(()=>assessment.prepare({...sent.body,skill:skill==='sprechen'?'schreiben':'sprechen'}));
 assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))[id].done,true);
 }
});
test('Cafe vocabulary and story questions grade all correct answers with local feedback',()=>{
 for(const [id,skill,answers] of [['cafe-words','Vokabeln',[0,1,2,1,0,2]],['cafe-story','Geschichten',[0,1,2,2]]]){
 const a=setup();a.sandbox.fetch=()=>{throw new Error('Local quiz only');};click(a,'skill',skill);click(a,'open',id);
 const form=a.document.getElementById('a1-quiz');form.reportValidity=()=>true;
 answers.forEach((value,i)=>form.querySelector(`input[name=q${i}][value="${value}"]`).setAttribute('checked',''));
 click(a,'quiz');const result=a.document.getElementById('a1-result').textContent;assert.equal((result.match(/✅/g)||[]).length,answers.length);assert.doesNotMatch(result,/🌱/);
 assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))[id].done,true);
 }
});

test('All chat lessons keep explanations visible across six cards and preserve saved progress',()=>{
 for(const id of ['first-day-read','cafe-read','family-read','market-read']){
  const a=setup();a.sandbox.fetch=()=>{throw new Error('Introduction must remain local');};click(a,'skill','Lesen');click(a,'open',id);
  for(let step=0;step<6;step++){
   assert.equal(a.document.querySelectorAll('.a1-intro-note p').length,3);
   const detail=a.document.querySelector('.a1-intro-more');assert.ok(detail);assert.equal(detail.tagName,'SECTION');assert.equal(detail.closest('details'),null);
   assert.ok(detail.querySelector('h5').textContent.length>10);assert.ok(detail.querySelectorAll('p').length>=2);
   assert.equal(a.document.querySelector('.a1-grammar-lesson').querySelector('details'),null);
   if(step<5)a.document.querySelector('[data-intro-next]').click();
  }
  a.document.querySelector('[data-intro-start]').click();assert.ok(a.document.querySelector('[data-chat-choice]'));
 }
});

test('Family lesson adds five unique activities while Hören remains empty',()=>{
 const a=setup(),data=JSON.parse(a.run('JSON.stringify(KAPI_A1)'));
 assert.equal(data.activities.length,30);assert.equal(new Set(data.activities.map(x=>x.id)).size,30);
 assert.equal(data.lessons.length,6);
 for(const skill of ['Lesen','Sprechen','Schreiben','Vokabeln','Geschichten'])assert.equal(data.activities.filter(x=>x.skill===skill).length,6);
 assert.equal(data.activities.filter(x=>x.skill==='Hören').length,0);
 const config=JSON.parse(a.run("JSON.stringify(KAPI_A1_CHATS['family-read'])"));
 function walk(node,turns=0){if(node==='end'){assert.equal(turns,10);return;}assert.ok(turns<10);assert.ok(config.nodes[node]);for(const choice of config.nodes[node].choices){if(choice.next){assert.ok(choice.vi);walk(choice.next,turns+1);}else assert.ok(choice.note);}}
 walk(config.start);
});
test('Both family chat branches retain mistakes, resume and finish without API or touching previous lessons',()=>{
 for(const branch of [0,1]){
 const a=setup();a.sandbox.fetch=()=>{throw new Error('No family reading API');};
 click(a,'skill','Lesen');click(a,'open','cafe-read');finishIntro(a);a.document.querySelector('[data-chat-choice="1"]').click();
 const cafe=a.data.get('kapi.a1.chat.cafe.v1');
 click(a,'skill','Lesen');click(a,'open','family-read');finishIntro(a);
 const choose=i=>a.document.querySelector(`[data-chat-choice="${i}"]`).click();
 choose(0);assert.match(a.document.querySelector('.a1-chat-note').textContent,/ảnh gia đình/);assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,'photo');
 for(const i of [1,0,2,branch])choose(i);
 const stage=a.data.get('kapi.a1.chat.family.v1');a.document.querySelector('[data-lesson-stage="0"]').click();a.document.querySelector('[data-lesson-stage="1"]').click();assert.equal(a.data.get('kapi.a1.chat.family.v1'),stage);
 click(a,'skill','Lesen');click(a,'open','family-read');assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,branch===0?'ageMira':'ageBen');
 for(const i of [branch===0?1:0,2,branch===0?0:1,2,0,0])choose(i);
 assert.equal(JSON.parse(a.data.get('kapi.a1.chat.family.v1')).turns.length,10);assert.match(a.document.querySelector('.a1-recap-mistakes').textContent,/ảnh gia đình/);
 assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))['family-read'].done,true);
 a.document.querySelector('[data-recap-question="0"][data-recap-answer="0"]').click();assert.match(a.document.querySelector('.a1-recap').textContent,/Chưa đúng/);
 a.document.querySelector('[data-recap-question="0"][data-recap-answer="1"]').click();a.document.querySelector('[data-recap-question="1"][data-recap-answer="2"]').click();
 assert.deepEqual(JSON.parse(a.data.get('kapi.a1.chat.family.v1')).recap,[1,2]);
 assert.equal(a.data.get('kapi.a1.chat.cafe.v1'),cafe);assert.equal(a.run('JSON.stringify(vokabelGruppen)'),a.snapshot);
 a.document.querySelector('[data-chat-restart]').click();assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,'photo');
 }
});
test('Family speaking and writing use the existing assessment route with matching server tasks',async()=>{
 for(const [id,skill] of [['family-write','schreiben'],['family-speak','sprechen']]){
 const a=setup();click(a,'skill',skill==='schreiben'?'Schreiben':'Sprechen');click(a,'open',id);
 let sent;a.sandbox.fetch=async(url,opts)=>{sent={url,body:JSON.parse(opts.body)};return{ok:true,json:async()=>({assessment:valid})};};
 a.document.getElementById('a1-answer').value='Das ist meine Freundin Nora. Sie ist 22 Jahre alt. Sie ist Studentin.';click(a,'evaluate');await a.flush();
 assert.equal(sent.url,'/api/check');assert.equal(sent.body.taskId,id);assert.equal(sent.body.skill,skill);
 assert.match(assessment.prepare(sent.body),/hư cấu/);assert.throws(()=>assessment.prepare({...sent.body,skill:skill==='sprechen'?'schreiben':'sprechen'}));
 assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))[id].done,true);
 }
});
test('Family local quizzes grade correct and incorrect choices; comic has a full-size link and hidden translation',()=>{
 for(const [id,skill,answers] of [['family-words','Vokabeln',[1,2,0,1,2,0,1,2]],['family-story','Geschichten',[0,1,2,0]]]){
 const a=setup();a.sandbox.fetch=()=>{throw new Error('Local family quizzes');};click(a,'skill',skill);click(a,'open',id);
 if(skill==='Geschichten'){
 const img=a.document.querySelector('.a1-comic img');assert.equal(img.getAttribute('src'),'assets/a1-stories/family.png');assert.equal(img.closest('a').getAttribute('href'),img.getAttribute('src'));
 assert.equal(a.document.querySelector('.a1-comic-text').hasAttribute('open'),false);assert.equal(a.document.querySelector('.a1-translations'),null);
 assert.ok(readFileSync(new URL('../assets/a1-stories/family.png',import.meta.url)).length>0);
 }
 const form=a.document.getElementById('a1-quiz');form.reportValidity=()=>true;
 answers.forEach((value,i)=>form.querySelector(`input[name=q${i}][value="${(value+1)%3}"]`).setAttribute('checked',''));
 click(a,'quiz');assert.equal((a.document.getElementById('a1-result').textContent.match(/✅/g)||[]).length,0);
 form.querySelectorAll('input').forEach(x=>x.removeAttribute('checked'));
 answers.forEach((value,i)=>form.querySelector(`input[name=q${i}][value="${value}"]`).setAttribute('checked',''));
 click(a,'quiz');assert.equal((a.document.getElementById('a1-result').textContent.match(/✅/g)||[]).length,answers.length);
 assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))[id].done,true);
 if(skill==='Geschichten')assert.ok(a.document.querySelector('.a1-translations'));
 }
});

test('A1 mission button rerolls suggestions, avoids immediate repeats and starts displayed activity',()=>{
 const a=setup();a.run('Math.random=()=>0');a.sandbox.fetch=()=>{throw new Error('No API for mission draw');};
 const selected=()=>a.document.querySelector('.a1-mission-choice [data-a1="open"]').dataset.value;
 let previous=selected();const saved=JSON.stringify([...a.data]);
 for(let i=0;i<6;i++){click(a,'random');assert.notEqual(selected(),previous);previous=selected();}
 assert.equal(JSON.stringify([...a.data]),saved);
 const id=selected();const item=JSON.parse(a.run('JSON.stringify(KAPI_A1.activities)')).find(x=>x.id===id);
 assert.match(a.document.querySelector('.a1-mission-choice').textContent,new RegExp(item.title.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
 a.document.querySelector('.a1-mission-choice [data-a1="open"]').click();assert.match(a.document.querySelector('.a1-panel h2').textContent,new RegExp(item.title.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
});
test('All active activities can be randomly recommended and navigation preserves the chosen card',()=>{
 const seen=new Set(['first-day-read']);for(let n=0;n<29;n++){
 const a=setup(0);a.run(`Math.random=()=>${(n+0.5)/29}`);
 click(a,'random');seen.add(a.document.querySelector('.a1-mission-choice [data-a1="open"]').dataset.value);
 const selected=a.document.querySelector('.a1-mission-choice [data-a1="open"]').dataset.value;click(a,'skill','Hören');click(a,'home');assert.equal(a.document.querySelector('.a1-mission-choice [data-a1="open"]').dataset.value,selected);
 }assert.equal(seen.size,30);
});
test('Mission prioritizes unfinished work and falls back to review after completion',()=>{
 const a=setup();a.run('Math.random=()=>0');
 // Complete all authored tasks through the same runtime storage before reloading the A1 controller.
 a.run(`localStorage.setItem('kapi.a1.progress.v1',JSON.stringify(Object.fromEntries(KAPI_A1.activities.map(x=>[x.id,{done:x.id!=='family-story'}]))))`);
 a.run(readFileSync(new URL('../a1.js',import.meta.url),'utf8'));a.run('KapiA1.home()');
 assert.equal(a.document.querySelector('.a1-mission-choice [data-a1="open"]').dataset.value,'family-story');
 a.run(`localStorage.setItem('kapi.a1.progress.v1',JSON.stringify(Object.fromEntries(KAPI_A1.activities.map(x=>[x.id,{done:true}]))))`);
 a.run(readFileSync(new URL('../a1.js',import.meta.url),'utf8'));a.run('KapiA1.home()');
 assert.ok(a.document.querySelector('.a1-mission-choice [data-a1="open"]'));
});

test('Market graph has ten turns on every path with explanations and no missing destinations',()=>{
 const a=setup(),config=JSON.parse(a.run("JSON.stringify(KAPI_A1_CHATS['market-read'])"));
 const paths=[];
 function walk(node,path=[]){if(node==='end'){assert.equal(path.length,10);paths.push(path);return;}assert.ok(path.length<10);assert.ok(config.nodes[node]);for(const [i,c] of config.nodes[node].choices.entries()){if(c.next){assert.ok(c.vi);walk(c.next,[...path,[node,i]]);}else assert.ok(c.note);}}
 walk(config.start);assert.equal(paths.length,4); // two fruit choices × two payment methods
 assert.equal(config.menu.caption,'Preise am Obst- und Brotstand');
});
test('Market branches resume, preserve earlier lessons, accept both payments and recap locally',()=>{
 for(const fruit of [0,1])for(const payment of [0,1]){
 const a=setup();a.sandbox.fetch=()=>{throw new Error('Market reading must not call API');};
 click(a,'open','family-read');finishIntro(a);a.document.querySelector('[data-chat-choice="1"]').click();const family=a.data.get('kapi.a1.chat.family.v1');
 click(a,'skill','Lesen');click(a,'open','market-read');assert.ok(a.document.querySelector('.a1-intro'));finishIntro(a);
 assert.match(a.document.querySelector('.a1-cafe-menu caption').textContent,/Obst/);assert.doesNotMatch(a.document.querySelector('.a1-cafe-menu').textContent,/Getränke & Kuchen/);
 const choose=i=>a.document.querySelector(`[data-chat-choice="${i}"]`).click();
 choose(0);assert.match(a.document.querySelector('.a1-chat-note').textContent,/Milch/);assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,'list');
 for(const i of [1,fruit,2])choose(i);
 click(a,'skill','Lesen');click(a,'open','market-read');assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,fruit===0?'priceApples':'pricePears');
 const saved=a.data.get('kapi.a1.chat.market.v1');a.document.querySelector('[data-lesson-stage="0"]').click();a.document.querySelector('[data-lesson-stage="1"]').click();assert.equal(a.data.get('kapi.a1.chat.market.v1'),saved);
 for(const i of [fruit,1,0,2,1,payment,1])choose(i);
 assert.equal(JSON.parse(a.data.get('kapi.a1.chat.market.v1')).turns.length,10);assert.ok(a.document.querySelector('.a1-recap-mistakes'));
 assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))['market-read'].done,true);assert.equal(a.data.get('kapi.a1.chat.family.v1'),family);
 a.document.querySelector('[data-recap-question="0"][data-recap-answer="0"]').click();assert.match(a.document.querySelector('.a1-recap').textContent,/Chưa đúng/);
 a.document.querySelector('[data-recap-question="0"][data-recap-answer="2"]').click();a.document.querySelector('[data-recap-question="1"][data-recap-answer="0"]').click();
 assert.deepEqual(JSON.parse(a.data.get('kapi.a1.chat.market.v1')).recap,[2,0]);
 assert.equal(a.run('JSON.stringify(vokabelGruppen)'),a.snapshot);
 a.document.querySelector('[data-chat-restart]').click();assert.equal(a.document.querySelector('[data-chat-node]').dataset.chatNode,'list');
 }
});
test('Market speaking and writing use scoped shared API only when submitted',async()=>{
 for(const [id,skill] of [['market-write','schreiben'],['market-speak','sprechen']]){
 const a=setup();let sent;a.sandbox.fetch=async(url,opts)=>{sent={url,body:JSON.parse(opts.body)};return{ok:true,json:async()=>({assessment:valid})};};
 click(a,'open',id);assert.equal(sent,undefined);
 a.document.getElementById('a1-answer').value='Hallo! Wir brauchen drei Birnen und ein Brot.';click(a,'evaluate');await a.flush();
 assert.equal(sent.url,'/api/check');assert.equal(sent.body.taskId,id);assert.equal(sent.body.skill,skill);assert.match(assessment.prepare(sent.body),/hai loại thực phẩm/);
 assert.throws(()=>assessment.prepare({...sent.body,skill:skill==='sprechen'?'schreiben':'sprechen'}));assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))[id].done,true);
 }
});
test('Market quizzes show error explanations, grade correct answers, and load corrected comic',()=>{
 for(const [id,answers] of [['market-words',[1,2,0,1,2,0,1,2]],['market-story',[0,1,2,0]]]){
 const a=setup();a.sandbox.fetch=()=>{throw new Error('No quiz API');};click(a,'open',id);
 if(id==='market-story'){
 const img=a.document.querySelector('.a1-comic img');assert.equal(img.getAttribute('src'),'assets/a1-stories/market.png');assert.equal(img.closest('a').getAttribute('href'),img.getAttribute('src'));
 assert.equal(a.document.querySelector('.a1-comic-text').hasAttribute('open'),false);assert.equal(a.document.querySelector('.a1-translations'),null);assert.ok(readFileSync(new URL('../assets/a1-stories/market.png',import.meta.url)).length>0);
 }
 const form=a.document.getElementById('a1-quiz');form.reportValidity=()=>true;
 answers.forEach((v,i)=>form.querySelector(`input[name=q${i}][value="${(v+1)%3}"]`).setAttribute('checked',''));click(a,'quiz');assert.equal((a.document.getElementById('a1-result').textContent.match(/✅/g)||[]).length,0);
 form.querySelectorAll('input').forEach(x=>x.removeAttribute('checked'));answers.forEach((v,i)=>form.querySelector(`input[name=q${i}][value="${v}"]`).setAttribute('checked',''));click(a,'quiz');assert.equal((a.document.getElementById('a1-result').textContent.match(/✅/g)||[]).length,answers.length);
 assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))[id].done,true);
 }
});

test('Level policies stay distinct and reject unknown levels',()=>{
 const {policy}=require('../lib/assessment-policy.cjs');
 assert.match(policy('A1'),/câu ngắn/);assert.match(policy('A2'),/liên kết cơ bản/);assert.match(policy('B1'),/kể trải nghiệm/);assert.match(policy('B2'),/tương tác/);
 assert.throws(()=>policy('C1'));assert.throws(()=>policy('toString'));
 for(const level of ['A1','A2','B1','B2'])assert.match(policy(level),/Không khẳng định “có tiến bộ”/);
 for(const [prefix,lesson] of [['first-day',1],['cafe',2],['family',3],['market',4],['free-time',5],['home',6]]){
 const prompt=assessment.prepare({...body,taskId:prefix+'-write'});assert.match(prompt,new RegExp('Lektion '+lesson));assert.match(prompt,/corrected chỉ sửa tối thiểu/);assert.match(prompt,/nextStep tách riêng/);
 }
 assert.throws(()=>assessment.prepare({...body,level:'A2'}));
});
test('A1 feedback opens warmly for either verdict and separates correction from next step',async()=>{
 for(const verdict of ['achieved','practice']){
 const a=setup();a.sandbox.fetch=async()=>({ok:true,json:async()=>({assessment:{...valid,verdict,corrected:'Ich brauche Brot.',nextStep:'Thêm số lượng.'}})});
 click(a,'open','market-write');a.document.getElementById('a1-answer').value='Ich brauchen Brot.';click(a,'evaluate');await a.flush();
 const feedback=a.document.getElementById('a1-result').textContent;assert.ok(feedback.startsWith('🌿 Bạn viết xong rồi!'));
 assert.match(feedback,/Bài của bạn sau khi sửa: Ich brauche Brot./);assert.match(feedback,/Gợi ý cho bước tiếp theo: Thêm số lượng./);assert.doesNotMatch(feedback,/Có tiến bộ|Câu gợi ý:/);
 }
});
test('B2 requests retain their rubric and format while receiving warmer tone, regardless of client level',async()=>{
 const previous={fetch:global.fetch,key:process.env.GEMINI_API_KEY};process.env.GEMINI_API_KEY='test';const requests=[];
 try{
 global.fetch=async(url,opts)=>{requests.push(JSON.stringify(JSON.parse(opts.body)));return{ok:true,text:async()=>JSON.stringify({output_text:'<p>Nhận xét B2</p>'})};};
 const write=await invoke({mode:'schreiben',level:'A1',text:'Mein Beitrag.',thema:'Test'});assert.equal(write.status,200);
 assert.match(requests.at(-1),/TRÌNH ĐỘ B2/);assert.match(requests.at(-1),/Aufbau\/Kohärenz/);assert.match(requests.at(-1),/CHALLENGE/);assert.match(requests.at(-1),/Bạn viết xong rồi/);assert.doesNotMatch(requests.at(-1),/Phạm vi đã học/);
 const speak=await invoke({mode:'sprechen',transcript:'Mein Vortrag.',thema:'Test'});assert.equal(speak.status,200);assert.match(requests.at(-1),/TRÌNH ĐỘ B2/);assert.match(requests.at(-1),/Bạn đã gửi bài nói rồi/);
 }finally{global.fetch=previous.fetch;if(previous.key===undefined)delete process.env.GEMINI_API_KEY;else process.env.GEMINI_API_KEY=previous.key;}
});

const plannerClick=(a,key,value)=>a.document.querySelector(`[data-planner-${key}${value===undefined?'':`="${value}"`}]`).click();
const preparePlanner=a=>{for(let i=0;i<3;i++)plannerClick(a,'next');plannerClick(a,'start');};
const solvePlanner=(a,activity,slot)=>{plannerClick(a,'activity',activity);plannerClick(a,'slot',slot);plannerClick(a,'check');};
test('Free-time reading is a calendar puzzle with preparation, resumable selections and no network',()=>{
 const a=setup();a.sandbox.fetch=()=>{throw new Error('Planner must stay local');};click(a,'open','free-time-read');
 assert.equal(a.document.querySelector('.a1-phone'),null);assert.ok(a.document.querySelector('.a1-intro'));
 assert.equal(a.document.querySelector('[data-planner-stage="1"]').disabled,true);assert.equal(a.document.querySelector('[data-planner-stage="2"]').disabled,true);
 plannerClick(a,'next');click(a,'skill','Lesen');click(a,'open','free-time-read');assert.match(a.document.querySelector('.a1-intro-count').textContent,/2\/4/);
 plannerClick(a,'next');plannerClick(a,'next');plannerClick(a,'start');
 assert.ok(a.document.querySelector('.a1-planner-calendar'));assert.equal(a.document.querySelectorAll('[data-planner-slot]').length,6);
 plannerClick(a,'check');assert.match(a.document.querySelector('.a1-chat-note').textContent,/Chọn cả/);
 solvePlanner(a,'read',0);assert.match(a.document.querySelector('.a1-chat-note').textContent,/spazieren/);assert.match(a.document.querySelector('.a1-chat-note').textContent,/Samstag/);
 assert.equal(JSON.parse(a.data.get('kapi.a1.planner.free-time.v1')).solved.length,0);assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1')||'{}')['free-time-read']?.done,undefined);
 const before=a.data.get('kapi.a1.planner.free-time.v1');plannerClick(a,'stage',0);plannerClick(a,'stage',1);assert.equal(a.data.get('kapi.a1.planner.free-time.v1'),before);
 click(a,'skill','Lesen');click(a,'open','free-time-read');assert.equal(a.document.querySelector('[data-planner-activity="read"]').getAttribute('aria-pressed'),'true');assert.equal(a.document.querySelector('[data-planner-slot="0"]').getAttribute('aria-pressed'),'true');
 solvePlanner(a,'walk',2);assert.ok(a.document.querySelector('.a1-planner-confirm'));assert.equal(a.document.querySelector('[data-planner-slot="0"]').disabled,true);plannerClick(a,'continue');assert.match(a.document.querySelector('.a1-planner header').textContent,/2\/3/);
 solvePlanner(a,'read',4);plannerClick(a,'continue');solvePlanner(a,'music',1);plannerClick(a,'continue');
 assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))['free-time-read'].done,true);assert.ok(a.document.querySelector('.a1-recap'));assert.equal(a.document.querySelectorAll('.a1-planner-ticket').length,3);
 assert.equal(a.document.querySelector('.a1-translations').hasAttribute('open'),false);
 const q=(i,j)=>a.document.querySelector(`[data-planner-question="${i}"][data-planner-answer="${j}"]`).click();q(0,0);assert.match(a.document.querySelector('.a1-recap').textContent,/thời gian/);q(0,1);q(1,1);
 assert.deepEqual(JSON.parse(a.data.get('kapi.a1.planner.free-time.v1')).recap,[1,1]);
 plannerClick(a,'stage',0);plannerClick(a,'stage',1);assert.match(a.document.getElementById('a1-planner-root').textContent,/Ba lời hẹn/);plannerClick(a,'stage',2);
 click(a,'skill','Lesen');click(a,'open','free-time-read');assert.equal(a.document.querySelector('[data-planner-question="0"]').disabled,true);
 plannerClick(a,'restart');assert.equal(JSON.parse(a.data.get('kapi.a1.planner.free-time.v1')).solved.length,0);assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))['free-time-read'].done,true);assert.equal(a.run('JSON.stringify(vokabelGruppen)'),a.snapshot);
});
test('Planner validates stored progress and tolerates unavailable storage',()=>{
 for(const stored of ['invalid',JSON.stringify({prepared:'true',intro:-1,solved:[true,true,true]}),JSON.stringify(null)]){
 const a=setup();a.data.set('kapi.a1.planner.free-time.v1',stored);click(a,'open','free-time-read');assert.ok(a.document.querySelector('.a1-intro'));assert.equal(a.document.querySelector('[data-planner-stage="2"]').disabled,true);
 }
 const a=setup();a.data.set('kapi.a1.planner.free-time.v1',JSON.stringify({prepared:true,solved:[true,false,true],selection:{activity:'fake',slot:99}}));click(a,'open','free-time-read');assert.match(a.document.querySelector('.a1-planner header').textContent,/2\/3/);assert.equal(a.document.querySelectorAll('.a1-planner [aria-pressed="true"]').length,0);
 a.run('localStorage.setItem=()=>{throw new Error("Storage denied")}');plannerClick(a,'activity','read');assert.match(a.document.getElementById('a1-planner-root').textContent,/Chưa lưu được/);
});
test('Planner only accepts the unique compatible activity and slot for each set of notes',()=>{
 const a=setup();click(a,'open','free-time-read');preparePlanner(a);
 for(const [activity,slot] of [['walk',2],['read',4],['music',1]]){
 for(const candidate of ['walk','read','music'])for(let s=0;s<6;s++){
 if(candidate===activity&&s===slot)continue;
 solvePlanner(a,candidate,s);assert.equal(a.document.querySelector('.a1-planner-confirm'),null);assert.ok(a.document.querySelector('.a1-chat-note').textContent.length>20);
 }
 solvePlanner(a,activity,slot);assert.ok(a.document.querySelector('.a1-planner-confirm'));plannerClick(a,'continue');
 }
});
test('Free-time tasks use existing A1 API and the new taught scope, without submitting on open',async()=>{
 for(const [id,skill] of [['free-time-write','schreiben'],['free-time-speak','sprechen']]){
 const a=setup();let sent;a.sandbox.fetch=async(url,opts)=>{sent={url,body:JSON.parse(opts.body)};return{ok:true,json:async()=>({assessment:valid})};};click(a,'open',id);assert.equal(sent,undefined);
 a.document.getElementById('a1-answer').value='Hallo Kapi! Hast du am Samstag Zeit?';click(a,'evaluate');await a.flush();assert.equal(sent.url,'/api/check');assert.equal(sent.body.taskId,id);assert.equal(sent.body.skill,skill);assert.match(assessment.prepare(sent.body),/Lektion 5/);assert.match(assessment.prepare(sent.body),/gern\/nicht gern/);
 }
});
test('Free-time story and word quizzes grade locally and provide accessible comic transcript',()=>{
 for(const [id,answers] of [['free-time-words',[0,1,2,0,1,2]],['free-time-story',[0,1,2]]]){
 const a=setup();a.sandbox.fetch=()=>{throw new Error('Local quiz');};click(a,'open',id);
 if(id.endsWith('story')){const img=a.document.querySelector('.a1-comic img');assert.equal(img.getAttribute('src'),'assets/a1-stories/free-time.png');assert.ok(readFileSync(new URL('../assets/a1-stories/free-time.png',import.meta.url)).length);assert.equal(a.document.querySelector('.a1-comic-text').hasAttribute('open'),false);assert.equal(a.document.querySelector('.a1-translations'),null);}
 const form=a.document.getElementById('a1-quiz');form.reportValidity=()=>true;answers.forEach((value,i)=>form.querySelector(`input[name=q${i}][value="${value}"]`).setAttribute('checked',''));click(a,'quiz');assert.equal((a.document.getElementById('a1-result').textContent.match(/✅/g)||[]).length,answers.length);
 }
});

const searchClick=(a,key,value)=>a.document.querySelector(`[data-search-${key}${value===undefined?'':`="${value}"`}]`).click();
const prepareSearch=a=>{for(let i=0;i<6;i++)searchClick(a,'next');searchClick(a,'start');};
const findSearch=(a,room,object)=>{if(room)searchClick(a,'room',room);searchClick(a,'object',object);searchClick(a,'continue');};
test('Home reading follows clues through rooms, saves progress and completes locally',()=>{
 const a=setup();a.sandbox.fetch=()=>{throw new Error('No home game network');};click(a,'open','home-read');
 assert.ok(a.document.querySelector('.a1-intro'));assert.equal(a.document.querySelector('[data-search-stage="1"]').disabled,true);assert.equal(a.document.querySelector('[data-search-stage="2"]').disabled,true);
 searchClick(a,'next');click(a,'skill','Lesen');click(a,'open','home-read');assert.match(a.document.querySelector('.a1-intro-count').textContent,/2\/7/);for(let i=0;i<5;i++)searchClick(a,'next');searchClick(a,'start');
 assert.equal(a.document.querySelectorAll('[data-search-room]').length,3);assert.equal(a.document.querySelector('[data-search-object]'),null);
 searchClick(a,'room','living');assert.match(a.document.querySelector('.a1-search-feedback').textContent,/in der Küche/);assert.equal(a.document.querySelector('[data-search-object]'),null);
 searchClick(a,'room','kitchen');searchClick(a,'object','cup');assert.equal(a.document.querySelector('.a1-search-found'),null);assert.match(a.document.querySelector('.a1-search-feedback').textContent,/chiếc bàn/);
 click(a,'skill','Lesen');click(a,'open','home-read');assert.equal(a.document.querySelector('[data-search-room="kitchen"]').getAttribute('aria-pressed'),'true');
 searchClick(a,'object','table');assert.ok(a.document.querySelector('.a1-search-found'));assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1')||'{}')['home-read']?.done,undefined);searchClick(a,'continue');
 searchClick(a,'stage',0);searchClick(a,'stage',1);assert.match(a.document.querySelector('.a1-search header').textContent,/2\/4/);
 findSearch(a,'living','sofa');findSearch(a,'hall','jacket');assert.equal(a.document.querySelector('[data-search-room]'),null);
 searchClick(a,'object','left');assert.match(a.document.querySelector('.a1-search-feedback').textContent,/hóa đơn/);assert.equal(a.document.querySelector('.a1-search-found'),null);findSearch(a,null,'right');
 assert.ok(a.document.querySelector('.a1-recap'));assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))['home-read'].done,true);assert.equal(a.document.querySelector('.a1-translations').hasAttribute('open'),false);
 const answer=(i,j)=>a.document.querySelector(`[data-search-question="${i}"][data-search-answer="${j}"]`).click();answer(0,0);assert.match(a.document.querySelector('.a1-recap').textContent,/phủ định/);answer(0,1);answer(1,0);
 assert.deepEqual(JSON.parse(a.data.get('kapi.a1.search.home.v1')).answers,[1,0]);click(a,'skill','Lesen');click(a,'open','home-read');assert.equal(a.document.querySelector('[data-search-question="0"]').disabled,true);
 searchClick(a,'stage',0);searchClick(a,'stage',1);assert.match(a.document.getElementById('a1-search-root').textContent,/Đã tìm thấy/);searchClick(a,'stage',2);searchClick(a,'restart');
 assert.equal(JSON.parse(a.data.get('kapi.a1.search.home.v1')).solved.length,0);assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1'))['home-read'].done,true);assert.equal(a.run('JSON.stringify(vokabelGruppen)'),a.snapshot);
});
test('Home search rejects every wrong room/object and only completes after four clues',()=>{
 const a=setup();click(a,'open','home-read');prepareSearch(a);
 for(const [room,object] of [['kitchen','table'],['living','sofa'],['hall','jacket']]){
 for(const r of ['kitchen','living','hall'])if(r!==room){searchClick(a,'room',r);assert.equal(a.document.querySelector('[data-search-object]'),null);}
 searchClick(a,'room',room);
 const ids=[...a.document.querySelectorAll('[data-search-object]')].map(b=>b.dataset.searchObject);
 for(const id of ids)if(id!==object){searchClick(a,'object',id);assert.equal(a.document.querySelector('.a1-search-found'),null);}
 searchClick(a,'object',object);assert.ok(a.document.querySelector('.a1-search-found'));searchClick(a,'continue');
 }
 searchClick(a,'object','left');assert.equal(a.document.querySelector('.a1-search-found'),null);findSearch(a,null,'right');assert.ok(a.document.querySelector('.a1-recap'));
});
test('Home search validates corrupt storage and remains playable if storage is blocked',()=>{
 for(const stored of ['invalid','null',JSON.stringify({prepared:'true',intro:-2,solved:[true,true,true,true]})]){
 const a=setup();a.data.set('kapi.a1.search.home.v1',stored);click(a,'open','home-read');assert.ok(a.document.querySelector('.a1-intro'));assert.equal(a.document.querySelector('[data-search-stage="2"]').disabled,true);
 }
 const a=setup();a.data.set('kapi.a1.search.home.v1',JSON.stringify({prepared:true,solved:[true,false,true,true],room:'fake',errors:[99,null]}));click(a,'open','home-read');assert.match(a.document.querySelector('.a1-search header').textContent,/2\/4/);assert.equal(a.document.querySelector('[aria-pressed="true"]'),null);
 a.run('localStorage.setItem=()=>{throw new Error("denied")}');searchClick(a,'room','living');assert.match(a.document.getElementById('a1-search-root').textContent,/Chưa lưu được/);searchClick(a,'object','sofa');assert.ok(a.document.querySelector('.a1-search-found'));
});
test('Home assessment uses shared route with lesson scope only on explicit submission',async()=>{
 for(const [id,skill] of [['home-write','schreiben'],['home-speak','sprechen']]){
 const a=setup();let sent;a.sandbox.fetch=async(url,opts)=>{sent={url,body:JSON.parse(opts.body)};return{ok:true,json:async()=>({assessment:valid})};};click(a,'open',id);assert.equal(sent,undefined);
 a.document.getElementById('a1-answer').value='Hallo Lumi! Ich suche meinen Schlüssel.';click(a,'evaluate');await a.flush();assert.equal(sent.url,'/api/check');assert.equal(sent.body.taskId,id);assert.equal(sent.body.skill,skill);assert.match(assessment.prepare(sent.body),/Lektion 6/);assert.match(assessment.prepare(sent.body),/không tự nâng/);
 }
});
test('Home comic and vocabulary grade locally with the approved image and optional translation',()=>{
 for(const [id,answers] of [['home-words',[0,1,2,0,1,2]],['home-story',[0,1,2]]]){
 const a=setup();a.sandbox.fetch=()=>{throw new Error('Local only');};click(a,'open',id);
 if(id==='home-story'){assert.equal(a.document.querySelector('.a1-comic img').getAttribute('src'),'assets/a1-stories/home.png');assert.ok(readFileSync(new URL('../assets/a1-stories/home.png',import.meta.url)).length);assert.equal(a.document.querySelector('.a1-translations'),null);assert.match(a.document.querySelector('.a1-comic-text').textContent,/Ich suche. Er wartet./);}
 const form=a.document.getElementById('a1-quiz');form.reportValidity=()=>true;answers.forEach((j,i)=>form.querySelector(`input[name=q${i}][value="${j}"]`).setAttribute('checked',''));click(a,'quiz');assert.equal((a.document.getElementById('a1-result').textContent.match(/✅/g)||[]).length,answers.length);
 }
});


test('Home grammar teaches core before vocabulary and each card gives local answer explanations',()=>{
 const a=setup();a.sandbox.fetch=()=>{throw new Error('Core checks are local');};click(a,'open','home-read');
 const answers=[1,2,0,1,2,1,1];
 const concepts=[/mạo từ xác định/,/nhãn từ điển/i,/chọn gốc rồi chọn đuôi/,/số nhiều/,/Xếp đồ có nhãn/,/Dativ/,/Akkusativ/];
 for(let i=0;i<7;i++){
  const panel=a.document.querySelector('.a1-intro-card');assert.match(panel.textContent,concepts[i]);
  const pick=n=>a.document.querySelector(`[data-core-choice="${n}"]`).click();pick((answers[i]+1)%3);
  assert.match(a.document.querySelector('.a1-core-check [role=status]').textContent,/Mình thử lại/);pick(answers[i]);
  assert.match(a.document.querySelector('.a1-core-check [role=status]').textContent,/Đúng rồi/);
  if(i<6){assert.equal(a.document.querySelector('[data-search-start]'),null);searchClick(a,'next');}
 }
 assert.equal(a.document.querySelector('[data-search-stage="1"]').disabled,true);
 assert.deepEqual(JSON.parse(a.data.get('kapi.a1.search.home.v1')).checks,answers);
 click(a,'skill','Lesen');click(a,'open','home-read');assert.match(a.document.querySelector('.a1-core-check [role=status]').textContent,/Đúng rồi/);
 searchClick(a,'start');assert.ok(a.document.querySelector('.a1-search'));searchClick(a,'stage',0);assert.match(a.document.querySelector('.a1-intro-count').textContent,/7\/7/);
});
test('Expanded home introduction preserves legacy game progress and maps old reference cards',()=>{
 for(const [old,index] of [[0,0],[1,4],[2,5],[3,6]]){
 const a=setup();a.data.set('kapi.a1.search.home.v1',JSON.stringify({intro:old,prepared:true,solved:[true,true],room:'hall'}));
 click(a,'open','home-read');assert.match(a.document.querySelector('.a1-search header').textContent,/3\/4/);
 searchClick(a,'stage',0);assert.match(a.document.querySelector('.a1-intro-count').textContent,new RegExp(`${index+1}/7`));
 searchClick(a,'stage',1);assert.match(a.document.querySelector('.a1-search header').textContent,/3\/4/);
 }
 const a=setup();a.data.set('kapi.a1.search.home.v1',JSON.stringify({introVersion:2,intro:999,checks:[999,'1',null]}));click(a,'open','home-read');assert.match(a.document.querySelector('.a1-intro-count').textContent,/1\/7/);assert.equal(a.document.querySelector('.a1-core-check [aria-pressed=true]'),null);
});

test('Every introduction teaches through a scene and a retryable local check before practice',()=>{
 const lessons=[['first-day-read',[1,0,2,1,2,0]],['cafe-read',[1,2,0,1,0,2]],['family-read',[1,2,0,1,0,2]],['market-read',[1,2,0,1,2,0]],['free-time-read',[1,2,0,1]]];
 for(const [id,answers] of lessons){const a=setup();a.sandbox.fetch=()=>{throw new Error('Grammar must stay local');};click(a,'open',id);
 for(let i=0;i<answers.length;i++){
  assert.ok(a.document.querySelector('.a1-grammar-scene img'));
  const check=a.document.querySelector('[data-grammar]');assert.ok(check);
  check.querySelector(`[data-grammar-choice="${(answers[i]+1)%3}"]`).click();assert.match(check.querySelector('[role=status]').textContent,/xem lại/);
  check.querySelector(`[data-grammar-choice="${answers[i]}"]`).click();assert.match(check.querySelector('[role=status]').textContent,/Đúng rồi/);
  assert.equal(check.querySelectorAll('[aria-pressed="true"]').length,1);
  if(i<answers.length-1)a.document.querySelector(id==='free-time-read'?'[data-planner-next]':'[data-intro-next]').click();
 }
 const key=id==='free-time-read'?'free-time':id;
 assert.deepEqual(JSON.parse(a.data.get('kapi.a1.grammar.v1'))[key],answers);
 click(a,'skill','Lesen');click(a,'open',id);assert.match(a.document.querySelector('[data-grammar] [role=status]').textContent,/Đúng rồi/);
 assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1')||'{}')[id]?.done,undefined);
 }
});
test('Article shelf teaches labels before recall, explains mistakes and never completes the reading game',()=>{
 const a=setup();click(a,'open','home-read');searchClick(a,'next');
 for(const [i,article] of ['der','die','das'].entries()){
  const box=()=>a.document.querySelector('.a1-label-game');
  assert.match(box().querySelector('.a1-label-card').textContent,new RegExp(article));
  assert.equal(box().querySelector('[data-bin]'),null);
  box().querySelector('[data-label-hide]').click();assert.match(box().querySelector('.a1-label-card').textContent,/\?/);
  box().querySelector(`[data-bin="${article==='der'?'die':'der'}"]`).click();assert.match(box().querySelector('[role=status]').textContent,/Nhãn mẫu/);
  assert.equal(box().querySelector('[data-label-next]'),null);
  box().querySelector(`[data-bin="${article}"]`).click();assert.match(box().querySelector('[role=status]').textContent,/Đã cất đúng/);
  box().querySelector('[data-label-next]').click();
 }
 assert.match(a.document.querySelector('.a1-label-card').textContent,/der Tisch/);
 assert.equal(a.document.querySelector('[data-search-stage="1"]').disabled,true);
 assert.equal(a.data.get('kapi.a1.progress.v1'),undefined);
});
test('Old article quiz answers reset for revised questions without resetting lesson preparation',()=>{
 const a=setup();a.data.set('kapi.a1.search.home.v1',JSON.stringify({introVersion:2,intro:5,checks:[1,2,0,1,2,0,1],prepared:true,solved:[true,true],room:'hall'}));click(a,'open','home-read');searchClick(a,'stage',0);
 assert.match(a.document.querySelector('.a1-intro-count').textContent,/6\/7/);
 assert.equal(a.document.querySelector('[data-core-choice][aria-pressed=true]'),null);
 a.document.querySelector('[data-core-choice="1"]').click();
 const saved=JSON.parse(a.data.get('kapi.a1.search.home.v1'));assert.equal(saved.introVersion,3);assert.equal(saved.prepared,true);assert.deepEqual(saved.solved,[true,true]);
});
test('Grammar checks handle blocked storage without blocking navigation',()=>{
 const a=setup();a.sandbox.localStorage.setItem=()=>{throw new Error('blocked');};click(a,'open','cafe-read');
 a.document.querySelector('[data-grammar-choice="1"]').click();assert.match(a.document.querySelector('[data-grammar] [role=status]').textContent,/Chưa lưu được/);
 assert.equal(a.document.querySelector('[data-intro-next]').disabled,false);
});

const guideClick=(a,attr,value)=>a.document.querySelector(`[data-guide-${attr}${value===undefined?'':`="${value}"`}]`).click();
function assemble(a,sentence){for(const word of sentence.split(' ')){const b=[...a.document.querySelectorAll('[data-guide-token]')].find(x=>!x.disabled&&x.textContent===word);assert.ok(b,`missing token ${word}`);b.click();}}
test('All six introductions retain visible teaching while learners construct sentences and save ungraded drafts',()=>{
 const cases=[['first-day-read','Ich heiße Lumi.'],['cafe-read','Wir treffen uns um zehn Uhr.'],['family-read','Das sind meine Eltern.'],['market-read','Wir brauchen Brot.'],['free-time-read','Ich lese gern.'],['home-read','der Tisch']];
 for(const [id,answer] of cases){const a=setup();a.sandbox.fetch=()=>{throw new Error('No API for guided grammar');};click(a,'open',id);
 assert.equal(a.document.querySelector('.a1-grammar-reference'),null);assert.ok(a.document.querySelector('.a1-grammar-lesson'));assert.equal(a.document.querySelector('.a1-grammar-lesson').querySelector('details'),null);
 assert.equal(a.document.querySelector('[data-guide-token]'),null);assert.ok(a.document.querySelector('.a1-guide-model'));
 guideClick(a,'next');assert.match(a.document.querySelector('.a1-guided').textContent,/Một điểm để dùng được câu/);
 guideClick(a,'next');guideClick(a,'check');assert.match(a.document.querySelector('[data-guide-feedback]').textContent,/thiếu mảnh/);
 assemble(a,answer);guideClick(a,'check');assert.match(a.document.querySelector('[data-guide-feedback]').textContent,/khớp mẫu/);
 guideClick(a,'remove',0);assert.equal(a.document.querySelectorAll('[data-guide-remove]').length,answer.split(' ').length-1);
 guideClick(a,'clear');assert.equal(a.document.querySelectorAll('[data-guide-remove]').length,0);
 guideClick(a,'answer');assert.match(a.document.querySelector('.a1-guided').textContent,new RegExp(answer.replace(/[.?]/g,'')));
 guideClick(a,'next');const input=a.document.querySelector('[data-guide-draft]');input.value='Ich heiße Mai.';input.dispatchEvent(new a.document.defaultView.Event('input',{bubbles:true}));
 assert.match(a.document.querySelector('.a1-guided').textContent,/chưa được chấm đúng\/sai/);
 click(a,'skill','Lesen');click(a,'open',id);assert.equal(a.document.querySelector('[data-guide-draft]').value,'Ich heiße Mai.');assert.equal(a.document.querySelectorAll('.a1-guided img').length,0);
 assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1')||'{}')[id]?.done,undefined);
 }
});
test('Wrong construction explains the current rule, and separate small points retain their own drafts',()=>{
 const a=setup();click(a,'open','first-day-read');guideClick(a,'step',2);assemble(a,'Lumi. heiße Ich');guideClick(a,'check');assert.match(a.document.querySelector('[data-guide-feedback]').textContent,/thứ tự/);assert.match(a.document.querySelector('[data-guide-feedback]').textContent,/ich heiße/);
 guideClick(a,'step',3);let input=a.document.querySelector('[data-guide-draft]');input.value='Ich heiße Ha.';input.dispatchEvent(new a.document.defaultView.Event('input',{bubbles:true}));guideClick(a,'next');assert.match(a.document.querySelector('.a1-guide-progress').textContent,/Điểm nhỏ 2\/4/);
 guideClick(a,'step',3);input=a.document.querySelector('[data-guide-draft]');input.value='Du wohnst in Hamburg.';input.dispatchEvent(new a.document.defaultView.Event('input',{bubbles:true}));guideClick(a,'step',0);guideClick(a,'prev');guideClick(a,'step',3);assert.equal(a.document.querySelector('[data-guide-draft]').value,'Ich heiße Ha.');
});
test('Guided steps tolerate blocked writes without completing the reading activity',()=>{
 const a=setup();a.sandbox.localStorage.setItem=()=>{throw new Error('blocked');};click(a,'open','home-read');guideClick(a,'next');assert.match(a.document.querySelector('[data-guide-storage]').textContent,/Chưa lưu được/);guideClick(a,'next');assemble(a,'der Tisch');guideClick(a,'check');assert.match(a.document.querySelector('[data-guide-feedback]').textContent,/khớp mẫu/);
});


test('Every grammar card teaches visibly before local practice, including prerequisite pronouns and case changes',()=>{
 const cases=[['first-day-read',6,'intro'],['cafe-read',6,'intro'],['family-read',6,'intro'],['market-read',6,'intro'],['free-time-read',4,'planner'],['home-read',7,'search']];
 for(const [id,count,nav] of cases){
  const a=setup();a.sandbox.fetch=()=>{throw new Error('Teaching must remain local');};click(a,'open',id);
  for(let i=0;i<count;i++){
   const article=a.document.querySelector('.a1-intro-card'),lesson=article.querySelector('.a1-grammar-lesson');
   assert.ok(lesson,`${id}:${i} explanation`);assert.equal(lesson.querySelector('details'),null);
   assert.ok(lesson.querySelectorAll('.a1-intro-note p').length>=3);assert.ok(lesson.querySelectorAll('.a1-intro-more p').length>=2);
   assert.ok(article.innerHTML.indexOf('a1-grammar-lesson')<article.innerHTML.indexOf('a1-guided'));
   assert.ok(lesson.querySelector('dt[lang="de"]'));assert.ok(lesson.querySelector('dd'));
   if(id==='first-day-read'&&i===0){for(const phrase of ['ich (tôi/tớ)','du (bạn/cậu)','Lumi trả lời về mình cũng dùng ich','du heißt','Chủ ngữ','Wie heißt du?'])assert.ok(lesson.textContent.includes(phrase),phrase);assert.equal(lesson.querySelectorAll('tbody tr').length,6);}
   if(id==='home-read'&&i===5){assert.equal(lesson.querySelector('dt').querySelectorAll('.a1-article').length,1);for(const phrase of ['in der Küche','Dativ','không đổi sang giống đực','in die Tasche','an deiner Jacke'])assert.ok(lesson.textContent.includes(phrase),phrase);}
   if(i<count-1)a.document.querySelector(`[data-${nav}-next]`).click();
  }
  assert.equal(JSON.parse(a.data.get('kapi.a1.progress.v1')||'{}')[id]?.done,undefined);
 }
});
