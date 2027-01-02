// Từ vựng Unit 7 Television – Tiếng Anh 6. 9 bài, làm xong bài nào được xu bài đó (máy chủ Google cộng, làm lại không cộng thêm). Tranh ở tv7/.
// [từ, phiên âm, nghĩa]; tranh số i nằm ở tv7/i.jpg
const TV7=[["channel","/ˈtʃænl/","kênh truyền hình"],["viewer","/ˈvjuːə(r)/","người xem"],["talent show","/ˈtælənt ʃəʊ/","chương trình tìm kiếm tài năng"],["game show","/ˈɡeɪm ʃəʊ/","trò chơi truyền hình"],["comedy","/ˈkɒmədi/","hài kịch"],["animated film","/ˈænɪmeɪtɪd fɪlm/","phim hoạt hình chiếu rạp"],["educational programme","/ˌedʒuˈkeɪʃənl ˈprəʊɡræm/","chương trình giáo dục"],["character","/ˈkærəktə(r)/","nhân vật"],["cartoon","/kɑːˈtuːn/","phim hoạt hình trên TV"],["programme","/ˈprəʊɡræm/","chương trình"],["interesting","/ˈɪntrəstɪŋ/","thú vị"],["wonderful","/ˈwʌndəfl/","tuyệt vời"],["clever","/ˈklevə(r)/","thông minh"],["educational","/ˌedʒuˈkeɪʃənl/","mang tính giáo dục"]];
// Theo thứ tự của TV7: [loại từ, câu ví dụ, nghĩa của câu]
const TV7_VD=[["n","I watch cartoons on this channel every evening.","Tối nào em cũng xem hoạt hình trên kênh này."],["n","I am a young viewer of VTV7.","Em là một khán giả nhỏ tuổi của VTV7."],["n","My sister wants to sing in a talent show.","Chị em muốn hát trong một chương trình tìm kiếm tài năng."],["n","My family watches a game show after dinner.","Cả nhà em xem trò chơi truyền hình sau bữa tối."],["n","My dad laughs a lot when he watches a comedy.","Bố em cười rất nhiều khi xem hài kịch."],["n","We watched an animated film at the weekend.","Cuối tuần chúng em đã xem một bộ phim hoạt hình."],["n","This educational programme helps me learn English.","Chương trình giáo dục này giúp em học tiếng Anh."],["n","Doraemon is my favourite character.","Doraemon là nhân vật em thích nhất."],["n","I often watch a cartoon after school.","Em thường xem phim hoạt hình sau giờ học."],["n","What time is your favourite programme on?","Chương trình bạn thích chiếu lúc mấy giờ?"],["adj","The story about animals is very interesting.","Câu chuyện về các con vật rất thú vị."],["adj","We had a wonderful Tet holiday.","Chúng em đã có một kì nghỉ Tết tuyệt vời."],["adj","My little brother is a clever boy.","Em trai mình là một cậu bé thông minh."],["adj","This video is fun and educational.","Video này vui và mang tính giáo dục."]];
// Từ bổ sung theo sách Bộ đề kiểm tra Tiếng Anh 6 tập 2 (vị trí 14–23). Tranh tv7/15.jpg … 24.jpg.
// [từ, phiên âm, nghĩa, loại từ, câu ví dụ, nghĩa của câu]
[["clip","/klɪp/","đoạn phim ngắn","n","I watch a short clip about animals.","Em xem một đoạn phim ngắn về động vật."],
["compete","/kəmˈpiːt/","thi đấu, cạnh tranh","v","Ten students compete in the singing contest.","Mười bạn học sinh thi tài trong cuộc thi hát."],
["cute","/kjuːt/","dễ thương","adj","The puppy in the film is very cute.","Chú cún trong phim rất dễ thương."],
["educate","/ˈedʒukeɪt/","giáo dục","v","Good TV programmes can educate children.","Chương trình TV hay có thể giáo dục trẻ em."],
["entertain","/ˌentəˈteɪn/","giải trí, làm cho vui","v","The clown can entertain everyone.","Chú hề có thể làm mọi người vui."],
["event","/ɪˈvent/","sự kiện","n","Sports Day is a big event at my school.","Ngày hội thể thao là một sự kiện lớn ở trường em."],
["funny","/ˈfʌni/","hài hước, vui nhộn","adj","Tom and Jerry is a very funny cartoon.","Tom và Jerry là phim hoạt hình rất vui nhộn."],
["TV guide","/ˌtiːˈviː ɡaɪd/","lịch phát sóng truyền hình","n","Mum reads the TV guide to find a good film.","Mẹ xem lịch phát sóng để tìm phim hay."],
["live","/laɪv/","truyền hình trực tiếp","adj","It is a live football match on TV.","Đó là một trận bóng đá truyền hình trực tiếp."],
["wildlife","/ˈwaɪldlaɪf/","động vật hoang dã","n","I like programmes about wildlife.","Em thích các chương trình về động vật hoang dã."]]
.forEach(([w,a,n,loai,cau,nghia])=>{TV7.push([w,a,n]);TV7_VD.push([loai,cau,nghia])});
// Định nghĩa tiếng Anh đơn giản theo kiểu sách giáo khoa, theo đúng thứ tự của TV7
const TV7_DN=["a TV station that shows programmes, such as VTV1 or VTV7", "someone who watches television", "a contest to find people who can perform very well", "a show in which people play games to win prizes", "a film or show that makes people laugh", "a long film made with moving drawings or computer pictures", "a show that teaches subjects such as maths and English", "a person or an animal appearing in a film", "a film made with moving drawings, often for children", "a show on television or the radio", "making you want to watch or know more", "very good or enjoyable", "quick at learning and understanding things", "helping you learn something", "a short part of a film or video", "to try to win against others", "pretty and easy to love", "to teach someone at school, on TV or online", "to give people fun and enjoyment", "something important or special that happens", "making you laugh", "a list that tells you what is on TV and when", "shown on TV at the time it is happening", "animals and plants living in nature"];
// Bài 4: [câu, đáp án, gợi ý]
const TV7_CAU=[["My favourite ___ is VTV7.","channel","kênh"],["Millions of ___ watch this show every week.","viewers","người xem, số nhiều"],["Jerry is a ___ mouse. He can always run away from Tom.","clever","thông minh"],["This programme is ___. We learn a lot from it.","educational","mang tính giáo dục"],["I like the Fox Teacher. He is my favourite ___.","character","nhân vật"],["The film is very ___. I want to watch it again.","interesting","thú vị"]];
const TV7_CAU_MOI=[["This video ___ is only one minute long.","clip","đoạn phim ngắn"],["Ten students ___ for the gold cup.","compete","thi đấu"],["Look at that puppy! It is so ___.","cute","dễ thương"],["Good TV programmes can ___ children.","educate","giáo dục"],["Clowns ___ children with their funny tricks.","entertain","làm cho vui"],["Sports Day is a big ___ at my school.","event","sự kiện"],["Tom and Jerry is very ___. It makes me laugh.","funny","hài hước"],["Read the ___ to see what time the film is on.","TV guide","lịch phát sóng, 2 từ"],["The match is ___ on TV. It is happening now.","live","trực tiếp"],["Lions and elephants are ___.","wildlife","động vật hoang dã"]];
// Bài 6: từ để hỏi. [câu, đáp án, ba lựa chọn sai]
const TV7_WH=[["___ is your favourite programme? – The Voice Kids.","What",["Who","Where","When"]],
["___ is your favourite MC? – Lai Van Sam.","Who",["Where","When","How"]],
["___ do you usually watch TV? – In the living room.","Where",["When","Who","Why"]],
["___ is the film on? – At 8 p.m.","What time",["Where","How long","How many"]],
["___ do you watch TV? – Three times a week.","How often",["How long","How many","How much"]],
["___ hours a day do you watch TV? – Two hours.","How many",["How much","How often","How long"]],
["___ is the film? – It is two hours long.","How long",["How often","How many","What time"]],
["___ do you like cartoons? – Because they are funny.","Why",["What","Where","When"]],
["___ channel do you like, VTV3 or VTV7? – VTV7.","Which",["Who","Where","How"]],
["___ do you watch TV with? – With my sister.","Who",["Where","Why","When"]],
["___ do you think of this film? – It is interesting.","What",["How","Who","Why"]],
["___ did you watch the match? – Yesterday evening.","When",["Where","Who","Why"]],
["___ was the show? – It was wonderful.","How",["Why","Who","Where"]],
["___ is your TV? – It is in my bedroom.","Where",["What","Who","When"]]];
// Bài 7: liên từ. [câu, đáp án]
const TV7_LT=[["She can sing, ___ she can dance too.","and"],["My dad likes the news, ___ my grandpa likes it too.","and"],["We watched a cartoon ___ then we had dinner.","and"],["VTV7 has English programmes, ___ it has science programmes too.","and"],
["I want to watch the film, ___ I have to do my homework first.","but"],["Our TV is very old, ___ it still works well.","but"],["He likes playing football, ___ he does not like watching it on TV.","but"],["The programme is short, ___ it is very useful.","but"],["I turned on the TV, ___ there was nothing interesting.","but"],
["It was very late, ___ I turned off the TV.","so"],["The show is very funny, ___ many children like it.","so"],["I was tired, ___ I went to bed early.","so"],["Our TV is broken, ___ we cannot watch the match.","so"],["She loves animals, ___ she often watches wildlife programmes.","so"]];
const TV7_NGHIA={What:"cái gì",Who:"ai",Where:"ở đâu",When:"khi nào","What time":"mấy giờ","How often":"bao lâu một lần","How many":"bao nhiêu (đếm được)","How long":"kéo dài bao lâu",Why:"tại sao",Which:"cái nào (trong số đã cho)",How:"như thế nào",and:"và (thêm ý)",but:"nhưng (ý trái ngược)",so:"nên, vì vậy (kết quả)"};
function npTv7(){giaoDien(1);
  const muc=(tieuDe,tu,vd)=>theMoi("card tvc",`<b class="tu-moi">${tieuDe}</b>`+tu.map(w=>`<p style="margin:8px 0 0"><b>${w}</b>: ${TV7_NGHIA[w]}</p>`).join("")+`<div class="vidu" style="margin-top:12px;display:block">${vd}</div>`);
  M().replaceChildren(theMoi("card","<h2>Ghi nhớ ngữ pháp</h2>"),
    muc("Từ để hỏi (Wh-)",["What","Who","Where","When","What time","Why","Which","How","How often","How long","How many"],"<b>Where do you watch TV?</b><br><span class=\"mut\">Bạn xem TV ở đâu?</span>"),
    muc("Liên từ: and, but, so",["and","but","so"],"<b>I was tired, so I went to bed.</b><br><span class=\"mut\">Em mệt nên em đi ngủ.</span>"),
    nut("Quay lại","go phu",()=>go("Bài tập")));scrollTo(0,0)}
