// 5 đề thi thử học kì 1, Tiếng Anh 1 Global Success (Unit 1 đến 8), phần Đọc và Viết. Dùng cho lop1.html. Tranh nằm trong de1/.
// b1: 4 từ, tt: thứ tự 4 tranh            b2: [câu, tranh đúng, tranh sai, vị trí tranh đúng (0 = A, 1 = B)]
// b3: [câu, tranh, đúng hay sai]          b4: [từ, vị trí chữ thiếu, 3 chữ để chọn]
// b5: [câu có _, từ], kh: thứ tự từ trong khung      b6: [câu đúng, thứ tự xáo trộn của các từ]
const DE1=[
{b1:["cat","bag","milk","gate"],tt:[2,0,3,1],
 b2:[["I have a cup.","cup","cake",1],["This is a desk.","desk","door",0],["I like chicken.","chicken","chips",0],["Touch your hand.","hand","hair",1]],
 b3:[["This is my hat.","hat",1],["There's a goat.","girl",0],["This is a dog.","horse",0],["It's a red book.","book",1]],
 b4:[["bike",0,"dbh"],["apple",2,"pdt"],["pen",1,"aei"],["fish",1,"ioa"]],
 b5:[["I have a _.","ball"],["I like _.","cake"],["It's a red _.","can"],["This is a _.","door"]],kh:[2,3,0,1],
 b6:[["I have a car.",[2,0,3,1]],["This is my book.",[1,3,0,2]],["This is a duck.",[3,2,0,1]],["I like fish.",[1,2,0]],["There's a garden.",[2,0,1]],["Touch your head.",[1,2,0]]]},
{b1:["ball","duck","apple","hand"],tt:[3,2,0,1],
 b2:[["I have a car.","car","bike",0],["I like milk.","milk","fish",1],["There's a gate.","gate","goat",1],["This is my bag.","bag","hat",0]],
 b3:[["This is a door.","desk",0],["I have a bike.","bike",1],["There's a girl.","girl",1],["It's a red bell.","cup",0]],
 b4:[["cup",1,"uae"],["goat",0,"hgd"],["head",1,"eio"],["fish",0,"hbf"]],
 b5:[["I have a _.","cat"],["This is a _.","dog"],["It's a red _.","book"],["I like _.","chicken"]],kh:[3,0,2,1],
 b6:[["I have a cake.",[3,0,2,1]],["This is my can.",[2,0,3,1]],["It's a red pen.",[1,3,0,2]],["I like chips.",[2,0,1]],["This is a horse.",[1,2,3,0]],["Touch your hair.",[2,1,0]]]},
{b1:["pen","goat","hat","chicken"],tt:[1,3,0,2],
 b2:[["I have a ball.","ball","bell",1],["This is a duck.","duck","dog",1],["I like fish.","fish","milk",0],["Touch your head.","head","hand",0]],
 b3:[["This is my bag.","ball",0],["There's a garden.","garden",1],["I have a cat.","cat",1],["This is a desk.","door",0]],
 b4:[["bell",1,"aeo"],["girl",0,"bhg"],["door",2,"oai"],["milk",1,"aiu"]],
 b5:[["I have a _.","bike"],["There's a _.","gate"],["It's a red _.","can"],["This is my _.","cup"]],kh:[1,3,2,0],
 b6:[["I have a book.",[1,3,2,0]],["This is my apple.",[3,1,0,2]],["It's a red car.",[2,3,0,1]],["There's a horse.",[1,2,0]],["I like cake.",[2,1,0]],["Touch your hand.",[1,0,2]]]},
{b1:["book","desk","fish","horse"],tt:[3,0,1,2],
 b2:[["I have a cake.","cake","car",0],["This is my hat.","hat","cup",1],["I like chips.","chips","chicken",0],["Touch your hair.","hair","hand",1]],
 b3:[["There's a goat.","goat",1],["I have a bike.","ball",0],["I like milk.","cake",0],["This is a door.","door",1]],
 b4:[["cat",0,"hcd"],["hand",1,"aei"],["dog",1,"iuo"],["pencil",0,"pbd"]],
 b5:[["It's a red _.","apple"],["There's a _.","girl"],["This is my _.","can"],["I have a _.","pen"]],kh:[2,0,3,1],
 b6:[["I have a bag.",[2,3,0,1]],["This is my cup.",[1,0,3,2]],["It's a red ball.",[3,0,2,1]],["This is a gate.",[2,0,1,3]],["There's a duck.",[2,1,0]],["Hi, I'm Bill.",[1,2,0]]]},
{b1:["cake","door","girl","head"],tt:[2,0,3,1],
 b2:[["This is my ball.","ball","book",1],["This is a cat.","cat","dog",0],["There's a goat.","goat","gate",1],["I like milk.","milk","chips",0]],
 b3:[["Touch your hand.","hand",1],["I have a cup.","bag",0],["There's a horse.","horse",1],["It's a red pencil.","car",0]],
 b4:[["duck",1,"aue"],["gate",0,"kgh"],["chicken",2,"iao"],["book",2,"aeo"]],
 b5:[["I have a _.","car"],["This is a _.","desk"],["I like _.","fish"],["Touch your _.","hair"]],kh:[1,2,3,0],
 b6:[["I have a hat.",[3,1,0,2]],["This is my bike.",[2,3,1,0]],["It's a red apple.",[1,2,0,3]],["This is a pen.",[3,0,2,1]],["There's a dog.",[1,2,0]],["I have a bell.",[2,0,1,3]]]}];
