// Unit 7: "Chinh phục đỉnh Television". 5 chặng + đỉnh núi.
// Chín bài cũ của tv7.js giữ nguyên. Bài mới gửi lên máy chủ với số bài ở LEO_SO (góc luyện nói: 51-54).
// Xu và thưởng chặng (bài 41-46) do máy chủ tính (BaiTap.gs); sửa số câu ở đây thì phải sửa MOI7 trên máy chủ.
const LEO_XU={bai:1,sao:5,chang:10,dinh:30}, LEO_DAT=.6;
let leoDang=false;
const LEO_SO={n1:21,l1:22,l2:23,d1:24,d2:25,d3:26,dinh:27,s1:31,s2:32,s3:33,s4:34,s5:35};
// Số câu đúng cao nhất: lấy cả trên máy này và trên máy chủ (đổi máy không mất)
const leoCao=(b,d)=>{const a=[d.cao[b],B.cao["7-"+LEO_SO[b]]].filter(x=>x!=null);return a.length?Math.max(...a):null};
async function nopTv7Moi(so,kq,cho){if(!THAT)return;const p=theMoi("mut","Đang gửi bài cho cô...");p.style.textAlign="center";cho.append(p);
  B.cho.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),unit:7,bai:so,kq,noi:[]});luu();
  let them;try{if(dangGui)await dangGui.catch(()=>{});them=await guiCho()}catch(e){them=null}
  p.textContent=them==null?"Chưa gửi được bài. Bài được giữ trên máy, sẽ gửi lại khi có mạng.":them?`🐷 +${them} xu`:"Đã gửi kết quả cho cô."}
const LEO_KHOA=()=>"leonui.u7."+KHO;
const leoDoc=()=>{try{return Object.assign({cao:{},nhan:{},nghe:[]},JSON.parse(localStorage.getItem(LEO_KHOA())||"{}"))}catch(e){return {cao:{},nhan:{},nghe:[]}}};
const leoGhi=d=>{try{localStorage.setItem(LEO_KHOA(),JSON.stringify(d))}catch(e){}};
const LOI_KHEN={
 dung:["Great step! Bước chắc lắm!","Well done! Em làm tốt lắm!","Nice climbing! Leo hay quá!","Super! Tuyệt vời!","Keep it up! Cứ thế nhé!"],
 sai:["Take a breath and try again. Nghỉ một nhịp rồi leo tiếp nhé!","Nearly there! Sắp được rồi!","Mistakes help us learn. Sai một chút để nhớ lâu hơn.","Don't give up! Đừng bỏ cuộc nhé!"],
 chang:["You're getting higher! Em lên cao hơn rồi!","What a strong climber! Nhà leo núi cừ khôi!","The view is better up here! Lên cao ngắm cảnh đẹp hơn!"],
 dinh:["You did it! Em đã chinh phục đỉnh núi!"]};
