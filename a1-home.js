/* Lektion 6: follow written clues through a small apartment. No model calls. */
(() => {
'use strict';
const KEY='kapi.a1.search.home.v1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let cards=[
 {
  "title": "Lõi đầu tiên: danh từ và mạo từ",
  "pairs": [
   [
    "der Tisch · die Jacke · das Sofa",
    "cái bàn · áo khoác · ghế sofa"
   ],
   [
    "Der Tisch ist hier.",
    "Chiếc bàn ở đây."
   ]
  ],
  "tips": [
   "Danh từ gọi tên người, đồ vật, nơi chốn… Trong tiếng Đức, danh từ viết hoa: Tisch, Jacke, Sofa.",
   "der, die, das là mạo từ xác định. Chúng đứng trước danh từ, thường chỉ thứ đã biết hoặc đang được nói đến. Tiếng Việt không phải lúc nào cũng dịch riêng các từ này.",
   "Ở dạng số ít đang học (dạng gọi tên/chủ ngữ): der đi với giống đực, die với giống cái, das với giống trung. Học cả cụm der Tisch, không chỉ Tisch."
  ],
  "more": [
   "Ví dụ: Das ist ein Tisch. Der Tisch ist hier. Câu đầu giới thiệu một chiếc bàn; câu sau nói đến chiếc bàn ấy. Mình đã gặp ein/eine ở bài gọi món; ở đây nối lại với mạo từ xác định der/die/das.",
   "Mạo từ có thể đổi theo vai trò trong câu. Bảng der/die/das ở đây là dạng cơ bản, không phải quy tắc giữ nguyên trong mọi câu."
  ],
  "quiz": {
   "q": "Tisch là danh từ. Cách ghi từ nào giúp học cả giống?",
   "options": [
    "tisch",
    "der Tisch",
    "Tisch der"
   ],
   "answer": 1,
   "why": "Ghi der Tisch: mạo từ đứng trước, danh từ viết hoa. Chỉ ghi Tisch thì thiếu thông tin về giống."
  }
 },
 {
  "title": "Giống ngữ pháp không phải giới tính đồ vật",
  "pairs": [
   [
    "der Tisch → giống đực",
    "Chiếc bàn không phải “con trai”; đây là nhóm ngữ pháp."
   ],
   [
    "die Jacke → giống cái",
    "Áo của ai mặc cũng vẫn là die Jacke."
   ],
   [
    "das Sofa → giống trung",
    "Không phải mọi đồ vật đều dùng das."
   ]
  ],
  "tips": [
   "Ba nhóm này là đặc điểm của từ. Không đoán giống bằng màu sắc, kích thước hay người sở hữu đồ vật.",
   "Mình dùng ba màu hỗ trợ: DER xanh lam, DIE hồng, DAS xanh lá. Chữ mạo từ vẫn hiện rõ để không phải dựa vào màu.",
   "Khi gặp từ mới: tra mạo từ → ghi cả cụm → dùng trong một câu ngắn. Đoán sai là lý do để ôn lại, không phải do đồ vật có “giới tính” khó hiểu."
  ],
  "more": [
   "Một số đuôi từ giúp dự đoán giống, nhưng có ngoại lệ. Trong bài này mình chưa học một danh sách mẹo dài.",
   "Chỉ đổi chủ sở hữu không làm giống danh từ đổi: áo của Kapi hay Lumi đều là die Jacke."
  ],
  "quiz": {
   "q": "Áo khoác này của Kapi. Mạo từ của Jacke là gì?",
   "options": [
    "der, vì Kapi là nam",
    "das, vì là đồ vật",
    "die, vì giống thuộc về từ Jacke"
   ],
   "answer": 2,
   "why": "die Jacke là giống cái về ngữ pháp, không phụ thuộc người mặc."
  }
 },
 {
  "title": "Nói “của tớ”: mein hay meine?",
  "pairs": [
   [
    "der Tisch → Das ist mein Tisch.",
    "Đây là bàn của tớ."
   ],
   [
    "die Jacke → Das ist meine Jacke.",
    "Đây là áo khoác của tớ."
   ],
   [
    "das Sofa → Das ist mein Sofa.",
    "Đây là sofa của tớ."
   ]
  ],
  "tips": [
   "Trong mẫu Das ist … đang luyện: giống đực và trung dùng mein; giống cái dùng meine.",
   "mein/meine đứng thay vị trí mạo từ để nói sở hữu: mein Tisch, không nói der mein Tisch.",
   "Chọn theo danh từ phía sau, không theo người nói là nam hay nữ. Cậu và Kapi đều có thể nói meine Jacke."
  ],
  "more": [
   "dein/deine (của cậu) theo cùng mẫu: dein Tisch, deine Jacke, dein Sofa.",
   "Das ở đầu Das ist … nghĩa là “đây/đó”, không phải mạo từ của Tisch. Mạo từ của Tisch vẫn là der."
  ],
  "quiz": {
   "q": "Das ist … Jacke.",
   "options": [
    "meine",
    "mein",
    "der mein"
   ],
   "answer": 0,
   "why": "die Jacke thuộc giống cái, nên trong Das ist … dùng meine Jacke."
  }
 },
 {
  "title": "Một hay nhiều: die còn dùng cho số nhiều",
  "pairs": [
   [
    "der Schlüssel → die Schlüssel",
    "một chìa khóa → những chìa khóa"
   ],
   [
    "das Buch → die Bücher",
    "một quyển sách → những quyển sách"
   ],
   [
    "Wo ist mein Schlüssel? / Wo sind meine Schlüssel?",
    "Chìa khóa của tớ đâu? / Những chìa khóa của tớ đâu?"
   ]
  ],
  "tips": [
   "Ở dạng cơ bản này, mạo từ xác định số nhiều là die cho cả ba giống. die không chỉ có nghĩa là giống cái.",
   "Danh từ số nhiều có thể đổi dạng (Buch → Bücher) hoặc giữ nguyên (Schlüssel → Schlüssel). Học số nhiều cùng từ, không tự thêm một đuôi cho mọi từ.",
   "Một đồ vật dùng ist; nhiều đồ vật dùng sind. Trong mẫu trên, số nhiều dùng meine: meine Schlüssel, meine Bücher."
  ],
  "more": [
   "die Jacke là một áo khoác giống cái; die Schlüssel là nhiều chìa khóa. Cần biết dạng từ và đọc cả câu để phân biệt.",
   "Hier ist mein Schlüssel. / Hier sind meine Schlüssel. Đây là hai cách báo đã tìm thấy một hoặc nhiều đồ vật."
  ],
  "quiz": {
   "q": "„Die Schlüssel sind hier.“ nói về:",
   "options": [
    "một chìa khóa giống cái",
    "nhiều chìa khóa",
    "một áo khoác"
   ],
   "answer": 1,
   "why": "Schlüssel đi với die và sind ở đây là số nhiều. Không phải từ Schlüssel đổi sang giống cái."
  }
 },
 {
  "title": "Gắn từ vựng vào ba nhóm đã hiểu",
  "pairs": [
   [
    "der Tisch · der Flur · der Schlüssel",
    "bàn · hành lang · chìa khóa"
   ],
   [
    "die Küche · die Jacke · die Tasche",
    "nhà bếp · áo khoác · túi"
   ],
   [
    "das Wohnzimmer · das Sofa",
    "phòng khách · sofa"
   ]
  ],
  "tips": [
   "Đây là tám từ chính của cuộc tìm kiếm. Đọc cả mạo từ và danh từ, rồi tự đặt Das ist mein/meine …",
   "Tasche có thể là túi xách hoặc túi áo. die Tasche an der Jacke chỉ rõ túi trên chiếc áo.",
   "Các từ phụ như Zettel (mẩu giấy), Bon (hóa đơn) có nghĩa hỗ trợ ngay trong game; không cần học thêm cả danh sách trước khi chơi."
  ],
  "more": [
   "Thử nói: Das ist meine Küche. Das ist mein Wohnzimmer. Quy tắc mein/meine giống như với đồ vật.",
   "Khi quên mạo từ, quay lại nhóm để kiểm tra. Mục tiêu là dùng được cụm từ đúng qua nhiều lần gặp."
  ],
  "quiz": {
   "q": "Sofa thuộc nhóm nào?",
   "options": [
    "die Sofa",
    "der Sofa",
    "das Sofa"
   ],
   "answer": 2,
   "why": "das Sofa thuộc giống trung. Trong Das ist …: Das ist mein Sofa."
  }
 },
 {
  "title": "Vì sao die Küche thành in der Küche?",
  "pairs": [
   [
    "die Küche → in der Küche",
    "nhà bếp → ở trong bếp"
   ],
   [
    "das Wohnzimmer → in dem Wohnzimmer → im Wohnzimmer",
    "phòng khách → ở trong phòng khách"
   ],
   [
    "der Flur → in dem Flur → im Flur",
    "hành lang → ở trong hành lang"
   ]
  ],
  "tips": [
   "Ở đây mình trả lời Wo? (ở đâu), nói vị trí đang có. Sau in trong cách dùng này, cụm danh từ dùng Dativ: một dạng ngữ pháp của danh từ và từ đi kèm.",
   "Mạo từ đổi dạng: die → der, das → dem, der → dem. in dem thường gộp thành im. Vì vậy in der Küche không có nghĩa Küche đổi giống.",
   "Trong bài này nhớ ba cụm trên. Không dùng quy tắc này cho mọi câu có in, nhất là câu nói đi tới đâu."
  ],
  "more": [
   "Mẫu: Die Jacke ist im Flur. Das Sofa ist im Wohnzimmer. Danh từ giữ giống; mạo từ đổi theo vai trò trong câu.",
   "auf dem Tisch / auf dem Sofa trong ghi chú cũng nói vị trí (trên bàn/sofa). Khi thấy Schau in die Tasche!, đó là hướng nhìn vào túi, khác cách nói một vật đang ở đâu. Mình cho nghĩa cả cụm trong game, chưa kiểm tra quy tắc chỉ hướng."
  ],
  "quiz": {
   "q": "Vì sao nói in der Küche dù từ gốc là die Küche?",
   "options": [
    "Dativ trong cụm chỉ vị trí làm mạo từ đổi dạng",
    "Küche đổi thành giống đực",
    "der dùng cho mọi căn phòng"
   ],
   "answer": 0,
   "why": "Küche vẫn là giống cái. die đổi thành der khi dùng Dativ trong in der Küche."
  }
 },
 {
  "title": "Vì sao mein Schlüssel thành meinen Schlüssel?",
  "pairs": [
   [
    "Mein Schlüssel ist hier.",
    "Chìa khóa của tớ ở đây."
   ],
   [
    "Ich suche meinen Schlüssel.",
    "Tớ tìm chìa khóa của mình."
   ],
   [
    "Ich suche meine Jacke. / Ich suche mein Sofa.",
    "Tớ tìm áo khoác của mình. / Tớ tìm sofa của mình."
   ],
   [
    "Hilfst du mir bitte?",
    "Cậu giúp tớ nhé?"
   ]
  ],
  "tips": [
   "Ở câu đầu, chìa khóa là thứ được nói đến làm chủ ngữ. Ở câu Ich suche …, người tìm là ich, còn chìa khóa là đối tượng được tìm.",
   "suchen nhận đối tượng ở Akkusativ. Với danh từ giống đực số ít: mein → meinen (der Schlüssel → meinen Schlüssel). Trong các mẫu này, meine Jacke và mein Sofa không đổi hình thức.",
   "Không phải cứ sau ich là dùng meinen. So sánh Ich habe Zeit với Ich suche meinen Schlüssel: phải xem động từ và vai trò của cụm từ."
  ],
  "more": [
   "Đây là lời giải thích để cậu hiểu mẫu trong bài; chưa cần học thuộc toàn bộ bảng Akkusativ. Chỉ cần nhận ra sự khác nhau giữa Mein Schlüssel ist hier và Ich suche meinen Schlüssel.",
   "Hilfst du mir bitte? dùng mir vì helfen đi với Dativ của người được giúp. Học nguyên mẫu nhờ giúp này trước. Trong ghi chú, er có thể thay der Schlüssel hoặc der Zettel; đọc câu trước để biết đang nói đến thứ nào."
  ],
  "quiz": {
   "q": "Ich suche … Schlüssel. (chìa khóa của tớ)",
   "options": [
    "mein",
    "meinen",
    "meine"
   ],
   "answer": 1,
   "why": "Schlüssel là giống đực số ít và là đối tượng của suchen, nên dùng meinen Schlüssel."
  }
 }
];
cards=window.KapiA1Grammar.enhance(cards,'home');
const rooms=[
 {id:'kitchen',label:'die Küche',icon:'☕',objects:[['table','der Tisch',''],['cup','die Tasse','☕'],['chair','der Stuhl','🪑']]},
 {id:'living',label:'das Wohnzimmer',icon:'🛋️',objects:[['sofa','das Sofa','🛋️'],['book','das Buch','📖'],['lamp','die Lampe','💡']]},
 {id:'hall',label:'der Flur',icon:'🚪',objects:[['jacket','die Jacke','🧥'],['bag','die Tasche','👜'],['door','die Tür','🚪']]}
];
const clues=[
 {title:'Bắt đầu từ lời nhắn của Lumi',de:'Kapi, in der Küche ist ein Zettel. Er ist auf dem Tisch. Lies den Zettel!',vi:'Kapi, trong bếp có một mẩu giấy. Nó ở trên bàn. Đọc mẩu giấy nhé!',gloss:'ein Zettel = một mẩu giấy · auf dem Tisch = trên bàn · Lies …! = đọc … nhé!',room:'kitchen',object:'table',why:'in der Küche chỉ nhà bếp; auf dem Tisch chỉ chiếc bàn, không phải cốc hay ghế.',found:'Mẩu giấy trên bàn',next:'Hier ist nur eine Tasse. Dein Schlüssel ist hier nicht. Im Wohnzimmer ist noch ein Zettel: auf dem Sofa.'},
 {title:'Ghi chú trên bàn bếp',de:'Hier ist nur eine Tasse. Dein Schlüssel ist hier nicht. Im Wohnzimmer ist noch ein Zettel: auf dem Sofa.',vi:'Ở đây chỉ có một chiếc cốc. Chìa khóa không ở đây. Ở phòng khách còn một mẩu giấy: trên sofa.',gloss:'nur = chỉ · noch ein Zettel = còn một mẩu giấy · auf dem Sofa = trên sofa',room:'living',object:'sofa',why:'nicht nói chìa khóa không ở bếp. Manh mối mới là im Wohnzimmer, auf dem Sofa: phòng khách và sofa.',found:'Mẩu giấy trên sofa',next:'Der Schlüssel ist nicht im Wohnzimmer. Deine Jacke ist im Flur. Schau in die Tasche an deiner Jacke!'},
 {title:'Ghi chú trên sofa',de:'Der Schlüssel ist nicht im Wohnzimmer. Deine Jacke ist im Flur. Schau in die Tasche an deiner Jacke!',vi:'Chìa khóa không ở phòng khách. Áo khoác của cậu ở hành lang. Xem túi áo của cậu nhé!',gloss:'Schau …! = xem … nhé! · die Tasche an deiner Jacke = túi trên áo khoác của cậu',room:'hall',object:'jacket',why:'Ghi chú nói die Tasche an deiner Jacke: túi trên áo khoác. Cần kiểm tra áo khoác ở hành lang, không phải túi xách riêng.',found:'Chiếc áo ở hành lang',next:'Die Jacke hat zwei Taschen. In der linken Tasche ist nur ein Bon. Schau rechts!'},
 {title:'Còn một chỗ nhỏ thôi',de:'Die Jacke hat zwei Taschen. In der linken Tasche ist nur ein Bon. Schau rechts!',vi:'Áo khoác có hai túi. Túi bên trái chỉ có hóa đơn. Xem bên phải nhé!',gloss:'links = bên trái · rechts = bên phải · ein Bon = hóa đơn',room:'hall',object:'right',why:'links chỉ có hóa đơn. Schau rechts yêu cầu xem túi bên phải; trái và phải được ghi theo phía cậu nhìn trên hình.',found:'Chiếc chìa khóa',next:'Ah! Hier ist mein Schlüssel! Danke, Lumi!'}
];
const recap=[
 {q:'„Hier ist mein Schlüssel nicht.“ Kapi …',options:['hat den Schlüssel.','sucht noch.'],answer:1,why:'nicht phủ định. Kapi chưa tìm thấy chìa khóa ở đây nên còn tìm tiếp.'},
 {q:'„Wo … meine Bücher?“',options:['sind','ist'],answer:0,why:'Bücher là nhiều quyển sách nên dùng sind. Một chiếc chìa khóa: Wo ist mein Schlüssel?'}
];
function articleText(s){return esc(s).replace(/\b(der|die|das)\b/g,m=>`<span class="a1-article a1-article-${m}">${m}</span>`);}
function mount(root,onComplete,onExit){
 let raw={};try{raw=JSON.parse(localStorage.getItem(KEY))||{};}catch{}
 const int=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max;
 const oldIntro=[0,4,5,6];
 const state={introVersion:3,intro:[2,3].includes(raw.introVersion)?(int(raw.intro,cards.length-1)?raw.intro:0):(int(raw.intro,3)?oldIntro[raw.intro]:0),checks:[],prepared:raw.prepared===true,solved:[],room:'',errors:[],answers:[]};
 if(raw.introVersion===3&&Array.isArray(raw.checks))state.checks=cards.map((c,i)=>int(raw.checks[i],c.quiz.options.length-1)?raw.checks[i]:null);
 if(state.prepared&&Array.isArray(raw.solved))for(let i=0;i<4&&raw.solved[i]===true;i++)state.solved.push(true);
 if(state.prepared&&rooms.some(r=>r.id===raw.room))state.room=raw.room;
 if(Array.isArray(raw.errors))state.errors=[...new Set(raw.errors.filter(n=>int(n,3)))];
 if(state.solved.length===4&&Array.isArray(raw.answers))state.answers=recap.map((q,i)=>raw.answers[i]===q.answer?q.answer:null);
 let stage=state.prepared?(state.solved.length===4?2:1):0,notice='',storage='',found=false;
 function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{storage='Chưa lưu được tiến độ. Cậu vẫn có thể chơi tiếp trong trang này.';}}
 const button=(label,attrs='',disabled=false)=>`<button type="button" class="btn-kapi btn-reading" ${attrs}${disabled?' disabled':''}>${label}</button>`;
 function intro(){const c=cards[state.intro];return `<div class="a1-intro"><p>Lektion 6 · Wo ist mein Schlüssel?</p><p>Đọc manh mối, ghé từng phòng và tìm chìa khóa cùng Kapi. Không giới hạn thời gian.</p><article class="a1-intro-card" data-tone="${state.intro%3}"><p class="a1-intro-count">Thẻ ${state.intro+1}/${cards.length}</p><h3>${esc(c.title)}</h3>${window.KapiA1Grammar.guide('home',state.intro)}${state.intro===1?window.KapiA1Grammar.shelf():''}<details class="a1-grammar-reference"><summary>Xem giải thích đầy đủ và câu hỏi ôn</summary>${window.KapiA1Grammar.scene(c)}<dl>${c.pairs.map(([de,vi])=>`<dt lang="de">${articleText(de)}</dt><dd>${esc(vi)}</dd>`).join('')}</dl><div class="a1-intro-note"><ul>${c.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div><details class="a1-intro-more"><summary>Hiểu thêm một chút</summary>${c.more.map(t=>`<p>${esc(t)}</p>`).join('')}</details><fieldset class="a1-core-check"><legend>Thử ngay: ${esc(c.quiz.q)}</legend>${c.quiz.options.map((o,i)=>button(esc(o),`data-core-choice="${i}" aria-pressed="${state.checks[state.intro]===i}"`)).join('')}<p role="status">${Number.isInteger(state.checks[state.intro])?(state.checks[state.intro]===c.quiz.answer?'✓ Đúng rồi! ':'Mình thử lại nhé. ')+esc(c.quiz.why):'Chọn một đáp án để xem giải thích.'}</p></fieldset></details></article><div class="a1-intro-actions">${button('Thẻ trước','data-search-prev',state.intro===0)}${state.intro<cards.length-1?button('Thẻ tiếp','data-search-next'):button('Vào căn hộ','data-search-start')}</div></div>`;}
 function practice(){
 if(state.solved.length===4)return `<h3>Đã tìm thấy chìa khóa!</h3><p lang="de">Hier ist mein Schlüssel. Danke, Lumi!</p>${button('Xem chốt bài','data-search-stage="2"')}`;
 const n=state.solved.length,c=clues[n],room=rooms.find(r=>r.id===state.room);
 const options=n===3?[['left','die linke Tasche',''],['right','die rechte Tasche','']]:room?.objects||[];
 return `<div class="a1-search"><header><img src="assets/kapi-pencil/logo-head.png" alt="Kapi"><div><p>Manh mối ${n+1}/4</p><h3>${esc(c.title)}</h3></div></header><article class="a1-search-note"><p lang="de">${esc(c.de)}</p><details><summary>Từ hỗ trợ</summary><p>${esc(c.gloss)}</p></details></article><p>${n===3?'Chọn túi bên trái hoặc bên phải theo phía cậu nhìn.':'Đọc tên phòng rồi chọn nơi cần kiểm tra.'}</p>${n<3?`<div class="a1-search-map" aria-label="Các phòng trong căn hộ">${rooms.map(r=>button(`<span class="a1-search-icon" aria-hidden="true">${r.icon}</span><span lang="de">${esc(r.label)}</span>`,`data-search-room="${r.id}" aria-pressed="${state.room===r.id}"`,found)).join('')}</div>`:''}${n===3||state.room===c.room?`<section class="a1-search-scene" aria-label="${n===3?'Hai túi áo':esc(room.label)}"><h4>${n===3?'Die Jacke':esc(room.label)}</h4><p>${n===3?'Túi nào có thể còn chìa khóa?':'Chọn đồ vật được nhắc trong ghi chú.'}</p><div class="a1-search-objects">${options.map(([id,label,icon])=>button(`<span class="a1-search-icon" aria-hidden="true">${icon}</span><span lang="de">${esc(label)}</span>`,`data-search-object="${id}"`,found)).join('')}</div></section>`:''}${found?`<article class="a1-search-found"><h4>${esc(c.found)}</h4><p lang="de">${esc(c.next)}</p><p>${esc(c.why)}</p>${button(n===3?'Chốt bài':'Giữ manh mối và đi tiếp','data-search-continue')}</article>`:''}<p role="status" class="a1-search-feedback">${esc(notice)}</p></div>`;
 }
 function summary(){return `<div class="a1-recap"><h3>Chìa khóa đã về với Kapi 🗝️</h3><p>Cậu đã đọc ghi chú để lần từ bếp → phòng khách → áo khoác ở hành lang → túi áo.</p><section class="a1-recap-block"><h4>Ba mẫu mang theo</h4><p lang="de">Wo ist mein Schlüssel?<br>Meine Jacke ist im Flur.<br>Hier ist mein Schlüssel!</p><details><summary>Xem nghĩa</summary><p>Chìa khóa của tớ ở đâu? · Áo khoác của tớ ở hành lang. · Chìa khóa của tớ đây rồi!</p></details></section>${state.errors.length?`<section class="a1-recap-block"><h4>Chi tiết mình vừa đọc lại</h4>${state.errors.map(i=>`<p>${esc(clues[i].why)}</p>`).join('')}</section>`:''}<section class="a1-recap-block"><h4>Thử nhớ lại — tùy chọn</h4>${recap.map((q,i)=>`<fieldset><legend lang="de">${esc(q.q)}</legend>${q.options.map((o,j)=>button(esc(o),`data-search-question="${i}" data-search-answer="${j}" aria-pressed="${state.answers[i]===j}"`,state.answers[i]===q.answer)).join('')}${state.answers[i]===q.answer?`<p>✓ ${esc(q.why)}</p>`:''}</fieldset>`).join('')}</section><details class="a1-translations"><summary>Đọc lại manh mối và bản dịch</summary>${clues.map(c=>`<p lang="de">${esc(c.de)}</p><p>${esc(c.vi)}</p>`).join('')}</details><p role="status">${esc(notice)}</p>${button('Tìm lại từ đầu','data-search-restart')}${button('Về Lesen','data-search-exit')}</div>`;}
 function render(focus){root.innerHTML=`<ol class="a1-lesson-steps">${['Giới thiệu','Thực hành','Chốt bài'].map((s,i)=>`<li>${button(s,`data-search-stage="${i}" ${stage===i?'aria-current="step"':''}`,i===1&&!state.prepared||i===2&&state.solved.length<4)}</li>`).join('')}</ol>`+(stage===0?intro():stage===1?practice():summary())+`<p role="status">${esc(storage)}</p>`;if(focus)root.querySelector(focus)?.focus?.();}
 function wrong(){notice='Mình đọc lại một chút nhé. '+clues[state.solved.length].why;state.errors=[...new Set([...state.errors,state.solved.length])];save();}
 root.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||!root.contains(b)||b.disabled)return;const d=b.dataset;
 if(d.searchStage!==undefined){const n=Number(d.searchStage);if(n===0||n===1&&state.prepared||n===2&&state.solved.length===4){stage=n;notice='';render();}return;}
 if('searchExit'in d){onExit();return;}
 if(stage===0&&d.coreChoice!==undefined){const a=Number(d.coreChoice);if(int(a,cards[state.intro].quiz.options.length-1)){state.checks[state.intro]=a;save();render('[data-core-choice="'+a+'"]');}return;}
 if(stage===0){if('searchPrev'in d)state.intro=Math.max(0,state.intro-1);else if('searchNext'in d)state.intro=Math.min(cards.length-1,state.intro+1);else if('searchStart'in d&&state.intro===cards.length-1){state.prepared=true;stage=1;}else return;save();render();return;}
 if(stage===2){
 if('searchRestart'in d){state.solved=[];state.errors=[];state.answers=[];state.room='';found=false;notice='';stage=1;save();render();return;}
 const i=Number(d.searchQuestion),a=Number(d.searchAnswer);if(!int(i,1)||!int(a,1)||state.answers[i]===recap[i].answer)return;
 if(a===recap[i].answer){state.answers[i]=a;notice='Đúng rồi!';save();}else notice='Thử lại nhé. '+recap[i].why;render();return;
 }
 if(state.solved.length===4)return;
 if(found){if('searchContinue'in d){state.solved.push(true);state.room='';found=false;notice='';if(state.solved.length===4)stage=2;save();if(stage===2)onComplete();render();}return;}
 const n=state.solved.length,c=clues[n];
 if(d.searchRoom&&n<3&&rooms.some(r=>r.id===d.searchRoom)){state.room=d.searchRoom;notice='';if(state.room!==c.room)wrong();else save();render(`[data-search-room="${d.searchRoom}"]`);return;}
 if(d.searchObject&&(n===3||state.room===c.room)){
 const valid=n===3?['left','right']:rooms.find(r=>r.id===state.room).objects.map(o=>o[0]);if(!valid.includes(d.searchObject))return;
 if(d.searchObject===c.object){found=true;notice='';}else wrong();render();
 }
 });render();
}
window.KapiA1Search={mount};
window.KAPI_A1.lessons.push({id:'home',title:'Lektion 6 · Wo ist mein Schlüssel?',topic:'Các phòng, đồ vật và tìm đồ trong nhà'});
window.KAPI_A1.activities.push(
 {id:'home-read',lesson:'home',skill:'Lesen',title:'Lektion 6 · Chìa khóa trốn ở đâu?',minutes:18,game:'search',detail:'Đọc bốn manh mối và tìm đồ trong căn hộ của Kapi.'},
 {id:'home-speak',lesson:'home',skill:'Sprechen',title:'Một góc nhà của cậu',minutes:6,kind:'sprechen',detail:'Giới thiệu một phòng, hai đồ vật và điều mình thích.',intro:'Giới thiệu một căn phòng thật hoặc tưởng tượng. Gọi tên phòng, nói trong đó có hai đồ vật và nói cậu thích món nào. Khoảng 3–4 câu ngắn là đủ. Không cần mô tả địa chỉ hay nhà thật. Nói thành tiếng rồi nhập lời nói hoặc gửi ghi âm.',lines:[['Phòng','Das ist mein Wohnzimmer.','Đây là phòng khách của tớ.'],['Đồ vật','Hier sind ein Sofa und ein Tisch.','Ở đây có một sofa và một chiếc bàn.'],['Sở thích','Ich mag mein Sofa.','Tớ thích sofa của mình.']]},
 {id:'home-write',lesson:'home',skill:'Schreiben',title:'Lumi ơi, giúp tớ tìm với!',minutes:7,kind:'schreiben',detail:'Nhắn món đồ cần tìm, một nơi đã kiểm tra và nhờ giúp.',intro:'Nhắn Lumi: chào bạn, nói cậu đang tìm món gì, nói món đó không ở một nơi đã kiểm tra và nhờ Lumi giúp. Khoảng 3–4 câu ngắn. Có thể chọn món đồ và phòng khác mẫu.',lines:[['Mở lời','Hallo Lumi! Ich suche meinen Schlüssel.','Chào Lumi! Tớ tìm chìa khóa của mình.'],['Đã kiểm tra','Er ist nicht in der Küche.','Nó không ở trong bếp.'],['Nhờ giúp','Hilfst du mir bitte?','Cậu giúp tớ nhé?']]},
 {id:'home-words',lesson:'home',skill:'Vokabeln',title:'Phòng nào, đồ gì?',minutes:5,detail:'Ghép phòng với đồ vật qua sáu tình huống ngắn.',intro:'Đọc mô tả rồi chọn tên phòng hoặc đồ vật. Những từ mới trong mô tả có nghĩa hỗ trợ.',lines:[['','die Küche · das Wohnzimmer · der Flur','nhà bếp · phòng khách · hành lang'],['','der Tisch · das Sofa · die Jacke · die Tasche · der Schlüssel','bàn · sofa · áo khoác · túi · chìa khóa'],['','Wo ist …? / Wo sind …?','Ở đâu? (một đồ vật / nhiều đồ vật)']],questions:[
 {prompt:'Kapi kocht hier. (kochen = nấu ăn) Phòng phù hợp là:',options:['die Küche','der Flur','die Jacke'],answer:0,why:'Küche là nhà bếp, nơi nấu ăn. Flur là hành lang; Jacke là áo khoác.'},
 {prompt:'„Das Sofa ist im Wohnzimmer.“ Đồ vật nào được nhắc?',options:['der Schlüssel','das Sofa','die Tasche'],answer:1,why:'Sofa là ghế sofa. Wohnzimmer là phòng khách chứa nó.'},
 {prompt:'„Deine Jacke ist im Flur.“ Cậu tìm áo ở:',options:['nhà bếp','phòng khách','hành lang'],answer:2,why:'im Flur = ở hành lang. Không phải Küche hay Wohnzimmer.'},
 {prompt:'Món nào không phải đồ nội thất? (Möbel = đồ nội thất)',options:['der Schlüssel','das Sofa','der Tisch'],answer:0,why:'Chìa khóa là vật nhỏ mang theo. Sofa và bàn là đồ nội thất.'},
 {prompt:'„Das ist … Jacke.“ Điền từ sở hữu:',options:['mein','meine','meinen'],answer:1,why:'Trong mẫu Das ist …, die Jacke đi với meine: Das ist meine Jacke.'},
 {prompt:'„Wo … meine Bücher?“',options:['ist','bin','sind'],answer:2,why:'Bücher là số nhiều nên dùng sind. Một đồ vật: Wo ist mein Schlüssel?'}
 ]},
 {id:'home-story',lesson:'home',skill:'Geschichten',title:'Tớ tìm, chìa khóa chờ',minutes:5,comic:'assets/a1-stories/home.png',detail:'Kapi tìm khắp nhà, nhưng chìa khóa chẳng đi đâu cả.',intro:'Đọc sáu khung tranh từ trái sang phải rồi xuống hàng. Tìm các nơi Kapi đã kiểm tra và nơi thật sự có chìa khóa. Bấm tranh để phóng to; bản dịch mở sau khi kiểm tra.',lines:[['Kapi','Wo ist mein Schlüssel?','Chìa khóa của tớ đâu?'],['Lumi','Ist er in der Küche?','Nó ở trong bếp à?'],['Kapi','Nein, hier ist er nicht.','Không, nó không ở đây.'],['Kapi','Im Wohnzimmer ist er auch nicht.','Nó cũng không ở phòng khách.'],['Lumi','Und deine Jacke?','Còn áo khoác của cậu?'],['Kapi','Ah! Hier ist mein Schlüssel!','À! Chìa khóa của tớ đây rồi!'],['Lumi','Dein Schlüssel geht immer mit!','Chìa khóa lúc nào cũng đi cùng cậu!'],['Kapi','Ich suche. Er wartet.','Tớ tìm. Nó chờ.']],questions:[
 {prompt:'Was sucht Kapi?',options:['Seinen Schlüssel.','Sein Buch.','Seine Tasse.'],answer:0,why:'Khung đầu Kapi hỏi Wo ist mein Schlüssel? Cậu ấy tìm chìa khóa.'},
 {prompt:'Ist der Schlüssel im Wohnzimmer?',options:['Ja, auf dem Sofa.','Nein.','Ja, auf dem Tisch.'],answer:1,why:'Kapi nói Im Wohnzimmer ist er auch nicht. nicht phủ định.'},
 {prompt:'Wo findet Kapi den Schlüssel?',options:['In der Küche.','Im Wohnzimmer.','In seiner Jacke.'],answer:2,why:'Lumi nhắc chiếc áo. Kapi tìm thấy chìa khóa trong túi áo mình: in seiner Jacke.'}
 ]}
);
})();