const NGHIA={apple:"quả táo",bag:"cái túi",ball:"quả bóng",bell:"cái chuông",bike:"xe đạp",book:"quyển sách",cake:"bánh",can:"cái lon",car:"ô tô",cat:"con mèo",chicken:"thịt gà",chips:"khoai tây chiên",cup:"cái cốc",desk:"cái bàn",dog:"con chó",door:"cửa",duck:"con vịt",fish:"cá",garden:"khu vườn",gate:"cái cổng",girl:"bé gái",goat:"con dê",hair:"tóc",hand:"bàn tay",hat:"cái mũ",head:"đầu",horse:"con ngựa",milk:"sữa",pen:"bút mực",pencil:"bút chì"};
// Mã, tên, việc cần làm, điểm mỗi câu. Đọc 5 điểm, Viết 5 điểm, giống đề giấy.
const BAI=[["b1","Read and match","Chạm vào từ, rồi chạm vào hình đúng.",.5],["b2","Read and circle A or B","Đọc câu, chọn hình A hoặc B.",.5],["b3","Look, read and tick or cross","Câu đúng với hình thì chọn ✓, sai thì chọn ✗.",.25],
["b4","Write the missing letter","Nhìn hình, chọn chữ cái còn thiếu.",.25],["b5","Look, choose and write","Chạm vào ô trống, rồi chọn một từ trong khung.",.25],["b6","Put the words in order","Chạm vào từng từ theo thứ tự để viết thành câu.",.5]];
const M=document.getElementById("m"),so=x=>String(Math.round(x*100)/100).replace(".",",");
const kho=n=>"gocHocTap.de1."+n;
const doc=n=>{const k={tl:{},buoc:0,nop:0,cao:null};try{Object.assign(k,JSON.parse(localStorage.getItem(kho(n))||"{}"))}catch(e){}return k};
const anh=w=>`<img src="de1/${w}.jpg" alt="">`;
// Đáp án của từng câu, cùng dạng với câu trả lời đã lưu.
const dapAn=(d,b,i)=>b=="b1"?i:b=="b2"?d.b2[i][3]:b=="b3"?d.b3[i][2]:b=="b4"?d.b4[i][0][d.b4[i][1]]:b=="b5"?d.b5[i][1]:d.b6[i][0];
const cauXep=(d,i,v)=>{const w=d.b6[i][0].split(" ");return (v||[]).map(z=>w[z]).join(" ")};
const xong=(d,b,i,v)=>b=="b6"?!!v&&v.length==d.b6[i][1].length:v!=null;
const dung=(d,b,i,v)=>v!=null&&(b=="b6"?cauXep(d,i,v):v)===dapAn(d,b,i);
const diemBai=(d,tl,b)=>d[b[0]].reduce((t,x,i)=>t+(dung(d,b[0],i,tl[b[0]+i])?b[3]:0),0);
const diemDe=(d,tl)=>BAI.reduce((t,b)=>t+diemBai(d,tl,b),0);
const nut=(chu,lop,lam)=>{const b=document.createElement("button");b.className=lop;b.innerHTML=chu;b.onclick=lam;return b};

