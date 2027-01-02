// Unit 12 Jobs, Lesson 1 (lop3-unit12.html): từ vựng và mẫu câu theo bảng của cô. Tranh, tiếng trong jobs3/.
const TU=[["a doctor","bác sĩ","doctor","doctor-f"],["a worker","công nhân","worker","worker-m"],["a teacher","giáo viên","teacher","teacher-f"],["a singer","ca sĩ","singer","singer-f"],["her","của cô ấy","her"],["his","của anh ấy","his"],["a job","nghề nghiệp","job"]];
const NGHE=["doctor","worker","teacher","singer"],VN={doctor:"bác sĩ",worker:"công nhân",teacher:"giáo viên",singer:"ca sĩ"};
const HINH=["doctor-f","teacher-f","teacher-m","worker-m","worker-f","singer-f","singer-m"];   // -f: cô ấy, -m: anh ấy
const ng=h=>h.slice(0,-2),nu=h=>h.endsWith("f"),she=h=>nu(h)?"She's":"He's",her=h=>nu(h)?"her":"his",co=h=>nu(h)?"cô ấy":"anh ấy";
const tieng=h=>(nu(h)?"she-":"he-")+ng(h),cauTL=h=>`${she(h)} a ${ng(h)}.`;
const tron=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const khac=(a,x,n)=>tron(a.filter(y=>y!==x)).slice(0,n);

