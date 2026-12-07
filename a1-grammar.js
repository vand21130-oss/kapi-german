/* Small, authored grammar scenes shared by the six A1 introductions. No API. */
(() => {
'use strict';
const lessons = {
  "first-day-read": [
    {
      "title": "Ai đang nói? Động từ mặc áo theo người",
      "scene": "Kapi gõ “Ich heißen Kapi”. Lumi giữ nút gửi: “Tên đúng rồi, áo của động từ chưa đúng!”",
      "tips": [
        "Hôm nay mình dùng câu kể để nói về bản thân. ich = tôi/tớ; du = bạn/cậu. Động từ là từ nói mình làm gì hoặc ở trạng thái nào, như wohnen (sống), heißen (có tên là).",
        "Với nhiều động từ: bỏ -en để lấy phần gốc, thêm -e với ich, -st với du: wohnen → ich wohne / du wohnst. Riêng heißen có gốc kết thúc bằng ß nên du heißt, không phải heißst.",
        "Câu kể: người + động từ đã chia + thông tin. Ich | heiße | Kapi. Câu hỏi có từ hỏi: Wie | heißt | du? Wie hỏi tên trong mẫu này. Đừng giữ heißen sau ich."
      ],
      "quiz": {
        "q": "Giúp Kapi gửi lời giới thiệu đúng.",
        "options": [
          "Ich heißen Kapi.",
          "Ich heiße Kapi.",
          "Ich heißt Kapi."
        ],
        "answer": 1,
        "why": "Người nói là ich nên dùng heiße. heißen là dạng gốc; heißt dùng với du hoặc er/sie trong các mẫu này."
      }
    },
    {
      "title": "Hỏi nguồn gốc hay nơi đang sống?",
      "scene": "Lumi hỏi quê quán; Kapi gửi địa chỉ phòng trọ. Hai bạn chưa nói cùng một việc!",
      "tips": [
        "Woher? = từ đâu; Wo? = ở đâu. Ich komme aus Vietnam nói nguồn gốc; Ich wohne in Berlin nói nơi sống hiện tại. Hai thông tin có thể khác nhau.",
        "Câu hỏi có từ hỏi: Woher | kommst | du? / Wo | wohnst | du? Động từ đứng ngay sau từ hỏi. kommen và wohnen đổi -e với ich, -st với du.",
        "Câu hỏi có/không đưa động từ lên đầu: Wohnst | du | in Berlin? Trả lời Ja, ich wohne … hoặc Nein, ich wohne … Với Vietnam/Deutschland dùng aus; với Berlin dùng in. Những tên nước có mạo từ sẽ học sau."
      ],
      "quiz": {
        "q": "Lumi muốn biết Kapi đang sống ở đâu. Chọn câu hỏi.",
        "options": [
          "Wo wohnst du?",
          "Woher kommst du?",
          "Wie heißt du?"
        ],
        "answer": 0,
        "why": "Wo wohnst du? hỏi nơi sống. Woher kommst du? hỏi đến từ đâu; Wie heißt du? hỏi tên."
      }
    },
    {
      "title": "Có những động từ đổi cả phần bên trong",
      "scene": "Kapi đã học đuôi -st và viết “du sprechst”. Lumi mở tấm thẻ ngoại lệ.",
      "tips": [
        "sprechen = nói. Đây là động từ có thay đổi nguyên âm: ich spreche nhưng du sprichst (e → i). Không áp dụng máy móc quy tắc thêm -st cho mọi từ.",
        "Ich spreche + tên ngôn ngữ: Ich spreche Deutsch. Trong mẫu này không thêm mạo từ trước Deutsch/Vietnamesisch. ein bisschen chỉ mức độ ít: ein bisschen Deutsch.",
        "Welche Sprachen sprichst du? = Cậu nói những ngôn ngữ nào? Welche Sprachen là một cụm từ hỏi, rồi đến động từ sprichst và người du. und nối hai phần: Vietnamesisch und Deutsch."
      ],
      "quiz": {
        "q": "Mở đúng thẻ của du.",
        "options": [
          "du sprechen",
          "du sprechst",
          "du sprichst"
        ],
        "answer": 2,
        "why": "sprechen đổi e thành i với du: sprichst. Với ich vẫn là spreche. Mình học cặp này, không cần học mọi ngoại lệ hôm nay."
      }
    },
    {
      "title": "gern: thích làm một việc",
      "scene": "Kapi nhắn “Ich heiße Tee”. Lumi: “Tớ hỏi cậu uống gì, chưa định đổi tên cậu!”",
      "tips": [
        "Trong Ich trinke gern Tee, trinke là hành động uống; gern cho biết mình thích làm việc ấy. Mẫu dùng hôm nay: Ich + động từ + gern + thứ liên quan.",
        "wir = chúng mình. Với wir dùng trinken: Wir trinken Tee. Đảo động từ lên đầu thành Trinken wir Tee? có thể dùng để rủ nhau uống trà.",
        "Wo treffen wir uns? = Mình gặp nhau ở đâu? treffen uns là cụm gặp nhau. Trước mắt nhận diện cả câu; im Café / im Teehaus chỉ nơi gặp, vor dem Kurs chỉ trước giờ học. Những cụm này là hỗ trợ đọc, không phải bài kiểm tra biến cách."
      ],
      "quiz": {
        "q": "Giúp Kapi nói mình thích uống trà.",
        "options": [
          "Ich heiße Tee.",
          "Ich trinke gern Tee.",
          "Ich komme aus Tee."
        ],
        "answer": 1,
        "why": "trinke diễn tả uống và gern diễn tả thích hoạt động đó. heiße nói tên; komme aus nói nguồn gốc."
      }
    },
    {
      "title": "Giờ gặp khác giờ vào lớp",
      "scene": "Kapi tới đúng giờ học… nhưng bỏ lỡ buổi uống trà. Mình đọc hai chiếc đồng hồ nhé.",
      "tips": [
        "um + giờ chỉ thời điểm: um neun Uhr = lúc 9 giờ. Der Kurs beginnt um zehn Uhr nói lớp bắt đầu lúc 10 giờ; Wir treffen uns um neun Uhr nói mình gặp lúc 9 giờ.",
        "Động từ cho biết con số thuộc việc nào: beginnt = bắt đầu (với der Kurs), treffen = gặp (với wir). Đừng chọn giờ chỉ vì nhìn thấy số quen.",
        "Bis morgen! = Hẹn ngày mai! Guten Morgen! = Chào buổi sáng! morgen viết thường chỉ ngày mai ở đây; Morgen trong lời chào là buổi sáng. Bis dann! = Hẹn lúc đó!"
      ],
      "quiz": {
        "q": "Hẹn 9 giờ, lớp bắt đầu 10 giờ. Kapi nên đến buổi hẹn lúc nào?",
        "options": [
          "Um zehn Uhr.",
          "Um elf Uhr.",
          "Um neun Uhr."
        ],
        "answer": 2,
        "why": "Đọc câu có treffen để tìm giờ hẹn. beginnt nói giờ bắt đầu lớp, không phải giờ gặp bạn."
      }
    },
    {
      "title": "Đọc thông báo: cần gì, không ở đâu?",
      "scene": "Lumi suýt đi vào phòng 20 vì thấy số đó trước. Kapi chỉ vào chữ nicht.",
      "tips": [
        "nicht phủ định phần được nói đến: heute in Raum 12, nicht in Raum 20 = hôm nay ở phòng 12, không ở phòng 20. Đọc cả cụm sau nicht.",
        "und nối những thứ đều cần; oder đưa lựa chọn. ein Heft und einen Stift = một vở và một bút. Danh từ viết hoa; học cùng nhãn: das Heft, der Stift.",
        "Vì đồ cần mang là đối tượng của hành động, der Stift đi với einen trong cụm này; das Heft đi với ein. Đây là bước làm quen, bài 2 sẽ giải thích kỹ hơn. Bitte … mitbringen là mẫu yêu cầu mang theo; bekommt ihr = các bạn nhận được."
      ],
      "quiz": {
        "q": "Thông báo “ein Heft und einen Stift” yêu cầu gì?",
        "options": [
          "Cả vở và bút.",
          "Chỉ chọn vở hoặc bút.",
          "Không mang bút."
        ],
        "answer": 0,
        "why": "und = và, nên mang cả hai. Nếu là oder thì mới đưa hai lựa chọn; nicht mới phủ định."
      }
    }
  ],
  "cafe-read": [
    {
      "title": "Đến quán lúc nào?",
      "scene": "Kapi khoanh số nhà 8 làm giờ hẹn. Lumi xoay tấm menu lại cho bé.",
      "tips": [
        "Một câu kể có động từ đã chia ở vị trí thứ hai: Wir | treffen | uns um neun Uhr. Vị trí tính theo cụm, không phải đếm từng từ.",
        "um neun Uhr là lúc 9 giờ. 8–18 Uhr là khoảng từ 8 đến 18 giờ. Gartenstraße 8 là địa chỉ số nhà 8. Chữ xung quanh giúp biết số đang chỉ gì.",
        "wir = chúng mình; treffen uns = gặp nhau. Nếu gặp Heute treffen wir uns …, Heute chiếm vị trí đầu, treffen vẫn thứ hai và wir đứng sau. Đọc được mẫu này là đủ, chưa cần tự đảo câu phức tạp."
      ],
      "quiz": {
        "q": "Kapi muốn viết “Hôm nay mình gặp nhau”. Ghép câu.",
        "options": [
          "Heute wir treffen uns.",
          "Heute treffen wir uns.",
          "Heute treffen uns wir im."
        ],
        "answer": 1,
        "why": "Heute đứng đầu nên treffen vẫn ở vị trí thứ hai, rồi đến wir. Câu đơn giản tương đương: Wir treffen uns heute."
      }
    },
    {
      "title": "Vì sao một món mà ein, eine, einen?",
      "scene": "Kapi định gọi “một cà phê” rồi đứng hình trước ba tấm nhãn. Lumi đưa bảng gọi món.",
      "tips": [
        "Danh từ có giống ngữ pháp, học cùng nhãn cơ bản: der Kaffee (đực), die Milch (cái), das Wasser (trung). Không đoán giống bằng hình dáng món uống. ein/eine giới thiệu một món chưa xác định; der/die/das thường chỉ món đã biết.",
        "Ở dạng gọi tên: ein Kaffee, eine Milch, ein Wasser. Trong Ich möchte …, món mình muốn là đối tượng trực tiếp (Akkusativ): einen Kaffee, eine Milch, ein Wasser. Chỉ nhóm der đổi ein → einen ở đây.",
        "möchte = muốn, cách nói lịch sự. Ich möchte …, bitte. Để hỏi bạn dùng Möchtest du …?; hỏi lịch sự dùng Was möchten Sie? Mình gọi theo món trên menu, ein Wasser là một phần nước."
      ],
      "quiz": {
        "q": "Menu còn nước. Chọn nhãn đặt sau Ich möchte.",
        "options": [
          "einen Wasser",
          "eine Wasser",
          "ein Wasser"
        ],
        "answer": 2,
        "why": "das Wasser là giống trung. Trong Ich möchte … dùng ein Wasser. einen áp dụng cho danh từ giống đực như der Kaffee."
      }
    },
    {
      "title": "Cùng một từ, khác vai trò trong câu",
      "scene": "Tấm biển ghi “ein Tee”, nhưng hóa đơn gọi món ghi “einen Tee”. Không tấm nào bị in sai!",
      "tips": [
        "Was kostet ein Tee? hỏi giá một trà. ein Tee là chủ ngữ: thứ có mức giá đó. Dùng dạng cơ bản ein, động từ kostet cho một món.",
        "Ich möchte einen Tee. Người muốn là ich; trà là món được muốn, nên dùng einen. Hãy hỏi “ai/cái gì đang làm hoặc mang trạng thái?” để tìm chủ ngữ, thay vì chọn mạo từ theo từ đứng gần.",
        "2,50 € = zwei Euro fünfzig. zusammen = tổng cộng. Câu trả lời giá có thể ngắn: Zwei Euro fünfzig. Không cần viết câu dài khi gọi món."
      ],
      "quiz": {
        "q": "Chọn câu hỏi giá cho Kapi.",
        "options": [
          "Was kostet ein Tee?",
          "Was kostet einen Tee?",
          "Ich möchte ein Tee."
        ],
        "answer": 0,
        "why": "Trong câu hỏi này, ein Tee là chủ ngữ nên dùng ein. Khi trà là món muốn gọi: Ich möchte einen Tee."
      }
    },
    {
      "title": "Hết món: đổi lựa chọn, giữ trật tự câu",
      "scene": "Kapi vẫn giơ ảnh croissant dù tủ đã trống. Lumi chỉ phần sau aber.",
      "tips": [
        "Das Croissant ist ausverkauft: một món dùng ist. Die Croissants sind ausverkauft: nhiều món dùng sind. ausverkauft mô tả trạng thái bán hết.",
        "aber = nhưng, nối hai ý trái nhau: Croissants sind ausverkauft, aber Kuchen ist noch da. noch da = vẫn còn. Đừng dừng đọc sau ý đầu.",
        "Dann nehme ich … = Vậy tôi lấy … Dann đứng đầu, động từ nehme đứng thứ hai, ich đứng sau. So sánh Ich nehme Kuchen / Dann nehme ich Kuchen. nehmen → ich nehme."
      ],
      "quiz": {
        "q": "Croissant hết, bánh táo còn. Hoàn thành “Dann …”.",
        "options": [
          "ich nehme ein Stück Kuchen.",
          "nehme ich ein Stück Kuchen.",
          "nehmen ich ein Stück Kuchen."
        ],
        "answer": 1,
        "why": "Dann chiếm vị trí đầu; nehme đứng thứ hai rồi ich. ein Stück Kuchen là một miếng bánh, lựa chọn còn có thể mua."
      }
    },
    {
      "title": "Trả lời ngắn vẫn là giao tiếp thật",
      "scene": "Lumi hỏi ở lại hay mang đi. Kapi chuẩn bị một bài diễn văn, rồi thấy chỉ cần hai từ.",
      "tips": [
        "oder = hoặc/hay: Hier oder zum Mitnehmen? đưa hai lựa chọn. Hier = ở đây; zum Mitnehmen = mang đi.",
        "Khi câu hỏi đã rõ, Hier, bitte. là câu trả lời đủ nghĩa và lịch sự. Không phải lúc nào cũng phải thêm Ich … để câu trả lời hợp lệ.",
        "Wir bleiben hier = chúng mình ở lại đây. bleiben là ở lại, chia với wir thành bleiben. zum Mitnehmen là cụm dịch vụ cố định; cậu được dùng cả cụm trước khi học chi tiết giới từ."
      ],
      "quiz": {
        "q": "Kapi muốn ngồi tại quán. Gửi lời đáp nào?",
        "options": [
          "Hier, bitte.",
          "Zum Mitnehmen, bitte.",
          "Bis morgen!"
        ],
        "answer": 0,
        "why": "Hier, bitte nhận lựa chọn dùng tại quán. Câu ngắn này đủ nghĩa vì nhân viên đã hỏi rõ hai khả năng."
      }
    },
    {
      "title": "Hai động từ: một ở đầu, một ở cuối",
      "scene": "Kapi muốn hỏi trả bằng thẻ. Lumi giữ chỗ cuối câu cho bezahlen.",
      "tips": [
        "können nói khả năng hoặc xin phép. Ich kann mit Karte bezahlen. kann được chia theo ich; bezahlen giữ dạng gốc ở cuối câu.",
        "Câu hỏi có/không: Kann | ich | mit Karte | bezahlen? Đưa kann lên đầu, giữ bezahlen ở cuối. Với bạn bè: Kannst du …? Với wir: Können wir …?",
        "Không có können thì chia động từ chính: Ich bezahle bar. bar = bằng tiền mặt; mit Karte = bằng thẻ. Nur Barzahlung nghĩa là chỉ nhận tiền mặt, dù câu hỏi về thẻ đúng ngữ pháp."
      ],
      "quiz": {
        "q": "Đặt từ vào chỗ trống: Kann ich mit Karte …?",
        "options": [
          "bezahle",
          "bezahlt",
          "bezahlen"
        ],
        "answer": 2,
        "why": "Sau kann, hành động thứ hai giữ dạng gốc bezahlen và đứng cuối. Ich bezahle … chỉ dùng khi không có kann trong mẫu này."
      }
    }
  ],
  "family-read": [
    {
      "title": "Một người hay cả nhà?",
      "scene": "Kapi giới thiệu hai người nhưng chỉ mang một chiếc ghế. Lumi nhắc: “Bố mẹ là số nhiều nhé!”",
      "tips": [
        "Wer ist das? hỏi người. Das ist … giới thiệu một người; Das sind … giới thiệu nhiều người. Das ở đây nghĩa “đây/đó”, không phải nhãn giống trung của người ấy.",
        "sein là động từ “là/ở”, có dạng riêng: ich bin, du bist, er/sie ist, wir sind. Đừng viết ich ist vì vừa thấy Das ist.",
        "meine Mutter là mẹ tôi; meine Eltern là bố mẹ tôi. Eltern và Geschwister dùng số nhiều nên trong mẫu giới thiệu cần sind."
      ],
      "quiz": {
        "q": "Kapi chỉ cả bố và mẹ. Chọn lời giới thiệu.",
        "options": [
          "Das ist meine Eltern.",
          "Das sind meine Eltern.",
          "Ich sind meine Eltern."
        ],
        "answer": 1,
        "why": "Eltern là nhiều người nên Das sind. Das ist dùng khi giới thiệu một người như meine Mutter."
      }
    },
    {
      "title": "Của ai? Nhìn chủ sở hữu rồi nhìn danh từ",
      "scene": "Lumi mượn ảnh gia đình Kapi. Bức ảnh đổi tay nhưng mẹ Kapi vẫn là mẹ Kapi.",
      "tips": [
        "mein- nghĩa là của người đang nói, dein- là của người nghe. Kapi nói meine Mutter; Lumi hỏi deine Mutter? vì đang nói về mẹ của Kapi.",
        "Trong mẫu Das ist …: der Vater → mein Vater; die Mutter → meine Mutter; das Foto → mein Foto. Số nhiều: Das sind meine Eltern. Chọn gốc theo chủ sở hữu, chọn đuôi theo danh từ.",
        "Giống ngữ pháp là nhãn của từ. Với đồ vật không đoán theo người sở hữu. Cả người nam và nữ đều nói meine Mutter. Thay mein bằng dein giữ cách thêm -e trong các mẫu này."
      ],
      "quiz": {
        "q": "Lumi hỏi Kapi “Đó là mẹ cậu à?”",
        "options": [
          "Ist das mein Mutter?",
          "Ist das dein Mutter?",
          "Ist das deine Mutter?"
        ],
        "answer": 2,
        "why": "Đang hỏi về mẹ của người nghe nên dùng dein-. Mutter có nhãn die, trong mẫu này cần deine Mutter."
      }
    },
    {
      "title": "Nhắc lại ai bằng er, sie?",
      "scene": "Có hai người trong ảnh. Kapi nói “chị ấy” nhưng Lumi cần biết chị nào trước đã.",
      "tips": [
        "er = anh ấy, sie = cô/chị ấy. Dùng sau khi đã nói rõ người: Das ist Mira. Sie wohnt in Berlin. Người vẫn là Mira, không phải người nói.",
        "Người thứ ba: er/sie wohnt, kommt, heißt; với sein dùng ist. So sánh ich wohne / du wohnst / sie wohnt. Không dùng sie wohnen khi sie nghĩa một cô ấy.",
        "Sie đầu câu có thể chỉ cô ấy vì đầu câu phải viết hoa. Sie lịch sự đi với dạng như wohnen: Wo wohnen Sie? Hãy nhìn cả động từ và ngữ cảnh."
      ],
      "quiz": {
        "q": "Nói tiếp về Mira: “Sie … in Berlin.”",
        "options": [
          "wohnt",
          "wohne",
          "wohnst"
        ],
        "answer": 0,
        "why": "Mira là một người được nói đến: sie wohnt. wohne đi với ich, wohnst đi với du."
      }
    },
    {
      "title": "Tuổi dùng sein, không dùng haben",
      "scene": "Kapi định nói mình “có 24 tuổi”. Lumi đổi chiếc thẻ động từ.",
      "tips": [
        "Tiếng Đức nói tuổi bằng sein: Ich bin 24 Jahre alt. Du bist 24 Jahre alt. Sie ist 24 Jahre alt. Không dịch từng chữ từ cách nói của ngôn ngữ khác.",
        "Wie alt ist sie? hỏi cô ấy bao nhiêu tuổi. Wie alt là cả cụm từ hỏi, tiếp đến ist rồi sie. Với người nghe: Wie alt bist du?",
        "Từ 21 đến 99 (trừ số tròn chục), đọc đơn vị + und + chục: vier-und-zwanzig = 24. einundzwanzig = 21; dreißig = 30. Tách số ra để đọc, không đảo thành 42."
      ],
      "quiz": {
        "q": "Chọn câu nói Mira 24 tuổi.",
        "options": [
          "Sie hat 24 Jahre alt.",
          "Sie ist 24 Jahre alt.",
          "Sie bin 24 Jahre alt."
        ],
        "answer": 1,
        "why": "Nói tuổi bằng sein. Với sie là ist; hat nghĩa có và không dùng để nói tuổi trong mẫu tiếng Đức này."
      }
    },
    {
      "title": "Nghề nghiệp không cần một chiếc “ein” ở đây",
      "scene": "Kapi mang thẻ “ein” tới mọi câu. Lumi cất thẻ khi giới thiệu nghề đơn giản.",
      "tips": [
        "Er ist Koch. Sie ist Lehrerin. Sau sein, khi chỉ nêu nghề nghiệp đơn giản như các câu này, thường không dùng ein/eine.",
        "Nhiều tên nghề có dạng nữ với -in: Lehrer → Lehrerin. Tuy nhiên không suy ra mọi nghề chỉ bằng cách thêm -in; học dạng thực tế của từ.",
        "Was macht er beruflich? hỏi nghề. Wo arbeitet er? hỏi nơi làm. Er arbeitet in einem Café nói nơi làm, không khẳng định người ấy là đầu bếp. arbeitet là dạng với er/sie của arbeiten (thêm -et)."
      ],
      "quiz": {
        "q": "Lumi biết Ben là đầu bếp. Câu ngắn nào đúng?",
        "options": [
          "Er ist Koch.",
          "Er bin Koch.",
          "Er arbeiten Koch."
        ],
        "answer": 0,
        "why": "Er ist Koch nêu nghề, không cần ein trong mẫu này. bin đi với ich; arbeiten phải chia nếu làm động từ của câu."
      }
    },
    {
      "title": "Ghép hồ sơ, không ghép thành câu quá dài",
      "scene": "Kapi có ảnh, tuổi và nơi ở. Lumi đề nghị mỗi câu chỉ mang một thông tin.",
      "tips": [
        "Câu kể đơn giản: người + động từ chia + thông tin. Das ist Mira. Sie ist 24 Jahre alt. Sie wohnt in Berlin. Người đọc hiểu rõ từng ý.",
        "und nối thông tin cùng hướng: Sie wohnt in Berlin und arbeitet in einem Café. Hai hành động cùng nói về Mira nên có thể không lặp sie ở vế sau.",
        "Đừng trộn người nói: Kapi nói meine Schwester; Lumi nhắc lại deine Schwester. Khi viết về gia đình mình, dùng mein/meine; có thể dùng nhân vật tưởng tượng nếu không muốn chia sẻ riêng tư."
      ],
      "quiz": {
        "q": "Kapi nói “Das ist meine Schwester.” Lumi nhắc lại:",
        "options": [
          "Das ist meine Schwester.",
          "Das ist dein Schwester.",
          "Das ist deine Schwester."
        ],
        "answer": 2,
        "why": "Lumi đang nói về chị của Kapi, người nghe, nên deine Schwester. meine sẽ biến thành chị của Lumi."
      }
    }
  ],
  "market-read": [
    {
      "title": "Ai cần gì?",
      "scene": "Kapi mang danh sách mua hàng nhưng viết “Wir braucht”. Lumi sửa trước khi cả hai ra chợ.",
      "tips": [
        "brauchen = cần, haben = có. Ich brauche Brot / Wir brauchen Brot: đổi dạng theo người. Với wir dùng brauchen; với ich dùng brauche.",
        "haben có dạng riêng: ich habe, du hast, wir haben. Wir haben schon Milch = mình đã có sữa rồi. schon không có nghĩa không cần; phải đọc câu tiếp để biết có mua thêm không.",
        "brauchen và haben nhận món đồ làm đối tượng trực tiếp: einen Apfel (der), eine Birne (die), ein Brot (das). Quy tắc gọi món bài 2 cũng dùng được ở đây."
      ],
      "quiz": {
        "q": "Giúp Kapi sửa “Wir … Brot”.",
        "options": [
          "braucht",
          "brauchen",
          "brauche"
        ],
        "answer": 1,
        "why": "Chủ ngữ wir cần brauchen. brauche đi với ich; braucht đi với er/sie/es hoặc ihr."
      }
    },
    {
      "title": "Số nhiều: chiếc giỏ có hơn một món",
      "scene": "Kapi thêm -s vào mọi thứ. Lumi đưa cặp nhãn Apfel–Äpfel.",
      "tips": [
        "Đếm từ hai trở lên dùng danh từ số nhiều: ein Apfel → zwei Äpfel; eine Birne → zwei Birnen. Không có một đuôi dùng cho mọi danh từ.",
        "Học bộ ba: der Apfel – die Äpfel – quả táo. Ở dạng cơ bản, mạo từ xác định số nhiều là die dù số ít là der/die/das. Khi nói số lượng đơn giản dùng zwei Äpfel, không thêm ein trước zwei.",
        "Wie viele Äpfel? hỏi bao nhiêu quả. zwei Kilo Äpfel là hai cân táo, khác hai quả. Với sữa đếm chai: eine Flasche Milch / zwei Flaschen Milch."
      ],
      "quiz": {
        "q": "Danh sách cần hai quả táo. Chọn nhãn.",
        "options": [
          "zwei Apfel",
          "ein zwei Äpfel",
          "zwei Äpfel"
        ],
        "answer": 2,
        "why": "Số nhiều của Apfel là Äpfel. zwei đã cho số lượng, không thêm ein. Kilo chỉ xuất hiện khi mua theo cân."
      }
    },
    {
      "title": "kein hay nicht: gạch bỏ đúng thứ",
      "scene": "Kapi gạch cả buổi đi chợ, trong khi Lumi chỉ nói không cần sữa.",
      "tips": [
        "kein phủ định danh từ vốn dùng ein/eine hoặc không có mạo từ: Wir brauchen Milch → Wir brauchen keine Milch. Ý là không cần sữa, không phải cần ít sữa.",
        "Trong câu brauchen/haben: der Apfel → keinen Apfel; die Milch → keine Milch; das Brot → kein Brot; số nhiều → keine Äpfel. Nhóm der có -en vì món đồ là đối tượng trực tiếp.",
        "nicht phủ định hành động, trạng thái hoặc phần cụ thể: Ich kaufe heute nicht. = Hôm nay tôi không mua. Đừng thay keine Milch bằng nicht Milch trong mẫu cần nói không cần sữa. Không cần học hết các vị trí nicht hôm nay."
      ],
      "quiz": {
        "q": "Ở nhà đã đủ táo: Wir brauchen … Apfel.",
        "options": [
          "keinen",
          "kein",
          "keine"
        ],
        "answer": 0,
        "why": "Apfel có nhãn der và là đối tượng của brauchen nên dùng keinen Apfel. Với số nhiều là keine Äpfel."
      }
    },
    {
      "title": "Giá đi với số ít hay số nhiều?",
      "scene": "Một quả táo có một bảng giá; hai quả táo cùng đứng vào câu hỏi.",
      "tips": [
        "Was kostet ein Apfel? Một quả táo là chủ ngữ số ít nên kostet. Was kosten zwei Äpfel? Hai quả là chủ ngữ số nhiều nên kosten.",
        "Trong câu hỏi giá, dùng ein Apfel; trong Ich möchte einen Apfel dùng einen vì táo là đối tượng được muốn. Vai trò trong câu quyết định đuôi, không phải cứ gặp Apfel là thêm -en.",
        "pro Stück = mỗi cái; zusammen = tổng cộng. 1,50 € đọc ein Euro fünfzig. Chọn món và số lượng trước, rồi mới tính tổng."
      ],
      "quiz": {
        "q": "Giúp người bán hoàn thành “Zwei Äpfel … zwei Euro.”",
        "options": [
          "kostet",
          "kosten",
          "koste"
        ],
        "answer": 1,
        "why": "Zwei Äpfel là số nhiều nên kosten. Ein Apfel là số ít nên kostet."
      }
    },
    {
      "title": "Một lời nhờ: Kannst du … kaufen?",
      "scene": "Kapi nhắn danh sách xong mới nhớ chưa nhờ Lumi mua. Bé thêm một câu ngắn.",
      "tips": [
        "Ich möchte …, bitte là lời mua hàng lịch sự. einen Apfel / eine Birne / ein Brot theo giống và vai trò đối tượng. Với hai quả nói zwei Äpfel.",
        "Nhờ bạn: Kannst du das bitte kaufen? kannst chia theo du ở đầu câu hỏi; kaufen giữ dạng gốc ở cuối. das ở đây thay cho việc/món vừa nhắc, không phải mạo từ của Apfel.",
        "Với người bán dùng Sie lịch sự: Haben Sie eine Tüte? Với bạn dùng du: Hast du eine Tasche? Học cặp hast du / haben Sie để không trộn cách xưng hô."
      ],
      "quiz": {
        "q": "Nhờ Lumi mua giúp: Kannst du das bitte …?",
        "options": [
          "kaufst",
          "kaufe",
          "kaufen"
        ],
        "answer": 2,
        "why": "kannst đã chia theo du; động từ thứ hai kaufen giữ nguyên dạng gốc và đứng cuối câu."
      }
    },
    {
      "title": "Đổi thứ tự nhưng không đánh rơi động từ",
      "scene": "Mua xong rồi! Kapi muốn mở đầu câu bằng “Bây giờ”.",
      "tips": [
        "Wir haben zwei Äpfel. Có thể đưa Jetzt (bây giờ) lên đầu: Jetzt haben wir zwei Äpfel. haben vẫn ở vị trí thứ hai, wir chuyển ra sau động từ.",
        "Đổi tương tự: Wir haben schon Milch → Milch haben wir schon. Trong tin nhắn, người nói đưa Milch lên đầu để nhấn mạnh sữa. Đây vẫn là “mình đã có sữa”, không phải sữa có mình.",
        "Kiểm giỏ: haben nói đã có; brauchen nói đang cần. Chọn bar hay mit Karte theo thông báo quầy, không theo quán ở bài trước."
      ],
      "quiz": {
        "q": "Giúp Kapi viết câu bắt đầu bằng Jetzt.",
        "options": [
          "Jetzt haben wir zwei Äpfel.",
          "Jetzt wir haben zwei Äpfel.",
          "Jetzt habe wir zwei Äpfel."
        ],
        "answer": 0,
        "why": "Jetzt đứng đầu; haben vẫn thứ hai rồi đến wir. Với wir dùng haben, không phải habe."
      }
    }
  ],
  "free-time": [
    {
      "title": "Hoạt động nào làm mình vui?",
      "scene": "Kapi đã hết giờ làm, nhưng vẫn mang tấm thẻ “arbeiten” ra công viên.",
      "tips": [
        "gern đi với hoạt động: Ich lese gern. Ich höre gern Musik. Nó diễn tả thích làm việc đó; mag trong Ich mag Musik nói thích âm nhạc.",
        "Động từ chia theo người: ich lese / du liest (e → ie), ich höre / du hörst. Không phải động từ nào cũng đổi nguyên âm, nên học các cặp thực sự cần dùng.",
        "spazieren gehen có hai phần: Ich gehe gern spazieren. gehe được chia và đứng thứ hai; spazieren đứng cuối. Sau giờ làm: Jetzt habe ich frei. Jetzt đứng đầu nên habe ở vị trí thứ hai."
      ],
      "quiz": {
        "q": "Giúp Kapi nói thích đi dạo.",
        "options": [
          "Ich spazieren gern gehe.",
          "Ich gehe gern spazieren.",
          "Ich gehen gern spazieren."
        ],
        "answer": 1,
        "why": "Với ich dùng gehe. Trong mẫu spazieren gehen, gehe đứng thứ hai và spazieren ở cuối."
      }
    },
    {
      "title": "Thích nhưng chưa chắc rảnh",
      "scene": "Lumi thích đọc sách. Cuốn lịch kín lịch làm việc vẫn không biến thành ngày nghỉ.",
      "tips": [
        "Ich lese nicht gern = tôi không thích đọc. nicht phủ định mức độ yêu thích gern, không có nghĩa tôi không biết đọc.",
        "Ich habe keine Zeit = tôi không có thời gian. Zeit có nhãn die và không có mạo từ trong Ich habe Zeit; phủ định bằng keine. Ich habe frei nói tôi được nghỉ làm, không bảo đảm rảnh mọi giờ.",
        "Hast du Zeit? là câu hỏi có/không: hast đứng đầu, du đứng sau. Ich habe … nhưng du hast … là dạng riêng của haben. Đọc cả sở thích lẫn lịch rảnh trước khi hẹn."
      ],
      "quiz": {
        "q": "Lumi thích đọc nhưng hôm nay bận. Chọn câu phù hợp.",
        "options": [
          "Ich lese nicht gern.",
          "Ich habe gern Zeit lesen.",
          "Ich lese gern, aber ich habe heute keine Zeit."
        ],
        "answer": 2,
        "why": "gern cho biết thích đọc; keine Zeit cho biết hôm nay không rảnh. aber nối hai ý tương phản, không làm sở thích biến mất."
      }
    },
    {
      "title": "Ghim ngày và giờ vào câu",
      "scene": "Kapi đặt “um Samstag” lên lịch. Lumi đổi chiếc ghim um sang am.",
      "tips": [
        "am + ngày: am Samstag. um + giờ: um 16 Uhr. Câu dùng được ngay: Ich habe am Samstag um 16 Uhr Zeit.",
        "Đưa ngày lên đầu vẫn giữ động từ thứ hai: Am Samstag | habe | ich | um 16 Uhr Zeit. Am Samstag là một cụm, không phải hai vị trí trong quy tắc này.",
        "16 Uhr là 4 giờ chiều; 18 Uhr là 6 giờ chiều. Đọc đủ cả ngày lẫn giờ. Lịch này dùng 24 giờ để tránh nhầm sáng/chiều."
      ],
      "quiz": {
        "q": "Ghim đúng: … Sonntag … 16 Uhr.",
        "options": [
          "am / um",
          "um / am",
          "am / am"
        ],
        "answer": 0,
        "why": "am đi với ngày Sonntag, um đi với giờ 16 Uhr. Hai cụm giữ nguyên dù được đưa lên đầu câu."
      }
    },
    {
      "title": "Rủ nhau rồi chốt lịch",
      "scene": "Hai bạn đã chọn được giờ, nhưng Kapi quên nói sẽ làm gì. Lumi mở lời rủ.",
      "tips": [
        "Wir hören Musik. là câu kể. Hören wir Musik? đưa động từ lên đầu để đề nghị cùng làm. Gehen wir spazieren? tương tự; spazieren vẫn cuối câu.",
        "Nhận lời: Ja, gern! / Gute Idee! Từ chối có lý do: Tut mir leid. Ich habe keine Zeit. Câu trả lời ngắn tự nhiên, không cần một đoạn dài.",
        "Wir treffen uns … = chúng mình gặp nhau. uns đi với wir trong cụm này. Thêm ngày, giờ, nơi: Wir treffen uns am Samstag um 16 Uhr im Park. im = in dem, dùng cho vị trí tại công viên (der Park). Đây là nơi gặp, chưa phải hướng đi đến."
      ],
      "quiz": {
        "q": "Chọn lời rủ nghe nhạc cùng nhau.",
        "options": [
          "Wir Musik hören?",
          "Hören wir Musik?",
          "Hört wir Musik?"
        ],
        "answer": 1,
        "why": "Đề nghị cùng làm dùng Hören wir …? Động từ đứng đầu và với wir là hören. Hört không đi với wir."
      }
    }
  ],
  "home": [
    {
      "title": "Ba ngăn đồ, ba nhãn danh từ",
      "scene": "Kapi: “Bàn to thế này chắc là der vì mạnh mẽ?” Lumi: “Từ có nhóm ngữ pháp, cái bàn không cần tập gym đâu!”",
      "tips": [
        "Danh từ gọi tên người, nơi, đồ vật và viết hoa: Tisch, Jacke, Sofa. der/die/das là mạo từ xác định, đứng trước danh từ khi nói về thứ đã biết hoặc xác định trong ngữ cảnh.",
        "Ở dạng cơ bản số ít: der = nhóm giống đực, die = giống cái, das = giống trung. Đây là nhóm của từ, không phải tính cách hay giới tính của đồ vật. Không thể nhìn một vật bất kỳ rồi luôn đoán đúng mạo từ.",
        "Muốn biết từ mới thuộc nhóm nào: xem từ điển hoặc nhãn mẫu, rồi học cả cụm. Hôm nay nhãn là der Tisch, die Jacke, das Sofa. Đừng học Tisch một mình rồi tự đoán der sau đó."
      ],
      "quiz": {
        "q": "Kapi quên nhãn Tisch. Cách học nào hữu ích nhất?",
        "options": [
          "Đoán theo kích thước bàn.",
          "Ghi der Tisch cùng nghĩa “bàn”.",
          "Mọi đồ vật dùng das."
        ],
        "answer": 1,
        "why": "Giống thuộc về danh từ. Ghi cả der Tisch và nghĩa giúp nhớ đúng, không có quy tắc bàn to thì der."
      }
    },
    {
      "title": "Khi nào chọn der, die, das?",
      "scene": "Lumi dán nhãn lên đồ trước. Kapi được xem nhãn rồi mới thử chia đồ vào ngăn.",
      "tips": [
        "Phân biệt hai việc: chọn giống của từ và chọn dạng theo câu. Nhãn từ điển cho biết Tisch thuộc der; câu mình dùng sẽ quyết định giữ der hay đổi dạng. Hôm nay ba ngăn dùng dạng cơ bản.",
        "Với nhiều từ thông dụng phải học nhãn riêng. Có vài manh mối chắc: danh từ có hậu tố thu nhỏ -chen thuộc das, như das Brötchen (bánh mì nhỏ). Đây là hậu tố có ý nghĩa, không phải cứ thấy vài chữ giống nhau là đoán tùy ý.",
        "Quy trình nhỏ: xem nhãn → nói cả cụm → cất đồ vào ngăn → xem lại nếu quên. Áo của Kapi hay Lumi vẫn là die Jacke. Chuyển chủ sở hữu không làm đổi giống."
      ],
      "quiz": {
        "q": "Áo khoác của Kapi: nhãn của Jacke là gì?",
        "options": [
          "der vì người mặc là nam",
          "das vì áo là đồ vật",
          "die vì từ mẫu là die Jacke"
        ],
        "answer": 2,
        "why": "Mình đã xem nhãn die Jacke. Giống thuộc về từ, không theo người mặc. Không cần đoán theo giới tính Kapi."
      }
    },
    {
      "title": "Của tớ: chọn gốc rồi chọn đuôi",
      "scene": "Kapi dán “mein” lên mọi món. Lumi tìm chiếc đuôi -e cho áo khoác.",
      "tips": [
        "mein- cho biết chủ sở hữu là người nói. Trong Das ist …, nhóm der/das dùng mein; nhóm die dùng meine: mein Tisch, meine Jacke, mein Sofa.",
        "Số nhiều dùng meine: Das sind meine Bücher. Với người nghe thay mein- bằng dein-: dein Tisch, deine Jacke, dein Sofa, deine Bücher.",
        "Không đặt cả der và mein trước cùng danh từ trong mẫu này: nói mein Tisch, không der mein Tisch. Das trong Das ist … nghĩa là “đây/đó”, không phải nhãn giống của Tisch."
      ],
      "quiz": {
        "q": "Kapi giới thiệu chiếc áo của mình.",
        "options": [
          "Das ist meine Jacke.",
          "Das ist mein Jacke.",
          "Das ist die meine Jacke."
        ],
        "answer": 0,
        "why": "Trong Das ist …, Jacke có nhãn die nên meine. mein đã thể hiện sở hữu, không thêm die trước nó trong mẫu này."
      }
    },
    {
      "title": "Nhiều món cùng về ngăn die",
      "scene": "Kapi mang hai quyển sách tới ngăn das. Lumi: “Nhãn số ít khác nhãn số nhiều nhé!”",
      "tips": [
        "Ở dạng cơ bản, số nhiều của cả ba nhóm đều dùng die: das Buch → die Bücher; der Schlüssel → die Schlüssel. Danh từ có thể đổi nguyên âm/đuôi hoặc giữ nguyên.",
        "Không có một đuôi số nhiều dùng cho mọi từ. Ghi cùng nhau: das Buch – die Bücher. die không tự cho biết số ít hay nhiều: die Jacke là một áo, die Jacken là nhiều áo.",
        "Một món dùng ist: Hier ist mein Buch. Nhiều món dùng sind: Hier sind meine Bücher. Số lượng và dạng danh từ giúp hiểu die đang chỉ nhóm giống cái hay số nhiều."
      ],
      "quiz": {
        "q": "Hai quyển sách: Hier … meine Bücher.",
        "options": [
          "ist",
          "sind",
          "bin"
        ],
        "answer": 1,
        "why": "Bücher là số nhiều nên sind. Nhãn cơ bản là die Bücher, dù một quyển là das Buch."
      }
    },
    {
      "title": "Xếp đồ có nhãn vào căn hộ",
      "scene": "Kapi và Lumi mở thùng chuyển nhà. Mình xem nhãn trước rồi giúp hai bạn xếp đồ.",
      "tips": [
        "DER: der Tisch (bàn), der Schlüssel (chìa khóa), der Flur (hành lang). DIE: die Jacke (áo khoác), die Tasche (túi), die Küche (bếp). DAS: das Sofa (sofa), das Wohnzimmer (phòng khách).",
        "Đừng chỉ ghi nghĩa. Nhìn món đồ và nói cả cụm, rồi thử che nhãn để nhớ lại. Nếu chưa nhớ, mở nhãn xem lại; đây là luyện nhớ chứ không phải đoán một quy luật không tồn tại.",
        "Từ nhãn chuyển thành câu: Das ist ein Tisch. Der Tisch ist hier. Lần đầu giới thiệu một chiếc bàn dùng ein; khi nói lại chiếc bàn ấy dùng der. Với die Jacke: eine Jacke; với das Sofa: ein Sofa."
      ],
      "quiz": {
        "q": "Kapi đã xem nhãn das Sofa. Giới thiệu một chiếc sofa:",
        "options": [
          "Das ist einen Sofa.",
          "Das ist eine Sofa.",
          "Das ist ein Sofa."
        ],
        "answer": 2,
        "why": "Sofa thuộc nhóm das; trong câu giới thiệu dùng ein Sofa. eine dành cho nhóm die; einen không dùng cho Sofa."
      }
    },
    {
      "title": "Trước khi tìm: vì sao die Küche thành in der Küche?",
      "scene": "Kapi tưởng Lumi dán nhầm nhãn bếp. Thực ra tấm nhãn đang đổi áo để chỉ vị trí.",
      "tips": [
        "Giống của Küche vẫn là giống cái. Nhưng mạo từ đổi theo vai trò trong câu, gọi là cách (Kasus). Khi trả lời Wo? ở đâu với in trong các câu vị trí này, dùng Dativ.",
        "Bản đồ vị trí: die Küche → in der Küche; das Wohnzimmer → in dem Wohnzimmer = im Wohnzimmer; der Flur → in dem Flur = im Flur. in der không có nghĩa Küche bỗng thành giống đực.",
        "Trong manh mối: auf dem Tisch / auf dem Sofa = ở trên bàn / sofa. Chỉ cần đọc được các cụm vị trí này. Khi thấy Schau in die Tasche!, đó là lời bảo nhìn vào túi, không phải mô tả món đồ đang ở đâu; chưa suy ra mọi in đều đi với Dativ."
      ],
      "quiz": {
        "q": "Chìa khóa ở bếp. Chọn cụm vị trí.",
        "options": [
          "in die Küche",
          "in der Küche",
          "im Küche"
        ],
        "answer": 1,
        "why": "Vị trí Wo? với in dùng Dativ: die Küche → in der Küche. Giống vẫn là die; im = in dem không dùng cho Küche ở đây."
      }
    },
    {
      "title": "Tìm món gì? mein đổi thành meinen",
      "scene": "Kapi nói “Mein Schlüssel!” rồi thêm “Ich suche …”. Lumi đưa chiếc đuôi -en.",
      "tips": [
        "Mein Schlüssel ist hier: chìa khóa là chủ ngữ, dùng mein. Ich suche meinen Schlüssel: ich là người tìm; chìa khóa là đối tượng trực tiếp (Akkusativ), nên nhóm der dùng meinen.",
        "Trong mẫu suchen: der Schlüssel → meinen Schlüssel; die Jacke → meine Jacke; das Buch → mein Buch; số nhiều → meine Bücher. Chỉ nhóm der đổi mein → meinen ở đây, giống như ein → einen bài 2.",
        "Khi nhắc lại đồ: der Schlüssel → er, die Jacke → sie, das Buch → es. Er ist nicht hier = chìa khóa không ở đây. Nhờ bạn: Hilfst du mir bitte? helfen → du hilfst; mir nghĩa “cho/tới tôi” trong mẫu giúp tôi này, không đổi thành mich."
      ],
      "quiz": {
        "q": "Giúp Kapi hoàn thành “Ich suche … Schlüssel.”",
        "options": [
          "mein",
          "meinen",
          "meine"
        ],
        "answer": 1,
        "why": "Schlüssel thuộc der và là đối tượng được tìm, nên meinen. Khi nó là chủ ngữ: Mein Schlüssel ist hier."
      }
    }
  ]
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='kapi.a1.grammar.v1';
let saved={};try{const raw=JSON.parse(localStorage.getItem(KEY));if(raw&&typeof raw==='object'&&!Array.isArray(raw))saved=raw;}catch{}
const valid=(q,n)=>Number.isInteger(n)&&n>=0&&n<q.options.length;
function enhance(cards,id){return cards.map((c,i)=>({...c,...lessons[id][i]}));}
function scene(card){return `<aside class="a1-grammar-scene"><img src="assets/kapi-pencil/logo-head.png" alt="Kapi"><p>${esc(card.scene)}</p></aside>`;}
function check(id,index){const c=lessons[id][index],q=c.quiz,n=saved[id]?.[index];return `<fieldset class="a1-core-check" data-grammar="${esc(id)}" data-grammar-index="${index}"><legend>Thử ngay: ${esc(q.q)}</legend>${q.options.map((o,i)=>`<button type="button" class="btn-kapi btn-reading" data-grammar-choice="${i}" aria-pressed="${n===i}">${esc(o)}</button>`).join('')}<p role="status">${valid(q,n)?esc((n===q.answer?'Đúng rồi! ':'Mình xem lại một chút nhé. ')+q.why):'Chọn một đáp án; cậu có thể thử lại và đọc giải thích.'}</p></fieldset>`;}
document.addEventListener('click',e=>{const b=e.target.closest('[data-grammar-choice]');if(!b)return;const box=b.closest('[data-grammar]'),id=box.dataset.grammar,i=Number(box.dataset.grammarIndex),q=lessons[id]?.[i]?.quiz,n=Number(b.dataset.grammarChoice);if(!q||!valid(q,n))return;const answers=Array.isArray(saved[id])?saved[id].slice(0,lessons[id].length):[];answers[i]=n;saved[id]=answers;let note='';try{localStorage.setItem(KEY,JSON.stringify(saved));}catch{note=' Chưa lưu được lượt thử; cậu vẫn học tiếp được.';}box.querySelectorAll('[data-grammar-choice]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.grammarChoice)===n)));box.querySelector('[role="status"]').textContent=(n===q.answer?'Đúng rồi! ':'Mình xem lại một chút nhé. ')+q.why+note;});
const objects=[['der','Tisch','bàn'],['die','Jacke','áo khoác'],['das','Sofa','sofa']];
let shelfState={index:0,seen:false,done:false,note:''};
function shelf(){const x=objects[shelfState.index];return `<section class="a1-label-game" aria-label="Xếp đồ theo nhãn"><h4>Ba ngăn chuyển nhà</h4><p>Xem nhãn trước. Khi sẵn sàng, che nhãn rồi chọn ngăn. Quên thì mở lại, không bị trừ điểm.</p><p class="a1-label-card" lang="de">${shelfState.seen&&!shelfState.done?'?':esc(x[0])} ${esc(x[1])}</p><p>${esc(x[2])} · Món ${shelfState.index+1}/${objects.length}</p>${!shelfState.seen?'<button type="button" class="btn-kapi" data-label-hide>Tớ đã xem, thử cất đồ</button>':`<div class="a1-label-bins">${['der','die','das'].map(a=>`<button type="button" class="btn-kapi" data-bin="${a}" ${shelfState.done?'disabled':''}>${a.toUpperCase()}</button>`).join('')}</div><button type="button" class="btn-kapi" data-label-show>Xem lại nhãn</button>`}<p role="status">${esc(shelfState.note)}</p>${shelfState.done?`<button type="button" class="btn-kapi" data-label-next>${shelfState.index===2?'Xếp lại ba món':'Món tiếp theo'}</button>`:''}</section>`;}
document.addEventListener('click',e=>{const b=e.target.closest('[data-label-hide],[data-label-show],[data-bin],[data-label-next]');if(!b)return;const box=b.closest('.a1-label-game');if(!box)return;const x=objects[shelfState.index];let focus='';if('labelHide'in b.dataset){shelfState.seen=true;shelfState.note='Nhãn đã che. Cậu nhớ ngăn nào không?';focus='[data-bin]';}else if('labelShow'in b.dataset){shelfState.seen=false;shelfState.done=false;shelfState.note='Mình nhìn lại cả cụm '+x[0]+' '+x[1]+', rồi thử tiếp nhé.';focus='[data-label-hide]';}else if('labelNext'in b.dataset){shelfState={index:(shelfState.index+1)%3,seen:false,done:false,note:''};focus='[data-label-hide]';}else if(shelfState.seen&&!shelfState.done){shelfState.done=b.dataset.bin===x[0];shelfState.note=shelfState.done?'Đã cất đúng: '+x[0]+' '+x[1]+'. Kapi giữ cả nhãn cùng món đồ!':'Nhãn mẫu là '+x[0]+' '+x[1]+'. Giống thuộc về từ, không theo hình dáng. Thử ngăn '+x[0].toUpperCase()+' nhé.';focus=shelfState.done?'[data-label-next]':'[data-bin="'+b.dataset.bin+'"]';}else return;box.outerHTML=shelf();document.querySelector('.a1-label-game '+focus)?.focus?.();});
const guidedLessons = {
  "first-day-read": [
    [
      "Ich heiße Kapi.",
      "Tớ tên là Kapi.",
      "Khi tự nói tên, dùng ich heiße + tên. ich là tớ; heiße là cách dùng của heißen với ich. Hôm nay mình chỉ đổi tên, chưa đổi người.",
      "Lumi tự giới thiệu tên. Ghép lời của Lumi.",
      "Ich heiße Lumi.",
      "Tự giới thiệu tên thật hoặc tên nhân vật cậu chọn."
    ],
    [
      "Ich wohne in Berlin.",
      "Tớ sống ở Berlin.",
      "Nói nơi đang sống: Ich wohne in + thành phố. Đổi thành phố vẫn giữ ich wohne in. Nguồn gốc là ý khác: Ich komme aus Vietnam.",
      "Kapi đang sống ở Hamburg. Ghép lời Kapi.",
      "Ich wohne in Hamburg.",
      "Viết nơi cậu đang sống hoặc một thành phố tưởng tượng."
    ],
    [
      "Ich spreche Deutsch.",
      "Tớ nói tiếng Đức.",
      "Với ich, sprechen đổi thành spreche. Sau đó là tên ngôn ngữ. Không cần thêm der/die/das trước tên ngôn ngữ trong mẫu này.",
      "Lumi muốn nói “Tớ nói tiếng Việt”.",
      "Ich spreche Vietnamesisch.",
      "Nói một ngôn ngữ cậu biết bằng Ich spreche …"
    ],
    [
      "Ich trinke gern Tee.",
      "Tớ thích uống trà.",
      "trinke nói việc uống; gern cho biết thích làm việc đó. Khi đổi sang cà phê, chỉ đổi Tee thành Kaffee.",
      "Kapi thích uống cà phê. Ghép câu cho bé.",
      "Ich trinke gern Kaffee.",
      "Cậu thích trà hay cà phê? Viết một câu theo ý cậu."
    ],
    [
      "Wir treffen uns um neun Uhr.",
      "Mình gặp nhau lúc 9 giờ.",
      "um đứng trước giờ hẹn. Trong câu này, giữ Wir treffen uns um … Uhr và thay con số. acht = 8, neun = 9, zehn = 10.",
      "Đổi giờ gặp của hai bạn sang 8 giờ.",
      "Wir treffen uns um acht Uhr.",
      "Tự chọn giờ gặp bằng acht, neun hoặc zehn."
    ],
    [
      "Der Kurs ist in Raum 12.",
      "Lớp ở phòng 12.",
      "nicht in Raum 20 nghĩa là không ở phòng 20. Trong thông báo, đọc cả phần khẳng định lẫn phủ định để biết phải đi đâu.",
      "Thông báo nói lớp ở phòng 12, không ở phòng 20. Ghép thông tin đúng về phòng 12.",
      "Der Kurs ist in Raum 12.",
      "Viết một câu về phòng 12 hoặc phòng 20 bằng Der Kurs ist in Raum …"
    ]
  ],
  "cafe-read": [
    [
      "Wir treffen uns um neun Uhr.",
      "Mình gặp lúc 9 giờ.",
      "Câu này cho giờ gặp, không phải giờ mở cửa. um + giờ. zehn = 10. Đổi giờ thì giữ phần còn lại.",
      "Quán mở 8 giờ nhưng hai bạn hẹn 10 giờ. Ghép lời hẹn.",
      "Wir treffen uns um zehn Uhr.",
      "Chọn giờ hẹn của riêng cậu bằng neun hoặc zehn."
    ],
    [
      "Ich möchte einen Kaffee.",
      "Tôi muốn một cà phê.",
      "Kaffee có nhãn der. Khi cà phê là món được muốn trong Ich möchte …, dùng einen Kaffee. Tee cũng có nhãn der, nên dùng einen Tee.",
      "Kapi đổi từ cà phê sang trà (der Tee).",
      "Ich möchte einen Tee.",
      "Tự gọi trà hoặc cà phê. Có thể thêm bitte ở cuối."
    ],
    [
      "Was kostet ein Tee?",
      "Một trà giá bao nhiêu?",
      "Trong câu hỏi giá này, trà là thứ có mức giá: ein Tee. Còn trong Ich möchte einen Tee, trà là món người nói muốn. Hai vai trò khác nhau nên ein/einen khác nhau.",
      "Hỏi giá một cà phê (der Kaffee), theo mẫu hỏi giá.",
      "Was kostet ein Kaffee?",
      "Hỏi giá trà hoặc cà phê bằng Was kostet …?"
    ],
    [
      "Dann nehme ich Kuchen.",
      "Vậy tôi lấy bánh.",
      "Dann chiếm chỗ đầu. Động từ nehme vẫn ở chỗ thứ hai, rồi mới tới ich. Đếm theo cụm: Dann | nehme | ich | Kuchen.",
      "Bánh hết; Kapi chọn trà. Ghép câu bắt đầu bằng Dann.",
      "Dann nehme ich Tee.",
      "Dùng Dann nehme ich … với Tee hoặc Kuchen."
    ],
    [
      "Hier, bitte.",
      "Dùng tại đây, làm ơn.",
      "Nhân viên đã hỏi ở lại hay mang đi, nên câu trả lời ngắn vẫn đủ nghĩa. Hier là tại đây; zum Mitnehmen là mang đi.",
      "Lumi muốn mang đi. Ghép lời đáp lịch sự.",
      "Zum Mitnehmen, bitte.",
      "Cậu sẽ ở lại hay mang đi? Viết lời đáp theo ý mình."
    ],
    [
      "Kann ich mit Karte bezahlen?",
      "Tôi có thể trả bằng thẻ không?",
      "kann đứng đầu câu hỏi. bezahlen giữ dạng gốc và ở cuối. bar nghĩa là bằng tiền mặt; đổi phương thức trả tiền nhưng giữ khung câu.",
      "Kapi muốn hỏi trả tiền mặt.",
      "Kann ich bar bezahlen?",
      "Hỏi có thể thanh toán bằng thẻ hoặc tiền mặt."
    ]
  ],
  "family-read": [
    [
      "Das ist meine Mutter.",
      "Đây là mẹ tớ.",
      "Một người dùng Das ist …; nhiều người dùng Das sind … Eltern là bố mẹ, nghĩa là nhiều người. Das ở đây nghĩa là đây/đó.",
      "Kapi giới thiệu cả bố và mẹ: meine Eltern.",
      "Das sind meine Eltern.",
      "Giới thiệu mẹ hoặc bố mẹ bằng mẫu vừa học; có thể tưởng tượng."
    ],
    [
      "Das ist meine Schwester.",
      "Đây là chị/em gái của tớ.",
      "meine là của người nói. Khi Lumi nói về chị của Kapi, người nghe, dùng deine. Đuôi -e vẫn giữ vì từ Schwester có nhãn die.",
      "Lumi nói với Kapi: “Đó là chị của cậu”.",
      "Das ist deine Schwester.",
      "Viết về chị của mình hoặc của người đối diện bằng meine/deine Schwester."
    ],
    [
      "Mira wohnt in Berlin.",
      "Mira sống ở Berlin.",
      "Khi đã biết đang nói về Mira, có thể dùng sie (cô ấy) thay tên. Động từ vẫn là wohnt vì vẫn nói về một người ấy.",
      "Thay Mira bằng Sie ở đầu câu.",
      "Sie wohnt in Berlin.",
      "Viết nơi Mira sống: Sie wohnt in Berlin/Hamburg."
    ],
    [
      "Sie ist 24 Jahre alt.",
      "Cô ấy 24 tuổi.",
      "Nói tuổi dùng ist với sie. Không dùng hat. Chỉ cần đổi số để nói tuổi khác; 27 đọc siebenundzwanzig.",
      "Mira 27 tuổi. Ghép câu mới.",
      "Sie ist 27 Jahre alt.",
      "Chọn một tuổi tưởng tượng và viết Sie ist … Jahre alt."
    ],
    [
      "Er ist Koch.",
      "Anh ấy là đầu bếp.",
      "Khi chỉ nói nghề đơn giản sau ist, mẫu này không cần ein. Với Lehrerin (cô giáo), nói Sie ist Lehrerin.",
      "Mira là cô giáo. Ghép lời giới thiệu.",
      "Sie ist Lehrerin.",
      "Giới thiệu một đầu bếp hoặc cô giáo bằng Er/Sie ist …"
    ],
    [
      "Sie wohnt in Berlin.",
      "Cô ấy sống ở Berlin.",
      "Câu ngắn giúp người đọc theo rõ từng ý. Muốn thêm nơi làm, viết một câu mới: Sie arbeitet in einem Café. = Cô ấy làm ở quán cà phê.",
      "Ghép câu thứ hai nói nơi Mira làm việc.",
      "Sie arbeitet in einem Café.",
      "Viết hai câu ngắn về nơi Mira sống và làm việc theo các mẫu đã xem."
    ]
  ],
  "market-read": [
    [
      "Ich brauche Brot.",
      "Tớ cần bánh mì.",
      "Nói về mình dùng ich brauche. Nói cả nhóm dùng wir brauchen. Đổi người thì động từ cũng đổi: ich → wir, brauche → brauchen.",
      "Kapi và Lumi cùng cần bánh mì. Đổi sang “chúng mình”.",
      "Wir brauchen Brot.",
      "Viết món mình cần: Ich brauche Brot/Milch."
    ],
    [
      "ein Apfel · zwei Äpfel",
      "một quả táo · hai quả táo",
      "Nhiều quả táo dùng Äpfel. Số nhiều này đổi a thành ä, không thêm -s. Không có một cách tạo số nhiều cho mọi từ: hãy học Apfel–Äpfel cùng nhau.",
      "Kapi cần hai quả táo. Ghép lời nhắc.",
      "Wir brauchen zwei Äpfel.",
      "Chọn zwei (2) hoặc drei (3) và viết số táo cần mua."
    ],
    [
      "Wir brauchen Milch.",
      "Mình cần sữa.",
      "Muốn nói không cần sữa, thêm keine trước Milch: Wir brauchen keine Milch. Milch có nhãn die. Đừng thay bằng nicht trong mẫu này.",
      "Ở nhà đủ sữa rồi. Nói không cần sữa.",
      "Wir brauchen keine Milch.",
      "Viết mình cần hoặc không cần sữa: Wir brauchen …"
    ],
    [
      "Ein Apfel kostet einen Euro.",
      "Một quả táo giá một euro.",
      "Một quả dùng kostet. Nhiều quả dùng kosten: Zwei Äpfel kosten zwei Euro. Nhìn số lượng để chọn động từ.",
      "Hai quả táo giá hai euro. Ghép câu.",
      "Zwei Äpfel kosten zwei Euro.",
      "Tự đặt giá hai hoặc ba euro cho hai quả táo."
    ],
    [
      "Kannst du das bitte kaufen?",
      "Cậu mua giúp nhé?",
      "kannst chia theo du và đứng đầu câu hỏi. kaufen giữ dạng gốc ở cuối. das thay cho món vừa nhắc; không phải nhãn giống của món đó.",
      "Nhờ Lumi mua giúp món vừa nói.",
      "Kannst du das bitte kaufen?",
      "Viết một câu cần mua món gì, rồi thêm lời nhờ vừa ghép."
    ],
    [
      "Wir haben zwei Äpfel.",
      "Mình có hai quả táo.",
      "Đưa Jetzt (bây giờ) lên đầu: Jetzt | haben | wir | zwei Äpfel. Động từ haben vẫn ở vị trí thứ hai; wir đứng sau nó.",
      "Ghép câu bắt đầu bằng Jetzt.",
      "Jetzt haben wir zwei Äpfel.",
      "Thay hai quả táo bằng drei Äpfel trong câu bắt đầu bằng Jetzt."
    ]
  ],
  "free-time": [
    [
      "Ich höre gern Musik.",
      "Tớ thích nghe nhạc.",
      "gern diễn tả thích làm một việc. lese = đọc với ich. Đổi hoạt động sang đọc: Ich lese gern.",
      "Lumi thích đọc sách. Ghép câu của Lumi.",
      "Ich lese gern.",
      "Viết hoạt động mình thích: Ich lese gern hoặc Ich höre gern Musik."
    ],
    [
      "Ich lese gern.",
      "Tớ thích đọc.",
      "Thêm nicht trước gern để nói không thích: Ich lese nicht gern. Điều này nói sở thích, không nói có biết đọc hay không.",
      "Kapi không thích đọc. Ghép câu theo ý đó.",
      "Ich lese nicht gern.",
      "Viết thích hoặc không thích đọc theo ý cậu."
    ],
    [
      "Ich habe am Samstag Zeit.",
      "Tớ rảnh thứ Bảy.",
      "am đứng trước ngày; um đứng trước giờ. Samstag là thứ Bảy, Sonntag là Chủ nhật. Lần này chỉ đổi ngày, giữ khung câu.",
      "Lumi rảnh Chủ nhật.",
      "Ich habe am Sonntag Zeit.",
      "Viết một câu rảnh thứ Bảy hoặc Chủ nhật; có thể thêm um 16 Uhr."
    ],
    [
      "Wir hören Musik.",
      "Mình nghe nhạc.",
      "Đưa hören lên đầu để rủ nhau: Hören wir Musik? Người vẫn là wir nên động từ vẫn hören.",
      "Ghép lời rủ nghe nhạc.",
      "Hören wir Musik?",
      "Rủ nghe nhạc bằng mẫu vừa ghép, rồi tự đáp Ja, gern! hoặc từ chối."
    ]
  ],
  "home": [
    [
      "der Tisch · die Jacke · das Sofa",
      "bàn · áo khoác · ghế sofa",
      "Mỗi danh từ có nhãn giống ngữ pháp. Với nhiều đồ vật, không thể nhìn hình dáng để đoán. Xem nhãn rồi học cả cụm: der Tisch, không học riêng Tisch.",
      "Tisch đã có nhãn der. Ghép lại nhãn và từ.",
      "der Tisch",
      "Ghi lại một trong ba cụm vừa xem, cùng nghĩa của nó."
    ],
    [
      "das Brötchen",
      "chiếc bánh mì nhỏ",
      "Hậu tố thu nhỏ -chen là một manh mối: danh từ có hậu tố này dùng das. Đây là mẹo cho nhóm ấy, không phải cách đoán mọi từ khác.",
      "Ghép nhãn của từ vừa học.",
      "das Brötchen",
      "Ghi das Brötchen rồi thử nói lại mà không nhìn."
    ],
    [
      "Das ist meine Jacke.",
      "Đây là áo khoác của tớ.",
      "Trong Das ist …: die Jacke dùng meine; der Tisch và das Sofa dùng mein. Đuôi theo danh từ, không theo giới tính người sở hữu.",
      "Giới thiệu sofa của Kapi (das Sofa).",
      "Das ist mein Sofa.",
      "Giới thiệu áo hoặc sofa của mình bằng mẫu đã học."
    ],
    [
      "Hier ist mein Buch.",
      "Quyển sách của tớ ở đây.",
      "Nhiều quyển sách là Bücher. Khi nói nhiều món, đổi ist → sind và mein → meine: Hier sind meine Bücher.",
      "Kapi tìm thấy nhiều quyển sách của mình.",
      "Hier sind meine Bücher.",
      "Viết một hoặc nhiều sách ở đây: Hier ist/sind …"
    ],
    [
      "Das ist ein Tisch. Der Tisch ist hier.",
      "Đây là một chiếc bàn. Chiếc bàn ấy ở đây.",
      "ein giới thiệu một chiếc bàn. der chỉ lại chiếc bàn người nghe đã biết. Lần này tập nói tiếp về chiếc bàn ấy.",
      "Viết câu thứ hai: chiếc bàn ấy ở đây.",
      "Der Tisch ist hier.",
      "Giới thiệu một sofa, rồi chỉ lại nó: Das ist ein Sofa. Das Sofa ist hier."
    ],
    [
      "Der Schlüssel ist in der Küche.",
      "Chìa khóa ở trong bếp.",
      "Küche vẫn có nhãn die. Khi nói vị trí “ở trong bếp”, cụm là in der Küche. der ở đây là dạng đổi để chỉ vị trí (Dativ), không có nghĩa bếp đổi sang giống đực.",
      "Nói chìa khóa ở trong bếp.",
      "Der Schlüssel ist in der Küche.",
      "Thử đổi chìa khóa thành áo: Die Jacke ist in der Küche."
    ],
    [
      "Mein Schlüssel ist hier.",
      "Chìa khóa của tớ ở đây.",
      "Khi mình là người tìm, chìa khóa là món được tìm: Ich suche meinen Schlüssel. Nhóm der đổi mein → meinen trong mẫu này (Akkusativ).",
      "Kapi đang tìm chìa khóa của mình. Ghép lời của Kapi.",
      "Ich suche meinen Schlüssel.",
      "Đổi món cần tìm thành áo (die Jacke): Ich suche meine Jacke."
    ]
  ]
};
const guidedExtra = {
  "first-day-read:0": [
    [
      "Ich wohne in Berlin. Du wohnst in Berlin.",
      "Tớ sống ở Berlin. Cậu sống ở Berlin.",
      "Đổi từ người nói ich sang người nghe du thì động từ cũng đổi: wohne → wohnst. Với wohnen: bỏ -en, thêm -e cho ich hoặc -st cho du.",
      "Lumi nói về người nghe: cậu sống ở Berlin.",
      "Du wohnst in Berlin.",
      "Đổi Berlin thành Hamburg trong câu dùng du."
    ],
    [
      "Ich heiße Kapi. Du heißt Lumi.",
      "Tớ tên Kapi. Cậu tên Lumi.",
      "heißen theo người: ich heiße, du heißt. Gốc kết thúc bằng ß nên không thêm cả -st thành heißst. Đây là dạng cần nhớ khi hỏi tên.",
      "Nói với Lumi: cậu tên là Lumi.",
      "Du heißt Lumi.",
      "Viết Ich heiße … và Du heißt … với hai tên tưởng tượng."
    ],
    [
      "Wie heißt du?",
      "Cậu tên gì?",
      "Câu hỏi tên mở đầu bằng Wie, sau đó là heißt rồi du. Câu trả lời trở về Ich heiße … Không giữ du khi trả lời về mình.",
      "Ghép câu hỏi tên người đối diện.",
      "Wie heißt du?",
      "Tự viết một lượt hỏi tên và trả lời."
    ]
  ],
  "first-day-read:1": [
    [
      "Woher kommst du? Ich komme aus Vietnam.",
      "Cậu đến từ đâu? Tớ đến từ Việt Nam.",
      "Woher hỏi đến từ đâu; aus Vietnam chỉ nguồn gốc. Wo wohnst du? hỏi nơi đang sống. Mình có thể đến từ Việt Nam nhưng đang sống ở Berlin.",
      "Lumi đến từ Việt Nam. Ghép câu trả lời.",
      "Ich komme aus Vietnam.",
      "Tự giới thiệu nguồn gốc bằng Vietnam hoặc Deutschland."
    ],
    [
      "Du wohnst in Berlin. Wohnst du in Berlin?",
      "Cậu sống ở Berlin. Cậu sống ở Berlin à?",
      "Câu hỏi có/không đưa động từ lên đầu: Wohnst | du | in Berlin? Câu hỏi nơi ở là Wo | wohnst | du? có từ hỏi Wo ở đầu.",
      "Hỏi người nghe có sống ở Berlin không.",
      "Wohnst du in Berlin?",
      "Viết câu hỏi Wo wohnst du? rồi tự trả lời."
    ]
  ],
  "first-day-read:2": [
    [
      "Ich spreche Deutsch. Du sprichst Deutsch.",
      "Tớ nói tiếng Đức. Cậu nói tiếng Đức.",
      "sprechen đổi cả nguyên âm khi đi với du: e → i, thành sprichst. Vì vậy không viết du sprechst.",
      "Nói người nghe nói tiếng Đức.",
      "Du sprichst Deutsch.",
      "Thử hỏi: Welche Sprachen sprichst du? = Cậu nói những ngôn ngữ nào?"
    ]
  ],
  "cafe-read:1": [
    [
      "Ich möchte ein Wasser.",
      "Tôi muốn một nước.",
      "Wasser có nhãn das nên trong mẫu gọi món dùng ein, không phải einen. Với die Milch dùng eine Milch. Quy tắc đổi ein → einen ở đây chỉ dành cho nhóm der.",
      "Kapi muốn một phần sữa (die Milch).",
      "Ich möchte eine Milch.",
      "So sánh ba món: einen Tee / eine Milch / ein Wasser."
    ]
  ],
  "family-read:0": [
    [
      "Ich bin Kapi. Du bist Lumi. Sie ist Mira.",
      "Tớ là Kapi. Cậu là Lumi. Cô ấy là Mira.",
      "Động từ sein không chia bằng cách thêm đuôi đều: ich bin, du bist, er/sie ist. Dùng đúng dạng cho người đang nói đến.",
      "Kapi tự giới thiệu bằng bin.",
      "Ich bin Kapi.",
      "Viết Ich bin … với tên của mình hoặc nhân vật."
    ]
  ],
  "family-read:1": [
    [
      "mein Vater · meine Mutter · mein Foto · meine Eltern",
      "bố tôi · mẹ tôi · ảnh tôi · bố mẹ tôi",
      "Trong các mẫu giới thiệu: der/das → mein, die hoặc số nhiều → meine. Cả người nam lẫn nữ đều nói meine Mutter vì đuôi theo danh từ Mutter.",
      "Kapi giới thiệu bố mình.",
      "Das ist mein Vater.",
      "Giới thiệu mẹ bằng Das ist meine Mutter."
    ]
  ],
  "market-read:2": [
    [
      "Wir brauchen keinen Apfel.",
      "Mình không cần quả táo nào.",
      "Apfel có nhãn der, là món được cần nên dùng keinen. Trong cùng mẫu: das Brot → kein Brot; die Milch → keine Milch; số nhiều → keine Äpfel.",
      "Mình không cần bánh mì (das Brot).",
      "Wir brauchen kein Brot.",
      "Viết một câu không cần táo hoặc sữa theo mẫu đã xem."
    ],
    [
      "Ich kaufe heute nicht.",
      "Hôm nay tôi không mua.",
      "không cần một món dùng kein trước danh từ. Còn nicht trong câu này phủ định việc mua hôm nay; không có danh từ chỉ món để đặt kein trước.",
      "Nói hôm nay mình không mua.",
      "Ich kaufe heute nicht.",
      "Đối chiếu: Ich kaufe heute nicht. / Ich kaufe keine Milch."
    ]
  ],
  "free-time:0": [
    [
      "Ich gehe gern spazieren.",
      "Tớ thích đi dạo.",
      "Trong spazieren gehen, gehe là phần chia theo ich và đứng thứ hai; spazieren giữ ở cuối. Đừng đổi thành Ich spazieren gehe.",
      "Kapi thích đi dạo. Ghép lời Kapi.",
      "Ich gehe gern spazieren.",
      "Thử phủ định sở thích: Ich gehe nicht gern spazieren."
    ]
  ],
  "free-time:1": [
    [
      "Ich habe keine Zeit. Hast du Zeit?",
      "Tớ không có thời gian. Cậu có thời gian không?",
      "Ich đi với habe, du đi với hast. Câu hỏi có/không đưa hast lên đầu. Zeit có nhãn die; keine Zeit = không có thời gian, khác không thích một việc.",
      "Hỏi Lumi có rảnh không.",
      "Hast du Zeit?",
      "Tự trả lời: Ja, ich habe Zeit. hoặc Nein, ich habe keine Zeit."
    ]
  ],
  "free-time:2": [
    [
      "Am Samstag habe ich um 16 Uhr Zeit.",
      "Vào thứ Bảy tớ rảnh lúc 16 giờ.",
      "Am Samstag là một cụm ở đầu câu. habe vẫn đứng thứ hai, rồi ich. am chỉ ngày; um chỉ giờ.",
      "Lumi mở đầu bằng Am Sonntag, rảnh 16 giờ.",
      "Am Sonntag habe ich um 16 Uhr Zeit.",
      "Đổi 16 thành 18 để nói 6 giờ chiều."
    ]
  ],
  "home:5": [
    [
      "Der Schlüssel ist im Wohnzimmer.",
      "Chìa khóa ở trong phòng khách.",
      "Với vị trí: das Wohnzimmer → in dem Wohnzimmer, viết gọn im Wohnzimmer. der Flur cũng → im Flur. die Küche thì in der Küche, không phải im Küche.",
      "Chìa khóa ở hành lang (der Flur).",
      "Der Schlüssel ist im Flur.",
      "Viết vị trí chìa khóa ở bếp hoặc phòng khách theo mẫu."
    ],
    [
      "Der Zettel ist auf dem Tisch.",
      "Mẩu giấy ở trên bàn.",
      "auf dem Tisch = trên bàn; auf dem Sofa = trên sofa, đều là cụm vị trí. Trong game, Schau in die Tasche! bảo nhìn vào túi; đó là hướng nhìn vào, khác mô tả đồ đang ở đâu.",
      "Mẩu giấy ở trên sofa.",
      "Der Zettel ist auf dem Sofa.",
      "Tự chọn Tisch hoặc Sofa để nói vị trí mẩu giấy."
    ]
  ],
  "home:6": [
    [
      "Der Schlüssel ist hier. Er ist hier.",
      "Chìa khóa ở đây. Nó ở đây.",
      "Đã nhắc rõ đồ nào rồi thì có thể thay từ: der Schlüssel → er; die Jacke → sie; das Buch → es. er ở đây chỉ chìa khóa, không phải một người nam.",
      "Thay der Schlüssel bằng Er.",
      "Er ist hier.",
      "Thử nói áo không ở đây: Sie ist nicht hier."
    ],
    [
      "Hilfst du mir bitte?",
      "Cậu giúp tớ nhé?",
      "Với du, helfen đổi thành hilfst. mir là tôi trong mẫu nhờ người giúp: helfen đi với mir, không dùng mich ở đây. Học một lời nhờ ngắn, chưa cần thuộc bảng đại từ.",
      "Nhờ Lumi giúp tìm đồ.",
      "Hilfst du mir bitte?",
      "Ghép lời nhắn hai câu: Ich suche meinen Schlüssel. Hilfst du mir bitte?"
    ]
  ]
};
const GUIDED_KEY='kapi.a1.guided.v1';
let guided={};try{const raw=JSON.parse(localStorage.getItem(GUIDED_KEY));if(raw&&typeof raw==='object'&&!Array.isArray(raw))guided=raw;}catch{}
function units(id,index){return [guidedLessons[id][index],...(guidedExtra[id+':'+index]||[])];}
function tokens(u){return u[4].split(' ');}
function readGuide(id,index){const key=id+':'+index,raw=guided[key]||{},list=units(id,index),unit=Number.isInteger(raw.unit)&&raw.unit>=0&&raw.unit<list.length?raw.unit:0,n=tokens(list[unit]).length;return {unit,step:Number.isInteger(raw.step)&&raw.step>=0&&raw.step<4?raw.step:0,picks:Array.isArray(raw.picks)?[...new Set(raw.picks.filter(x=>Number.isInteger(x)&&x>=0&&x<n))]:[],draft:typeof raw.draft==='string'?raw.draft.slice(0,500):'',drafts:Array.isArray(raw.drafts)?raw.drafts.slice(0,list.length).map(x=>typeof x==='string'?x.slice(0,500):''):[],note:'',answerShown:raw.answerShown===true};}
function persistGuide(id,index,s){guided[id+':'+index]=s;try{localStorage.setItem(GUIDED_KEY,JSON.stringify(guided));return '';}catch{return 'Chưa lưu được. Cậu vẫn học tiếp trong trang này được.';}}
function guide(id,index,state){const s=state||readGuide(id,index),list=units(id,index),u=list[s.unit],t=tokens(u),order=t.map((_,i)=>i).reverse(),names=['Xem ví dụ','Hiểu một điểm','Tự ghép câu','Câu của cậu'];
const button=(label,attr,disabled=false)=>`<button type="button" class="btn-kapi btn-reading" ${attr}${disabled?' disabled':''}>${label}</button>`;
let body='';
if(s.step===0)body=`<h5>Kapi muốn nói điều gì?</h5><p class="a1-guide-model" lang="de">${esc(u[0])}</p><p>${esc(u[1])}</p><p>Đọc câu cùng nghĩa trước. Khi sẵn sàng, mình xem một điểm nhỏ.</p>`;
if(s.step===1)body=`<h5>Một điểm để dùng được câu</h5><p class="a1-guide-model" lang="de">${esc(u[0])}</p><p>${esc(u[2])}</p>`;
if(s.step===2)body=`<h5>${esc(u[3])}</h5><p>Bấm các mảnh theo thứ tự. Bấm mảnh trong câu để lấy lại; không cần kéo thả.</p><div class="a1-built-sentence" aria-label="Câu đang ghép" lang="de">${s.picks.length?s.picks.map((n,i)=>button(esc(t[n]),`data-guide-remove="${i}" aria-label="Lấy lại ${esc(t[n])}"`)).join(''):'Câu của cậu sẽ hiện ở đây.'}</div><div class="a1-word-bank" aria-label="Các mảnh câu" lang="de">${order.map(n=>button(esc(t[n]),`data-guide-token="${n}"`,s.picks.includes(n))).join('')}</div>${button('Kiểm tra câu','data-guide-check')}${button('Ghép lại','data-guide-clear')}${button('Xem câu mẫu','data-guide-answer')}<p role="status" data-guide-feedback>${esc(s.note)}</p>${s.answerShown?`<p lang="de">Câu mẫu: ${esc(u[4])}</p><p>${esc(u[2])}</p>`:''}`;
if(s.step===3)body=`<h5>Thử dùng cho mình</h5><p>${esc(u[5])}</p><label>Câu nháp của cậu (không bắt buộc)<textarea data-guide-draft maxlength="500" rows="3" placeholder="Cậu có thể viết hoặc tự nói thành tiếng.">${esc(s.draft)}</textarea></label><p>Đây là lượt tự luyện, chưa được chấm đúng/sai. Đọc lại: câu đã nói đúng ý mình chưa? Người và động từ có đi cùng nhau không?</p><details><summary>Đối chiếu với câu mẫu</summary><p lang="de">${esc(u[4])}</p><p>${esc(u[2])}</p></details>`;
return `<section class="a1-guided" data-guide-id="${esc(id)}" data-guide-index="${index}"><p class="a1-guide-progress">Điểm nhỏ ${s.unit+1}/${list.length} · Bước ${s.step+1}/4</p><nav aria-label="Các bước nhỏ">${names.map((name,n)=>button(name,`data-guide-step="${n}" ${s.step===n?'aria-current="step"':''}`)).join('')}</nav>${body}<p role="status" data-guide-storage></p><div class="a1-guide-controls">${button('Lùi một bước','data-guide-prev',s.step===0&&s.unit===0)}${s.step<3?button('Bước tiếp','data-guide-next'):s.unit<list.length-1?button('Điểm nhỏ tiếp theo','data-guide-next'):'<p>Đã tới cuối phần hướng dẫn này. Cậu có thể xem lại hoặc chuyển thẻ tiếp bên dưới.</p>'}</div></section>`;}
document.addEventListener('input',e=>{if(!e.target.matches('[data-guide-draft]'))return;const box=e.target.closest('[data-guide-id]'),id=box.dataset.guideId,i=Number(box.dataset.guideIndex),s=readGuide(id,i);s.draft=e.target.value.slice(0,500);s.drafts[s.unit]=s.draft;box.querySelector('[data-guide-storage]').textContent=persistGuide(id,i,s);});
document.addEventListener('click',e=>{const b=e.target.closest('button'),box=b?.closest('[data-guide-id]');if(!box)return;const id=box.dataset.guideId,i=Number(box.dataset.guideIndex);if(!guidedLessons[id]?.[i])return;const s=readGuide(id,i),list=units(id,i),u=list[s.unit],t=tokens(u),d=b.dataset;let focus='[data-guide-next]';
if(d.guideStep!==undefined){s.step=Number(d.guideStep);focus=`[data-guide-step="${s.step}"]`;}
else if('guideNext'in d){if(s.step<3)s.step++;else if(s.unit<list.length-1){s.drafts[s.unit]=s.draft;s.unit++;s.step=0;s.picks=[];s.draft=s.drafts[s.unit]||'';s.answerShown=false;}}
else if('guidePrev'in d){if(s.step>0)s.step--;else if(s.unit>0){s.drafts[s.unit]=s.draft;s.unit--;s.step=0;s.picks=[];s.draft=s.drafts[s.unit]||'';s.answerShown=false;}focus='[data-guide-prev]';}
else if(d.guideToken!==undefined&&s.step===2){const n=Number(d.guideToken);if(Number.isInteger(n)&&n>=0&&n<t.length&&!s.picks.includes(n))s.picks.push(n);focus='[data-guide-check]';}
else if(d.guideRemove!==undefined&&s.step===2){s.picks.splice(Number(d.guideRemove),1);focus='[data-guide-check]';}
else if('guideClear'in d){s.picks=[];s.answerShown=false;focus='[data-guide-token]';}
else if('guideAnswer'in d){s.answerShown=true;focus='[data-guide-answer]';}
else if('guideCheck'in d){const words=s.picks.map(n=>t[n]),correct=words.join(' ')===u[4];s.note=correct?'Câu ghép khớp mẫu rồi! Hãy thử đổi thông tin ở bước “Câu của cậu”.':s.picks.length<t.length?'Câu còn thiếu mảnh. Thử ghép đủ các mảnh trước nhé.':`Mình xem lại thứ tự nhé. ${u[2]} Cậu có thể mở câu mẫu rồi tự ghép lại.`;focus='[data-guide-check]';}
else return;
const warning=persistGuide(id,i,s);box.outerHTML=guide(id,i,s);const current=document.querySelector(`[data-guide-id="${id}"][data-guide-index="${i}"]`);current.querySelector('[data-guide-storage]').textContent=warning;(current.querySelector(focus)||current.querySelector('[data-guide-step]'))?.focus?.();});

window.KapiA1Grammar={enhance,scene,check,shelf,guide};
})();