const khen=k=>LOI_KHEN[k][Math.random()*LOI_KHEN[k].length|0];
// ---------- Nội dung bài mới (tự soạn, không chép sách) ----------
// kiểu: chon [câu, đáp án, sai...] | nghe [lời đọc, câu hỏi, đáp án, sai...] | xep [câu đúng] | viet [câu có ___, đáp án, gợi ý] | noi [câu, từ chính]
const LEO={
 n1:{ten:"Tập nói: từ có th",ds:[["noi","think","think"],["noi","mother","mother"],["noi","Thursday","thursday"],["noi","This is my brother.","brother"],["noi","I think the show is funny.","think"]]},
 l1:{ten:"Nghe: tối nay xem gì?",ds:[
  ["nghe","Hi, I'm Mai. I like watching cartoons. My favourite one is on VTV3 at seven o'clock.","What does Mai like watching?","cartoons","news","game shows"],
  ["nghe","Hi, I'm Mai. I like watching cartoons. My favourite one is on VTV3 at seven o'clock.","What time is it on?","at 7.00","at 8.00","at 6.00"],
  ["nghe","My brother Nam does not like cartoons. He watches sports on Saturdays because he loves football.","What does Nam watch?","sports","comedies","cartoons"],
  ["nghe","My brother Nam does not like cartoons. He watches sports on Saturdays because he loves football.","When does he watch it?","on Saturdays","on Sundays","on Mondays"],
  ["nghe","My brother Nam does not like cartoons. He watches sports on Saturdays because he loves football.","Why does he watch it?","He loves football.","He likes songs.","He wants to cook."]]},
 l2:{ten:"Nghe: chương trình của ông",ds:[
  ["nghe","My grandpa watches a wildlife programme after dinner. It is about elephants in the forest.","Who watches the programme?","grandpa","dad","sister"],
  ["nghe","My grandpa watches a wildlife programme after dinner. It is about elephants in the forest.","When does he watch it?","after dinner","before school","at noon"],
  ["nghe","My grandpa watches a wildlife programme after dinner. It is about elephants in the forest.","What is it about?","elephants","dolphins","pigs"],
  ["nghe","I sometimes watch with him. I think it is interesting, but my little sister thinks it is boring.","What does the speaker think about it?","It is interesting.","It is boring.","It is too long."],
  ["nghe","I sometimes watch with him. I think it is interesting, but my little sister thinks it is boring.","Who thinks it is boring?","the little sister","the grandpa","the speaker"]]},
 d1:{ten:"Đọc: bạn Hoa và ti vi",doan:"Hoa is a student in Da Nang. She watches TV for one hour a day. She likes English programmes because they help her learn new words. On Sundays, she watches a comedy with her parents. They laugh a lot.",ds:[
  ["chon","How long does Hoa watch TV a day?","one hour","two hours","half an hour"],["chon","Why does she like English programmes?","They help her learn new words.","They are very long.","They have football."],
  ["chon","What does she watch on Sundays?","a comedy","the news","a cartoon"],["chon","Who does she watch it with?","her parents","her friends","her teacher"],["chon","Hoa is a student in Hue. True or False?","False","True"]]},
 d2:{ten:"Điền từ",ds:[["viet","I turn on the TV ___ watch the news.","and","và"],["viet","___ do you watch TV? – In the evening.","When","khi nào"],["viet","VTV7 is an educational ___.","channel","kênh"],["viet","The film is long, ___ it is not boring.","but","nhưng"],["viet","This clown is very ___. We all laugh.","funny","hài hước"]]},
 d3:{ten:"Sắp xếp thành câu",ds:[["xep","What is your favourite programme?"],["xep","I often watch cartoons after school."],["xep","My dad likes sports but I do not."],["xep","How many hours do you watch TV?"],["xep","The show is funny so I like it."]]},
 dinh:{ten:"Thử thách trên đỉnh",ds:[["chon","A person who watches TV is a ___.","viewer","channel","character"],["chon","Which word has the /ð/ sound?","weather","three","month"],["chon","___ is your favourite character? – Doraemon.","Who","When","Where"],["chon","I love animals, ___ I watch wildlife programmes.","so","but","because"],
  ["nghe","The talent show starts at half past eight on Friday.","When does the talent show start?","at 8.30 on Friday","at 8.00 on Friday","at 8.30 on Sunday"],["viet","A show that makes you laugh is a ___.","comedy","hài kịch"],["xep","Why do you like this channel?"],["noi","My favourite programme is a cartoon.","cartoon"]]},
 s1:{ten:"Lối tắt ★ Từ vựng",ds:[["viet","The match is ___. It is happening now.","live","trực tiếp"],["chon","A list of programmes and their times is a TV ___.","guide","show","viewer"],["viet","Good programmes both ___ and entertain children.","educate","giáo dục"]]},
 s2:{ten:"Lối tắt ★ Phát âm và nói",ds:[["noi","They are thinking about the weather.","weather"],["noi","My father and mother are both healthy.","healthy"],["chon","Which word has a different th sound?","birthday","they","those"]]},
 s3:{ten:"Lối tắt ★ Ngữ pháp",ds:[["xep","How often does your sister watch game shows?"],["chon","___ is this film? – Ninety minutes.","How long","How often","How many"],["xep","He was busy so he missed the match."]]},
 s4:{ten:"Lối tắt ★ Nghe",ds:[["nghe","The animal programme was at six, but now it is at a quarter to seven.","What time is the programme now?","6.45","6.00","7.15"],["nghe","Linh wanted to watch a comedy, but her dad was watching the news, so she read a book.","What did Linh do?","She read a book.","She watched a comedy.","She watched the news."]]},
 s5:{ten:"Lối tắt ★ Đọc viết",ds:[["xep","I do not watch TV when I am eating."],["viet","My favourite programme is interesting ___ educational.","and","và"],["viet","Children like him. He is a popular ___ in the film.","character","nhân vật"]]}};