/* Mỗi bài trả về danh sách câu. Câu: {hoi, nghe, anh, kieu:"chon"|"tranh"|"chu"|"xep"|"viet", dung, sai, gt, am} */
const BAI=[
{id:"nghe",ten:"Nghe và chọn tranh",phu:"Nghe từ hoặc câu, chạm vào tranh đúng",lam:()=>[
  ...tron(NGHE).map(n=>{const h=x=>tron(HINH.filter(y=>ng(y)==x))[0];return{hoi:"Nghe rồi chọn tranh đúng",nghe:n,kieu:"tranh",dung:h(n),sai:khac(NGHE,n,3).map(h),gt:`a ${n}: ${VN[n]}.`}}),
  // Cùng một nghề, khác She's và He's, nên các con phải nghe kỹ đầu câu
  ...tron(["teacher","worker","singer"]).slice(0,2).map(n=>{const a=tron([n+"-f",n+"-m"]);return{hoi:"Nghe kỹ: She's hay He's?",nghe:tieng(a[0]),kieu:"tranh",dung:a[0],sai:[a[1]],gt:`${cauTL(a[0])} ${she(a[0])} là nói về ${co(a[0])}.`}})]},
{id:"nghia",ten:"Chọn từ đúng",phu:"Nhìn tranh hoặc đọc nghĩa, chọn từ tiếng Anh",lam:()=>tron([
  ...NGHE.map(n=>({hoi:"Đây là nghề gì?",anh:tron(HINH.filter(y=>ng(y)==n))[0],kieu:"chon",dung:"a "+n,sai:khac(NGHE,n,3).map(x=>"a "+x),gt:`Nghĩa là ${VN[n]}.`,am:n})),
  ...[["her","của cô ấy"],["his","của anh ấy"],["a job","nghề nghiệp"]].map(([e,v])=>({hoi:`“${v}” là từ nào?`,kieu:"chon",dung:e,sai:["her","his","a job"].filter(x=>x!=e),gt:`Nghĩa là ${v}.`,am:e=="a job"?"job":e}))])},
{id:"viettu",ten:"Viết từ",phu:"Điền các chữ cái còn thiếu",lam:()=>tron([["doctor","d_ct_r"],["worker","w_rk_r"],["teacher","t__ch_r"],["singer","s_ng_r"],["her","h_r"],["his","h_s"],["job","j_b"]]).map(([t,m])=>
  ({hoi:"Viết chữ cái còn thiếu",phu:VN[t]||{her:"của cô ấy",his:"của anh ấy",job:"nghề nghiệp"}[t],anh:VN[t]?tron(HINH.filter(y=>ng(y)==t))[0]:null,kieu:"chu",dung:t,mau:m,gt:"",am:t}))},
{id:"herhis",ten:"her hay his? She's hay He's?",phu:"Nhìn tranh, chọn từ đúng",lam:()=>{const f=tron(HINH.filter(nu)),m=tron(HINH.filter(h=>!nu(h)));
  const a=h=>({hoi:"What's _ job?",anh:h,kieu:"chon",dung:her(h),sai:[nu(h)?"his":"her"],gt:`Tranh là ${co(h)} nên dùng ${her(h)}.`,am:"q-"+her(h)});
  const b=h=>({hoi:`_ a ${ng(h)}.`,anh:h,kieu:"chon",dung:she(h),sai:[nu(h)?"He's":"She's"],gt:`Tranh là ${co(h)} nên dùng ${she(h)}.`,am:tieng(h)});
  const c=(x,y)=>({hoi:`What's ${x} job?<br>_ a ${y}.`,kieu:"chon",dung:x=="her"?"She's":"He's",sai:[x=="her"?"He's":"She's"],gt:x=="her"?"Hỏi her thì trả lời She's.":"Hỏi his thì trả lời He's.",am:(x=="her"?"she-":"he-")+y});
  return [...tron([a(f[0]),a(m[0]),a(f[1])]),...tron([b(m[1]),b(f[2]),b(m[2])]),...tron([c("her","doctor"),c("his","doctor")])]}},
{id:"hoidap",ten:"Hỏi và trả lời",phu:"Chọn câu hỏi hoặc câu trả lời đúng với tranh",lam:()=>{const h=tron(HINH);
  const tl=x=>({hoi:`What's ${her(x)} job?`,anh:x,kieu:"chon",cot:1,dung:cauTL(x),sai:[`${nu(x)?"He's":"She's"} a ${ng(x)}.`,`${she(x)} a ${khac(NGHE,ng(x),1)[0]}.`],gt:`Tranh là ${co(x)}, làm ${VN[ng(x)]}.`,am:tieng(x)});
  const ch=x=>({hoi:`_<br>${cauTL(x)}`,anh:x,kieu:"chon",cot:1,dung:`What's ${her(x)} job?`,sai:[`What's ${nu(x)?"his":"her"} job?`],gt:`Trả lời ${she(x)} thì câu hỏi dùng ${her(x)}.`,am:"q-"+her(x)});
  const f=h.filter(nu),m=h.filter(x=>!nu(x));
  return [...tron([f[0],m[0],f[1],m[1]]).map(tl),...tron([f[2],m[2]]).map(ch)]}},
{id:"xep",ten:"Xếp câu",phu:"Chạm vào các từ theo thứ tự để thành câu",lam:()=>{const f=tron(NGHE),m=tron(["teacher","worker","singer"]);
  return tron([["What's/her/job?","q-her","Nghề nghiệp của cô ấy là gì?"],["What's/his/job?","q-his","Nghề nghiệp của anh ấy là gì?"],...f.slice(0,2).map(n=>[`She's/a/${n}.`,"she-"+n,`Cô ấy là ${VN[n]}.`]),...m.slice(0,2).map(n=>[`He's/a/${n}.`,"he-"+n,`Anh ấy là ${VN[n]}.`])])
  .map(([c,am,v])=>({hoi:v,kieu:"xep",manh:c.split("/"),dung:c.split("/").join(" "),gt:"",am}))}},
{id:"vietcau",ten:"Viết câu trả lời",phu:"Nhìn tranh, tự viết cả câu",lam:()=>{const f=tron(HINH.filter(nu)),m=tron(HINH.filter(h=>!nu(h)));
  return tron([f[0],f[1],m[0],m[1]]).map(x=>({hoi:`What's ${her(x)} job?`,anh:x,kieu:"viet",dung:cauTL(x),nhan:[cauTL(x),cauTL(x).replace("'s"," is")],gt:`Tranh là ${co(x)} nên bắt đầu bằng ${she(x)}, rồi a và nghề nghiệp.`,am:tieng(x)}))}}
];