// Phát âm Unit 7: /θ/ và /ð/
const TV7_AM={"θ":["think","thank","three","theatre","thirty","month","Thursday","tooth","mouth","birthday","thing","healthy"],"ð":["this","that","there","these","those","they","mother","father","brother","weather","together","than"]};
const TV7_AMCUA=w=>TV7_AM["θ"].includes(w)?"θ":"ð";
function paTv7(){giaoDien(1);
  const muc=(am,cach)=>{const k=theMoi("card tvc",`<b class="tu-moi">/${am}/</b><p style="margin:8px 0 12px">${cach}</p>`),l=theMoi("chon dien");
    TV7_AM[am].forEach(w=>l.append(nut("🔊 "+w,"",()=>docTv7(w))));l.style.gridTemplateColumns="1fr 1fr";k.append(l);return k};
  M().replaceChildren(theMoi("card","<h2>Học phát âm</h2><p class=\"mut\">Bấm vào từ để nghe rồi đọc theo.</p>"),
    muc("θ","Đặt đầu lưỡi giữa hai hàm răng và thổi hơi nhẹ. Cổ họng <b>không rung</b>."),
    muc("ð","Đặt đầu lưỡi giữa hai hàm răng và phát ra tiếng. Cổ họng <b>rung</b>."),
    nut("Quay lại","go phu",()=>go("Bài tập")));scrollTo(0,0)}
