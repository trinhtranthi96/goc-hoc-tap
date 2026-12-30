// Máy chạy của lop3.html: ôn lỗi hay sai, ôn trọng tâm, đề thi thử. Nội dung nằm trong on3-bai.js.
const BAI=[["t1","Look, read and tick or cross","Câu đúng với tranh thì chọn ✓, sai thì chọn ✗.",.25],["t2","Read and choose","Chọn từ đúng để điền vào chỗ trống.",.25],["t3","Read and match","Đọc câu hỏi, chọn chữ cái của câu trả lời đúng.",.25],["t4","Read and complete","Chạm vào một từ để điền vào ô đang sáng.",.25],
["t5","Look and complete the words","Nhìn tranh, viết các chữ cái còn thiếu.",.25],["t6","Look and write","Chọn It's a, It's an hoặc They're, rồi viết tiếp từ.",.5],["t7","Correct the word","Từ gạch chân màu đỏ bị sai. Em viết lại từ đúng.",.25],["t8","Reorder the words","Chạm vào các từ theo thứ tự để xếp thành câu.",.5]];
const MO=["It's a","It's an","They're"];
const M=document.getElementById("m"),so=x=>String(Math.round(x*100)/100).replace(".",",");
const gon=s=>String(s||"").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.!?]+$/,"").replace(/\s+/g," ").trim();
const kho=n=>"gocHocTap.on3."+n;
const doc=(n,mac)=>{try{return Object.assign(mac,JSON.parse(localStorage.getItem(kho(n))||"{}"))}catch(e){return mac}};
const luu=(n,k)=>{try{localStorage.setItem(kho(n),JSON.stringify(k))}catch(e){}};
const nut=(chu,lop,lam)=>{const b=document.createElement("button");b.className=lop;b.innerHTML=chu;b.onclick=lam;return b};
const the=(lop,h)=>{const e=document.createElement("div");e.className=lop;e.innerHTML=h||"";return e};
const anh=t=>`<img src="de3/${t}.jpg" alt="">`;
// Đảo chỗ cố định theo hạt h, để mở lại vẫn đúng thứ tự cũ. Không bao giờ giữ nguyên thứ tự gốc.
const dao=(ds,h)=>{const a=ds.map((v,i)=>[v,((Math.sin((i+1)*12.9898+h*78.233)*43758.5453)%1+1)%1]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);return ds.length>1&&a.every((v,i)=>v===ds[i])?[...a.slice(1),a[0]]:a};
const veCau=(q,v)=>q.replace("_",`<u>${v||"&emsp;&emsp;"}</u>`).replace(/\[(.+?)\]/,'<u class="loi">$1</u>');
const oViet=(gia,nhan)=>{const e=document.createElement("input");e.value=gia||"";e.setAttribute("aria-label",nhan);e.autocomplete="off";e.spellcheck=false;e.setAttribute("autocapitalize","off");e.setAttribute("autocorrect","off");return e};
const khungCau=(t,h)=>the("cau",t?`<div class="hang">${anh(t)}<div>${h}</div></div>`:`<div>${h}</div>`);
// Khung xếp câu: v là danh sách vị trí mảnh đã chọn.
function xepCau(manh,hat,v,khoa,lop,doi){
  const o=the("dong"+lop),t=the("nhom");
  if(!v.length)o.innerHTML=`<small>${khoa?"Chưa làm":"Câu của em"}</small>`;
  v.forEach(z=>{const b=nut(manh[z],"",()=>doi(v.filter(q=>q!=z)));b.disabled=khoa;b.setAttribute("aria-label","Bỏ từ "+manh[z]);o.append(b)});
  if(!khoa)dao(manh.map((x,i)=>i),hat).filter(z=>!v.includes(z)).forEach(z=>t.append(nut(manh[z],"o",()=>doi([...v,z]))));
  return [o,t]}
const cauXep=(manh,v)=>v.map(z=>manh[z]).join(" ");

