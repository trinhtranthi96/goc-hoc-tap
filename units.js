// Nội dung bài tập. Mỗi unit: 6 bài ngắn, mỗi bài 5 câu (phải khớp SO_BAI và SO_CAU trong BaiTap.gs). Tranh và tiếng nằm trong thư mục unitN/.
// kieu: "tranh" = chọn tranh, "chu" = chọn chữ còn thiếu, "cau" = chọn câu, "dien" = chọn từ điền vào câu, "xepchu" = xếp chữ cái thành từ, "xep" = xếp câu, "noi" = nghe hỏi rồi nói câu trả lời.
// Với "noi": dung = câu trả lời mẫu, chinh = từ chính bắt buộc phải nghe rõ.
// Đáp án đúng luôn là phần tử đầu tiên của "chon"; trang sẽ tự trộn.
const TEN_UNIT={9:"In the grocery store",10:"At the zoo",11:"In the playground",12:"At the café",13:"In the maths class",14:"At home",15:"In the clothes shop",16:"At the campsite"};
const UNITS={9:{bia:"store",bai:[
// Bài 1
{ten:"Nghe từ",phan:[
{ten:"Nghe từ, chọn tranh",kieu:"tranh",cau:[
 {nghe:"yams",chon:["yams","yogurt","apples"]},
 {nghe:"yoyos",chon:["yoyos","yams","yogurt"]},
 {nghe:"yogurt",chon:["yogurt","apples","yoyos"]},
 {nghe:"apples",chon:["apples","yams","yoyos"]}]},
{ten:"Chọn chữ còn thiếu",kieu:"chu",cau:[
 {tranh:"yogurt",mau:"_ogurt",dung:"yogurt",chon:["y","z","v"],doc:"yogurt"}]}]},
// Bài 2
{ten:"Chữ cái",phan:[
{ten:"Chọn chữ còn thiếu",kieu:"chu",cau:[
 {tranh:"yams",mau:"ya_s",dung:"yams",chon:["m","n","l"],doc:"yams"},
 {tranh:"yoyos",mau:"yo-_os",dung:"yo-yos",chon:["y","j","w"],doc:"yoyos"},
 {tranh:"apples",mau:"app_es",dung:"apples",chon:["l","r","n"],doc:"apples"}]},
{ten:"Xếp chữ cái thành từ",kieu:"xepchu",cau:[
 {tranh:"yams",nghe:"yams",dung:"yams",doc:"yams"},
 {tranh:"yoyos",nghe:"yoyos",dung:"yo-yos",doc:"yoyos"}]}]},
// Bài 3
{ten:"Nghe câu",phan:[
{ten:"Xếp chữ cái thành từ",kieu:"xepchu",cau:[
 {tranh:"apples",nghe:"apples",dung:"apples",doc:"apples"},
 {tranh:"yogurt",nghe:"yogurt",dung:"yogurt",doc:"yogurt"}]},
{ten:"Nghe câu, chọn tranh",kieu:"tranh",cau:[
 {nghe:"wyogurt",chon:["yogurt","yams","yoyos"]},
 {nghe:"syoyos",chon:["yoyos","yogurt","apples"]},
 {nghe:"wapples",chon:["apples","yams","yogurt"]}]}]},
// Bài 4
{ten:"Chọn câu đúng",phan:[
{ten:"Nhìn tranh, chọn câu đúng",kieu:"cau",cau:[
 {tranh:"yams",hoi:"What do you want?",nghe:"q",chon:["I want some yams.","I want some yo-yos.","I want some yogurt."],doc:"wyams"},
 {tranh:"yoyos",hoi:"What do you want?",nghe:"q",chon:["I want some yo-yos.","I want some apples.","I want some yams."],doc:"wyoyos"},
 {tranh:"yogurt",hoi:"What can you see?",chon:["I can see some yogurt.","I can see some yams.","I can see some yo-yos."],doc:"syogurt"}]},
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"yams",mau:"I want some _.",chon:["yams","yogurt","yo-yos","apples"],doc:"wyams"},
 {tranh:"yoyos",mau:"I can see some _.",chon:["yo-yos","yams","apples","yogurt"],doc:"syoyos"}]}]},
// Bài 5
{ten:"Điền từ và nói",phan:[
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"yogurt",mau:"I _ some yogurt.",chon:["want","what","you"],doc:"wyogurt"},
 {tranh:"apples",mau:"I can _ some apples.",chon:["see","some","what"],doc:"sapples"},
 {mau:"What do you _?",chon:["want","yams","some"],doc:"q"}]},
{ten:"Nghe câu hỏi và trả lời",kieu:"noi",cau:[
 {tranh:"yogurt",nghe:"q",hoi:"What do you want?",dung:"I want some yogurt.",chinh:"yogurt",doc:"wyogurt"},
 {tranh:"yams",nghe:"q",hoi:"What do you want?",dung:"I want some yams.",chinh:"yams",doc:"wyams"}]}]},
// Bài 6
{ten:"Xếp câu và nói",phan:[
{ten:"Xếp thành câu",kieu:"xep",cau:[
 {tranh:"yams",dung:"I want some yams.",doc:"wyams"},
 {tranh:"yoyos",dung:"I can see some yo-yos.",doc:"syoyos"},
 {dung:"What do you want?",doc:"q"}]},
{ten:"Nghe câu hỏi và trả lời",kieu:"noi",cau:[
 {tranh:"yoyos",nghe:"see",hoi:"What can you see?",dung:"I can see some yo-yos.",chinh:"yo-yos",doc:"syoyos"},
 {tranh:"apples",nghe:"see",hoi:"What can you see?",dung:"I can see some apples.",chinh:"apples",doc:"sapples"}]}]}
]}};
