// Bộ đề luyện Đọc – Viết cuối học kỳ 1, Tiếng Anh 3 Global Success (Unit 1 đến Unit 10). Thêm đề mới vào mảng DE3.
// Tranh nằm trong thư mục de3/. Trong t2, t3, t4, đáp án đúng ghi theo dạng dưới đây; trang tự đổi chỗ các lựa chọn.
// t1: [tranh, câu, đúng hay sai, giải thích]            t2: [câu có _, [đáp án đúng, sai, sai], giải thích]
// t3: [câu hỏi, câu trả lời]                            t4: {vd: từ mẫu, doan: các dòng, [từ] là chỗ trống}
// t5: [tranh, từ, từ có _ ở chữ thiếu]                  t6: [tranh, "It's a" | "It's an" | "They're", từ]
// t7: [câu có [từ sai], từ đúng, giải thích]            t8: các mảnh của câu, cách nhau bằng /
const DE3=[
{t1:[["notebook","This is a notebook.",1,"Tranh có một quyển vở: a notebook."],["hand","It's a nose.",0,"Đây là bàn tay: It's a hand."],["rulers","They're rulers.",1,"Có hai cái thước nên dùng They're và rulers có s."],["gym","That's our computer room.",0,"Đây là phòng thể chất: That's our gym."]],
 t2:[["It _ a ruler.",["is","are","am"],"It đi với is."],["They _ school bags.",["are","is","am"],"They đi với are."],["_ are notebooks.",["They","It","This"],"Có are và notebooks (nhiều quyển vở) nên dùng They."],["What colour _ your eraser?",["is","are","am"],"your eraser là một cục tẩy nên dùng is."],["What colour _ your pens?",["are","is","am"],"your pens có s, là nhiều cái bút, nên dùng are."],["_ is my pencil case.",["It","They","You"],"Có is và một hộp bút nên dùng It."]],
 t3:[["What's your name?","My name's Lucy."],["How old are you?","I'm eight years old."],["What colour are they?","They're blue."],["Do you have a pen?","Yes, I do."]],
 t4:{vd:"name",doan:["Hi. My (0) name is Lucy. I'm eight [years] old. My [hobby] is singing.","Look! This is my pencil case. [It] is red. I have [three] pens. They [are] black.","At break time, I play [chess]."]},
 t5:[["eye","eye","e_e"],["pencil","pencil","p_nc_l"],["sing","sing","s_ng"],["school","school","sch__l"]],
 t6:[["ruler","It's a","ruler"],["pencils","They're","pencils"],["ear","It's an","ear"],["books","They're","books"]],
 t7:[["They [is] my friends.","are","They đi với are."],["It [are] a school bag.","is","It đi với is."]],
 t8:["That/is/our/library.","What/colour/are/your pencils?","May/I/come in,/Mr Long?"]},
{t1:[["pen","This is a pencil.",0,"Đây là cái bút mực: This is a pen."],["eye","It's an eye.",1,"Tranh có một con mắt. Trước eye dùng an."],["dance","I like swimming.",0,"Bạn trong tranh đang nhảy múa: I like dancing."],["books","They're books.",1,"Có hai quyển sách nên dùng They're và books có s."]],
 t2:[["They _ my friends.",["are","is","am"],"They đi với are."],["This _ our classroom.",["is","are","am"],"This chỉ một thứ nên đi với is."],["_ is a pencil.",["It","They","You"],"Có is và một cái bút chì nên dùng It."],["Is _ a notebook? – Yes, it is.",["it","they","you"],"Câu trả lời là it is nên câu hỏi là Is it."],["What colour are _ ? – They're green.",["they","it","I"],"Câu trả lời là They're nên câu hỏi là are they."],["My rulers _ yellow.",["are","is","am"],"rulers có s, là nhiều cái thước, nên dùng are."]],
 t3:[["How are you?","Fine, thank you."],["Is that our art room?","No, it isn't. It's our music room."],["What's your hobby?","It's painting."],["What colour is your school bag?","It's brown."]],
 t4:{vd:"this",doan:["Nam: Hello, Lucy. What's (0) this?","Lucy: [It's] a pencil case.","Nam: What [colour] is it?","Lucy: It's blue.","Nam: [Do] you have pencils?","Lucy: [Yes], I do. I [have] four pencils.","Nam: What colour are [they]?","Lucy: They're red."]},
 t5:[["ear","ear","e_r"],["cook","cook","c__k"],["notebook","notebook","n_teb__k"],["badminton","badminton","b_dm_nt_n"]],
 t6:[["notebook","It's a","notebook"],["eye","It's an","eye"],["pens","They're","pens"],["schoolbags","They're","school bags"]],
 t7:[["What colour [is] they?","are","they đi với are."],["It [are] my pencil.","is","It đi với is."]],
 t8:["Do/you/have/a ruler?","Let's/go/to/the gym.","My/school bag/is/black."]},
{t1:[["walk","I like running.",0,"Bạn trong tranh đang đi bộ: I like walking."],["basketball","I play basketball at break time.",1,"Bạn trong tranh đang chơi bóng rổ."],["computerroom","That's our computer room.",1,"Tranh vẽ phòng tin học."],["erasers","It's an eraser.",0,"Có hai cục tẩy nên phải là They're erasers."]],
 t2:[["_ are my books.",["They","It","This"],"Có are và books (nhiều quyển sách) nên dùng They."],["It _ an eraser.",["is","are","am"],"It đi với is."],["What colour _ the school bags?",["are","is","am"],"the school bags có s, là nhiều cái cặp, nên dùng are."],["Are _ pencils? – Yes, they are.",["they","it","I"],"Câu trả lời là they are nên câu hỏi là Are they."],["That _ my teacher.",["is","are","am"],"That chỉ một người nên đi với is."],["What colour is _ ? – It's white.",["it","they","you"],"Câu trả lời là It's nên câu hỏi là is it."]],
 t3:[["Is this your pen?","Yes, it is."],["What colour are your erasers?","They're white."],["May I open the book?","Yes, you can."],["Do you have a notebook?","No, I don't."]],
 t4:{vd:"nine",doan:["Hello. I'm Bill. I'm (0) nine years old. That is my [friend], Minh. This is our [school].","I have two notebooks. [They] are green. I [have] a ruler. It [is] orange.","At break time, I [play] table tennis."]},
 t5:[["pen","pen","p_n"],["dance","dance","d_nc_"],["basketball","basketball","b_sk_tb_ll"],["playground","playground","pl_ygr__nd"]],
 t6:[["eraser","It's an","eraser"],["pencil","It's a","pencil"],["hands","They're","hands"],["notebooks","They're","notebooks"]],
 t7:[["[It] are notebooks.","They","Có are và notebooks (nhiều quyển vở) nên dùng They."],["This [are] a ruler.","is","This chỉ một cái thước nên đi với is."]],
 t8:["What/do/you/do/at break time?","They/are/my/pencils.","Is/that/our/computer room?"]},
{t1:[["school","This is our school.",1,"Tranh vẽ trường học."],["chess","I play football at break time.",0,"Bạn trong tranh đang chơi cờ: I play chess at break time."],["schoolbags","They're school bags.",1,"Có hai cái cặp nên dùng They're và school bags có s."],["ear","It's an eye.",0,"Đây là cái tai: It's an ear."]],
 t2:[["My notebook _ blue.",["is","are","am"],"My notebook là một quyển vở nên dùng is."],["My notebooks _ blue.",["are","is","am"],"My notebooks có s, là nhiều quyển vở, nên dùng are."],["_ is our library.",["That","They","You"],"Có is nên dùng That. They và You đi với are."],["They _ my teachers.",["are","is","am"],"They đi với are."],["_ are rulers. They're orange.",["They","It","That"],"Có are và rulers (nhiều cái thước) nên dùng They."],["Is _ your ruler? – No, it isn't.",["it","they","I"],"Câu trả lời là it isn't nên câu hỏi là Is it."]],
 t3:[["What's that?","It's a ruler."],["How old are you?","I'm nine years old."],["Let's go to the music room.","OK, let's go."],["What colour are your pencil cases?","They're orange."]],
 t4:{vd:"hobby",doan:["Mai: What's your (0) hobby?","Ben: It's [swimming].","Mai: What do you do at break [time]?","Ben: I [play] basketball.","Mai: Look! Is [that] your school bag?","Ben: No, it [isn't]. My school bag [is] black."]},
 t5:[["run","run","r_n"],["draw","draw","dr_w"],["teacher","teacher","t__ch_r"],["volleyball","volleyball","v_ll_yb_ll"]],
 t6:[["schoolbag","It's a","school bag"],["ears","They're","ears"],["artroom","It's an","art room"],["rulers","They're","rulers"]],
 t7:[["What colour are [it]?","they","Có are nên dùng they. Còn it đi với is."],["My pens [is] red.","are","My pens có s, là nhiều cái bút, nên dùng are."]],
 t8:["This/is/my/friend,/Lucy.","I/have/a/pencil case.","What/colour/is/your notebook?"]},
{t1:[["cook","I like cooking.",1,"Bạn trong tranh đang nấu ăn."],["pencils","It's a pencil.",0,"Có hai cái bút chì nên phải là They're pencils."],["artroom","This is our art room.",1,"Tranh vẽ phòng mĩ thuật."],["badminton","I play volleyball at break time.",0,"Bạn trong tranh đang chơi cầu lông: I play badminton at break time."]],
 t2:[["This _ my school bag.",["is","are","am"],"This chỉ một cái cặp nên đi với is."],["Look! They _ our teachers.",["are","is","am"],"They đi với are."],["_ is a nose.",["It","They","You"],"Có is và một cái mũi nên dùng It."],["What colour _ your book?",["is","are","am"],"your book là một quyển sách nên dùng is."],["Are they yellow? – Yes, _ are.",["they","it","I"],"Câu hỏi là Are they nên trả lời Yes, they are."],["_ are my pens.",["They","It","That"],"Có are và pens (nhiều cái bút) nên dùng They."]],
 t3:[["Is that Mr Long?","Yes, it is."],["What's your hobby?","It's dancing."],["What colour is it?","It's orange."],["What do you do at break time?","I play chess."]],
 t4:{vd:"Mary",doan:["Hi. I'm (0) Mary. I'm ten years old. [This] is my friend, Linh. I like [drawing].","I have a school bag. It [is] green. I have five [pencils]. They [are] yellow.","[At] break time, I play badminton."]},
 t5:[["walk","walk","w_lk"],["paint","paint","p__nt"],["schoolbag","school bag","sch__l b_g"],["computerroom","computer room","c_mp_t_r r__m"]],
 t6:[["pencilcase","It's a","pencil case"],["eyes","They're","eyes"],["ear","It's an","ear"],["erasers","They're","erasers"]],
 t7:[["[They] is an eraser.","It","Có is và một cục tẩy nên dùng It."],["What colour [are] your ruler?","is","your ruler là một cái thước nên dùng is."]],
 t8:["Open/your/book,/please!","I/play/volleyball/at break time.","What/colour/are/the school bags?"]}];