/* ---------- Trang đầu ---------- */
function trangDau(){
  document.title="Ôn thi cuối học kì 1 Tiếng Anh lớp 3 – Miss Trinh";
  M.innerHTML=`<h1>Ôn thi cuối học kì 1 – Tiếng Anh lớp 3</h1><p class="mut">Unit 1 đến 10, phần Đọc và Viết. Em làm lần lượt phần 1, 2, 3. Kết quả được lưu trên máy này, em nghỉ rồi làm tiếp được.</p>`;
  const phan=(s,t)=>M.append(the("phan",`<b>${s}</b><h2>${t}</h2>`));
  const muc=(b,i,loai,phu)=>{const k=doc(b.id,{cao:null});M.append(nut(`<i>${i+1}</i><span><b>${b.ten}</b><span class="mut">${phu}</span></span>${k.cao==null?"":`<em class="${k.cao<b.cau.length?"x":""}">${k.cao<b.cau.length?"":"⭐ "}${k.cao}/${b.cau.length}</em>`}`,"the",()=>{location.hash=loai+"-"+(i+1)}))};
  phan(1,"Lỗi các em hay sai");LOI.forEach((b,i)=>muc(b,i,"loi",b.dung));
  phan(2,"Ôn trọng tâm");TAM.forEach((b,i)=>muc(b,i,"on",b.un));
  phan(3,"Đề thi thử");
  DE.forEach((d,n)=>{const k=doc("de"+n,{tl:{},cao:null}),dang=!k.nop&&Object.keys(k.tl).length;
    M.append(nut(`<i>${n+1}</i><span><b>Đề thi thử ${n+1}</b><span class="mut">${dang?"Đang làm dở":k.cao!=null?"Đã làm xong":"8 bài, 10 điểm, khoảng 35 phút"}</span></span>${k.cao!=null?`<em>⭐ ${so(k.cao)}/10</em>`:""}`,"the",()=>{location.hash="de-"+(n+1)}))})}

