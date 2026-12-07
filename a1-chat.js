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
const introCards=[
 {title:'Chào nhau và nói tên',icon:'👋',pairs:[['Hallo! Ich heiße Lumi.','Chào cậu! Tớ tên là Lumi.'],['Wie heißt du?','Cậu tên gì?']],tips:["Dùng Ich heiße + tên để giới thiệu mình: Ich heiße Lumi.", "Muốn hỏi tên người đối diện, dùng Wie heißt du?; ich = tớ, du = cậu.", "Hallo dùng khi chào thân mật; Guten Tag là lời chào lịch sự ban ngày."],more:{"title": "Vì sao heiße đổi thành heißt?", "paragraphs": ["Động từ gốc heißen nghĩa là có tên là. Khi nói về mình dùng ich heiße; khi nói với cậu dùng du heißt.", "Trong câu hỏi Wie heißt du?, từ hỏi Wie đứng đầu, rồi đến heißt và du. Hãy nhớ cả câu để dùng ngay."]}},
 {title:'Đến từ đâu, sống ở đâu?',icon:'🏡',pairs:[['Woher kommst du? — Ich komme aus Vietnam.','Cậu đến từ đâu? — Tớ đến từ Việt Nam.'],['Wo wohnst du? — Ich wohne in Berlin.','Cậu sống ở đâu? — Tớ sống ở Berlin.'],['Wohnst du auch in Berlin? — Ja, ich wohne auch in Berlin.','Cậu cũng sống ở Berlin à? — Ừ, tớ cũng sống ở Berlin.']],tips:["Woher kommst du? hỏi cậu đến từ đâu. Trả lời: Ich komme aus + tên nước, như Vietnam hoặc Deutschland.", "Wo wohnst du? hỏi nơi đang sống. Trả lời: Ich wohne in + thành phố, như Berlin.", "auch = cũng: Ich wohne auch in Berlin nghĩa là tớ cũng sống ở Berlin. Quê quán và nơi ở có thể khác nhau."],more:{"title": "Phân biệt Woher và Wo thế nào?", "paragraphs": ["Woher hỏi nguồn gốc: aus Vietnam = từ Việt Nam. Wo hỏi vị trí: in Berlin = ở Berlin.", "Động từ cũng đổi theo người: ich komme / du kommst; ich wohne / du wohnst.", "Mẫu aus + tên nước ở đây dùng với Vietnam và Deutschland. Một số tên nước có mạo từ và cách dùng khác; chưa cần học hết trong bài này."]}},
 {title:'Nói được một chút tiếng Đức',icon:'💬',pairs:[['Welche Sprachen sprichst du?','Cậu nói được những ngôn ngữ nào?'],['Ich spreche Vietnamesisch und ein bisschen Deutsch.','Tớ nói tiếng Việt và một chút tiếng Đức.']],tips:["Welche Sprachen …? = những ngôn ngữ nào? Cả câu hỏi muốn biết cậu nói được ngôn ngữ nào.", "Trả lời bằng Ich spreche + tên ngôn ngữ: Ich spreche Vietnamesisch.", "ein bisschen Deutsch = một chút tiếng Đức; und = và, dùng để nối hai ngôn ngữ. Deutsch là tiếng Đức, Englisch là tiếng Anh."],more:{"title": "Vì sao lại là sprichst?", "paragraphs": ["Động từ gốc sprechen nghĩa là nói. Với ich dùng spreche: Ich spreche Deutsch. Với du dùng sprichst: Du sprichst Deutsch.", "Ở dạng du, sprechen đổi e thành i. Hôm nay chỉ cần nhớ hai mẫu ich spreche và du sprichst.", "die Sprache là một ngôn ngữ; Sprachen là nhiều ngôn ngữ. Vì vậy Welche Sprachen hỏi những ngôn ngữ nào."]}},
 {title:'Rủ nhau uống gì đó',icon:'🍵',pairs:[['Trinken wir vor dem Kurs etwas?','Trước giờ học mình uống gì nhé?'],['Ich trinke gern Tee. / Ich trinke gern Kaffee.','Tớ thích uống trà. / Tớ thích uống cà phê.'],['Wo treffen wir uns? — Im Café am Bahnhof.','Mình gặp ở đâu? — Ở quán cà phê ở ga.']],tips:["Ich trinke gern + đồ uống nói mình thích uống gì: Tee là trà, Kaffee là cà phê.", "Trinken wir … etwas? là lời rủ cùng uống gì đó; vor dem Kurs = trước giờ học.", "Wo treffen wir uns? hỏi nơi gặp nhau. im Café am Bahnhof = ở quán cà phê ở ga; im Teehaus = ở quán trà; in der Gartenstraße = trên phố Gartenstraße."],more:{"title": "gern và nơi hẹn dùng thế nào?", "paragraphs": ["gern đi với hoạt động: Ich trinke gern Tee = tớ thích uống trà. Nó không phải tên một món đồ uống.", "das Teehaus là quán trà. im là dạng gộp của in dem; hãy nhớ im Café / im Teehaus như cụm chỉ địa điểm.", "Trà hay cà phê đều là sở thích hợp lệ. Sau khi chọn, hãy đọc tiếp địa điểm Kapi hẹn ở nhánh đó."]}},
 {title:'Đọc đúng giờ hẹn và lời tạm biệt',icon:'🕘',pairs:[['Wir treffen uns um acht Uhr.','Mình gặp nhau lúc 8 giờ.'],['Der Kurs beginnt um zehn Uhr.','Lớp bắt đầu lúc 10 giờ.'],['Bis morgen! / Bis dann! / Tschüs!','Hẹn ngày mai! / Hẹn gặp lúc đó! / Tạm biệt!']],tips:["um + giờ cho biết thời điểm: um acht Uhr = lúc 8 giờ. acht = 8, neun = 9, zehn = 10, elf = 11.", "treffen nói giờ gặp nhau; beginnt nói giờ bắt đầu lớp. Hãy tìm đúng sự kiện mà câu hỏi nhắc tới.", "Bis morgen! = hẹn ngày mai; Bis dann! = hẹn gặp lúc đó; Tschüs! = tạm biệt."],more:{"title": "Morgen và morgen khác gì nhau?", "paragraphs": ["Guten Morgen! là lời chào buổi sáng. Trong Bis morgen!, morgen nghĩa là ngày mai.", "Ví dụ: Wir treffen uns um acht Uhr. Der Kurs beginnt um zehn Uhr. Hai bạn gặp lúc 8 giờ, còn lớp bắt đầu lúc 10 giờ.", "Bis dann có thể dùng khi đã biết lần gặp tiếp theo; không nhất thiết là ngày mai."]}},
 {title:'Hiểu tin nhắn từ lớp học',icon:'📒',pairs:[['der Deutschkurs · der Raum · das Heft · der Stift · das Buch','lớp tiếng Đức · phòng · vở · bút · sách'],['Heute in Raum 15, nicht in Raum 18.','Hôm nay ở phòng 15, không phải phòng 18.'],['Bitte ein Heft und einen Stift mitbringen.','Hãy mang một quyển vở và một cây bút.'],['Das Buch bekommt ihr im Kurs.','Các bạn nhận sách trong lớp.']],tips:["heute = hôm nay; nicht = không. Raum 15, nicht Raum 18 nghĩa là phòng 15, không phải phòng 18.", "mitbringen = mang theo. Bitte … mitbringen là lời nhờ mang đồ: ein Heft und einen Stift = một quyển vở và một cây bút.", "bekommen = nhận được: Das Buch bekommt ihr im Kurs nghĩa là các bạn nhận sách trong lớp, nên không cần tự mang sách trong tình huống này."],more:{"title": "Vì sao einen Stift nhưng ein Heft?", "paragraphs": ["Danh từ thường học cùng mạo từ: der Stift (bút), das Heft (vở), das Buch (sách). der/die/das cho biết giống ngữ pháp của danh từ.", "Trong lời nhờ mang đồ, đồ vật là đối tượng của hành động. Với der Stift, ein đổi thành einen; với das Heft, ein vẫn giữ nguyên. Đây là cách Akkusativ.", "Bài này chỉ cần dùng đúng cả cụm ein Heft und einen Stift; chưa cần thuộc toàn bộ bảng mạo từ."]}}
];
const recapQuestions=[
 {prompt:'Nora: „Ich wohne in Hamburg.“ Câu hỏi nào phù hợp?',options:['Woher kommst du?','Wo wohnst du?','Wie heißt du?'],answer:1,note:'Wo wohnst du? hỏi nơi đang sống. Woher kommst du? hỏi đến từ đâu.'},
 {prompt:'„Wir treffen uns um acht Uhr. Der Kurs beginnt um neun Uhr.“ Hai bạn gặp lúc mấy giờ?',options:['Um neun Uhr.','Um zehn Uhr.','Um acht Uhr.'],answer:2,note:'Treffen là gặp nhau: lúc 8 giờ. Beginnt nói giờ lớp bắt đầu: 9 giờ.'}
];
const recapWords=[['ein bisschen Deutsch','một chút tiếng Đức'],['der Deutschkurs','lớp tiếng Đức'],['sich treffen','gặp nhau'],['das Heft','quyển vở'],['der Stift','cây bút']];
const KEY='kapi.a1.chat.first-day.v1';
const firstLesson={nodes,introCards,recapQuestions,recapWords,KEY,start:'name',turnCount:10,title:'Lektion 1 · Làm quen với Kapi',subtitle:'Lektion 1 · Hallo! Das bin ich.',goal:'Sau bài này, cậu có thể giới thiệu tên, quê quán, nơi ở và hiểu một lời hẹn đơn giản.',ending:'🌿 Hẹn gặp ở lớp!',patterns:['Ich heiße …','Ich komme aus …','Ich wohne in …'],branches:[['tea','🍵 Hẹn ở quán trà'],['coffee','☕ Hẹn ở quán cà phê']]};
function restored({nodes,introCards,recapQuestions,KEY,start,turnCount}){let saved;try{saved=JSON.parse(localStorage.getItem(KEY));}catch{}const state={node:start,turns:[],errors:[]};
 for(const t of (Array.isArray(saved?.turns)?saved.turns:[]).slice(0,turnCount)){
 const node=nodes[state.node],choice=node?.choices[t?.choice];if(t?.node!==state.node||!choice?.next)break;
 state.turns.push({node:state.node,choice:t.choice});state.node=choice.next;
 }
 state.introDone=saved?.introDone===true||state.turns.length>0;
 state.introStep=Number.isInteger(saved?.introStep)?Math.max(0,Math.min(introCards.length-1,saved.introStep)):0;
 state.recap=state.node==='end'?recapQuestions.map((q,i)=>Number.isInteger(saved?.recap?.[i])&&q.options[saved.recap[i]]!==undefined?saved.recap[i]:null):[];
 state.errors=(Array.isArray(saved?.errors)?saved.errors:[]).filter(e=>nodes[e?.node]?.choices[e?.choice]?.note).slice(-50);
 return state;
}
function mount(root,onComplete,onExit=()=>{},lessonId='first-day-read'){
 const lesson=lessonId==='first-day-read'?firstLesson:window.KAPI_A1_CHATS?.[lessonId];
 if(!lesson)throw new Error('Missing A1 reading lesson');
 const {nodes,introCards:baseCards,recapQuestions,recapWords,KEY,start,turnCount,title,subtitle,goal,ending,patterns,branches,menu}=lesson;
 const introCards=window.KapiA1Grammar.enhance(baseCards,lessonId);
 let state=restored(lesson),notice='',storageNotice='',reviewing=false,reviewStep=0,reviewPractice=false;
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));storageNotice='';}catch{storageNotice='Trình duyệt chưa lưu được. Giữ trang này mở để tiếp tục nhé.';}};
 const bubble=(who,text)=>`<div class="a1-chat-row ${who==='Lumi'?'out':'in'}"><span class="a1-chat-avatar" aria-label="${who==='Lumi'?'Rái Lumi':'Kapi'}">${who==='Lumi'?'🦦':'<img src="assets/kapi-pencil/logo-head.png" alt="">'}</span><div><small>${who}</small><p lang="de">${esc(text)}</p></div></div>`;
 const lessonSteps=active=>`<ol class="a1-lesson-steps" aria-label="Các bước của bài học">${['Giới thiệu','Thực hành','Chốt bài'].map((label,i)=>`<li><button type="button" data-lesson-stage="${i}" ${i===active?'aria-current="step"':''} ${i===1&&!state.introDone?'disabled title="Đọc các thẻ giới thiệu trước nhé"':i===2&&state.node!=='end'?'disabled title="Hoàn thành đoạn chat để mở chốt bài"':''}>${i+1}. ${label}</button></li>`).join('')}</ol>`;
 function drawIntro(){
 const step=reviewing?reviewStep:state.introStep,card=introCards[step];
 root.innerHTML=`<section class="a1-intro" aria-labelledby="a1-intro-title">${lessonSteps(0)}<p class="a1-intro-eyebrow">${esc(title)}</p><h3 id="a1-intro-title" tabindex="-1">${reviewing?'Xem lại câu mẫu':'Hôm nay mình học gì?'}</h3><p>${esc(goal)}</p><article class="a1-intro-card" data-tone="${step%3}"><p class="a1-intro-count">Thẻ ${step+1}/${introCards.length}</p><h4>${card.icon} ${esc(card.title)}</h4>${window.KapiA1Grammar.guide(lessonId,step)}<details class="a1-grammar-reference"><summary>Xem giải thích đầy đủ và câu hỏi ôn</summary>${window.KapiA1Grammar.scene(card)}<dl>${card.pairs.map(([de,vi])=>`<dt lang="de">${esc(de)}</dt><dd>${esc(vi)}</dd>`).join('')}</dl><section class="a1-intro-note" aria-label="Hiểu cách dùng"><h5>💡 Hiểu cách dùng</h5><ul>${card.tips.map(tip=>`<li>${esc(tip)}</li>`).join('')}</ul></section><details class="a1-intro-more"><summary>${esc(card.more.title)}</summary>${card.more.paragraphs.map(text=>`<p>${esc(text)}</p>`).join('')}</details>${window.KapiA1Grammar.check(lessonId,step)}</details></article><nav class="a1-intro-actions" aria-label="Chuyển thẻ"><button type="button" class="btn-kapi" data-intro-prev ${step===0?'disabled':''}>Thẻ trước</button>${step<introCards.length-1?'<button type="button" class="btn-kapi btn-reading" data-intro-next>Tiếp tục</button>':`<button type="button" class="btn-kapi btn-writing" data-intro-start>${reviewing?'Trở lại bài':'Mở tin nhắn của Kapi'}</button>`}</nav>${reviewing?'<button type="button" class="btn-kapi btn-reading" data-intro-return>Trở lại bài đang làm</button>':''}<p role="status">${esc(storageNotice)}</p></section>`;
 }
 function recap(){
 const mistakes=[...new Set(state.errors.map(e=>e.node+':'+e.choice))];
 return `<section class="a1-recap" aria-labelledby="a1-recap-title"><h3 id="a1-recap-title" tabindex="-1">Hôm nay mình mang về được gì? 🌿</h3>
 <div class="a1-recap-block"><h4>💬 3 câu dùng được ngay</h4><ul lang="de">${patterns.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>
 <div class="a1-recap-block"><h4>🐟 Từ đáng nhớ</h4><p class="a1-recap-hint">Chạm vào từng cụm để xem nghĩa.</p>${recapWords.map(([de,vi])=>`<details class="a1-recap-word"><summary lang="de">${esc(de)}</summary><p>${esc(vi)}</p></details>`).join('')}</div>
 ${mistakes.length?`<div class="a1-recap-block a1-recap-mistakes"><h4>🩹 Chỗ mình vừa nhầm</h4>${mistakes.map(k=>{const [n,c]=k.split(':');return `<p>${esc(nodes[n].choices[c].note)}</p>`;}).join('')}</div>`:''}
 <div class="a1-recap-block"><h4>🎯 Thử nhớ một chút</h4><p class="a1-recap-hint">Hai câu ôn thêm, không bắt buộc.</p>${recapQuestions.map((q,i)=>{
 const chosen=state.recap?.[i],answered=Number.isInteger(chosen),correct=chosen===q.answer;
 return `<fieldset><legend>${esc(q.prompt)}</legend><div class="a1-chat-options">${q.options.map((o,j)=>`<button type="button" data-recap-question="${i}" data-recap-answer="${j}" aria-pressed="${chosen===j}" ${correct?'disabled':''} lang="de">${esc(o)}</button>`).join('')}</div><p class="a1-chat-note" role="status">${answered?esc((correct?'Đúng rồi! ':'Chưa đúng, thử lại nhé. ')+q.note):''}</p></fieldset>`;
 }).join('')}</div><div class="a1-recap-actions"><button type="button" class="btn-kapi btn-writing" data-chat-done>Xong buổi này 🌿</button><button type="button" class="btn-kapi btn-reading" data-chat-restart>Chơi nhánh khác</button></div></section>`;
 }
 function draw(){
 if(!state.introDone||reviewing){drawIntro();return;}
 const history=state.turns.map(t=>bubble('Kapi',nodes[t.node].de)+bubble('Lumi',nodes[t.node].choices[t.choice].text)).join('');
 const finished=state.node==='end',showRecap=finished&&!reviewPractice,node=nodes[state.node];
 root.innerHTML=`${lessonSteps(showRecap?2:1)}<div class="a1-chat-reference"><button type="button" class="btn-kapi btn-reading" data-intro-review>Xem lại câu mẫu</button></div><div class="a1-phone"><header class="a1-phone-top"><span class="a1-chat-avatar"><img src="assets/kapi-pencil/logo-head.png" alt="Kapi"></span><div><strong>Kapi & Lumi</strong><small>${esc(subtitle)}</small></div><span aria-hidden="true">✦</span></header><p class="a1-chat-guide">Cậu là Rái Lumi. Đọc tin của Kapi rồi chọn câu trả lời. Có lúc nhiều lựa chọn đều đúng!</p>${menu?`<details class="a1-cafe-menu" open><summary lang="de">${esc(menu.title)}</summary><p lang="de">${esc(menu.info)}</p><table lang="de"><caption>${esc(menu.caption||'Speisekarte')}</caption><thead><tr><th scope="col">${esc(menu.heading||'Getränke & Kuchen')}</th><th scope="col">Preis</th></tr></thead><tbody>${menu.items.map(([item,price])=>`<tr><th scope="row">${esc(item)}</th><td>${esc(price)}</td></tr>`).join('')}</tbody></table><p lang="de">${esc(menu.note)}</p></details>`:''}<div class="a1-chat-log" tabindex="0" aria-label="Cuộc trò chuyện">${history}${finished?'':bubble('Kapi',node.de)}</div><div class="a1-chat-controls">${finished&&reviewPractice?'<p>Cậu đã hoàn thành đoạn chat. Có thể đọc lại tin nhắn ở trên.</p><button type="button" class="btn-kapi btn-reading" data-lesson-stage="2">Xem chốt bài</button>':showRecap?`<h3>${esc(ending)}</h3><p>Cậu đã hoàn thành ${turnCount} lượt nhắn tin.</p><p>Nhánh đã chọn: ${esc(branches.find(([n])=>state.turns.some(t=>t.node===n))?.[1]||'')}.</p>${recap()}<details><summary>Xem lại hội thoại và bản dịch</summary>${state.turns.map(t=>`<p><b>Kapi:</b> ${esc(nodes[t.node].de)}<br>${esc(nodes[t.node].vi)}</p><p><b>Lumi:</b> ${esc(nodes[t.node].choices[t.choice].text)}<br>${esc(nodes[t.node].choices[t.choice].vi)}</p>`).join('')}</details>`:`<p class="a1-chat-step">Lượt ${state.turns.length+1}/${turnCount} · Chọn lời nhắn của Lumi</p><div class="a1-chat-options">${node.choices.map((c,i)=>`<button type="button" data-chat-choice="${i}" data-chat-node="${state.node}" lang="de">${esc(c.text)}</button>`).join('')}</div><p class="a1-chat-note" role="status">${esc(notice)}</p>`}<p role="status">${esc(storageNotice)}</p></div></div>`;
 const log=root.querySelector('.a1-chat-log');log.scrollTop=log.scrollHeight;
 }
 root.onclick=e=>{
 const stage=e.target.closest('[data-lesson-stage]');
 if(stage){
 const n=Number(stage.dataset.lessonStage);
 if(n===0){reviewing=state.introDone;reviewStep=0;}
 else if(n===1&&state.introDone){reviewing=false;reviewPractice=state.node==='end';}
 else if(n===2&&state.node==='end'){reviewing=false;reviewPractice=false;}
 else return;
 draw();root.querySelector(n===0?'#a1-intro-title':n===2?'#a1-recap-title':'.a1-chat-log')?.focus();return;
 }

 if(e.target.closest('[data-intro-review]')){reviewing=true;reviewStep=0;draw();root.querySelector('#a1-intro-title')?.focus();return;}
 if(e.target.closest('[data-intro-return]')&&reviewing){reviewing=false;draw();root.querySelector('[data-intro-review]')?.focus();return;}
 if(e.target.closest('[data-intro-prev], [data-intro-next]')&&(!state.introDone||reviewing)){
 const delta=e.target.closest('[data-intro-next]')?1:-1;
 if(reviewing)reviewStep=Math.max(0,Math.min(introCards.length-1,reviewStep+delta));
 else {state.introStep=Math.max(0,Math.min(introCards.length-1,state.introStep+delta));save();}
 draw();root.querySelector('#a1-intro-title')?.focus();return;
 }
 if(e.target.closest('[data-intro-start]')&&((reviewing?reviewStep:state.introStep)===introCards.length-1)){
 state.introDone=true;reviewing=false;save();draw();root.querySelector('[data-chat-choice], #a1-recap-title')?.focus();return;
 }
 if(!state.introDone||reviewing)return;

 if(e.target.closest('[data-chat-done]')&&state.node==='end'){onExit();return;}
 const review=e.target.closest('[data-recap-question]');
 if(review&&state.node==='end'){
 const i=Number(review.dataset.recapQuestion),j=Number(review.dataset.recapAnswer),q=recapQuestions[i];
 if(!q||!q.options[j]||state.recap?.[i]===q.answer)return;
 state.recap=state.recap||[];state.recap[i]=j;save();draw();
 root.querySelector(`[data-recap-question="${i}"]`)?.closest('fieldset')?.querySelector('[role="status"]')?.setAttribute('tabindex','-1');
 root.querySelector(`[data-recap-question="${i}"]`)?.closest('fieldset')?.querySelector('[role="status"]')?.focus();return;
 }

 const restart=e.target.closest('[data-chat-restart]');if(restart){reviewPractice=false;state={node:start,turns:[],errors:[],recap:[],introDone:true,introStep:introCards.length-1};notice='';save();draw();return;}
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