// Tám bài của mỗi đề: mã, tên, việc cần làm, điểm của một câu. Tổng 10 điểm: Đọc 5, Viết 5.
const BAI3=[["t1","Look, read and tick or cross","Nhìn tranh, đọc câu. Đúng thì chọn ✓, sai thì chọn ✗.",.25],["t2","Read and choose","Chọn từ đúng để điền vào chỗ trống.",.25],["t3","Read and match","Đọc câu hỏi, chọn chữ cái của câu trả lời đúng.",.25],["t4","Read and complete","Chạm vào một từ để điền vào ô đang sáng.",.25],
["t5","Look and complete the words","Nhìn tranh, viết các chữ cái còn thiếu.",.25],["t6","Look and write","Chọn It's a, It's an hoặc They're, rồi viết tiếp từ. Chữ đầu tiên đã có sẵn.",.5],["t7","Correct the word","Từ gạch chân bị sai. Em viết lại từ đúng.",.25],["t8","Reorder the words","Chạm vào các từ theo thứ tự để xếp thành câu.",.5]];
const MO3=["It's a","It's an","They're"],XOAY3=[[2,0,3,1],[1,3,0,2],[3,2,0,1],[1,0,3,2],[2,3,1,0]];
const trong3=d=>d.t4.doan.join("\n").match(/\[[^\]]+\]/g).map(x=>x.slice(1,-1));
const gon3=s=>String(s||"").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.!?]+$/,"").replace(/\s+/g," ").trim();
const so3=x=>String(Math.round(x*100)/100).replace(".",",");
// Đảo chỗ cố định theo đề và câu, để mở lại vẫn thấy đúng thứ tự cũ.
const dao3=(ds,h)=>{const a=ds.map((v,i)=>[v,(Math.sin((i+1)*12.9898+h*78.233)*43758.5453%1+1)%1]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);return ds.length>1&&a.every((v,i)=>v==ds[i])?[...a.slice(1),a[0]]:a};
// Trả về điểm của một câu: 0, một nửa (bài 6) hoặc đủ.
function cham3(d,ma,i,v){
  if(v==null)return 0;
  if(ma=="t1")return v===d.t1[i][2]?1:0;
  if(ma=="t2")return v===d.t2[i][1][0]?1:0;
  if(ma=="t3")return v===i?1:0;
  if(ma=="t4")return v===trong3(d)[i]?1:0;
  if(ma=="t5"){const [,tu,mau]=d.t5[i];return [...mau].every((c,z)=>c!="_"||gon3(v[z])==tu[z])?1:0}
  if(ma=="t6"){const [,mo,tu]=d.t6[i];return (v.mo===mo?.5:0)+([gon3(tu),gon3(tu.slice(1))].includes(gon3(v.tu))?.5:0)}
  if(ma=="t7")return gon3(v)==gon3(d.t7[i][1])?1:0;
  return v.join("/")==d.t8[i]?1:0}
