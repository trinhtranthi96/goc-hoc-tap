// Góc luyện nói Unit 7, gợi ý hiện sẵn, bớt dần qua 4 bậc.
// Đúng từ 80% số từ thì câu được điểm. Đọc 5 lần chưa đạt thì cho qua, không điểm.
// Xu: mỗi bậc 1 xu khi đạt điểm ít nhất nửa số câu. Máy chủ ghi mỗi bậc là bài 51-54 của Unit 7.
const GN_DAT=.8, GN_LAN=5;
const gnCao=(i,d)=>{const a=[d.cao[i],B.cao["7-"+(51+i)]].filter(x=>x!=null);return a.length?Math.max(...a):null};
const gnKhoa=()=>"gocnoi.u7."+KHO;
const gnDoc=()=>{try{return Object.assign({cao:{},nhan:{}},JSON.parse(localStorage.getItem(gnKhoa())||"{}"))}catch(e){return {cao:{},nhan:{}}}};
const gnGhi=d=>{try{localStorage.setItem(gnKhoa(),JSON.stringify(d))}catch(e){}};
const GN_KHEN=["Great! Giỏi lắm!","Well done! Em nói tốt lắm!","Super! Tuyệt vời!","Nice speaking! Nói hay quá!"];
const GN_CO=["Good try! Em cố gắng tốt lắm!","Listen and try again. Nghe chậm rồi nói lại nhé!","You can do it! Em làm được mà!","Nearly there! Sắp được rồi!"];
const gnNgau=a=>a[Math.random()*a.length|0];
// c: câu mẫu, v: nghĩa, cum: các cụm, hinh. Câu có lựa chọn: khung có ___, chon = [hình, từ điền, nghĩa, nghĩa cả câu]
const GN=[
 {ten:"Bậc 1: Nói từng cụm",mo:"Nghe rồi nói theo",cau:[
  {hinh:"📺",c:"a TV programme",v:"một chương trình ti vi",cum:["a TV","programme"],am:"/ə ˌtiːˈviː ˈprəʊɡræm/"},
  {hinh:"⭐",c:"my favourite programme",v:"chương trình em thích nhất",cum:["my favourite","programme"],am:"/maɪ ˈfeɪvərɪt ˈprəʊɡræm/"},
  {hinh:"🐭",c:"I like cartoons.",v:"Em thích phim hoạt hình.",cum:["I like","cartoons"],am:"/aɪ laɪk kɑːˈtuːnz/"},
  {hinh:"😂",c:"It is very funny.",v:"Nó rất vui nhộn.",cum:["It is","very funny"],am:"/ɪt ɪz ˈveri ˈfʌni/"},
  {hinh:"🐭",c:"My favourite programme is a cartoon.",v:"Chương trình em thích nhất là phim hoạt hình.",cum:["My favourite","programme","is a cartoon"]}]},
 {ten:"Bậc 2: Điền một chỗ",mo:"Chọn tranh rồi nói cả câu",cau:[
  {khung:"My favourite programme is ___.",chon:[["🐭","a cartoon","phim hoạt hình"],["⚽","a sports programme","chương trình thể thao"],["😂","a comedy","hài kịch"]],v:"Chương trình em thích nhất là ___."},
  {khung:"I watch it in the ___.",chon:[["🌅","morning","buổi sáng"],["🌤️","afternoon","buổi chiều"],["🌙","evening","buổi tối"]],v:"Em xem vào ___."},
  {khung:"I watch it with my ___.",chon:[["👩","mother","mẹ"],["👨","father","bố"],["👧","sister","chị, em gái"]],v:"Em xem cùng ___ của em."},
  {khung:"It is very ___.",chon:[["😂","funny","vui nhộn"],["🤩","interesting","thú vị"],["📚","educational","mang tính giáo dục"]],v:"Nó rất ___."}]},
 {ten:"Bậc 3: Hỏi đáp",mo:"Nghe câu hỏi, chọn câu trả lời rồi nói",cau:[
  {hoi:"What do you like watching?",hv:"Em thích xem gì?",khung:"I like watching ___.",chon:[["🐭","cartoons","phim hoạt hình"],["⚽","sports","thể thao"],["😂","comedies","hài kịch"]],v:"Em thích xem ___."},
  {hoi:"What is it about?",hv:"Nó nói về cái gì?",khung:"It is about ___.",chon:[["🐘","animals","các con vật"],["⚽","football","bóng đá"],["🏫","school","trường học"]],v:"Nó nói về ___."},
  {hoi:"When do you watch it?",hv:"Em xem khi nào?",khung:"I watch it ___.",chon:[["🌙","after dinner","sau bữa tối"],["🎒","after school","sau giờ học"],["🗓️","at the weekend","vào cuối tuần"]],v:"Em xem ___."},
  {hoi:"Why do you like it?",hv:"Vì sao em thích nó?",khung:"Because it is ___.",chon:[["😂","funny","vui nhộn"],["🤩","interesting","thú vị"],["📚","educational","mang tính giáo dục"]],v:"Vì nó ___."}]},
 {ten:"Bậc 4: Nói cả bài",mo:"4 ý: tên, kênh, nội dung, lý do",cau:[
  {y:"1. Tên",khung:"My favourite programme is ___.",chon:[["🐭","Tom and Jerry","Tom và Jerry"],["🐱","Doraemon","Đô-rê-mon"],["🎤","The Voice Kids","Giọng hát Việt nhí"]],v:"Chương trình em thích nhất là ___."},
  {y:"2. Kênh",khung:"It is on ___.",chon:[["3️⃣","VTV three","VTV3"],["7️⃣","VTV seven","VTV7"],["💻","YouTube","YouTube"]],v:"Nó chiếu trên ___."},
  {y:"3. Nội dung",khung:"It is about ___.",chon:[["🐭","a cat and a mouse","mèo và chuột"],["🤖","a robot cat","chú mèo máy"],["🎵","children and songs","trẻ em và bài hát"]],v:"Nó nói về ___."},
  {y:"4. Lý do",khung:"I like it because it is ___.",chon:[["😂","funny","vui nhộn"],["🤩","interesting","thú vị"],["🎶","wonderful","tuyệt vời"]],v:"Em thích vì nó ___."}]}];