const LEO_CHANG=[
 {ten:"Chân núi",icon:"🌱",mo:"Từ vựng",bai:[1,2,3,4,5],sao:"s1"},
 {ten:"Suối mát",icon:"💧",mo:"Phát âm và Nói",bai:[8,9,"n1"],sao:"s2"},
 {ten:"Rừng thông",icon:"🌲",mo:"Ngữ pháp",bai:[6,7],sao:"s3"},
 {ten:"Vách đá",icon:"🪨",mo:"Nghe",bai:["l1","l2"],sao:"s4"},
 {ten:"Biển mây",icon:"☁️",mo:"Đọc và Viết",bai:["d1","d2","d3"],sao:"s5"},
 {ten:"Đỉnh núi",icon:"🏔️",mo:"Thử thách tổng hợp",bai:["dinh"]}];
// ---------- Tiến độ ----------
const leoDat=(b,d)=>{if(typeof b=="number"){const c=B.cao["7-"+b];return c!=null&&c>=Math.ceil(TV7_BAI[b-1][1]*LEO_DAT)}const c=leoCao(b,d);return c!=null&&c>=Math.ceil(LEO[b].ds.length*LEO_DAT)};
const leoXong=(c,d)=>c.bai.every(b=>leoDat(b,d));
// Bản mẫu cộng xu thử vào heo. Trang thật chờ máy chủ nên trả về 0.
function leoThuong(khoa,xu,ly){const d=leoDoc();if(THAT||d.nhan[khoa])return 0;d.nhan[khoa]=1;leoGhi(d);
  const n=new Date();B.xu.unshift([String(n.getDate()).padStart(2,"0")+"/"+String(n.getMonth()+1).padStart(2,"0"),ly,xu]);luu();capNhatXu();return xu}
// ---------- Bản đồ ----------
function moLeo(){leoDang=true;giaoDien(1);const d=leoDoc();let mo=true,bac=0,tongBac=0,thuong=0;
  const ds=[theMoi("card",`<h2 style="text-align:center">⛰️ Chinh phục đỉnh Television</h2><p class="mut" style="text-align:center;margin:0 0 8px">Mỗi bài 1 xu · Lối tắt ★ 5 xu · Qua chặng 10 xu · Lên đỉnh 30 xu</p>`)];
  LEO_CHANG.forEach((c,i)=>{const xong=leoXong(c,d);tongBac+=c.bai.length;bac+=c.bai.filter(b=>leoDat(b,d)).length;
    if(xong)thuong+=leoThuong("chang"+i,i==5?LEO_XU.dinh:LEO_XU.chang,"Leo núi Unit 7: "+c.ten);
    const k=theMoi("card",`<h2>${c.icon} ${i<5?"Chặng "+(i+1)+": ":""}${c.ten} ${xong?"🚩":mo?"🧗":"🔒"}</h2><p class="mut" style="margin:0">${c.mo}</p>`);
    if(mo)c.bai.forEach(b=>{const so=typeof b=="number",ten=so?TV7_BAI[b-1][0]:LEO[b].ten,n=so?TV7_BAI[b-1][1]:LEO[b].ds.length,cao=so?B.cao["7-"+b]:leoCao(b,d);
      k.append(nut(`<i>${leoDat(b,d)?"✓":"▶"}</i><div><b>${ten}</b><span class="mut">${cao==null?n+" câu":`Đúng ${cao}/${n}${leoDat(b,d)?"":", cần "+Math.ceil(n*LEO_DAT)}`}</span></div>`,"unit",()=>so?moTv7(b):leoBai(b)))});
    if(mo&&c.sao){const s=leoCao(c.sao,d);k.append(nut(`<i>★</i><div><b>${LEO[c.sao].ten}</b><span class="mut">${s==null?"Câu khó, không bắt buộc":`Đúng ${s}/${LEO[c.sao].ds.length}`}</span></div>`,"unit",()=>leoBai(c.sao)))}
    ds.push(k);mo=mo&&xong});
  const tren=leoXong(LEO_CHANG[5],d);
  ds[0].insertAdjacentHTML("beforeend",`<div class="bar"><i style="width:${bac/tongBac*100}%"></i></div><p style="text-align:center;margin:8px 0 0">🧗 ${bac}/${tongBac} bước ${tren?"· 🏅 Nhà leo núi Unit 7":""}</p>${thuong?`<p style="text-align:center"><b>${khen(tren?"dinh":"chang")}</b><br>+${thuong} xu thưởng</p>`:""}`);
  // Bạn cùng leo: chỉ có số liệu giả ở bản mẫu; trang thật cần máy chủ gửi về.
  if(!THAT)ds.push(theMoi("card","<h2>🏆 3 bạn dẫn đầu (ví dụ)</h2>"+li("🥇 Bạn A","12 bước")+li("🥈 Bạn B","9 bước")+li("🥉 Bạn C","7 bước")));
  M().replaceChildren(...ds,nut("Quay lại","go phu",()=>{leoDang=false;go("Bài tập")}));scrollTo(0,0);if(thuong)chucMung(90)}