const xong3=(d,ma,i,v)=>v!=null&&(ma=="t5"?[...d.t5[i][2]].every((c,z)=>c!="_"||v[z]):ma=="t6"?!!(v.mo&&gon3(v.tu)):ma=="t7"?!!gon3(v):ma=="t8"?v.length==d.t8[i].split("/").length:true);
const soCau3=(d,ma)=>ma=="t4"?trong3(d).length:d[ma].length;
const diem3=(d,tl,b)=>{let t=0;for(let i=0;i<soCau3(d,b[0]);i++)t+=cham3(d,b[0],i,tl[b[0]+i])*b[3];return t};
const kho3=n=>"gocHocTap.de3."+(S.ma||"")+"."+n;
const doc3=n=>{const k={tl:{},buoc:0,nop:0,cao:null};try{Object.assign(k,JSON.parse(localStorage.getItem(kho3(n))||"{}"))}catch(e){}return k};
// Đổi điểm thành xu: 1 điểm được 1 xu (làm tròn). Làm lại chỉ cộng thêm phần hơn lần cao nhất. B.de3 ghi số xu đã nhận của từng đề.
function xuDe3(n,cao){
  B.de3=B.de3||{};const them=Math.round(cao)-(B.de3[n]||0);if(them<=0)return 0;
  const h=new Date();B.de3[n]=Math.round(cao);B.xu.unshift([String(h.getDate()).padStart(2,"0")+"/"+String(h.getMonth()+1).padStart(2,"0"),`Đề luyện ${n+1} - Tiếng Anh 3`,them]);
  luu();capNhatXu();return them}
