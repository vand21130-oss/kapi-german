/* Authored A1 reading: no network or AI calls. */
(() => {
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ok=(text,next,vi)=>({text,next,vi});
const wrong=(text,note)=>({text,note});
const nodes={
 name:{de:'Hallo! Ich heiße Kapi. Wie heißt du?',vi:'Chào cậu! Tớ tên là Kapi. Cậu tên gì?',choices:[ok('Ich heiße Lumi.','origin','Tớ tên là Lumi.'),wrong('Ich komme aus Vietnam.','Câu này đúng ngữ pháp, nhưng nói quê quán. Wie heißt du? hỏi tên cậu.'),wrong('Ich heißen Lumi.','Với ich dùng heiße: Ich heiße Lumi.')]},
 origin:{de:'Hallo, Lumi! Ich komme aus Deutschland. Woher kommst du?',vi:'Chào Lumi! Tớ đến từ Đức. Cậu đến từ đâu?',choices:[wrong('Ich wohne in Berlin.','Đây là nơi ở. Woher kommst du? hỏi cậu đến từ đâu.'),ok('Ich komme aus Vietnam.','home','Tớ đến từ Việt Nam.'),wrong('Ich komme in Vietnam.','Để nói đến từ một nước, dùng aus: Ich komme aus Vietnam.')]},
 home:{de:'Schön! Ich wohne jetzt in Berlin. Wohnst du auch in Berlin?',vi:'Hay quá! Hiện tớ sống ở Berlin. Cậu cũng sống ở Berlin à?',choices:[ok('Ja, ich wohne auch in Berlin.','language','Ừ, tớ cũng sống ở Berlin.'),wrong('Ja, ich komme aus Berlin.','Kapi hỏi nơi cậu đang sống: wohnen. Câu này lại nói cậu đến từ Berlin.'),wrong('Ja, du wohnst in Berlin.','du là cậu. Để trả lời về mình, dùng ich wohne.')]},
 language:{de:'Ich spreche Deutsch und ein bisschen Englisch. Welche Sprachen sprichst du?',vi:'Tớ nói tiếng Đức và một chút tiếng Anh. Cậu nói những ngôn ngữ nào?',choices:[wrong('Ich bin in Berlin.','Câu này nói nơi cậu đang ở. Kapi hỏi ngôn ngữ cậu nói được.'),wrong('Ich sprechen Vietnamesisch.','Với ich dùng spreche: Ich spreche Vietnamesisch.'),ok('Ich spreche Vietnamesisch und ein bisschen Deutsch.','drink','Tớ nói tiếng Việt và một chút tiếng Đức.')]},
 drink:{de:'Wir sind im gleichen Deutschkurs! Trinken wir vor dem Kurs etwas? Tee oder Kaffee?',vi:'Mình học cùng lớp tiếng Đức đấy! Trước giờ học mình uống gì nhé? Trà hay cà phê?',choices:[ok('Ich trinke gern Tee.','tea','Tớ thích uống trà.'),ok('Ich trinke gern Kaffee.','coffee','Tớ thích uống cà phê.'),wrong('Ich heiße Tee.','Ich heiße … dùng để nói tên. Muốn nói thích uống trà, dùng Ich trinke gern Tee.')]},
 tea:{de:'Dann gehen wir ins Teehaus. Es ist in der Gartenstraße 4. Wo treffen wir uns?',vi:'Vậy mình đến quán trà nhé. Quán ở số 4 phố Gartenstraße. Mình gặp ở đâu?',choices:[wrong('Im Café am Bahnhof.','Nhánh này hai bạn chọn trà. Kapi đề nghị gặp ở Teehaus.'),ok('Im Teehaus in der Gartenstraße.','time','Ở quán trà trên phố Gartenstraße.'),wrong('Im Deutschkurs.','Hai bạn hẹn uống trà trước giờ học, chưa gặp ở lớp.')]},
 coffee:{de:'Dann gehen wir ins Café am Bahnhof. Dort gibt es guten Kaffee. Wo treffen wir uns?',vi:'Vậy mình đến quán cà phê ở ga nhé. Ở đó có cà phê ngon. Mình gặp ở đâu?',choices:[ok('Im Café am Bahnhof.','time','Ở quán cà phê ở ga.'),wrong('Im Teehaus in der Gartenstraße.','Nhánh này hai bạn chọn cà phê. Kapi đề nghị Café am Bahnhof.'),wrong('Im Deutschkurs.','Hai bạn hẹn uống cà phê trước giờ học, chưa gặp ở lớp.')]},
 time:{de:'Der Kurs beginnt um zehn Uhr. Treffen wir uns um neun Uhr? Dann haben wir eine Stunde Zeit.',vi:'Lớp bắt đầu lúc 10 giờ. Mình gặp lúc 9 giờ nhé? Như vậy mình có một tiếng.',choices:[wrong('Ja, um zehn Uhr!','10 giờ là giờ bắt đầu học. Kapi đề nghị gặp trước đó lúc 9 giờ.'),ok('Ja, um neun Uhr. Bis dann!','room','Ừ, lúc 9 giờ. Hẹn gặp nhé!'),wrong('Ja, um elf Uhr!','11 giờ là sau khi lớp đã bắt đầu. Hẹn của hai bạn là 9 giờ.')]},
 room:{de:'Noch eine Nachricht von der Schule: „A1-Kurs heute in Raum 12, nicht in Raum 20.“ Welcher Raum ist richtig?',vi:'Còn một tin từ trường: “Lớp A1 hôm nay ở phòng 12, không phải phòng 20.” Phòng nào mới đúng?',choices:[ok('Raum 12.','bring','Phòng 12.'),wrong('Raum 20.','nicht in Raum 20 nghĩa là không ở phòng 20. Phòng hôm nay là 12.'),wrong('Raum 10.','10 là giờ học ở tin trước. Tin của trường ghi Raum 12.')]},
 bring:{de:'Danke! In der Nachricht steht auch: „Bitte ein Heft und einen Stift mitbringen. Das Buch bekommt ihr im Kurs.“ Was brauchen wir?',vi:'Cảm ơn! Tin còn ghi: “Hãy mang một quyển vở và một cây bút. Các bạn nhận sách trong lớp.” Mình cần mang gì?',choices:[wrong('Ein Buch und einen Kaffee.','Sách sẽ được phát trong lớp. Thông báo yêu cầu vở và bút.'),wrong('Nur ein Buch.','Das Buch bekommt ihr im Kurs: nhận sách tại lớp. Cần mang Heft und Stift.'),ok('Ein Heft und einen Stift.','bye','Một quyển vở và một cây bút.')]},
 bye:{de:'Super! Wir treffen uns um neun Uhr und gehen dann zusammen zum Kurs. Bis morgen, Lumi!',vi:'Tuyệt! Mình gặp lúc 9 giờ rồi cùng đến lớp. Hẹn ngày mai, Lumi!',choices:[ok('Bis morgen, Kapi!','end','Hẹn ngày mai, Kapi!'),wrong('Guten Morgen, Kapi!','Guten Morgen là lời chào buổi sáng. Ở đây Kapi đang tạm biệt và hẹn ngày mai.'),ok('Tschüs, Kapi! Bis morgen!','end','Tạm biệt Kapi! Hẹn ngày mai!')]}
};
const recapQuestions=[
 {prompt:'Nora: „Ich wohne in Hamburg.“ Câu hỏi nào phù hợp?',options:['Woher kommst du?','Wo wohnst du?','Wie heißt du?'],answer:1,note:'Wo wohnst du? hỏi nơi đang sống. Woher kommst du? hỏi đến từ đâu.'},
 {prompt:'„Wir treffen uns um acht Uhr. Der Kurs beginnt um neun Uhr.“ Hai bạn gặp lúc mấy giờ?',options:['Um neun Uhr.','Um zehn Uhr.','Um acht Uhr.'],answer:2,note:'Treffen là gặp nhau: lúc 8 giờ. Beginnt nói giờ lớp bắt đầu: 9 giờ.'}
];
const recapWords=[['ein bisschen Deutsch','một chút tiếng Đức'],['der Deutschkurs','lớp tiếng Đức'],['sich treffen','gặp nhau'],['das Heft','quyển vở'],['der Stift','cây bút']];
const KEY='kapi.a1.chat.first-day.v1';
function restored(){let saved;try{saved=JSON.parse(localStorage.getItem(KEY));}catch{}const state={node:'name',turns:[],errors:[]};
 for(const t of (Array.isArray(saved?.turns)?saved.turns:[]).slice(0,10)){
 const node=nodes[state.node],choice=node?.choices[t?.choice];if(t?.node!==state.node||!choice?.next)break;
 state.turns.push({node:state.node,choice:t.choice});state.node=choice.next;
 }
 state.recap=state.node==='end'?recapQuestions.map((q,i)=>Number.isInteger(saved?.recap?.[i])&&q.options[saved.recap[i]]!==undefined?saved.recap[i]:null):[];
 state.errors=(Array.isArray(saved?.errors)?saved.errors:[]).filter(e=>nodes[e?.node]?.choices[e?.choice]?.note).slice(-50);
 return state;
}
function mount(root,onComplete,onExit=()=>{}){
 let state=restored(),notice='',storageNotice='';
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));storageNotice='';}catch{storageNotice='Trình duyệt chưa lưu được. Giữ trang này mở để tiếp tục nhé.';}};
 const bubble=(who,text)=>`<div class="a1-chat-row ${who==='Lumi'?'out':'in'}"><span class="a1-chat-avatar" aria-label="${who==='Lumi'?'Rái Lumi':'Kapi'}">${who==='Lumi'?'🦦':'<img src="assets/kapi-pencil/logo-head.png" alt="">'}</span><div><small>${who}</small><p lang="de">${esc(text)}</p></div></div>`;
 function recap(){
 const mistakes=[...new Set(state.errors.map(e=>e.node+':'+e.choice))];
 return `<section class="a1-recap" aria-labelledby="a1-recap-title"><h3 id="a1-recap-title" tabindex="-1">Hôm nay mình mang về được gì? 🌿</h3>
 <div class="a1-recap-block"><h4>💬 3 câu dùng được ngay</h4><ul lang="de"><li>Ich heiße …</li><li>Ich komme aus …</li><li>Ich wohne in …</li></ul></div>
 <div class="a1-recap-block"><h4>🐟 Từ đáng nhớ</h4><p class="a1-recap-hint">Chạm vào từng cụm để xem nghĩa.</p>${recapWords.map(([de,vi])=>`<details class="a1-recap-word"><summary lang="de">${esc(de)}</summary><p>${esc(vi)}</p></details>`).join('')}</div>
 ${mistakes.length?`<div class="a1-recap-block a1-recap-mistakes"><h4>🩹 Chỗ mình vừa nhầm</h4>${mistakes.map(k=>{const [n,c]=k.split(':');return `<p>${esc(nodes[n].choices[c].note)}</p>`;}).join('')}</div>`:''}
 <div class="a1-recap-block"><h4>🎯 Thử nhớ một chút</h4><p class="a1-recap-hint">Hai câu ôn thêm, không bắt buộc.</p>${recapQuestions.map((q,i)=>{
 const chosen=state.recap?.[i],answered=Number.isInteger(chosen),correct=chosen===q.answer;
 return `<fieldset><legend>${esc(q.prompt)}</legend><div class="a1-chat-options">${q.options.map((o,j)=>`<button type="button" data-recap-question="${i}" data-recap-answer="${j}" aria-pressed="${chosen===j}" ${correct?'disabled':''} lang="de">${esc(o)}</button>`).join('')}</div><p class="a1-chat-note" role="status">${answered?esc((correct?'Đúng rồi! ':'Chưa đúng, thử lại nhé. ')+q.note):''}</p></fieldset>`;
 }).join('')}</div><div class="a1-recap-actions"><button type="button" class="btn-kapi btn-writing" data-chat-done>Xong buổi này 🌿</button><button type="button" class="btn-kapi btn-reading" data-chat-restart>Chơi nhánh khác</button></div></section>`;
 }
 function draw(){
 const history=state.turns.map(t=>bubble('Kapi',nodes[t.node].de)+bubble('Lumi',nodes[t.node].choices[t.choice].text)).join('');
 const finished=state.node==='end', node=nodes[state.node];
 root.innerHTML=`<div class="a1-phone"><header class="a1-phone-top"><span class="a1-chat-avatar"><img src="assets/kapi-pencil/logo-head.png" alt="Kapi"></span><div><strong>Kapi & Lumi</strong><small>Lektion 1 · Hallo! Das bin ich.</small></div><span aria-hidden="true">✦</span></header><p class="a1-chat-guide">Cậu là Rái Lumi. Đọc tin của Kapi rồi chọn câu trả lời. Có lúc nhiều lựa chọn đều đúng!</p><div class="a1-chat-log" tabindex="0" aria-label="Cuộc trò chuyện">${history}${finished?'':bubble('Kapi',node.de)}</div><div class="a1-chat-controls">${finished?`<h3>🌿 Hẹn gặp ở lớp!</h3><p>Cậu đã hoàn thành 10 lượt nhắn tin.</p><p>Nhánh đã chọn: ${state.turns.some(t=>t.node==='tea')?'🍵 Hẹn ở quán trà':'☕ Hẹn ở quán cà phê'}.</p>${recap()}<details><summary>Xem lại hội thoại và bản dịch</summary>${state.turns.map(t=>`<p><b>Kapi:</b> ${esc(nodes[t.node].de)}<br>${esc(nodes[t.node].vi)}</p><p><b>Lumi:</b> ${esc(nodes[t.node].choices[t.choice].text)}<br>${esc(nodes[t.node].choices[t.choice].vi)}</p>`).join('')}</details>`:`<p class="a1-chat-step">Lượt ${state.turns.length+1}/10 · Chọn lời nhắn của Lumi</p><div class="a1-chat-options">${node.choices.map((c,i)=>`<button type="button" data-chat-choice="${i}" data-chat-node="${state.node}" lang="de">${esc(c.text)}</button>`).join('')}</div><p class="a1-chat-note" role="status">${esc(notice)}</p>`}<p role="status">${esc(storageNotice)}</p></div></div>`;
 const log=root.querySelector('.a1-chat-log');log.scrollTop=log.scrollHeight;
 }
 root.onclick=e=>{
 if(e.target.closest('[data-chat-done]')&&state.node==='end'){onExit();return;}
 const review=e.target.closest('[data-recap-question]');
 if(review&&state.node==='end'){
 const i=Number(review.dataset.recapQuestion),j=Number(review.dataset.recapAnswer),q=recapQuestions[i];
 if(!q||!q.options[j]||state.recap?.[i]===q.answer)return;
 state.recap=state.recap||[];state.recap[i]=j;save();draw();
 root.querySelector(`[data-recap-question="${i}"]`)?.closest('fieldset')?.querySelector('[role="status"]')?.setAttribute('tabindex','-1');
 root.querySelector(`[data-recap-question="${i}"]`)?.closest('fieldset')?.querySelector('[role="status"]')?.focus();return;
 }

 const restart=e.target.closest('[data-chat-restart]');if(restart){state={node:'name',turns:[],errors:[],recap:[]};notice='';save();draw();return;}
 const b=e.target.closest('[data-chat-choice]');if(!b||b.dataset.chatNode!==state.node)return;
 const index=Number(b.dataset.chatChoice),choice=nodes[state.node]?.choices[index];if(!choice)return;
 if(!choice.next){state.errors.push({node:state.node,choice:index});state.errors=state.errors.slice(-50);notice=choice.note;save();draw();root.querySelector(`[data-chat-choice="${index}"]`)?.focus();return;}
 state.turns.push({node:state.node,choice:index});state.node=choice.next;notice='';save();draw();
 if(state.node==='end')onComplete();
 root.querySelector(state.node==='end'?'#a1-recap-title':'[data-chat-choice]')?.focus();
 };
 draw();if(state.node==='end')onComplete();
}
window.KapiA1Chat={mount};
})();