const M=document.getElementById("m"),KHO="gocHocTap.jobs3";
const gon=s=>String(s||"").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.!?]+\s*$/,"").replace(/\s+/g," ").trim();
const doc=()=>{try{return JSON.parse(localStorage.getItem(KHO)||"{}")||{}}catch(e){return {}}};
const luu=k=>{try{localStorage.setItem(KHO,JSON.stringify(k))}catch(e){}};
const nut=(chu,lop,lam)=>{const b=document.createElement("button");b.type="button";b.className=lop;b.innerHTML=chu;b.onclick=lam;return b};
const the=(lop,h)=>{const e=document.createElement("div");e.className=lop;e.innerHTML=h||"";return e};
const loa=new Audio(),phat=t=>{loa.pause();loa.src=`jobs3/am/${t}.mp3`;loa.play().catch(()=>{})};
const ten=(o,t)=>{o.setAttribute("aria-label",t);return o};

function trangDau(){
  const k=doc(),xong=BAI.filter(b=>k[b.id]!=null).length,sao=BAI.filter(b=>k[b.id]==100).length;
  M.innerHTML=`<h1>Unit 12: Jobs – Lesson 1</h1><p class="mut">Em học từ và mẫu câu trước, rồi làm lần lượt 7 bài. Kết quả được lưu trên máy này.</p>`;
  M.append(nut(`<i>📖</i><span><b>Học từ và mẫu câu</b><span class="mut">7 từ mới, 2 cách hỏi nghề nghiệp</span></span>`,"the",()=>{location.hash="hoc"}));
  BAI.forEach((b,i)=>{const d=k[b.id];M.append(nut(`<i>${i+1}</i><span><b>${b.ten}</b><span class="mut">${b.phu}</span></span>${d==null?"":`<em class="${d<100?"x":""}">${d==100?"⭐ ":""}${d}%</em>`}`,"the",()=>{location.hash="bai-"+(i+1)}))});
  M.append(the("nho giua",xong==BAI.length?`<b>Em đã làm xong cả 7 bài, được ${sao}/7 sao!</b><br>${sao<7?"Làm lại bài chưa có sao để được đủ 7 sao nhé.":"Giỏi quá! Em chụp màn hình này gửi cô nhé."}`:`Đã làm <b>${xong}/7</b> bài. Đúng hết một bài thì được 1 sao.`))}

function dauTrang(chu){const d=the("dau");d.append(ten(nut("✕","thoat",()=>{location.hash=""}),"Về trang đầu"),the("mut",chu));return d}
function trangHoc(){
  M.replaceChildren(dauTrang("Học từ và mẫu câu"),the("",`<h1>Từ mới</h1><p class="mut">Chạm vào từng thẻ để nghe, rồi đọc to theo.</p>`));
  const l=the("the7");TU.forEach(([e,v,am,h])=>l.append(nut(`${h?`<img src="jobs3/${h}.jpg?v=2" alt="">`:`<div class="chu">${{her:"👩",his:"👨",job:"💼"}[am]}</div>`}<b>${e} 🔊</b><span>${v}</span>`,"",()=>phat(am))));
  M.append(l,the("",`<h2>Mẫu câu: hỏi ai đó làm nghề gì</h2>`));
  [["doctor-f","Hỏi về cô ấy"],["teacher-m","Hỏi về anh ấy"]].forEach(([h,t])=>{
    const e=the("mc",`<img src="jobs3/${h}.jpg?v=2" alt="">`),d=the("",`<span class="mut">${t}</span>`);
    [[`What's ${her(h)} job?`,"q-"+her(h)],[cauTL(h),tieng(h)]].forEach(([c,am])=>{const p=document.createElement("p");p.append(c+" ",ten(nut("🔊","loa",()=>phat(am)),"Nghe "+c));d.append(p)});e.append(d);M.append(e)});
  M.append(the("nho",`<ul><li>Cô ấy: hỏi <b>her</b>, trả lời <b>She's</b>.</li><li>Anh ấy: hỏi <b>his</b>, trả lời <b>He's</b>.</li><li>Trước nghề nghiệp có chữ <b>a</b>: She's <b>a</b> singer.</li></ul>`),nut("Làm bài 1","go",()=>{location.hash="bai-1"}))}