// ----- Link thật: điểm được gửi về bảng Google của cô, bảng tính xu và giữ điểm cao nhất -----
// cau-hinh.js chưa có MAY_CHU_DE thì link thật chưa hiện bộ đề, vì điểm chưa gửi đi đâu được.
const MAY_CHU_DE=window.MAY_CHU_DE||"";
const coDe3=()=>!THAT||!!MAY_CHU_DE&&(S.ma=="MS001"||/(^|\D)3(\D|$)/.test(S.lop||""));
let cao3={},ma3=null,gui3=null;                                                          // cao3: điểm cao nhất trên bảng, khóa là số đề (1-5)
const khoCho3=ma=>"gocHocTap.de3.cho."+ma;
const docCho3=ma=>{try{return JSON.parse(localStorage.getItem(khoCho3(ma))||"[]")}catch(e){return []}};
const ghiCho3=(ma,ds)=>{try{localStorage.setItem(khoCho3(ma),JSON.stringify(ds))}catch(e){}};
function nhan3(k){cao3=k.cao||{};S.tong=k.tong;capNhatXu()}
// Bài đã nộp nằm trong hàng chờ tới khi bảng nhận được. Trả về số xu được cộng của từng lượt làm, khóa là mã lượt.
function guiDe3(){return gui3||(gui3=(async()=>{await null;const them={};
  try{for(const tk=TK,ma=S.ma;tk&&TK==tk;){const ds=docCho3(ma);if(!ds.length)break;
    const k=await goiMay(MAY_CHU_DE,"nopDe",...tk,ds[0]);ghiCho3(ma,docCho3(ma).filter(x=>x.id!=ds[0].id));them[ds[0].id]=k.them;
    if(TK==tk){nhan3(k);const h=new Date();if(k.them){S.xuThang+=k.them;S.xu=[[String(h.getDate()).padStart(2,"0")+"/"+String(h.getMonth()+1).padStart(2,"0"),`Đề luyện ${ds[0].de} - Tiếng Anh 3`,k.them],...S.xu];capNhatXu()}}}
    return them}finally{gui3=null}})())}
// Lần đầu mở danh sách đề sau khi đăng nhập: gửi bài còn chờ rồi lấy điểm cao nhất từ bảng về (em có thể đã làm trên máy khác).
async function taiDe3(){
  const tk=TK;if(!THAT||!tk||ma3==tk)return;ma3=tk;cao3={};
  try{await guiDe3();const k=await goiMay(MAY_CHU_DE,"xemDe",...tk);if(TK!=tk)return;nhan3(k);
    const e=document.getElementById("de3");if(e)e.outerHTML=theDe3()}catch(e){if(ma3==tk)ma3=null}}