function danhSach(){
  document.title="5 đề thi thử Tiếng Anh lớp 1 – Miss Trinh";
  M.innerHTML=`<h1>Đề thi thử học kì 1 – Tiếng Anh lớp 1</h1><p class="mut">Unit 1 đến 8, phần Đọc và Viết. Mỗi đề có 6 bài, 10 điểm. Em làm dở thì lần sau làm tiếp trên máy này.</p>`;
  DE1.forEach((d,n)=>{const k=doc(n),dang=!k.nop&&Object.keys(k.tl).length;
    M.append(nut(`<i>${n+1}</i><span><b>Đề ${n+1}</b><span class="mut">${dang?"Đang làm dở":k.cao!=null?"Đã làm xong":"Chưa làm"}</span></span>${k.cao!=null?`<em>⭐ ${so(k.cao)}/10</em>`:""}`,"the",()=>{location.hash="de-"+(n+1)}))})}

function moDe(n){
  const d=DE1[n],k=doc(n);let nay={b1:null,b5:null};                                // từ hoặc ô trống đang chọn ở bài 1 và bài 5
  document.title=`Đề thi thử ${n+1} – Tiếng Anh lớp 1`;
  const luu=()=>{try{localStorage.setItem(kho(n),JSON.stringify(k))}catch(e){}};
  const ghi=(khoa,v)=>{if(v==null)delete k.tl[khoa];else k.tl[khoa]=v;luu();ve()};
  const chua=b=>d[b[0]].filter((x,i)=>!xong(d,b[0],i,k.tl[b[0]+i])).length;
  const ra=()=>{location.hash=""},toi=b=>{k.buoc=b;nay={b1:null,b5:null};luu();ve();scrollTo(0,0)};
  const hop=(chu,lop,lam)=>{const b=nut(chu,lop,lam);b.disabled=!!k.nop;return b};
  const lop=(b,i,v)=>{const x=k.tl[b+i]===v;return k.nop?(v===dapAn(d,b,i)?" d":x?" s":""):x?" dang":""};
  const giai=(e,b,i,chu)=>{if(!k.nop)return;const ok=dung(d,b,i,k.tl[b+i]);
    e.insertAdjacentHTML("beforeend",`<div class="gt${ok?"":" sai"}"><b>${ok?"✓ Đúng rồi!":k.tl[b+i]==null?"Chưa làm.":"✗ Chưa đúng."}</b> ${ok?"":"Đáp án: "}${chu}</div>`)};
  function ve(){
    const y=scrollY,g=document.createElement("div"),dau=document.createElement("div"),vach=document.createElement("div");
    dau.className="dau";vach.className="vach";
    const t=nut("✕","thoat",ra);t.setAttribute("aria-label","Thoát, lần sau làm tiếp");
    BAI.forEach((b,i)=>{const e=nut(`<i>${i+1}</i>`,i==k.buoc?"nay":!chua(b)?"co":"",()=>toi(i));e.setAttribute("aria-label","Bài "+(i+1));vach.append(e)});
    dau.append(t,vach);g.append(dau);
    if(k.buoc>5)cuoi(g);else{
      const b=BAI[k.buoc];
      g.insertAdjacentHTML("beforeend",`<h2>Đề ${n+1} – Bài ${k.buoc+1}. ${b[1]}</h2><p class="mut">${b[2]} (${so(d[b[0]].length*b[3])} điểm${k.nop?`, em được ${so(diemBai(d,k.tl,b))}`:""})</p>`);
      VE[b[0]](g);
      const c=document.createElement("div");c.className="chan";
      c.append(k.buoc?nut("Bài trước","go phu",()=>toi(k.buoc-1)):nut("Thoát","go phu",ra),nut(k.buoc<5?"Bài tiếp theo":k.nop?"Xem điểm":"Xem lại và nộp","go",()=>toi(k.buoc+1)));g.append(c)}
    M.replaceChildren(g);scrollTo(0,y)}
  const cau=(g,h)=>{const e=document.createElement("div");e.className="cau";e.innerHTML=h||"";g.append(e);return e};
  const luoi=c=>{const e=document.createElement("div");e.className="luoi "+c;return e};
  const VE={
    b1(g){
      if(!k.nop&&nay.b1==null){const z=d.b1.findIndex((x,i)=>k.tl["b1"+i]==null);nay.b1=z<0?null:z}
      const a=luoi("c2"),h=luoi("c2");h.style.marginTop="14px";
      // Câu trả lời của từ thứ i là số thứ tự (trong b1) của tranh đã chọn.
      d.b1.forEach((w,i)=>a.append(hop(`<span class="so m${i}">${i+1}</span>${w}`,"o tu"+(k.nop?(dung(d,"b1",i,k.tl["b1"+i])?" d":" s"):nay.b1==i?" dang":""),()=>{nay.b1=i;ve()})));
      d.tt.forEach((p,z)=>{const i=d.b1.findIndex((x,q)=>k.tl["b1"+q]===p);
        const e=hop(anh(d.b1[p])+(i>=0?`<span class="so m${i}">${i+1}</span>`:""),"o",()=>{
          if(nay.b1==null){if(i>=0){nay.b1=i;ghi("b1"+i,null)}return}
          const w=nay.b1;if(i>=0)delete k.tl["b1"+i];nay.b1=null;ghi("b1"+w,p)});
        e.setAttribute("aria-label",`Hình ${z+1}${i>=0?`, đã nối với từ ${i+1}`:""}`);h.append(e)});
      g.append(a,h);
      if(k.nop)d.b1.forEach((w,i)=>giai(g,"b1",i,`${w} là ${NGHIA[w]}, hình thứ ${d.tt.indexOf(i)+1}.`))},
    b2(g){d.b2.forEach(([c,w,x,p],i)=>{const e=cau(g,`<p class="en">${i+1}. ${c}</p>`),h=luoi("c2");
      (p?[x,w]:[w,x]).forEach((t,z)=>h.append(hop(anh(t)+"AB"[z],"o"+lop("b2",i,z),()=>ghi("b2"+i,z))));e.append(h);giai(e,"b2",i,`${"AB"[p]}, ${w} là ${NGHIA[w]}.`)})},
    b3(g){d.b3.forEach(([c,t,x],i)=>{const e=cau(g,`<div class="hang">${anh(t)}<div><p class="en">${i+1}. ${c}</p></div></div>`),h=luoi("c2");
      [["✓",1],["✗",0]].forEach(([chu,v])=>{const b=hop(chu,"o"+lop("b3",i,v),()=>ghi("b3"+i,v));b.setAttribute("aria-label",v?"Đúng":"Sai");h.append(b)});e.querySelector(".hang>div").append(h);
      giai(e,"b3",i,`${x?"✓":"✗"}. Trong hình là ${t} (${NGHIA[t]}).`)})},
    b4(g){d.b4.forEach(([w,p,ds],i)=>{const v=k.tl["b4"+i],e=cau(g,`<div class="hang">${anh(w)}<div><p class="thieu">${w.slice(0,p)}<u>${v||"&nbsp;&nbsp;"}</u>${w.slice(p+1)}</p></div></div>`),h=luoi("c3");
      [...ds].forEach(c=>h.append(hop(c,"o"+lop("b4",i,c),()=>ghi("b4"+i,c))));e.querySelector(".hang>div").append(h);giai(e,"b4",i,`${w} (${NGHIA[w]}).`)})},
    b5(g){
      if(!k.nop&&nay.b5==null){const z=d.b5.findIndex((x,i)=>k.tl["b5"+i]==null);nay.b5=z<0?null:z}
      if(!k.nop){const h=luoi("c2");h.style.marginBottom="12px";d.kh.forEach(z=>{const w=d.b5[z][1],cu=d.b5.findIndex((x,i)=>k.tl["b5"+i]===w);
        h.append(hop(w,"o"+(cu>=0?" mo":""),()=>{if(nay.b5==null)return;const o=nay.b5;if(cu>=0)delete k.tl["b5"+cu];nay.b5=null;ghi("b5"+o,w)}))});g.append(h)}
      d.b5.forEach(([c,w],i)=>{const v=k.tl["b5"+i],[a,z]=c.split("_"),e=cau(g,`<div class="hang">${anh(w)}<div><p class="en">${i+1}. ${a}</p></div></div>`),p=e.querySelector("p");
        const o=hop(v||"&nbsp;","trong"+(k.nop?(v===w?" d":" s"):nay.b5==i?" dang":""),()=>{nay.b5=i;ghi("b5"+i,null)});o.setAttribute("aria-label","Ô trống"+(v?": "+v:""));p.append(o,z);
        giai(e,"b5",i,`${w} (${NGHIA[w]}).`)})},
    b6(g){d.b6.forEach(([c,tt],i)=>{const w=c.split(" "),v=k.tl["b6"+i]||[],e=cau(g),x=document.createElement("p"),o=document.createElement("div");
      x.className="xuyet";x.append(i+1+". ");
      tt.forEach((z,q)=>{if(q)x.append(" / ");x.append(hop(w[z],v.includes(z)?"mo":"",()=>{if(!v.includes(z))ghi("b6"+i,[...v,z])}))});
      o.className="dong"+(k.nop?(dung(d,"b6",i,k.tl["b6"+i])?" d":" s"):"");
      if(!v.length)o.innerHTML=`<small>${k.nop?"Chưa làm":"Câu của em"}</small>`;
      v.forEach(z=>{const b=hop(w[z],"",()=>{const m=v.filter(q=>q!=z);ghi("b6"+i,m.length?m:null)});b.setAttribute("aria-label",`Bỏ từ ${w[z]}`);o.append(b)});
      e.append(x,o);giai(e,"b6",i,c)});
      if(!k.nop)g.insertAdjacentHTML("beforeend",`<p class="mut">Xếp nhầm thì chạm vào từ ở dòng dưới để lấy ra.</p>`)}};
  function cuoi(g){
    const hang=(b,i,chu,x)=>g.append(nut(`<i>${i+1}</i><span><b>${b[1]}</b></span><em class="${x?"x":""}">${chu}</em>`,"the",()=>toi(i)));
    if(k.nop){const t=diemDe(d,k.tl),r=t>=9?3:t>=7?2:t>=5?1:0,doc_=BAI.slice(0,3).reduce((a,b)=>a+diemBai(d,k.tl,b),0);
      g.insertAdjacentHTML("beforeend",`<h2 class="giua">Đề ${n+1}: điểm của em</h2><div class="diem">${so(t)}</div><div class="sao" role="img" aria-label="${r} sao">${[0,1,2].map(z=>`<span class="${z<r?"r":""}">⭐</span>`).join("")}</div><p class="giua">${["Em xem lại bài rồi làm lại nhé!","Em cố thêm chút nữa nhé!","Em làm tốt lắm!","Xuất sắc!"][r]}<br>Đọc ${so(doc_)}/5, Viết ${so(t-doc_)}/5</p><p class="mut giua">Chạm vào từng bài để xem đáp án.</p>`);
      BAI.forEach((b,i)=>{const x=diemBai(d,k.tl,b),m=d[b[0]].length*b[3];hang(b,i,`${so(x)}/${so(m)}`,x<m)});
      g.append(nut("Làm lại đề này","go",()=>{k.tl={};k.nop=0;toi(0)}),nut("Chọn đề khác","go phu",ra))}
    else{const con=BAI.reduce((a,b)=>a+chua(b),0);
      g.insertAdjacentHTML("beforeend",`<h2>${con?`Em còn ${con} câu chưa làm`:"Em đã làm hết các câu"}</h2><p class="mut">${con?"Chạm vào bài còn thiếu để làm tiếp.":"Em có thể xem lại một lượt trước khi nộp."}</p>`);
      BAI.forEach((b,i)=>{const c=chua(b);hang(b,i,c?`Thiếu ${c}`:"✓ Xong",c)});
      g.append(nut(con?"Vẫn nộp bài":"Nộp bài","go",()=>{k.nop=1;k.cao=Math.max(k.cao||0,diemDe(d,k.tl));toi(6)}),nut("Quay lại bài làm","go phu",()=>toi(5)))}}
  ve()}
// Link riêng của từng đề: lop1.html#de-1 đến #de-5.
function mo(){const x=/^#de-([1-5])$/.exec(location.hash);x?moDe(x[1]-1):danhSach();scrollTo(0,0)}
addEventListener("hashchange",mo);mo();