// Bài 8: [từ, âm]. Bài 9: bốn từ, một từ có âm khác.
const tv7Bai8=()=>{const a=m=>tron([...TV7_AM[m]]).slice(0,6).map(w=>[w,m]);return tron([...a("θ"),...a("ð")])};
const tv7Bai9=()=>[...Array(10)].map((x,i)=>{const le=i%2?"θ":"ð",chung=le=="θ"?"ð":"θ",w=tron([...TV7_AM[le]])[0];return [w,tron([w,...tron([...TV7_AM[chung]]).slice(0,3)])]});
const TV7_BAI=[["Nhìn hình, chọn từ",10],["Nghe, chọn hình",10],["Nhìn hình, viết từ",14],["Điền từ vào câu",12],["Nâng cao: đọc định nghĩa, chọn từ",12],["Ngữ pháp: từ để hỏi",12],["Ngữ pháp: and, but, so",12],["Phát âm: nghe, chọn /θ/ hay /ð/",12],["Phát âm: tìm từ có âm khác",10]];
// Những cặp tranh dễ nhầm (đánh số từ 0) không đưa vào cùng một câu
const TV7_NHAM=[[5,8],[9,6],[9,2],[9,3],[9,4],[9,5],[9,8],[2,3],[2,4],[4,5],[4,7],
  [15,2],[15,18],[15,19],[17,6],[18,20],[18,4],[18,7],[18,3],[20,4],[20,8],[20,5],[20,1],[21,9],[21,0],[21,1],[10,11],[10,20],[9,4],[22,0],[22,9],[22,19],[22,1],[23,14],[23,9],[14,0],[14,16]];