// ---------- Làm một bài mới ----------
function leoBai(ma){const bai=LEO[ma],ds=bai.ds;let i=0,dungSo=0;const kq=[];
  (function cau(){
    if(i>=ds.length)return leoKet(ma,dungSo,kq);
    giaoDien(1,1);const [kieu,a,b,...c]=ds[i];
    const dau=theMoi("dau",`<div class="vach">${ds.map((x,j)=>`<i class="${j<i?"xong":j==i?"nay":""}"></i>`).join("")}</div>`);
    const th=nut("✕","thoat",()=>{if(window.speechSynthesis)speechSynthesis.cancel();moLeo()});th.setAttribute("aria-label","Thoát");dau.prepend(th);
    const k=theMoi("card",`<h2>${bai.ten}</h2>`),bao=theMoi("bao");bao.setAttribute("role","status");M().replaceChildren(dau,k);scrollTo(0,0);
    if(bai.doan)k.insertAdjacentHTML("beforeend",`<p lang="en">${bai.doan}</p>`);
    let xong=false;
    const chot=(dung,giai)=>{if(xong)return;xong=true;kq.push(dung?1:0);if(dung){dungSo++;not([659,880],"triangle",.2);phaoBong()}else not([294,262],"sine",.15);
      bao.className="bao"+(dung?" vui":"");bao.innerHTML=(giai?giai+"<br>":"")+khen(dung?"dung":"sai");
      k.append(nut("Tiếp tục","go",()=>{i++;cau()}));k.lastChild.scrollIntoView({block:"nearest"})};
    const luaChon=(dapAn,sai)=>{const l=theMoi("chon dien");tron([dapAn,...sai]).forEach(v=>l.append(nut(v,"",e=>{[...l.children].forEach(x=>{x.disabled=true;if(x.textContent==dapAn)x.classList.add("dung")});
      if(v!=dapAn)e.currentTarget.classList.add("sai");chot(v==dapAn)})));k.append(l,bao)};
    if(kieu=="chon"){k.append(theMoi("hoi",a));luaChon(b,c)}
    else if(kieu=="nghe"){const l=nut(LOA,"loa vua",()=>docTv7(a));l.setAttribute("aria-label","Nghe");k.append(l,theMoi("hoi",b));docTv7(a);luaChon(c[0],c.slice(1))}
    else if(kieu=="viet"){k.append(theMoi("hoi",a),theMoi("goi","Gợi ý: "+c[0]));const h=theMoi("nhap",'<input autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Câu trả lời">'),o=h.firstChild;
      const n=nut("Kiểm tra","go",()=>{const t=o.value.trim().toLowerCase();if(!t)return o.focus();o.disabled=true;n.remove();chot(t==b.toLowerCase(),"Đáp án: <b>"+b+"</b>")});o.onkeydown=e=>{if(e.key=="Enter")n.click()};k.append(h,n,bao)}
    else if(kieu=="xep"){const w=a.split(" "),o=theMoi("tu o xep"),t=theMoi("tu xep");let x=tron(w);for(let z=0;z<20&&x.join(" ")==a;z++)x=tron(w);
      x.forEach(v=>t.append(nut(v,"",e=>{if(xong)return;const n=e.currentTarget;if(n.parentNode==o){t.append(n);return}o.append(n);if(t.children.length)return;
        const dung=[...o.children].map(y=>y.textContent).join(" ")==a;if(dung)o.classList.add("dung");chot(dung,dung?"":"Đáp án: <b>"+a+"</b>")})));k.append(o,t,bao)}
    else leoNoi(k,bao,a,b,(dat,nhoCo)=>{if(nhoCo){const d=leoDoc();if(!d.nghe.includes(a)){d.nghe.push(a);leoGhi(d)}}
      if(dat)chot(true);else{dungSo++;kq.push(0);xong=true;bao.className="bao";bao.innerHTML="Cô sẽ luyện thêm câu này với em. Em leo tiếp nhé!";k.append(nut("Tiếp tục","go",()=>{i++;cau()}))}})
  })()}
