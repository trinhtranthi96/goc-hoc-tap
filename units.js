// Nội dung bài tập. Mỗi unit có nhiều bài ngắn, tối đa 10 bài, mỗi bài 3 đến 10 câu (giới hạn trong BaiTap.gs). Mỗi từ vựng đều có câu luyện nói. Tranh và tiếng nằm trong thư mục unitN/.
// kieu: "tranh" = chọn tranh, "chu" = chọn chữ còn thiếu, "cau" = chọn câu, "dien" = chọn từ điền vào câu, "ghep" = chạm lần lượt các chữ cái còn thiếu của từ, "xep" = xếp câu, "noi" = nghe hỏi rồi nói câu trả lời.
// Với "noi": dung = câu trả lời mẫu, chinh = từ chính bắt buộc phải nghe rõ, lai:1 = nghe rồi nói lại y nguyên.
// Đáp án đúng luôn là phần tử đầu tiên của "chon"; trang sẽ tự trộn.
const TEN_UNIT={9:"In the grocery store",10:"At the zoo",11:"In the playground",12:"At the café",13:"In the maths class",14:"At home",15:"In the clothes shop",16:"At the campsite"};
const UNITS={9:{bia:"store",bai:[
// Bài 1
{ten:"Nghe từ",phan:[
{ten:"Nghe từ, chọn tranh",kieu:"tranh",cau:[
 {nghe:"yams",chon:["yams","yogurt","yoyos"]},
 {nghe:"yoyos",chon:["yoyos","yams","yogurt"]},
 {nghe:"yogurt",chon:["yogurt","yams","yoyos"]}]},
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"yams",mau:"_ams",dung:"yams",chon:["y","s","k"],doc:"yams"},
 {tranh:"yogurt",mau:"_ogurt",dung:"yogurt",chon:["y","z","v"],doc:"yogurt"}]}]},
// Bài 2
{ten:"Hoàn thành từ",phan:[
{ten:"Complete the words",kieu:"chu",cau:[
 {tranh:"yams",mau:"ya_s",dung:"yams",chon:["m","n","l"],doc:"yams"},
 {tranh:"yoyos",mau:"yo-_os",dung:"yo-yos",chon:["y","j","w"],doc:"yoyos"},
 {tranh:"yogurt",mau:"yo_urt",dung:"yogurt",chon:["g","k","d"],doc:"yogurt"}]},
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"yams",nghe:"yams",mau:"_a_s",dung:"yams",chu:["y","m","k"],doc:"yams"},
 {tranh:"yoyos",nghe:"yoyos",mau:"_o-_os",dung:"yo-yos",chu:["y","y","s"],doc:"yoyos"}]}]},
// Bài 3
{ten:"Nghe câu",phan:[
{ten:"Complete the words",kieu:"ghep",cau:[
 {tranh:"yogurt",nghe:"yogurt",mau:"_o_urt",dung:"yogurt",chu:["y","g","s"],doc:"yogurt"}]},
{ten:"Nghe câu, chọn tranh",kieu:"tranh",cau:[
 {nghe:"wyogurt",chon:["yogurt","yams","yoyos"]},
 {nghe:"syoyos",chon:["yoyos","yogurt","yams"]},
 {nghe:"wyams",chon:["yams","yoyos","yogurt"]},
 {nghe:"syogurt",chon:["yogurt","yoyos","yams"]}]}]},
// Bài 4
{ten:"Chọn câu đúng",phan:[
{ten:"Nhìn tranh, chọn câu đúng",kieu:"cau",cau:[
 {tranh:"yams",hoi:"What do you want?",nghe:"q",chon:["I want some yams.","I want some yo-yos.","I want some yogurt."],doc:"wyams"},
 {tranh:"yoyos",hoi:"What do you want?",nghe:"q",chon:["I want some yo-yos.","I want some yogurt.","I want some yams."],doc:"wyoyos"},
 {tranh:"yogurt",hoi:"What can you see?",nghe:"see",chon:["I can see some yogurt.","I can see some yams.","I can see some yo-yos."],doc:"syogurt"}]},
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"yams",mau:"I want some _.",chon:["yams","yogurt","yo-yos"],doc:"wyams"},
 {tranh:"yoyos",mau:"I can see some _.",chon:["yo-yos","yams","yogurt"],doc:"syoyos"}]}]},
// Bài 5
{ten:"Điền từ và xếp câu",phan:[
{ten:"Điền từ vào câu",kieu:"dien",cau:[
 {tranh:"yogurt",mau:"I _ some yogurt.",chon:["want","what","you"],doc:"wyogurt"},
 {tranh:"yoyos",mau:"I can _ some yo-yos.",chon:["see","some","what"],doc:"syoyos"}]},
{ten:"Xếp thành câu",kieu:"xep",cau:[
 {tranh:"yams",dung:"I want some yams.",doc:"wyams"},
 {tranh:"yoyos",dung:"I can see some yo-yos.",doc:"syoyos"},
 {dung:"What do you want?",doc:"q"}]}]},
// Bài 6
{ten:"Luyện nói 1: I want",phan:[
{ten:"Nghe và nói lại câu hỏi",kieu:"noi",cau:[
 {nghe:"q",lai:1,hoi:"Em tập hỏi nhé:",dung:"What do you want?",chinh:"want",doc:"q"}]},
{ten:"Nghe câu hỏi và trả lời",kieu:"noi",cau:[
 {tranh:"yams",nghe:"q",hoi:"What do you want?",dung:"I want some yams.",chinh:"yams",doc:"wyams"},
 {tranh:"yogurt",nghe:"q",hoi:"What do you want?",dung:"I want some yogurt.",chinh:"yogurt",doc:"wyogurt"},
 {tranh:"yoyos",nghe:"q",hoi:"What do you want?",dung:"I want some yo-yos.",chinh:"yo-yos",doc:"wyoyos"}]}]},
// Bài 7
{ten:"Luyện nói 2: I can see",phan:[
{ten:"Nghe và nói lại câu hỏi",kieu:"noi",cau:[
 {nghe:"see",lai:1,hoi:"Em tập hỏi nhé:",dung:"What can you see?",chinh:"see",doc:"see"}]},
{ten:"Nghe câu hỏi và trả lời",kieu:"noi",cau:[
 {tranh:"yams",nghe:"see",hoi:"What can you see?",dung:"I can see some yams.",chinh:"yams",doc:"syams"},
 {tranh:"yogurt",nghe:"see",hoi:"What can you see?",dung:"I can see some yogurt.",chinh:"yogurt",doc:"syogurt"},
 {tranh:"yoyos",nghe:"see",hoi:"What can you see?",dung:"I can see some yo-yos.",chinh:"yo-yos",doc:"syoyos"}]}]}
]}};