const theTv7=()=>!(coNghe6()||S.ma=="MS001")?"":card("📺 Unit 7 – Television",`<p class="mut" style="margin:0">Tiếng Anh 6. Làm xong mỗi bài được ${XU_BAI} xu.</p><button class="go" onclick="moLeo()">⛰️ Chinh phục đỉnh Television</button><button class="go" onclick="moGocNoi()">🎙️ Góc luyện nói</button><button class="unit" onclick="denNghe7()"><i>🎧</i><div><b>Luyện nghe</b><span class="mut">${NGHE7.length} bài, giống đề thi cuối kì</span></div></button><button class="unit" onclick="hocTv7()"><i>📖</i><div><b>Học từ</b><span class="mut">${TV7.length} từ, bấm vào loa để nghe</span></div></button><button class="unit" onclick="npTv7()"><i>📝</i><div><b>Ghi nhớ ngữ pháp</b><span class="mut">Từ để hỏi; and, but, so</span></div></button><button class="unit" onclick="paTv7()"><i>🗣️</i><div><b>Học phát âm</b><span class="mut">Âm /θ/ và /ð/</span></div></button>`+TV7_BAI.map(([ten,n],i)=>{const d=B.cao["7-"+(i+1)];return `<button class="unit" onclick="moTv7(${i+1})"><i>${i+1}</i><div><b>${ten}</b><span class="mut">${d==null?n+" câu, chưa làm":`Đúng nhiều nhất ${d}/${n} câu`}</span></div>${d==null?"":`<span class="tag">🪙 ${XU_BAI}</span>`}</button>`}).join(""));
// Giọng đọc thu sẵn (giọng nam giọng Anh-Anh) ở tv7/am/. Câu nào chưa có tệp thì dùng giọng của máy.
const TV7_MP3={"channel":0,"viewer":1,"talent show":2,"game show":3,"comedy":4,"animated film":5,"educational programme":6,"character":7,"cartoon":8,"programme":9,"interesting":10,"wonderful":11,"clever":12,"educational":13,"clip":14,"compete":15,"cute":16,"educate":17,"entertain":18,"event":19,"funny":20,"TV guide":21,"live":22,"wildlife":23,"think":24,"thank":25,"three":26,"theatre":27,"thirty":28,"month":29,"Thursday":30,"tooth":31,"mouth":32,"birthday":33,"thing":34,"healthy":35,"this":36,"that":37,"there":38,"these":39,"those":40,"they":41,"mother":42,"father":43,"brother":44,"weather":45,"together":46,"than":47,"I watch cartoons on this channel every evening.":48,"I am a young viewer of VTV7.":49,"My sister wants to sing in a talent show.":50,"My family watches a game show after dinner.":51,"My dad laughs a lot when he watches a comedy.":52,"We watched an animated film at the weekend.":53,"This educational programme helps me learn English.":54,"Doraemon is my favourite character.":55,"I often watch a cartoon after school.":56,"What time is your favourite programme on?":57,"The story about animals is very interesting.":58,"We had a wonderful Tet holiday.":59,"My little brother is a clever boy.":60,"This video is fun and educational.":61,"I watch a short clip about animals.":62,"Ten students compete in the singing contest.":63,"The puppy in the film is very cute.":64,"Good TV programmes can educate children.":65,"The clown can entertain everyone.":66,"Sports Day is a big event at my school.":67,"Tom and Jerry is a very funny cartoon.":68,"Mum reads the TV guide to find a good film.":69,"It is a live football match on TV.":70,"I like programmes about wildlife.":71,"My favourite channel is VTV7.":72,"Millions of viewers watch this show every week.":73,"Jerry is a clever mouse. He can always run away from Tom.":74,"This programme is educational. We learn a lot from it.":75,"I like the Fox Teacher. He is my favourite character.":76,"The film is very interesting. I want to watch it again.":77,"This video clip is only one minute long.":78,"Ten students compete for the gold cup.":79,"Look at that puppy! It is so cute.":80,"Clowns entertain children with their funny tricks.":81,"Tom and Jerry is very funny. It makes me laugh.":82,"Read the TV guide to see what time the film is on.":83,"The match is live on TV. It is happening now.":84,"Lions and elephants are wildlife.":85,"What is your favourite programme? ":86,"Who is your favourite MC? ":87,"Where do you usually watch TV? ":88,"What time is the film on? ":89,"How often do you watch TV? ":90,"How many hours a day do you watch TV? ":91,"How long is the film? ":92,"Why do you like cartoons? ":93,"Which channel do you like, VTV3 or VTV7? ":94,"Who do you watch TV with? ":95,"What do you think of this film? ":96,"When did you watch the match? ":97,"How was the show? ":98,"Where is your TV? ":99,"She can sing, and she can dance too.":100,"My dad likes the news, and my grandpa likes it too.":101,"We watched a cartoon and then we had dinner.":102,"VTV7 has English programmes, and it has science programmes too.":103,"I want to watch the film, but I have to do my homework first.":104,"Our TV is very old, but it still works well.":105,"He likes playing football, but he does not like watching it on TV.":106,"The programme is short, but it is very useful.":107,"I turned on the TV, but there was nothing interesting.":108,"It was very late, so I turned off the TV.":109,"The show is very funny, so many children like it.":110,"I was tired, so I went to bed early.":111,"Our TV is broken, so we cannot watch the match.":112,"She loves animals, so she often watches wildlife programmes.":113,"This is my brother.":114,"I think the show is funny.":115,"Hi, I'm Mai. I like watching cartoons. My favourite one is on VTV3 at seven o'clock.":116,"My brother Nam does not like cartoons. He watches sports on Saturdays because he loves football.":117,"My grandpa watches a wildlife programme after dinner. It is about elephants in the forest.":118,"I sometimes watch with him. I think it is interesting, but my little sister thinks it is boring.":119,"The talent show starts at half past eight on Friday.":120,"My favourite programme is a cartoon.":121,"They are thinking about the weather.":122,"My father and mother are both healthy.":123,"The animal programme was at six, but now it is at a quarter to seven.":124,"Linh wanted to watch a comedy, but her dad was watching the news, so she read a book.":125,"a TV programme":126,"a TV":127,"my favourite programme":128,"my favourite":129,"I like cartoons.":130,"I like":131,"cartoons":132,"It is very funny.":133,"It is":134,"very funny":135,"My favourite":136,"is a cartoon":137,"My favourite programme is":138,"a cartoon":139,"a sports programme":140,"My favourite programme is a sports programme.":141,"a comedy":142,"My favourite programme is a comedy.":143,"I watch it in the":144,"morning":145,"I watch it in the morning.":146,"afternoon":147,"I watch it in the afternoon.":148,"evening":149,"I watch it in the evening.":150,"I watch it with my":151,"I watch it with my mother.":152,"I watch it with my father.":153,"sister":154,"I watch it with my sister.":155,"It is very":156,"It is very interesting.":157,"It is very educational.":158,"What do you like watching?":159,"I like watching":160,"I like watching cartoons.":161,"sports":162,"I like watching sports.":163,"comedies":164,"I like watching comedies.":165,"What is it about?":166,"It is about":167,"animals":168,"It is about animals.":169,"football":170,"It is about football.":171,"school":172,"It is about school.":173,"When do you watch it?":174,"I watch it":175,"after dinner":176,"I watch it after dinner.":177,"after school":178,"I watch it after school.":179,"at the weekend":180,"I watch it at the weekend.":181,"Why do you like it?":182,"Because it is":183,"Because it is funny.":184,"Because it is interesting.":185,"Because it is educational.":186,"Tom and Jerry":187,"My favourite programme is Tom and Jerry.":188,"Doraemon":189,"My favourite programme is Doraemon.":190,"The Voice Kids":191,"My favourite programme is The Voice Kids.":192,"It is on":193,"VTV three":194,"It is on VTV three.":195,"VTV seven":196,"It is on VTV seven.":197,"YouTube":198,"It is on YouTube.":199,"a cat and a mouse":200,"It is about a cat and a mouse.":201,"a robot cat":202,"It is about a robot cat.":203,"children and songs":204,"It is about children and songs.":205,"I like it because it is":206,"I like it because it is funny.":207,"I like it because it is interesting.":208,"I like it because it is wonderful.":209};
const tv7Loa=new Audio();
const docMay=t=>{if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-GB";u.rate=.85;speechSynthesis.speak(u)};
const docTv7=t=>{if(window.speechSynthesis)speechSynthesis.cancel();tv7Loa.pause();const n=TV7_MP3[t];if(n===undefined)return docMay(t);
  tv7Loa.src="tv7/am/"+n+".mp3?g=2";tv7Loa.play().catch(e=>{if(e.name!=="AbortError")docMay(t)})};
const theMoi=(lop,h="")=>{const e=document.createElement("div");e.className=lop;e.innerHTML=h;return e};
const loaTv7=t=>{const b=nut(LOA,"loa vua",()=>docTv7(t));b.setAttribute("aria-label","Nghe từ");return b};
function hocTv7(){giaoDien(1);const ds=[theMoi("card","<h2>Học từ</h2><p class=\"mut\">Bấm vào cái loa để nghe.</p>")];
  TV7.forEach(([w,a,n],i)=>{const [loai,cau,nghia]=TV7_VD[i];
    const k=theMoi("card tvc",`<img class="hinh" src="tv7/${i+1}.jpg" alt=""><div style="text-align:center;margin-bottom:12px"><b class="tu-moi">${w} (${loai})</b><br>${a}<br><span class="mut">${n}</span><div class="dn" lang="en">${TV7_DN[i]}</div></div>`);
    k.firstChild.onclick=()=>docTv7(w);k.append(loaTv7(w));
    const vd=theMoi("vidu",`<div style="flex:1"><b>${cau}</b><br><span class="mut">${nghia}</span></div>`);
    const l=nut(LOA,"loa nho",()=>docTv7(cau));l.setAttribute("aria-label","Nghe câu ví dụ");vd.append(l);k.append(vd);ds.push(k)});
  M().replaceChildren(...ds,nut("Quay lại","go phu",()=>go("Bài tập")));scrollTo(0,0)}
// Pháo bông khi trả lời đúng: 3 chùm tia nổ lần lượt.
function phaoBong(){
  if(!document.body.animate||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const mau=["#ff3d7f","#ffb300","#1d9bf0","#22b455","#a855f7","#ff5a1f"];
  [[.25,.3],[.75,.22],[.5,.45]].forEach(([px,py],c)=>{for(let i=0;i<28;i++){const e=document.createElement("i"),m=mau[(c*2+i%2)%mau.length],g=i/28*Math.PI*2,r=(i%2?70:120)+Math.random()*25;
    e.className="giayhoa";e.style.cssText=`left:${px*100}%;top:${py*100}%;width:10px;height:10px;border-radius:50%;background:${m};box-shadow:0 0 8px 2px ${m};opacity:0`;document.body.append(e);
    const x=Math.cos(g)*r,y=Math.sin(g)*r;
    e.animate([{transform:"translate(0,0) scale(1.3)",opacity:1},{transform:`translate(${x}px,${y}px) scale(1)`,opacity:1,offset:.6},{transform:`translate(${x*1.1}px,${y+60}px) scale(.2)`,opacity:0}],{duration:1200,delay:c*250,easing:"ease-out"}).onfinish=()=>e.remove()}})}
function moTv7(bai){
  // Mỗi lượt một nửa từ cũ, một nửa từ mới, chọn ngẫu nhiên. Máy chủ nhận tối đa 14 câu một bài.
  const moi=[...Array(10)].map((x,j)=>14+j), lay=(a,m)=>tron([...a]).slice(0,m), tu=(cu,m)=>tron([...lay([...Array(cu).keys()],m),...lay(moi,m)]);
  const [ten]=TV7_BAI[bai-1], ds=bai==8?tv7Bai8():bai==9?tv7Bai9():bai>5?lay(bai==6?TV7_WH:TV7_LT,12):bai==4?tron([...lay(TV7_CAU,6),...lay(TV7_CAU_MOI,6)]):bai==3?tu(14,7):bai==5?tu(14,6):tu(10,5), kq=[];
  const khac=i=>{const r=[];for(const j of tron([...Array(10).keys(),...moi])){if(j!==i&&r.length<3&&![i,...r].some(x=>TV7_NHAM.some(([a,b])=>(a==x&&b==j)||(a==j&&b==x))))r.push(j)}return r};
  // Bài 5: từ nhiễu cùng loại từ trước, để học sinh phải đọc kĩ định nghĩa.
  const nhieu=i=>{const r=[],cung=j=>TV7_VD[j][0]==TV7_VD[i][0];for(const j of tron([...TV7.keys()]).sort((a,b)=>cung(b)-cung(a))){if(j!==i&&r.length<3&&!TV7_NHAM.some(([a,b])=>(a==i&&b==j)||(a==j&&b==i)))r.push(j)}return r};
  (function cau(){
    const k=kq.length;if(k==ds.length)return xongTv7(bai,kq);
    giaoDien(1,1);
    const dau=theMoi("dau",`<div class="vach">${ds.map((x,j)=>`<i class="${j<k?"xong":j==k?"nay":""}"></i>`).join("")}</div>`);
    const thoat=nut("✕","thoat",()=>go("Bài tập"));thoat.setAttribute("aria-label","Thoát");dau.prepend(thoat);
    const c=theMoi("card",`<h2>${ten}</h2>`);M().replaceChildren(dau,c);
    const cham=(dung,giai)=>{kq.push(dung?1:0);not(dung?[659,880]:[220],dung?"triangle":"sine",.2);if(dung)phaoBong();
      c.append(theMoi("bao"+(dung?" vui":""),giai),nut("Tiếp tục","go",cau));c.lastChild.scrollIntoView({block:"nearest"})};
    const chon=(lop,ds4,dung,giai)=>{const l=theMoi("chon "+lop);if(lop=="tranh")l.style.gridTemplateColumns="1fr 1fr";
      ds4.forEach(([h,v])=>l.append(nut(h,"",e=>{[...l.children].forEach((b,j)=>{b.disabled=true;if(ds4[j][1]===dung)b.classList.add("dung")});
        if(v!==dung)e.currentTarget.classList.add("sai");else docTv7(TV7[dung][0]);cham(v===dung,(v===dung?"Đúng rồi! ":"Đáp án: ")+giai)})));c.append(l)};
    const viet=(dapAn,giai,docLen)=>{const h=theMoi("nhap",'<input autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Câu trả lời">'),o=h.firstChild;
      const b=nut("Kiểm tra","go",()=>{const t=o.value.trim().toLowerCase().replace(/\s+/g," ");if(!t)return o.focus();o.disabled=true;b.remove();docTv7(docLen);cham(t===dapAn.toLowerCase(),(t===dapAn.toLowerCase()?"Đúng rồi! ":"Đáp án: ")+giai)});
      o.onkeydown=e=>{if(e.key=="Enter")b.click()};c.append(h,b)};
    if(bai==8){const [w,am]=ds[k],h=theMoi("hoi",w),l=theMoi("chon dien"),lc=["θ","ð"];h.style.textAlign="center";c.append(loaTv7(w),h,l);docTv7(w);
      lc.forEach(v=>l.append(nut("/"+v+"/","",e=>{[...l.children].forEach((b,j)=>{b.disabled=true;if(lc[j]===am)b.classList.add("dung")});
        if(v!==am)e.currentTarget.classList.add("sai");else docTv7(w);cham(v===am,(v===am?"Đúng rồi! ":"Đáp án: ")+`<b>${w}</b> có âm /${am}/`)})));scrollTo(0,0);return}
    if(bai==9){const [w,bon]=ds[k],l=theMoi("chon dien");c.append(theMoi("goi","Ba từ có âm th giống nhau. Em chọn từ còn lại."),l);
      bon.forEach(v=>l.append(nut(v,"",e=>{[...l.children].forEach((b,j)=>{b.disabled=true;if(bon[j]===w)b.classList.add("dung")});
        if(v!==w)e.currentTarget.classList.add("sai");else docTv7(w);cham(v===w,(v===w?"Đúng rồi! ":"Đáp án: ")+`<b>${w}</b> có âm /${TV7_AMCUA(w)}/, ba từ kia có âm /${TV7_AMCUA(bon.find(x=>x!==w))}/`)})));scrollTo(0,0);return}
    if(bai>5){const [van,w,sai]=ds[k],h=theMoi("hoi",van),l=theMoi("chon dien"),lc=sai?tron([w,...sai]):["and","but","so"];h.lang="en";
      lc.forEach(v=>l.append(nut(v,"",e=>{[...l.children].forEach((b,j)=>{b.disabled=true;if(lc[j]===w)b.classList.add("dung")});
        if(v!==w)e.currentTarget.classList.add("sai");else docTv7(van.split("–")[0].replace("___",w));
        cham(v===w,(v===w?"Đúng rồi! ":"Đáp án: ")+`<b>${w}</b>: ${TV7_NGHIA[w]}`)})));c.append(h,l);scrollTo(0,0);return}
    const anh=i=>theMoi("",`<img class="hinh" src="tv7/${i+1}.jpg" alt="Tranh câu hỏi">`), i=ds[k];
    if(bai==1){c.append(anh(i));chon("dien",tron([i,...khac(i)]).map(j=>[TV7[j][0],j]),i,`<b>${TV7[i][0]}</b>: ${TV7[i][2]}`)}
    else if(bai==2){c.append(loaTv7(TV7[i][0]));docTv7(TV7[i][0]);chon("tranh",tron([i,...khac(i)]).map(j=>[`<img src="tv7/${j+1}.jpg" alt="">`,j]),i,`<b>${TV7[i][0]}</b>: ${TV7[i][2]}`)}
    else if(bai==3){const [w,,nghia]=TV7[i];c.append(anh(i),theMoi("hoi",nghia),theMoi("mau cau",w.split(" ").map(t=>t[0]+" _".repeat(t.length-1)).join(" &nbsp; ")));viet(w,`<b>${w}</b>`,w)}
    else if(bai==5){const h=theMoi("hoi",TV7_DN[i]);h.lang="en";c.append(h);chon("dien",tron([i,...nhieu(i)]).map(j=>[TV7[j][0],j]),i,`<b>${TV7[i][0]}</b>: ${TV7[i][2]}`)}
    else{const [van,w,goiY]=i;c.append(theMoi("hoi",van),theMoi("goi","Gợi ý: "+goiY));viet(w,`<b>${w}</b>`,van.replace("___",w))}
    scrollTo(0,0)})()}
async function xongTv7(bai,kq){
  const d=kq.reduce((a,x)=>a+x,0),n=kq.length;let them;giaoDien(1);
  if(THAT){B.cho.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),unit:7,bai,kq,noi:[]});luu();
    const ma=KHO,k=theMoi("card",`<p style="text-align:center">Đang gửi bài cho cô...</p>`);M().replaceChildren(k);
    const thu=async()=>{try{if(dangGui)await dangGui.catch(()=>{});return await guiCho()}catch(e){return null}};
    const gui=async()=>{them=await thu();if(ma!=KHO||!TK||!k.isConnected)return;
      if(them==null){k.innerHTML="<p><b>Chưa gửi được bài.</b> Bài đã được giữ trên máy này. Em kiểm tra mạng rồi bấm gửi lại.</p>";k.append(nut("Gửi lại","go",e=>{e.currentTarget.disabled=true;gui()}));return}
      ketQuaTv7(bai,d,n,them)};
    return gui()}
  ketQuaTv7(bai,d,n,congDiem(7,bai,d))}
function ketQuaTv7(bai,d,n,them){
  M().innerHTML=card("",`<div style="text-align:center"><b>Em đã xong bài "${TV7_BAI[bai-1][0]}", đúng ${d}/${n} câu!</b><div><span class="num">+${them}</span> xu</div><p class="mut">${them?`Heo của em có ${tong} xu.`:"Em đã nhận xu của bài này rồi. Em làm bài khác để nhận thêm nhé."}</p></div>`);
  M().append(...(bai<TV7_BAI.length?[nut("Làm tiếp: "+TV7_BAI[bai][0],"go",()=>moTv7(bai+1))]:[]),...(leoDang?[nut("Về bản đồ leo núi","go",moLeo)]:[]),nut("Về danh sách bài","go phu",()=>go("Bài tập")),nut("Làm lại bài này","go phu",()=>moTv7(bai)));scrollTo(0,0);chucMung(90)}