// Chấm nói: đạt từ 6/10. Sau 3 lần chưa đạt hoặc máy không có micro vẫn được đi tiếp, câu đó ghi lại để cô nghe trực tiếp.
function leoNoi(k,bao,cau,chinh,ket){
  k.append(theMoi("goi",cau));const mau=nut("🔊 Nghe câu mẫu","go phu",()=>docTv7(cau)),mic=nut("🎤 Bấm để nói","mic",noi);let lan=0,da=false,ng=null;
  const tiep=(dat,nho)=>{if(da)return;da=true;mic.hidden=true;boQua.remove();ket(dat,nho)};
  const boQua=nut("Máy không nghe được, đi tiếp","go phu",()=>{if(ng)try{ng.abort()}catch(e){}tiep(false,true)});
  k.append(mau,mic,bao,boQua);
  if(!NhanGiong){mic.hidden=true;bao.textContent="Trình duyệt này chưa chấm được giọng nói. Em mở bằng Safari hoặc Chrome nhé.";return}
  function noi(){
    if(window.speechSynthesis)speechSynthesis.cancel();
    ng=new NhanGiong();ng.lang="en-US";ng.maxAlternatives=5;let nghe=[],loi="";
    ng.onresult=e=>{nghe=Array.from(e.results[e.results.length-1],y=>y.transcript)};ng.onerror=e=>{loi=e.error};
    ng.onend=()=>{if(da||!k.isConnected)return;mic.disabled=false;mic.classList.remove("ghi");mic.textContent="🎤 Nói lại";
      if(!nghe.length){bao.textContent=/not-allowed|audio-capture/.test(loi)?"Chưa dùng được micro. Em cho phép micro rồi thử lại.":"Cô chưa nghe rõ. Em nói to hơn nhé.";return}
      const diem=Math.max(...nghe.map(t=>chamNoi(cau,chinh,t).d));lan++;
      if(diem>=6)return tiep(true,false);
      if(lan>=3)return tiep(false,true);
      bao.textContent=`${diem}/10. ${khen("sai")} Còn ${3-lan} lần.`};
    try{ng.start();mic.disabled=true;mic.classList.add("ghi");bao.textContent="Đang nghe em nói..."}catch(e){bao.textContent="Chưa mở được micro. Em thử lại."}}}
function leoKet(ma,so,kq){const bai=LEO[ma],n=bai.ds.length,dat=so>=Math.ceil(n*LEO_DAT),d=leoDoc();d.cao[ma]=Math.max(d.cao[ma]||0,so);leoGhi(d);
  const sao=/^s\d$/.test(ma),xu=dat?leoThuong(ma,sao?LEO_XU.sao:LEO_XU.bai,"Leo núi Unit 7: "+bai.ten):0;giaoDien(1);
  M().replaceChildren(theMoi("card",`<div style="text-align:center"><h2>${bai.ten}</h2><p><b>Đúng ${so}/${n} câu</b></p>${xu?`<div><span class="num">+${xu}</span> xu</div>`:""}<p>${dat?khen("chang"):`Cần đúng ${Math.ceil(n*LEO_DAT)} câu để bước lên. ${khen("sai")}`}</p></div>`),
    nut("Về bản đồ","go",moLeo),nut("Làm lại","go phu",()=>leoBai(ma)));scrollTo(0,0);if(dat)chucMung(90);nopTv7Moi(LEO_SO[ma],kq,M().firstChild)}