function moBai(i){
  const b=BAI[i],ds=b.lam();let z=0,dung=0;
  function cau(){
    const c=ds[z],g=the(""),dau=the("dau"),mot=`${z+1}/${ds.length}`;
    dau.append(ten(nut("✕","thoat",()=>{location.hash=""}),"Về trang đầu"),the("tien",`<i style="width:${z/ds.length*100}%"></i>`),the("",mot));
    g.append(dau,the("mut",`Bài ${i+1}. ${b.ten}`));
    if(c.anh)g.append(the("",`<img class="lon" src="jobs3/${c.anh}.jpg?v=2" alt="Tranh của câu hỏi">`));
    const hoi=the("hoi"),veHoi=v=>{hoi.innerHTML=c.hoi.replace("_",`<u>${v||"&emsp;&emsp;&emsp;"}</u>`)+(c.phu?`<small>${c.phu}</small>`:"")};veHoi();g.append(hoi);
    if(c.nghe)g.append(nut("🔊 Nghe","loa to",()=>phat(c.nghe)));
    let roi=false;
    const cham=ok=>{if(roi)return;roi=true;if(ok)dung++;
      if(c.kieu=="chon"&&c.hoi.includes("_"))veHoi(c.dung);
      const gt=the("gt"+(ok?"":" sai"),`<b>${ok?"✓ Đúng rồi!":"✗ Chưa đúng."}</b> ${ok||c.kieu=="tranh"?"":`Đáp án: <b>${c.dung}</b>${/[.?]$/.test(c.dung)?"":"."} `}${c.gt}`);gt.setAttribute("role","status");
      const am=c.am||c.nghe;gt.append(" ",ten(nut("🔊","loa",()=>phat(am)),"Nghe lại đáp án"));
      const t=nut(z+1<ds.length?"Câu tiếp theo":"Xem kết quả","go",()=>{z++;z<ds.length?cau():ketQua();scrollTo(0,0)});
      g.append(gt,t);phat(am);t.focus({preventScroll:true});t.scrollIntoView({block:"nearest"})};
    if(c.kieu=="chon"||c.kieu=="tranh"){
      const h=the("luoi "+(c.cot?"c1":c.sai.length==2?"c3":"c2"));
      tron([c.dung,...c.sai]).forEach((x,n)=>{const e=nut(c.kieu=="tranh"?`<img src="jobs3/${x}.jpg?v=2" alt="Tranh ${n+1}">`:x,"o"+(c.kieu=="tranh"?" anh":""),()=>{
        [...h.children].forEach(y=>{y.disabled=true;if(y.v===c.dung)y.classList.add("d")});if(x!==c.dung)e.classList.add("s");cham(x===c.dung)});e.v=x;h.append(e)});
      g.append(h)}
    else if(c.kieu=="xep"){
      // Trộn đến khi khác thứ tự đúng
      let tt;do tt=tron(c.manh.map((x,n)=>n));while(tt.every((x,n)=>x==n));
      const o=the(""),kt=nut("Kiểm tra","go",()=>{if(v.length<c.manh.length)return;const ok=v.every((x,n)=>x==n);kt.remove();ve(ok?" d":" s");cham(ok)});let v=[];
      const ve=k=>{const a=the("dong"+(k||"")),n=the("nhom");if(!v.length)a.innerHTML="<small>Câu của em</small>";
        v.forEach(x=>{const e=ten(nut(c.manh[x],"",()=>{v=v.filter(y=>y!=x);ve()}),"Bỏ từ "+c.manh[x]);e.disabled=!!k;a.append(e)});
        tt.filter(x=>!v.includes(x)).forEach(x=>n.append(nut(c.manh[x],"o",()=>{v.push(x);ve()})));o.replaceChildren(a,n);kt.style.visibility=v.length==c.manh.length?"":"hidden"};
      ve();g.append(o,kt)}
    else{
      const o=the(c.kieu=="chu"?"chucai":""),ds2=[];
      const them=(nhan,p)=>{const e=document.createElement("input");ten(e,nhan);e.autocomplete="off";e.spellcheck=false;for(const a of ["autocapitalize","autocorrect"])e.setAttribute(a,"off");ds2.push(e);p.append(e);e.addEventListener("keydown",ev=>{if(ev.key=="Enter"){ev.preventDefault();kt.click()}});return e};
      if(c.kieu=="chu"){const p=document.createElement("span");o.append(p);[...c.mau].forEach((ch,n)=>{if(ch!="_"){p.append(ch);return}
        const e=them(`Chữ cái thứ ${n+1}`,p),q=ds2.length-1;e.n=n;
        e.oninput=()=>{e.value=e.value.trim().slice(-1).toLowerCase();if(e.value&&ds2[q+1])ds2[q+1].focus()};
        e.addEventListener("keydown",ev=>{if(ev.key=="Backspace"&&!e.value&&q)ds2[q-1].focus()})})}
      else{them("Viết câu trả lời",o).placeholder="Viết cả câu";o.append(the("mut","Dấu ' ở bàn phím số (123). Em viết <b>is</b> thay cho <b>'s</b> cũng được."))}
      const kt=nut("Kiểm tra","go",()=>{const r=ds2.find(e=>!gon(e.value));if(r){r.focus();return}
        const tot=e=>c.kieu=="chu"?gon(e.value)==c.dung[e.n]:c.nhan.some(x=>gon(x)==gon(e.value));
        ds2.forEach(e=>{e.disabled=true;e.className=tot(e)?"d":"s"});kt.remove();cham(ds2.every(tot))});
      g.append(o,kt)}
    M.replaceChildren(g);if(c.nghe)phat(c.nghe)}
  function ketQua(){
    const p=Math.round(dung/ds.length*100),k=doc();k[b.id]=Math.max(k[b.id]||0,p);luu(k);
    const r=p==100?3:p>=70?2:p>=40?1:0,cuoi=i+1==BAI.length;
    M.replaceChildren(the("",`<h2 class="giua">Bài ${i+1}. ${b.ten}</h2><div class="diem">${dung}/${ds.length}</div><div class="sao" role="img" aria-label="${r} sao">${[0,1,2].map(n=>`<span class="${n<r?"r":""}">⭐</span>`).join("")}</div><p class="giua">${["Em học lại từ và mẫu câu rồi thử lại nhé!","Em cố thêm chút nữa nhé!","Em làm tốt lắm!","Xuất sắc!"][r]}</p>`),
      nut(cuoi?"Xem kết quả cả 7 bài":"Bài tiếp theo","go",()=>{location.hash=cuoi?"":"bai-"+(i+2)}),nut("Làm lại bài này","go phu",()=>{moBai(i);scrollTo(0,0)}),...(r<2?[nut("Học lại từ và mẫu câu","go phu",()=>{location.hash="hoc"})]:[]),nut("Về trang đầu","go phu",()=>{location.hash=""}))}
  cau()}

// Link riêng từng phần: lop3-unit12.html#hoc, #bai-1 đến #bai-7
function mo(){loa.pause();const x=/^#bai-([1-7])$/.exec(location.hash);x?moBai(x[1]-1):location.hash=="#hoc"?trangHoc():trangDau();scrollTo(0,0)}
addEventListener("hashchange",mo);mo();