/* ---------- Ôn lỗi và ôn trọng tâm: chấm ngay từng câu ---------- */
function moOn(loai,i){
  const DS=loai=="loi"?LOI:TAM,b=DS[i],tl=[];          // tl[z]: true, false hoặc chưa có
  document.title=b.ten+" – Tiếng Anh lớp 3";
  M.innerHTML="";
  const dau=the("dau"),t=nut("✕","thoat",()=>{location.hash=""});t.setAttribute("aria-label","Về trang ôn thi");
  dau.append(t,the("mut",loai=="loi"?`Lỗi hay sai ${i+1}/${DS.length}`:`Trọng tâm ${i+1}/${DS.length}, ${b.un}`));M.append(dau);
  M.append(the("",`<h1>${b.ten}</h1>`+(loai=="loi"
    ?`<div class="saidung"><div class="x">✗ ${b.sai}</div><div class="v">✓ ${b.dung}</div></div><div class="nho"><ul>${b.nho.map(x=>`<li>${x}</li>`).join("")}</ul></div>`
    :`<h2>Từ cần nhớ</h2><div class="tuvung">${b.tu.map(x=>`<div>${x[2]?anh(x[2]):""}<b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div><h2>Mẫu câu cần nhớ</h2>${b.mau.map(x=>`<div class="mau"><p class="en">${x[0]}</p>${x[1]?`<p class="en">→ ${x[1]}</p>`:""}<p class="mut">${x[2]}</p></div>`).join("")}`)
    +`<h2>Em thử làm nhé</h2>`));
  const tong=the("tong"),cuoi=the("");
  const cham=(e,z,ok,dapAn,gt)=>{tl[z]=ok;e.append(the("gt"+(ok?"":" sai"),`<b>${ok?"✓ Đúng rồi!":"✗ Chưa đúng."}</b> ${ok?"":`Đáp án: <b>${dapAn}</b>${/[.?]$/.test(dapAn)?"":"."} `}${gt}`));capNhat()};
  function capNhat(){
    const xong=b.cau.filter((x,z)=>tl[z]!=null).length,d=tl.filter(x=>x).length;
    tong.textContent=`Đã làm ${xong}/${b.cau.length} câu, đúng ${d}`;
    if(xong<b.cau.length)return;
    const k=doc(b.id,{cao:null});k.cao=Math.max(k.cao||0,d);luu(b.id,k);
    cuoi.innerHTML=`<h2 class="giua">${d==b.cau.length?"Em làm đúng hết! ⭐":`Em đúng ${d}/${b.cau.length} câu`}</h2>`;
    const kt=i+1<DS.length?[loai+"-"+(i+2),"Bài tiếp theo"]:loai=="loi"?["on-1","Sang phần ôn trọng tâm"]:["de-1","Làm đề thi thử"];
    const lai=nut("Làm lại bài này","go phu",()=>{moOn(loai,i);scrollTo(0,0)});
    cuoi.append(...(d<b.cau.length?[lai]:[]),nut(kt[1],"go",()=>{location.hash=kt[0]}),nut("Về trang ôn thi","go phu",()=>{location.hash=""}))}
  b.cau.forEach((c,z)=>{
    const so_=`${z+1}. `;
    if(c.x){
      const manh=c.x.split("/"),e=khungCau(null,`<p class="en">${so_}Xếp thành câu đúng</p>`),g=the("");let v=[];e.append(g);
      const ve=()=>{const du=v.length==manh.length,ok=du&&cauXep(manh,v)==manh.join(" ");
        g.replaceChildren(...xepCau(manh,z*3+i,v,tl[z]!=null,tl[z]==null?"":ok?" d":" s",m=>{v=m;ve()}));
        if(du&&tl[z]==null)g.append(nut("Kiểm tra","go",()=>{const ok=cauXep(manh,v)==manh.join(" ");tl[z]=ok;ve();cham(e,z,ok,manh.join(" "),c.gt)}))};
      ve();M.append(e);return}
    if(c.v){
      const e=khungCau(c.t,`<p class="en">${so_}${veCau(c.q)}</p><p class="mut">Sửa từ màu đỏ:</p>`),h=the("go2"),o=oViet("",`Câu ${z+1}, viết từ đúng`);
      const kt=nut("Kiểm tra","o",()=>{if(!gon(o.value)){o.focus();return}const ok=c.v.some(x=>gon(x)==gon(o.value));o.disabled=kt.disabled=true;o.className=ok?"d":"s";cham(e,z,ok,c.v[0],c.gt)});
      o.onkeydown=ev=>{if(ev.key=="Enter")kt.click()};h.append(o,kt);e.append(h);M.append(e);return}
    const e=khungCau(c.t,`<p class="en">${so_}${veCau(c.q)}</p>`),dai=c.c.some(x=>x.length>11||/\S{10}/.test(x)),h=the("luoi "+(dai?"c1":"c"+c.c.length)),p=e.querySelector("p");
    dao(c.c,z*7+i+1).forEach(x=>h.append(nut(x,"o",ev=>{const ok=x===c.c[0];
      [...h.children].forEach(n=>{n.disabled=true;if(n.textContent===c.c[0])n.classList.add("d")});if(!ok)ev.currentTarget.classList.add("s");
      if(c.q.includes("_"))p.innerHTML=so_+veCau(c.q,c.c[0]);cham(e,z,ok,c.c[0],c.gt)})));
    e.append(h);M.append(e)});
  M.append(cuoi,tong);capNhat()}

/* ---------- Đề thi thử: nộp bài mới chấm ---------- */
const trong=d=>d.t4.doan.join("\n").match(/\[[^\]]+\]/g).map(x=>x.slice(1,-1));
const soCau=(d,b)=>b=="t4"?trong(d).length:d[b].length;
const dungTu=(tu,v)=>[gon(tu),gon(tu.slice(1))].includes(gon(v));
// Phần điểm của một câu: 0, nửa (bài 6) hoặc 1.
function phanDiem(d,b,i,v){
  if(v==null)return 0;const x=d[b][i];
  if(b=="t1")return +(v===x[2]);if(b=="t2")return +(v===x[1][0]);if(b=="t3")return +(v===i);if(b=="t4")return +(v===trong(d)[i]);
  if(b=="t5")return +[...x[2]].every((c,z)=>c!="_"||gon(v[z])==x[1][z]);
  if(b=="t6")return (v.mo===x[1]?.5:0)+(dungTu(x[2],v.tu)?.5:0);
  if(b=="t7")return +x[1].some(t=>gon(t)==gon(v));
  return +(cauXep(x.split("/"),v)==x.split("/").join(" "))}
const lamXong=(d,b,i,v)=>v!=null&&(b=="t5"?[...d.t5[i][2]].every((c,z)=>c!="_"||v[z]):b=="t6"?!!(v.mo&&gon(v.tu)):b=="t7"?!!gon(v):b=="t8"?v.length==d.t8[i].split("/").length:true);
const diemBai=(d,tl,b)=>{let t=0;for(let i=0;i<soCau(d,b[0]);i++)t+=phanDiem(d,b[0],i,tl[b[0]+i])*b[3];return t};
// Các lỗi nên ôn lại, dựa vào câu làm sai.
function canOn(d,tl){const s=new Set();
  for(const b of ["t2","t7"])d[b].forEach((x,i)=>{if(!phanDiem(d,b,i,tl[b+i]))s.add(x[3])});
  d.t6.forEach((x,i)=>{const v=tl["t6"+i]||{};if(v.mo!==x[1])s.add(x[1]!="They're"&&v.mo&&v.mo!="They're"?"an":"itthey");
    else if(x[1]=="They're"&&[x[2],x[2].slice(1)].some(t=>gon(t).slice(0,-1)==gon(v.tu)))s.add("s")});
  if(d.t8.some((x,i)=>!phanDiem(d,"t8",i,tl["t8"+i]))||d.t5.some((x,i)=>!phanDiem(d,"t5",i,tl["t5"+i])))s.add("viet");
  return LOI.map((x,i)=>[x,i]).filter(x=>s.has(x[0].id))}

function moDe(n){
  const d=DE[n],k=doc("de"+n,{tl:{},buoc:0,nop:0,cao:null});let oNay=null;
  document.title=`Đề thi thử ${n+1} – Tiếng Anh lớp 3`;
  const giu=()=>luu("de"+n,k),dat=(khoa,v)=>{if(v==null)delete k.tl[khoa];else k.tl[khoa]=v;giu()},ghi=(khoa,v)=>{dat(khoa,v);ve()};
  const chua=b=>{let t=0;for(let i=0;i<soCau(d,b[0]);i++)if(!lamXong(d,b[0],i,k.tl[b[0]+i]))t++;return t};
  const ra=()=>{location.hash=""},toi=b=>{k.buoc=b;giu();oNay=null;ve();scrollTo(0,0)};
  const hop=(chu,lop,lam)=>{const b=nut(chu,lop,lam);b.disabled=!!k.nop;return b};
  const mauNut=(v,x,dung)=>k.nop?(x===dung?" d":x===v?" s":""):x===v?" dang":"";
  const giai=(e,b,i,dapAn,gt)=>{if(!k.nop)return;const v=k.tl[b+i],c=phanDiem(d,b,i,v);
    e.append(the("gt"+(c==1?"":" sai"),`<b>${c==1?"✓ Đúng rồi!":c?"Đúng một nửa.":v==null?"Chưa làm.":"✗ Chưa đúng."}</b> ${c==1?"":`Đáp án: <b>${dapAn}</b>${/[.?]$/.test(dapAn)?"":"."} `}${gt||""}`))};
  let vach;
  function veVach(){[...vach.children].forEach((e,i)=>{e.className=i==k.buoc?"nay":!chua(BAI[i])?"co":""})}
  function ve(){
    const y=scrollY,g=the(""),dau=the("dau");vach=the("vach");
    const t=nut("✕","thoat",ra);t.setAttribute("aria-label","Thoát, lần sau làm tiếp");
    BAI.forEach((b,i)=>{const e=nut(`<i>${i+1}</i>`,"",()=>toi(i));e.setAttribute("aria-label","Bài "+(i+1));vach.append(e)});veVach();
    dau.append(t,vach);g.append(dau);
    if(k.buoc>7)cuoi(g);else{const b=BAI[k.buoc];
      g.append(the("",`<h2>Đề ${n+1} – Bài ${k.buoc+1}. ${b[1]}</h2><p class="mut">${b[2]} (${so(soCau(d,b[0])*b[3])} điểm${k.nop?`, em được ${so(diemBai(d,k.tl,b))}`:""})</p>`));
      VE[b[0]](g);
      const c=the("chan");c.append(k.buoc?nut("Bài trước","go phu",()=>toi(k.buoc-1)):nut("Thoát","go phu",ra),nut(k.buoc<7?"Bài tiếp theo":k.nop?"Xem điểm":"Xem lại và nộp","go",()=>toi(k.buoc+1)));g.append(c)}
    M.replaceChildren(g);scrollTo(0,y)}
  const VE={
    t1(g){d.t1.forEach(([t,c,dg,gt],i)=>{const e=khungCau(t,`<p class="en">${i+1}. ${c}</p>`),h=the("luoi c2");
      [["✓",1],["✗",0]].forEach(([chu,x])=>{const b=hop(chu,"o"+mauNut(k.tl["t1"+i],x,dg),()=>ghi("t1"+i,x));b.setAttribute("aria-label",x?"Đúng":"Sai");h.append(b)});
      e.querySelector(".hang>div").append(h);giai(e,"t1",i,dg?"✓":"✗",gt);g.append(e)})},
    t2(g){d.t2.forEach(([c,ds,gt],i)=>{const v=k.tl["t2"+i],e=khungCau(null,`<p class="en">${i+1}. ${veCau(c,k.nop?ds[0]:v)}</p>`),h=the("luoi c3");
      dao(ds,i*5+n+2).forEach(x=>h.append(hop(x,"o"+mauNut(v,x,ds[0]),()=>ghi("t2"+i,x))));e.append(h);giai(e,"t2",i,ds[0],gt);g.append(e)})},
    t3(g){const tt=[[2,0,3,1],[1,3,0,2]][n%2];g.append(the("khung",tt.map((j,z)=>`<div>${"abcd"[z]}. ${d.t3[j][1]}</div>`).join("")));
      d.t3.forEach(([c,a],i)=>{const e=khungCau(null,`<p class="en">${i+1}. ${c}</p>`),h=the("luoi c4");
        tt.forEach((j,z)=>h.append(hop("abcd"[z],"o"+mauNut(k.tl["t3"+i],j,i),()=>ghi("t3"+i,j))));e.append(h);giai(e,"t3",i,"abcd"[tt.indexOf(i)]+". "+a);g.append(e)})},
    t4(g){const ds=trong(d);if(oNay==null)oNay=ds.findIndex((x,i)=>k.tl["t4"+i]==null);
      if(!k.nop){const h=the("nhom");dao(ds,n+3).forEach(t=>{const cu=ds.findIndex((x,i)=>k.tl["t4"+i]===t);
        h.append(hop(t,"o"+(cu>=0?" mo":""),()=>{if(oNay<0)return;const o=oNay;if(cu>=0)dat("t4"+cu,null);oNay=null;ghi("t4"+o,t)}))});g.append(h)}
      const e=the("doan");let i=0;
      d.t4.doan.forEach(dong=>{const p=the("");dong.split(/(\[[^\]]+\]|\(0\) \w+)/).forEach(m=>{
        if(m.startsWith("(0)")){p.insertAdjacentHTML("beforeend",`(0) <u>${m.slice(4)}</u>`);return}
        if(m[0]!="["){p.append(m);return}
        const z=i++,v=k.tl["t4"+z],x=hop(`(${z+1}) ${v||""}`,"trong"+(k.nop?(v===ds[z]?" d":" s"):z==oNay?" dang":""),()=>{oNay=z;ghi("t4"+z,null)});
        x.setAttribute("aria-label",`Ô trống ${z+1}${v?": "+v:""}`);p.append(x);if(k.nop&&v!==ds[z])p.insertAdjacentHTML("beforeend",` <b>${ds[z]}</b>`)});e.append(p)});
      g.append(e)},
    t5(g){d.t5.forEach(([t,tu,mau],i)=>{const e=khungCau(t,`<p>${i+1}.</p>`),o=the("chucai"),v=k.tl["t5"+i]||{};let nhom=document.createElement("span");o.append(nhom);
      [...mau].forEach((c,z)=>{if(c!="_"){nhom.append(c);return}
        const x=oViet(v[z],`Câu ${i+1}, chữ cái thứ ${z+1}`);x.disabled=!!k.nop;if(k.nop)x.className=gon(v[z])==tu[z]?"d":"s";
        x.oninput=()=>{const ch=x.value.trim().slice(-1).toLowerCase(),m={...(k.tl["t5"+i]||{})};x.value=ch;if(ch)m[z]=ch;else delete m[z];dat("t5"+i,Object.keys(m).length?m:null);veVach();
          if(ch){const ds=[...o.querySelectorAll("input")],s=ds[ds.indexOf(x)+1];if(s)s.focus()}};
        x.onkeydown=ev=>{if(ev.key=="Backspace"&&!x.value){const ds=[...o.querySelectorAll("input")],s=ds[ds.indexOf(x)-1];if(s)s.focus()}};nhom.append(x)});
      e.querySelector(".hang>div").append(o);giai(e,"t5",i,tu);g.append(e)})},
    t6(g){d.t6.forEach(([t,mo,tu],i)=>{const v=k.tl["t6"+i]||{},e=khungCau(t,`<p class="en">${i+1}. ${v.mo||"..."} ${tu[0]}...</p>`),h=the("luoi c3"),w=the("viettu",tu[0]);
      const sua=m=>{const c={...(k.tl["t6"+i]||{}),...m};dat("t6"+i,c.mo||gon(c.tu)?c:null)};
      MO.forEach(x=>h.append(hop(x,"o"+mauNut(v.mo,x,mo),()=>{sua({mo:x});ve()})));
      const o=oViet(v.tu,`Câu ${i+1}, viết tiếp từ bắt đầu bằng ${tu[0]}`);o.disabled=!!k.nop;if(k.nop)o.className=dungTu(tu,v.tu)?"d":"s";o.oninput=()=>{sua({tu:o.value});veVach()};
      w.append(o);e.append(h,w);giai(e,"t6",i,mo+" "+tu,mo=="They're"?"Có hai vật nên dùng They're và từ có s.":mo=="It's an"?`Một vật, ${tu} bắt đầu bằng ${tu[0]} nên dùng It's an.`:"Một vật nên dùng It's a.");g.append(e)})},
    t7(g){d.t7.forEach(([c,ds,gt],i)=>{const e=khungCau(null,`<p class="en">${i+1}. ${veCau(c)}</p>`),o=oViet(k.tl["t7"+i],`Câu ${i+1}, viết từ đúng`);
      o.disabled=!!k.nop;if(k.nop)o.className=phanDiem(d,"t7",i,k.tl["t7"+i])?"d":"s";o.oninput=()=>{dat("t7"+i,gon(o.value)?o.value:null);veVach()};e.append(o);giai(e,"t7",i,ds[0],gt);g.append(e)})},
    t8(g){d.t8.forEach((c,i)=>{const manh=c.split("/"),v=k.tl["t8"+i]||[],e=khungCau(null,`<p class="en">${i+1}.</p>`);
      e.append(...xepCau(manh,n*3+i+1,v,!!k.nop,k.nop?(phanDiem(d,"t8",i,k.tl["t8"+i])?" d":" s"):"",m=>ghi("t8"+i,m.length?m:null)));giai(e,"t8",i,manh.join(" "));g.append(e)});
      if(!k.nop)g.append(the("mut","Xếp nhầm thì chạm vào từ ở dòng trên để lấy ra."))}};
  function cuoi(g){
    const hang=(b,i,chu,x)=>g.append(nut(`<i>${i+1}</i><span><b>${b[1]}</b></span><em class="${x?"x":""}">${chu}</em>`,"the",()=>toi(i)));
    const tinh=ds=>ds.reduce((a,b)=>a+diemBai(d,k.tl,b),0);
    if(k.nop){const t=tinh(BAI),r=t>=9?3:t>=7?2:t>=5?1:0,on=canOn(d,k.tl);
      g.append(the("",`<h2 class="giua">Đề ${n+1}: điểm của em</h2><div class="diem">${so(t)}</div><div class="sao" role="img" aria-label="${r} sao">${[0,1,2].map(z=>`<span class="${z<r?"r":""}">⭐</span>`).join("")}</div><p class="giua">${["Em xem lại bài rồi làm lại nhé!","Em cố thêm chút nữa nhé!","Em làm tốt lắm!","Xuất sắc!"][r]}<br>Đọc ${so(tinh(BAI.slice(0,4)))}/5, Viết ${so(tinh(BAI.slice(4)))}/5</p>`));
      if(on.length){g.append(the("",`<h2>Em nên ôn lại</h2>`));on.forEach(([x,i])=>g.append(nut(`<i>${i+1}</i><span><b>${x.ten}</b><span class="mut">${x.dung}</span></span>`,"the",()=>{location.hash="loi-"+(i+1)})))}
      g.append(the("",`<h2>Đáp án từng bài</h2><p class="mut">Chạm vào từng bài để xem đáp án và giải thích.</p>`));
      BAI.forEach((b,i)=>{const x=diemBai(d,k.tl,b),m=soCau(d,b[0])*b[3];hang(b,i,`${so(x)}/${so(m)}`,x<m)});
      g.append(nut("Làm lại đề này","go",()=>{k.tl={};k.nop=0;toi(0)}),nut("Về trang ôn thi","go phu",ra))}
    else{const con=BAI.reduce((a,b)=>a+chua(b),0);
      g.append(the("",`<h2>${con?`Em còn ${con} câu chưa làm`:"Em đã làm hết các câu"}</h2><p class="mut">${con?"Chạm vào bài còn thiếu để làm tiếp.":"Em có thể xem lại một lượt trước khi nộp."}</p>`));
      BAI.forEach((b,i)=>{const c=chua(b);hang(b,i,c?`Thiếu ${c}`:"✓ Xong",c)});
      g.append(nut(con?"Vẫn nộp bài":"Nộp bài","go",()=>{k.nop=1;k.cao=Math.max(k.cao||0,tinh(BAI));toi(8)}),nut("Quay lại bài làm","go phu",()=>toi(7)))}}
  ve()}

// Link riêng từng phần: lop3.html#loi-1 đến #loi-8, #on-1 đến #on-5, #de-1, #de-2.
function mo(){const x=/^#(loi|on|de)-(\d)$/.exec(location.hash),i=x&&x[2]-1,ds=x&&{loi:LOI,on:TAM,de:DE}[x[1]];
  !x||!ds[i]?trangDau():x[1]=="de"?moDe(i):moOn(x[1],i);scrollTo(0,0)}
addEventListener("hashchange",mo);mo();