const theDe3=()=>{if(!coDe3())return "";if(THAT)taiDe3();return `<div id="de3">`+card("📝 Bộ đề luyện Đọc – Viết cuối học kỳ 1",`<p class="mut" style="margin:0">Tiếng Anh 3. Mỗi đề có 8 bài, 10 điểm, khoảng 35 phút. Được bao nhiêu điểm thì heo nhận bấy nhiêu xu. Em làm dở thì lần sau làm tiếp.</p>`+DE3.map((d,n)=>{const k=doc3(n),tren=THAT?cao3[n+1]:null;if(tren!=null)k.cao=Math.max(k.cao??0,tren);const dang=!k.nop&&Object.keys(k.tl).length;
  return `<button class="unit" onclick="moDe3(${n})"><i>${n+1}</i><div><b>Đề ${n+1}</b><span class="mut">${dang?`Đang làm dở, tới bài ${Math.min(k.buoc+1,8)}`:k.cao!=null?"Đã làm xong":"Chưa làm"}</span></div>${k.cao!=null?`<span class="tag">⭐ ${so3(k.cao)}/10</span>`:""}</button>`}).join(""))+"</div>"};
function moDe3(n){
  const d=DE3[n],k=doc3(n);let oNay=null,xuMoi=null,dangGui3=0;                                  // oNay: ô trống đang chọn ở bài 4
  const luu3=()=>{try{localStorage.setItem(kho3(n),JSON.stringify(k))}catch(e){}};
  const chua=b=>{let t=0;for(let i=0;i<soCau3(d,b[0]);i++)if(!xong3(d,b[0],i,k.tl[b[0]+i]))t++;return t};
  const ghi=(khoa,v)=>{if(v==null)delete k.tl[khoa];else k.tl[khoa]=v;luu3()};
  // Link thật: gửi điểm cho cô, xong thì hiện số xu. Mất mạng thì bài ở lại hàng chờ và có nút gửi lại.
  async function gui(){const tk=TK;dangGui3=1;if(k.buoc==8)ve();let t=null;
    try{if(gui3)await gui3.catch(()=>{});t=(await guiDe3())[k.id]??0}catch(e){}
    if(TK!=tk)return;dangGui3=0;xuMoi=t;if(k.buoc==8&&document.getElementById("gui3"))ve()}
  const cho3=()=>THAT&&docCho3(S.ma).some(x=>x.id==k.id);
  const theXu=()=>dangGui3?`<p id="gui3" class="mut" role="status">Đang gửi điểm cho cô...</p>`:cho3()?`<p id="gui3" role="status"><b>Chưa gửi được điểm cho cô.</b> Bài được giữ trên máy này. Em kiểm tra mạng rồi bấm gửi lại nhé.</p>`:xuMoi==null?"":`<div id="gui3" style="text-align:center"><span class="num">+${xuMoi}</span> xu<p class="mut" style="margin:0 0 10px">${THAT?"Cô đã nhận được điểm. ":""}${xuMoi?`Heo của em có ${tong} xu.`:"Em chưa vượt điểm cao nhất nên chưa có thêm xu."}</p></div>`;
  const ra=()=>{go("Bài tập");scrollTo(0,0)};
  const toi=b=>{k.buoc=b;luu3();oNay=null;ve();scrollTo(0,0)};
  // Sau khi nộp: hiện đáp án và lý do dưới mỗi câu.
  const loiGiai=(ma,i,dapAn,gt)=>{if(!k.nop)return "";const c=cham3(d,ma,i,k.tl[ma+i]);
    return `<div class="gt3 ${c==1?"":"sai3"}"><b>${c==1?"✓ Đúng":c?"Đúng một nửa":k.tl[ma+i]==null?"Chưa làm":"✗ Chưa đúng"}.</b> ${c==1?"":`Đáp án: <b>${dapAn}</b>. `}${gt||""}</div>`};
  function hop(chu,lop,lam){const b=nut(chu,lop,lam);b.disabled=!!k.nop;return b}
  // Một hàng nút chọn một đáp án. ds: [chữ hiện ra, giá trị].
  function hangChon(khoa,ds,lay,dat,dung){const o=document.createElement("div");o.className="chon";o.style.setProperty("--cot",ds.length);
    ds.forEach(([chu,v])=>{const x=lay()===v,b=hop(chu,x?(k.nop?(v===dung?"d":"s"):"dang"):k.nop&&v===dung?"d":"",()=>{dat(v);ve()});b.setAttribute("aria-pressed",x);o.append(b)});return o}
  function oViet(gia,nhan,lam,dung){const e=document.createElement("input");e.value=gia||"";e.disabled=!!k.nop;e.setAttribute("aria-label",nhan);e.autocomplete="off";e.spellcheck=false;e.setAttribute("autocapitalize","off");e.setAttribute("autocorrect","off");
    if(k.nop)e.className=dung?"d":"s";e.oninput=()=>{lam(e);veVach()};return e}
  let vach;
  function veVach(){[...vach.children].forEach((e,i)=>{const xg=!chua(BAI3[i]);e.className=(i==k.buoc?"nay ":"")+(k.nop?(diem3(d,k.tl,BAI3[i])>=soCau3(d,BAI3[i][0])*BAI3[i][3]?"dd":""):xg?"co":"")})}
  function ve(){
    giaoDien(1,1);const y=scrollY,k0=document.createElement("div");k0.className="card de3";
    const dau=document.createElement("div");dau.className="dau";
    const thoat=nut("✕","thoat",ra);thoat.setAttribute("aria-label","Thoát, lần sau làm tiếp");
    vach=document.createElement("div");vach.className="vach";
    BAI3.forEach((b,i)=>{const e=nut(`<i>${i+1}</i>`,"",()=>toi(i));e.setAttribute("aria-label","Bài "+(i+1));if(i==k.buoc)e.setAttribute("aria-current","step");vach.append(e)});
    dau.append(thoat,vach);k0.append(dau);veVach();
    if(k.buoc>=8)trangCuoi(k0);else baiLam(k0,BAI3[k.buoc]);
    M().replaceChildren(k0);scrollTo(0,y)}
  function baiLam(g,b){
    const ma=b[0],lay=i=>k.tl[ma+i];
    g.insertAdjacentHTML("beforeend",`<h2>Đề ${n+1} · ${k.buoc<4?"Reading":"Writing"}</h2><h2>${k.buoc+1}. ${b[1]}</h2><p class="viec">${b[2]} (${so3(soCau3(d,ma)*b[3])} điểm${k.nop?`, em được ${so3(diem3(d,k.tl,b))}`:""})</p>`);
    const cau=(i,h)=>{const e=document.createElement("div");e.className="cau3";e.innerHTML=h||"";g.append(e);return e};
    const tranh=(t,h)=>`<div class="hang"><img src="de3/${t}.jpg" alt=""><div>${h}</div></div>`;
    if(ma=="t1")d.t1.forEach(([t,c,dung,gt],i)=>{const e=cau(i,tranh(t,`<p>${i+1}. ${c}</p>`));
      const o=hangChon(0,[["✓",1],["✗",0]],()=>lay(i),v=>ghi(ma+i,v),dung);[...o.children].forEach((x,z)=>x.setAttribute("aria-label",z?"Sai":"Đúng"));e.querySelector(".hang>div").append(o);e.insertAdjacentHTML("beforeend",loiGiai(ma,i,dung?"✓":"✗",gt))});
    if(ma=="t2")d.t2.forEach(([c,ds,gt],i)=>{const v=lay(i),e=cau(i,`<p>${i+1}. ${c.replace("_",`<u>${v&&!k.nop?v:"&emsp;&emsp;&emsp;"}</u>`)}</p>`),x=(i*2+n)%3;
      e.append(hangChon(0,[...ds.slice(x),...ds.slice(0,x)].map(t=>[t,t]),()=>lay(i),t=>ghi(ma+i,t),ds[0]));e.insertAdjacentHTML("beforeend",loiGiai(ma,i,ds[0],gt))});
    if(ma=="t3"){const tt=XOAY3[n%XOAY3.length],cai=j=>"abcd"[tt.indexOf(j)];
      g.insertAdjacentHTML("beforeend",`<div class="khung">${tt.map((j,z)=>`<div>${"abcd"[z]}. ${d.t3[j][1]}</div>`).join("")}</div>`);
      d.t3.forEach(([c],i)=>{const e=cau(i,`<p>${i+1}. ${c}</p>`);e.append(hangChon(0,tt.map((j,z)=>["abcd"[z],j]),()=>lay(i),v=>ghi(ma+i,v),i));e.insertAdjacentHTML("beforeend",loiGiai(ma,i,cai(i)+". "+d.t3[i][1]))})}
    if(ma=="t4"){
      const ds=trong3(d);if(oNay==null)oNay=ds.findIndex((x,i)=>lay(i)==null);
      if(!k.nop){const o=document.createElement("div");o.className="tu";o.style.marginBottom="12px";
        dao3(ds,n+3).forEach(t=>{const cu=ds.findIndex((x,i)=>lay(i)===t);
          o.append(hop(t,cu>=0?"dung3":"",()=>{if(oNay<0)return;if(cu>=0)ghi(ma+cu,null);ghi(ma+oNay,t);oNay=null;ve()}))});g.append(o)}
      const e=document.createElement("div");e.className="doan";let i=0;
      d.t4.doan.forEach(dong=>{const p=document.createElement("div");p.className="dong";
        dong.split(/(\[[^\]]+\]|\(0\) \w+)/).forEach(m=>{
          if(m.startsWith("(0)")){p.insertAdjacentHTML("beforeend",`(0) <u>${m.slice(4)}</u>`);return}
          if(m[0]!="["){p.append(m);return}
          const z=i++,v=lay(z),x=hop(`(${z+1}) ${v||""}`,"trong "+(k.nop?(v===ds[z]?"d":"s"):z==oNay?"chua":""),()=>{if(v)ghi(ma+z,null);oNay=z;ve()});x.setAttribute("aria-label",`Ô trống ${z+1}${v?": "+v:""}`);p.append(x);
          if(k.nop&&v!==ds[z])p.insertAdjacentHTML("beforeend",` <b style="color:#14703a">${ds[z]}</b>`)});e.append(p)});
      g.append(e)}
    if(ma=="t5")d.t5.forEach(([t,tu,mau],i)=>{const e=cau(i,tranh(t,`<p>${i+1}.</p><div class="chucai"></div>`)),o=e.querySelector(".chucai"),v=lay(i)||{};
      let nhom;const nhomMoi=()=>{nhom=document.createElement("span");o.append(nhom)};nhomMoi();   // mỗi từ một nhóm để không bị ngắt giữa từ khi xuống dòng
      [...mau].forEach((c,z)=>{if(c==" "){nhomMoi();return}if(c!="_"){nhom.append(c);return}
        const x=oViet(v[z],`Câu ${i+1}, chữ cái thứ ${z+1}`,x=>{const ch=x.value.trim().slice(-1).toLowerCase();x.value=ch;const m={...(lay(i)||{})};if(ch)m[z]=ch;else delete m[z];ghi(ma+i,Object.keys(m).length?m:null);
          if(ch){const ds=[...g.querySelectorAll(".chucai input")],s=ds[ds.indexOf(x)+1];if(s&&o.contains(s))s.focus()}},gon3(v[z])==tu[z]);
        x.onkeydown=ev=>{if(ev.key=="Backspace"&&!x.value){const ds=[...o.querySelectorAll("input")],s=ds[ds.indexOf(x)-1];if(s)s.focus()}};nhom.append(x)});
      e.insertAdjacentHTML("beforeend",loiGiai(ma,i,tu))});
    if(ma=="t6")d.t6.forEach(([t,mo,tu],i)=>{const v=lay(i)||{},e=cau(i,tranh(t,`<p>${i+1}. ${k.nop?"":v.mo||"…"}</p>`)),dat=m=>{const c={...(lay(i)||{}),...m};ghi(ma+i,c.mo||gon3(c.tu)?c:null)};
      const o=hangChon(0,MO3.map(x=>[x,x]),()=>v.mo,x=>dat({mo:x}),mo);o.style.marginTop="12px";
      const w=document.createElement("div");w.className="viettu";w.innerHTML=`<b style="font-size:1.4rem">${tu[0]}</b>`;
      w.append(oViet(v.tu,`Câu ${i+1}, viết tiếp từ bắt đầu bằng ${tu[0]}`,x=>dat({tu:x.value}),[gon3(tu),gon3(tu.slice(1))].includes(gon3(v.tu))));
      e.append(o,w);e.insertAdjacentHTML("beforeend",loiGiai(ma,i,mo+" "+tu,mo=="They're"?"Có hai vật nên dùng They're và từ có s.":mo=="It's an"?`Một vật thì dùng It's. Từ ${tu} bắt đầu bằng âm ${tu[0]} nên dùng an.`:"Một vật thì dùng It's a."))});
    if(ma=="t7")d.t7.forEach(([c,dung,gt],i)=>{const e=cau(i,`<p>${i+1}. ${c.replace(/\[(.+?)\]/,'<u style="color:#b42318">$1</u>')}</p>`);
      e.append(oViet(lay(i),`Câu ${i+1}, viết từ đúng`,x=>ghi(ma+i,gon3(x.value)?x.value:null),gon3(lay(i))==gon3(dung)));e.insertAdjacentHTML("beforeend",loiGiai(ma,i,dung,gt))});
    if(ma=="t8")d.t8.forEach((c,i)=>{const w=c.split("/"),v=lay(i)||[],e=cau(i,`<p>${i+1}.</p>`),o=document.createElement("div"),t=document.createElement("div");
      o.className="tu o"+(k.nop?(v.join("/")==c?" d":" s"):"");t.className="tu";
      v.forEach((x,z)=>o.append(hop(x,"",()=>{const m=v.filter((_,q)=>q!=z);ghi(ma+i,m.length?m:null);ve()})));
      // Có câu lặp một từ hai lần (What do you do...), nên trừ theo số lần đã dùng.
      const con=dao3(w,n*3+i);v.forEach(x=>con.splice(con.indexOf(x),1));
      if(!k.nop)con.forEach(x=>t.append(hop(x,"",()=>{ghi(ma+i,[...v,x]);ve()})));
      e.append(o,t);e.insertAdjacentHTML("beforeend",loiGiai(ma,i,w.join(" ")))});
    const c=document.createElement("div");c.className="chan";
    c.append(k.buoc?nut("Bài trước","go phu",()=>toi(k.buoc-1)):nut("Thoát","go phu",ra),nut(k.buoc<7?"Bài tiếp theo":k.nop?"Xem điểm":"Xem lại và nộp","go",()=>toi(k.buoc+1)));g.append(c)}
  function trangCuoi(g){
    const hang=(b,i,the,lop)=>`<button class="unit" data-b="${i}"><i>${i+1}</i><div><b>${b[1]}</b></div><span class="tag ${lop}">${the}</span></button>`;
    if(k.nop){const t=BAI3.reduce((a,b)=>a+diem3(d,k.tl,b),0);
      g.insertAdjacentHTML("beforeend",`<h2 style="text-align:center;margin-top:16px">Đề ${n+1}: điểm của em</h2><div class="diem">${so3(t)}</div><p style="text-align:center;margin:4px 0">${t>=9?"Xuất sắc! ⭐":t>=7?"Em làm tốt lắm! ⭐":t>=5?"Em cố thêm chút nữa nhé!":"Em xem lại bài rồi làm lại nhé!"}<br>Đọc ${so3(BAI3.slice(0,4).reduce((a,b)=>a+diem3(d,k.tl,b),0))}/5 · Viết ${so3(BAI3.slice(4).reduce((a,b)=>a+diem3(d,k.tl,b),0))}/5</p>${theXu()}<p class="viec" style="text-align:center">Chạm vào từng bài để xem đáp án và lời giải.</p>`+
        BAI3.map((b,i)=>{const x=diem3(d,k.tl,b),m=soCau3(d,b[0])*b[3];return hang(b,i,`${so3(x)}/${so3(m)}`,x<m?"x":"")}).join(""));
      g.append(...(cho3()&&!dangGui3?[nut("Gửi lại điểm","go",gui)]:[]),nut("Làm lại đề này","go",()=>{k.tl={};k.nop=0;toi(0)}),nut("Chọn đề khác","go phu",ra),nut("Xem heo xu","go phu",()=>{go("Heo xu");scrollTo(0,0)}))}
    else{const con=BAI3.reduce((a,b)=>a+chua(b),0);
      g.insertAdjacentHTML("beforeend",`<h2 style="margin-top:16px">${con?`Em còn ${con} câu chưa làm`:"Em đã làm hết các câu"}</h2><p class="viec">${con?"Chạm vào bài còn thiếu để làm tiếp.":"Em có thể xem lại một lượt trước khi nộp."}</p>`+BAI3.map((b,i)=>{const c=chua(b);return hang(b,i,c?`Thiếu ${c}`:"✓ Xong",c?"x":"")}).join(""));
      g.append(nut(con?"Vẫn nộp bài":"Nộp bài","go",()=>{k.nop=1;const t=BAI3.reduce((a,b)=>a+diem3(d,k.tl,b),0);k.cao=Math.max(k.cao??0,t);if(THAT){k.id="id-"+Date.now().toString(36)+Math.random().toString(36).slice(2,10);ghiCho3(S.ma,[...docCho3(S.ma),{id:k.id,de:n+1,diem:t}]);gui()}else xuMoi=xuDe3(n,k.cao);toi(8);if(t>=7)chucMung(60)}),nut("Quay lại bài làm","go phu",()=>toi(7)))}
    g.querySelectorAll("[data-b]").forEach(e=>e.onclick=()=>toi(+e.dataset.b))}
  clearTimeout(henPhat);if(tieng)tieng.pause();ve();scrollTo(0,0)}