const gnDoc_=(t,cham)=>{if(TV7_MP3[t]!==undefined){docTv7(t);tv7Loa.playbackRate=cham?.7:1;return}
  if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-GB";u.rate=cham?.55:.85;speechSynthesis.speak(u)};
// Chấm: tỉ lệ từ đúng thứ tự. Từ nội dung thiếu (chamNoi cho tối đa 5 điểm) thì không đạt.
function gnCham(cau,chinh,nghe){const k=chamNoi(cau,chinh,nghe);return {co:k.co,ti:k.d<=5?Math.min(.5,k.co.filter(Boolean).length/k.co.length):k.co.filter(Boolean).length/k.co.length}}
function moGocNoi(){leoDang=false;giaoDien(1);const d=gnDoc();
  M().replaceChildren(theMoi("card",`<h2>🎙️ Góc luyện nói – Unit 7</h2><p class="mut" style="margin:0">Chủ đề: My favourite TV programme. Đúng từ 80% thì được điểm, mỗi câu đọc tối đa ${GN_LAN} lần.</p>`),
    ...GN.map((b,i)=>nut(`<i>${i+1}</i><div><b>${b.ten}</b><span class="mut">${gnCao(i,d)==null?b.mo:`Được điểm ${gnCao(i,d)}/${b.cau.length} câu`}</span></div>`,"unit",()=>gnBai(i))),
    nut("Quay lại","go phu",()=>go("Bài tập")));scrollTo(0,0)}
function gnBai(so){const bai=GN[so];let i=0,diem=0;const daNoi=[],kq=[];
  (function cau(){
    if(i>=bai.cau.length)return gnKet(so,diem,daNoi,kq);
    giaoDien(1,1);const q=bai.cau[i];let lan=0,xong=false,trong=0,ng=null,chinh="",mau=q.c||"";
    const dau=theMoi("dau",`<div class="vach">${bai.cau.map((x,j)=>`<i class="${j<i?"xong":j==i?"nay":""}"></i>`).join("")}</div>`);
    const th=nut("✕","thoat",()=>{if(ng)try{ng.abort()}catch(e){}if(window.speechSynthesis)speechSynthesis.cancel();moGocNoi()});th.setAttribute("aria-label","Thoát");dau.prepend(th);
    const k=theMoi("card",`<h2>${bai.ten}</h2>`),goi=theMoi("goi"),nghia=theMoi("mut"),bao=theMoi("bao"),mic=nut("🎤 Bấm để nói","mic",noi);
    bao.setAttribute("role","status");goi.lang="en";nghia.style.textAlign="center";M().replaceChildren(dau,k);scrollTo(0,0);
    if(q.y)k.insertAdjacentHTML("beforeend",`<p style="text-align:center">${bai.cau.map(x=>x===q?`<b>▶ ${x.y}</b>`:x.y).join(" · ")}</p>`);
    if(q.hoi){k.append(theMoi("hoi",q.hoi),theMoi("mut",`<p style="text-align:center;margin:0">${q.hv}</p>`),nut("🔊 Nghe câu hỏi","go phu",()=>gnDoc_(q.hoi)))}
    if(q.hinh)k.insertAdjacentHTML("beforeend",`<div class="pig" aria-hidden="true">${q.hinh}</div>`);
    const nghe=theMoi("cap");nghe.append(nut("🔊 Nghe mẫu","go phu",()=>gnDoc_(mau)),nut("🐢 Nghe chậm","go phu",()=>gnDoc_(mau,true)));
    const cum=theMoi("tu");
    const datCau=()=>{goi.textContent=mau;const ds=q.cum||[q.khung.split("___")[0].trim(),chinhCum].filter(Boolean);
      cum.replaceChildren(...ds.map(t=>nut("🔊 "+t,"",()=>gnDoc_(t,true))));mic.disabled=false;nghe.querySelectorAll("button").forEach(b=>b.disabled=false)};
    let chinhCum="";
    if(q.chon){goi.textContent=q.khung.replace("___","______");nghia.textContent=q.v.replace("___","______");
      k.append(goi,nghia,theMoi("mut",`<p style="text-align:center;margin:10px 0 4px">👇 Chọn một ý rồi nói cả câu</p>`));
      const l=theMoi("chon dien");q.chon.forEach(([h,tu,vi])=>l.append(nut(`${h} ${tu}<br><span class="mut">${vi}</span>`,"",e=>{if(xong||lan)return;[...l.children].forEach(b=>b.classList.remove("dung"));e.currentTarget.classList.add("dung");
        mau=q.khung.replace("___",tu);chinhCum=tu;chinh=tu.split(" ").pop();nghia.textContent=q.v.replace("___",vi);datCau()})));k.append(l);
      mic.disabled=true;nghe.querySelectorAll("button").forEach(b=>b.disabled=true)}
    else{k.append(goi,nghia);nghia.textContent=q.v+(q.am?" · "+q.am:"");const t=q.c.replace(/[.?!]$/,"").split(" ");chinh=t[t.length-1]}
    k.append(nghe,theMoi("mut",`<p style="text-align:center;margin:8px 0 4px">Nghe từng cụm:</p>`),cum,mic,bao);
    if(!q.chon){datCau()}
    const tiep=duoc=>{if(xong)return;xong=true;if(duoc)diem++;kq.push(duoc?1:0);daNoi.push(mau);mic.hidden=true;boQua.remove();
      k.append(nut(i+1<bai.cau.length?"Câu tiếp theo":"Xem kết quả","go",()=>{i++;cau()}));k.lastChild.scrollIntoView({block:"nearest"})};
    // Chỉ hiện khi máy không nghe được, để em không bị kẹt. Không tính điểm.
    const boQua=nut("Máy không nghe được, đi tiếp (không tính điểm)","go phu",()=>{if(ng)try{ng.abort()}catch(e){}if(!mau)mau=q.khung;tiep(false)});
    if(!NhanGiong){mic.hidden=true;bao.textContent="Trình duyệt này chưa chấm được giọng nói. Em mở bằng Safari hoặc Chrome nhé.";k.append(boQua);return}
    function noi(){
      if(window.speechSynthesis)speechSynthesis.cancel();
      ng=new NhanGiong();ng.lang="en-US";ng.maxAlternatives=5;let ds=[],loi="";
      ng.onresult=e=>{ds=Array.from(e.results[e.results.length-1],y=>y.transcript)};ng.onerror=e=>{loi=e.error};
      ng.onend=()=>{if(xong||!k.isConnected)return;mic.disabled=false;mic.classList.remove("ghi");mic.textContent="🎤 Nói lại";
        if(!ds.length){trong++;const cam=/not-allowed|audio-capture/.test(loi);bao.textContent=cam?"Chưa dùng được micro. Em cho phép micro rồi thử lại.":"Cô chưa nghe rõ. Em nói to hơn nhé. Lần này chưa tính.";
          if(cam||trong>=3)k.append(boQua);return}
        const kq=ds.map(t=>gnCham(mau,chinh,t)).reduce((a,b)=>b.ti>a.ti?b:a);lan++;
        goi.replaceChildren(...mau.split(" ").flatMap((w,z)=>{const e=document.createElement("span");e.textContent=w;e.className=kq.co[z]?"co":"thieu";return [e," "]}));
        const pt=Math.round(kq.ti*100);
        if(kq.ti>=GN_DAT){bao.className="bao vui";bao.textContent=`Đúng ${pt}%. ⭐ +1 điểm. ${gnNgau(GN_KHEN)}`;not([659,880],"triangle",.2);chucMung(36);return tiep(true)}
        if(lan>=GN_LAN){bao.textContent="Em đã cố gắng rồi! Câu này mình luyện thêm sau nhé.";return tiep(false)}
        bao.textContent=`Đúng ${pt}%. ${gnNgau(GN_CO)} Còn ${GN_LAN-lan} lần.`};
      try{ng.start();mic.disabled=true;mic.classList.add("ghi");bao.textContent="Đang nghe em nói..."}catch(e){bao.textContent="Chưa mở được micro. Em thử lại."}}
  })()}
function gnKet(so,diem,daNoi,ketQua){const bai=GN[so],n=bai.cau.length,d=gnDoc(),dat=diem>=Math.ceil(n/2);let xu=0;
  d.cao[so]=Math.max(d.cao[so]||0,diem);
  if(dat&&!THAT&&!d.nhan[so]){d.nhan[so]=1;xu=1;const t=new Date();B.xu.unshift([String(t.getDate()).padStart(2,"0")+"/"+String(t.getMonth()+1).padStart(2,"0"),"Luyện nói Unit 7 - "+bai.ten,1]);luu();capNhatXu()}
  gnGhi(d);giaoDien(1);
  const k=theMoi("card",`<div style="text-align:center"><h2>${bai.ten}</h2><p><b>Được điểm ${diem}/${n} câu</b></p>${xu?`<div><span class="num">+${xu}</span> xu</div>`:""}<p>${dat?gnNgau(GN_KHEN):`Đạt điểm ${Math.ceil(n/2)} câu thì được xu. ${gnNgau(GN_CO)}`}</p></div>`);
  M().replaceChildren(k);
  if(so==3){const bm=daNoi.join(" "),docBai=(z=0)=>{if(z>=daNoi.length||!k.isConnected)return;gnDoc_(daNoi[z]);tv7Loa.onended=()=>{tv7Loa.onended=null;docBai(z+1)}};M().append(theMoi("card",`<h2>Bài nói của em</h2><p lang="en">${bm}</p>`),nut("🔊 Nghe cả bài","go phu",()=>docBai()),theMoi("card","<p>Em tập nói liền 4 câu này để nói cho cô nghe ở lớp nhé.</p>"))}
  M().append(...(so<GN.length-1?[nut("Lên "+GN[so+1].ten,"go",()=>gnBai(so+1))]:[]),nut("Về Góc luyện nói","go phu",moGocNoi),nut("Làm lại","go phu",()=>gnBai(so)));scrollTo(0,0);if(dat)chucMung(90);nopTv7Moi(51+so,ketQua,k)}
