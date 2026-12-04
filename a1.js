(() => {
'use strict';
const key='kapi.a1.progress.v1', activities=window.KAPI_A1.activities;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state={}; try { const x=JSON.parse(localStorage.getItem(key)); if(x&&typeof x==='object'&&!Array.isArray(x)) state=x; } catch {}
let controller=null, generation=0, current=null, suggestedId=null;
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{const n=document.getElementById('a1-status');if(n)n.textContent='Trình duyệt không lưu được tiến độ; hãy giữ lại câu trả lời trước khi đóng trang.';}};
const skillStyle={Hören:['🎧 Hören','btn-lesson-1'],Lesen:['📖 Lesen','btn-reading'],Sprechen:['🗣️ Sprechen','btn-lesson-2'],Schreiben:['✍️ Schreiben','btn-lesson-3'],Vokabeln:['📝 Vokabeln & Spiele','btn-lesson-5'],Geschichten:['📖 Geschichten','btn-stories']};
const button=(label,action,value='',extra='')=>{
 const skill=action==='skill'?value:activities.find(a=>a.id===value)?.skill;
 const style=skillStyle[skill]?.[1]||(['home','levels'].includes(action)?'btn-home':'btn-green');
 return `<button class="btn-kapi ${style} ${extra}" data-a1="${action}" data-value="${esc(value)}">${label}</button>`;
};
const translations=a=>`<details class="a1-translations"><summary>Xem bản dịch tiếng Việt</summary>${a.lines.map(([speaker,de,vi])=>`<p><strong>${esc(speaker?`${speaker}: `:'')}${esc(de)}</strong><br>${esc(vi)}</p>`).join('')}</details>`;
function render(title,html,buttons) {
 controller?.abort(); controller=null; generation++; current=null;
 setLearningFocus(false); clearInterval(countdown);
 document.getElementById('timer').textContent='';
 document.getElementById('feedback-area').style.display='none';
 document.getElementById('message').innerHTML=`<section class="a1-panel"><h2>${esc(title)}</h2>${html}</section>`;
 document.getElementById('buttons').innerHTML=buttons;
}
function home(reroll=false){
 const eligible=activities.filter(a=>a.skill!=='Hören');
 const unfinished=eligible.filter(a=>!state[a.id]?.done);
 const pool=unfinished.length?unfinished:eligible;
 let next=pool.find(a=>a.id===suggestedId);
 if(reroll||!next){
 const alternatives=pool.filter(a=>a.id!==suggestedId);
 const choices=alternatives.length?alternatives:pool;
 next=choices[Math.floor(Math.random()*choices.length)];
 }
 if(!next){render('A1','<p>Chưa có bài để đề xuất.</p>',button('⬅️ Zurück','levels'));return;}
 suggestedId=next.id;
 const detail={Lesen:'Học câu mẫu, nhắn tin cùng Kapi rồi ôn lại điều vừa học.',Sprechen:'Giới thiệu tên, quê quán và hỏi lại bạn cùng lớp.',Schreiben:'Viết 2–3 câu chào hỏi và giới thiệu bản thân.',Vokabeln:'Ôn câu chào hỏi, giới thiệu bản thân và trả lời 2 câu hỏi.',Geschichten:'Đọc truyện tranh Kapi trước cửa lớp và trả lời một câu hỏi.'};
 render('', '', button('🎲 Hôm nay học gì?','random','','btn-mission')+['Hören','Lesen','Sprechen','Schreiben','Vokabeln'].map(s=>button(skillStyle[s][0],'skill',s)).join('')+'<span class="a1-nav-break" aria-hidden="true"></span>'+button(skillStyle.Geschichten[0],'skill','Geschichten')+'<span class="a1-nav-break" aria-hidden="true"></span>'+button('⬅️ Zurück','levels'));
 const icon=skillStyle[next.skill][0].split(' ')[0];
 document.getElementById('message').innerHTML=renderTodayMissionCard({completed:false},{icon,name:next.skill==='Vokabeln'?'Wortschatz':next.skill,minutes:next.minutes,detail:next.detail||detail[next.skill]})+`<div class="a1-mission-choice" aria-live="polite"><p><strong>${esc(next.title)}</strong></p>${button('▶ Bắt đầu bài này','open',next.id)}</div>`;
}
function skill(name){
 const list=activities.filter(a=>a.skill===name);
 render(`A1 · ${name}`,list.length?''+`<p>Đã làm ${list.filter(a=>state[a.id]?.done).length}/${list.length} bài trong phần này.</p>`+window.KAPI_A1.lessons.map(lesson=>{const items=list.filter(a=>a.lesson===lesson.id);return items.length?`<section class="a1-lesson-group"><h3>${esc(lesson.title)}</h3><p>${esc(lesson.topic)}</p>${items.map(a=>`<p>${button(`${esc(a.title)} · ${a.minutes} phút${state[a.id]?.done?' · ✓':''}`,'open',a.id)}</p>`).join('')}</section>`:'';}).join(''):'<p>🎧 Góc nghe đang để trống. Khi có audio, bài mới sẽ xuất hiện ở đây.</p>',button('⬅️ Kỹ năng A1','home'));
}
function open(id){
 const a=activities.find(x=>x.id===id); if(!a)return;
 if(a.game==='search'){
 render(a.title,'<div id="a1-search-root"></div>',button('⬅️ Lesen','skill','Lesen'));current=a;
 document.querySelector('.a1-panel').dataset.skill='Lesen';
 window.KapiA1Search.mount(document.getElementById('a1-search-root'),()=>{if(current===a)record({done:true,lastReviewed:new Date().toISOString()});},()=>skill('Lesen'));return;
 }
 if(a.game==='planner'){
 render(a.title,'<div id="a1-planner-root"></div>',button('⬅️ Lesen','skill','Lesen'));current=a;
 document.querySelector('.a1-panel').dataset.skill='Lesen';
 window.KapiA1Planner.mount(document.getElementById('a1-planner-root'),()=>{if(current===a)record({done:true,lastReviewed:new Date().toISOString()});},()=>skill('Lesen'));return;
 }
 if(a.chat){
 render(a.title,'<div id="a1-chat-root"></div>',button('⬅️ Lesen','skill','Lesen'));current=a;
 window.KapiA1Chat.mount(document.getElementById('a1-chat-root'),()=>{if(current===a)record({done:true,lastReviewed:new Date().toISOString()});},()=>skill('Lesen'),a.id);return;
 }
 const lines=a.lines.map(([speaker,de])=>`<p class="a1-line"><strong>${esc(speaker?`${speaker}: `:'')}${esc(de)}</strong></p>`).join('');
 let html=`<p>${esc(a.intro||'Đọc tình huống rồi thử trả lời nhé.')}</p>`;
 if(a.kind){
 html+=`<details><summary>Xem gợi ý A1</summary>${lines}${translations(a)}</details><label for="a1-answer">${a.kind==='sprechen'?'Bản lời nói của cậu':'Câu trả lời của cậu'}</label><textarea id="a1-answer" maxlength="2400">${esc(state[id]?.draft||'')}</textarea>`;
 if(a.kind==='sprechen')html+='<p class="a1-note">Chấm nội dung bản lời nói, chưa đánh giá phát âm. Có thể nhập tay hoặc gửi file ghi âm (tối đa 3 MB) để phiên âm.</p><input id="a1-audio" type="file" accept="audio/*">'+button('Phiên âm file ghi âm','transcribe');
 html+=button('Gửi Voi chấm A1','evaluate');
 }else html+=(a.comic?`<figure class="a1-comic"><a href="${esc(a.comic)}" target="_blank" rel="noopener" aria-label="Mở tranh ${esc(a.title)} ở kích thước lớn (tab mới)"><img src="${esc(a.comic)}" alt="${esc(a.title)} — truyện sáu khung có Kapi và Lumi" width="1536" height="1024"></a><figcaption>Bấm tranh để phóng to ↗</figcaption></figure><details class="a1-comic-text"><summary>Đọc lời thoại bằng chữ</summary>${lines}</details>`:lines)+(a.skill==='Vokabeln'?translations(a):'')+`<form id="a1-quiz">${a.questions.map((q,i)=>`<fieldset><legend>${esc(q.prompt)}</legend>${q.options.map((o,j)=>`<label><input required type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join('<br>')}</fieldset>`).join('')}${button('Kiểm tra','quiz')}</form>`;
 html+='<p id="a1-status" role="status"></p><div id="a1-result" class="a1-feedback" aria-live="polite"></div>';
 render(a.title,html,button('⬅️ '+a.skill,'skill',a.skill)); current=a;
 document.querySelector('.a1-panel').dataset.skill=a.skill;
}
function record(patch){state[current.id]={...state[current.id],...patch};save();}
async function request(url,body){
 const a=current, token=generation, ctl=new AbortController();controller=ctl;
 const status=document.getElementById('a1-status'),area=document.getElementById('a1-answer');
 status.textContent='Voi đang xem bài…';
 document.querySelectorAll('[data-a1="evaluate"],[data-a1="transcribe"]').forEach(b=>b.disabled=true);area.disabled=true;
 const timeout=setTimeout(()=>ctl.abort(),45000);
 try{
 const response=await fetch(url,{method:'POST',signal:ctl.signal,...(body instanceof FormData?{body}:{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})});
 if(!response.ok)throw new Error(response.status===401?'Phiên đăng nhập đã hết. Đăng nhập lại rồi gửi bài nhé.':response.status===429?'Voi đang bận, thử lại sau một chút nhé.':'Chưa xử lý được bài. Câu trả lời vẫn được giữ lại; thử lại sau nhé.');
 const data=await response.json();
 if(token!==generation||current!==a||!area.isConnected)return;
 if(url==='/api/transcribe'){
 if(typeof data.text!=='string'||!data.text.trim())throw new Error('Không nhận được bản phiên âm. Cậu có thể nhập tay.');
 area.value=data.text.slice(0,2400);record({draft:area.value}); status.textContent='Đọc và sửa bản phiên âm trước khi gửi Voi chấm nhé.';
 }else{
 const r=data.assessment;
 if(!r||!['achieved','practice'].includes(r.verdict)||!['feedback','corrected','nextStep'].every(k=>typeof r[k]==='string')||!Array.isArray(r.issues)||!r.issues.every(x=>x&&['original','correction','why'].every(k=>typeof x[k]==='string')))throw new Error('Phiếu chấm chưa đầy đủ. Câu trả lời vẫn được giữ lại.');
 document.getElementById('a1-result').textContent=[current.kind==='sprechen'?'🌿 Bạn đã gửi bài nói rồi! Mình cùng xem lại nhé.':'🌿 Bạn viết xong rồi! Để mình giúp bạn kiểm tra nhé.',r.feedback,r.verdict==='achieved'?'✅ Bạn đã truyền đạt được ý chính.':'🌱 Mình cùng hoàn thiện thêm một chút nhé.','Bài của bạn sau khi sửa: '+r.corrected,...r.issues.map(x=>`${x.original} → ${x.correction}\n${x.why}`),'Gợi ý cho bước tiếp theo: '+r.nextStep].join('\n\n');
 record({done:true,assessment:r,lastReviewed:new Date().toISOString()}); status.textContent='Đã nhận phiếu chấm A1.';
 }
 }catch(e){if(token===generation&&current===a)status.textContent=e.name==='AbortError'?'Chờ hơi lâu rồi. Câu trả lời vẫn còn, cậu thử lại nhé.':e.message;}
 finally{clearTimeout(timeout);if(token===generation&&current===a){controller=null;area.disabled=false;document.querySelectorAll('[data-a1="evaluate"],[data-a1="transcribe"]').forEach(b=>b.disabled=false);}}
}
document.addEventListener('input',e=>{if(e.target.id==='a1-answer'&&current)record({draft:e.target.value});});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a1]');if(!b)return;e.preventDefault();
 const action=b.dataset.a1;
 if(action==='random')return home(true);if(action==='home')return home();if(action==='skill')return skill(b.dataset.value);if(action==='open')return open(b.dataset.value);
 if(action==='levels'){controller?.abort();generation++;current=null;return showLevels();}
 if(!current||controller)return;
 if(action==='quiz'){
 const form=document.getElementById('a1-quiz');if(!form.reportValidity())return;
 const results=current.questions.map((q,i)=>({q,correct:Number(form.querySelector(`input[name="q${i}"]:checked`).value)===q.answer}));
 document.getElementById('a1-result').textContent=results.map(({q,correct})=>`${correct?'✅':'🌱'} ${q.prompt}\n${q.options[q.answer]} — ${q.why}`).join('\n\n');
 if(current.skill!=='Vokabeln'&&!document.querySelector('.a1-translations'))document.getElementById('a1-result').insertAdjacentHTML('afterend',translations(current));
 record({done:true,lastReviewed:new Date().toISOString()});
 }
 if(action==='evaluate'){
 const answer=document.getElementById('a1-answer').value.trim();if(!answer){document.getElementById('a1-status').textContent='Viết câu trả lời trước nhé.';return;}
 record({draft:answer});return request('/api/check',{mode:'a1_evaluate',level:'A1',taskId:current.id,skill:current.kind,answer});
 }
 if(action==='transcribe'){
 const file=document.getElementById('a1-audio').files[0];if(!file||file.size>3*1024*1024||!file.type.startsWith('audio/')){document.getElementById('a1-status').textContent='Chọn một file audio không quá 3 MB nhé.';return;}
 const body=new FormData();body.append('audio',file);return request('/api/transcribe',body);
 }
});
window.KapiA1={home};
})();
